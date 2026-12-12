import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {chromium,webkit} from 'playwright';
const root=resolve('.');
const server=createServer(async(req,res)=>{
 try{const p=resolve(root,'.'+new URL(req.url,'http://local').pathname);
  if(!p.startsWith(root+sep))throw Error('path');
  res.setHeader('content-type',({'.mjs':'text/javascript','.html':'text/html','.json':'application/json'})[extname(p)]||'application/octet-stream');res.end(await readFile(p));
 }catch{res.statusCode=404;res.end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/game-core/collection-harness.html';
try{
 for(const [name,engine] of [['chromium',chromium],['webkit',webkit]]){
  const browser=await engine.launch({headless:true});
  try{
   const ctx=await browser.newContext(),p=await ctx.newPage(),q=await ctx.newPage();
   for(const page of [p,q]){await page.goto(url);await page.waitForFunction(()=>!!window.i4)}
   const db='gachabox-game-i4-test-'+name,legacy='gachabox-game-i3-test-i4-'+name;
   const data=await p.evaluate(async ({db,legacy})=>{
    const old=await i4.openGameStore({databaseName:legacy,fixtureOptions:{draw:()=>0}});
    let v=await old.getView();
    for(let i=0;i<2;i++){
     const boxId=v.box.shelf[0].boxId;
     for(const action of ['acquire','skip','leave'])v=await old.dispatch(i4.requestFor(v,{type:'box',action,boxId}));
    }
    const original=await old.exportSave();old.close();
    window.store=await i4.openGameStore({databaseName:db});
    try{await store.restoreEmpty(original);throw Error('BAD')}catch(e){if(e.message==='BAD')throw e}
    if(await store.exportRaw()!==null)throw Error('FOREIGN_IMPORT_MUTATED');
    const upgraded=i4.upgradeI3Save(original),n=await store.restoreEmpty(upgraded);
    if(n.wallet.coins!==30||n.progress.xp!==10||n.inventory.length!==2)throw Error('UPGRADE');
    return {original,upgraded,view:n};
   },{db,legacy});
   await q.evaluate(async db=>{window.store=await i4.openGameStore({databaseName:db})},db);
   const v=data.view,request={profileId:v.profileId,expectedRevision:v.revision,id:'sell-once',command:{type:'sell',instanceId:v.inventory[1].instanceId,confirmed:true}};
   const both=await Promise.all([p,q].map(page=>page.evaluate(req=>store.dispatch(req),request)));
   for(const x of both){assert.equal(x.wallet.coins,32);assert.equal(x.inventory.length,1);assert.equal(x.progress.xp,10)}
   assert.equal(both[0].revision,both[1].revision);
   const result=await p.evaluate(async({db,legacy,original})=>{
    const old=await i4.openGameStore({databaseName:legacy});const exact=await old.exportSave()===original;old.close();
    let v=await store.getView(),before=await store.exportSave();
    try{await store.dispatch(i4.requestFor(v,{type:'sell',instanceId:v.inventory[0].instanceId,confirmed:true}));throw Error('BAD')}catch(e){if(e.message!=='LAST_COPY_PROTECTED')throw e}
    if(await store.exportSave()!==before)throw Error('FAILED_DISPOSAL_MUTATED');
    // Abort after actual put success, before commit acknowledgement.
    const put=IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put=function(...args){const r=put.apply(this,args);if(this.name==='game'&&args[1]==='active')r.addEventListener('success',()=>this.transaction.abort(),{once:true});return r};
    try{await store.dispatch(i4.requestFor(v,{type:'room',layoutRevision:v.room.layout.revision,command:{type:'auto',target:'room'}}));throw Error('BAD')}catch(e){if(e.message==='BAD')throw e}finally{IDBObjectStore.prototype.put=put}
    if(await store.exportSave()!==before)throw Error('ABORT_MUTATED');
    v=await store.dispatch(i4.requestFor(v,{type:'room',layoutRevision:v.room.layout.revision,command:{type:'auto',target:'room'}}));
    if(v.room.layout.placements.length!==1)throw Error('PLACEMENT');
    return {exact,coins:v.wallet.coins,xp:v.progress.xp,placed:v.room.layout.placements.length,save:await store.exportSave()};
   },{db,legacy,original:data.original});
   await p.reload();await p.waitForFunction(()=>!!window.i4);
   const after=await p.evaluate(async db=>{window.store=await i4.openGameStore({databaseName:db});return store.exportSave()},db);
   assert.equal(after,result.save);assert.equal(result.exact,true);
   const backup=JSON.parse(after);assert.equal(backup.state.history.length,2);assert.equal(backup.state.disposals.length,1);
   console.log('I4A_BROWSER_PASS '+JSON.stringify({name,legacyExact:result.exact,coins:result.coins,xp:result.xp,placed:result.placed,reload:true,abort:true,history:2,owned:1}));
   await ctx.close();
  }finally{await browser.close()}
 }
}finally{await new Promise(r=>server.close(r))}
