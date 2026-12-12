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
const url='http://127.0.0.1:'+server.address().port+'/game-series/harness.html';
try{
 for(const [name,engine] of [['chromium',chromium],['webkit',webkit]]){
  const browser=await engine.launch({headless:true});
  try{
   const ctx=await browser.newContext(),p=await ctx.newPage(),q=await ctx.newPage();
   for(const page of [p,q]){await page.goto(url);await page.waitForFunction(()=>!!window.c6)}
   const db='gachabox-game-c6b-test-'+name,legacy='gachabox-game-i5bc-test-c6b-'+name;
   const data=await p.evaluate(async ({db,legacy})=>{
    const old=await c6.openGameStore({databaseName:legacy,fixtureOptions:{profileId:c6.PROFILE,draw:c6.forestDraw()}});
    let v=await old.getView();
    for(let i=0;i<4;i++){const boxId=v.box.shelf[i].boxId;for(const action of ['acquire','skip','leave'])v=await old.dispatch(c6.requestFor(v,{type:'box',action,boxId}))}
    const original=await old.exportSave();old.close();
    window.store=await c6.openSeriesTestStore({databaseName:db,registry:c6.registry,fixtureOptions:{draw:()=>9999}});
    let rejected=false;try{await store.restoreEmpty(original)}catch{rejected=true}if(!rejected||await store.exportRaw()!==null)throw Error('BAD_LEGACY_IMPORT');
    const next=await store.restoreEmpty(c6.upgradeToSeriesSave(original,c6.createSeriesGameCore(c6.registry)));
    return {original,view:next};
   },{db,legacy});
   await q.evaluate(async db=>{window.store=await c6.openSeriesTestStore({databaseName:db,registry:c6.registry,fixtureOptions:{draw:()=>9999}})},db);
   const request={profileId:data.view.profileId,expectedRevision:data.view.revision,id:'unlock-once',command:{type:'series-unlock',seriesId:'demo-blue'}};
   const both=await Promise.all([p,q].map(page=>page.evaluate(req=>store.dispatch(req),request)));
   assert.equal(both[0].revision,both[1].revision);assert.deepEqual(both[0].wallet,{coins:10,tokens:10});
   const result=await p.evaluate(async ({legacy,original})=>{
    const old=await c6.openGameStore({databaseName:legacy});const exact=await old.exportSave()===original;old.close();
    let v=await store.getView();const boxId=v.series.find(x=>x.seriesId==='demo-blue').box.shelf[0].boxId;
    if(JSON.stringify(v).includes('demo-blue-hidden'))throw Error('SECRET_LEAK');
    const before=await store.exportSave(),put=IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put=function(...args){const r=put.apply(this,args);if(this.name==='game'&&args[1]==='active')r.addEventListener('success',()=>this.transaction.abort(),{once:true});return r};
    let aborted=false;try{await store.dispatch(c6.requestFor(v,{type:'box',seriesId:'demo-blue',action:'acquire',boxId}))}catch{aborted=true}finally{IDBObjectStore.prototype.put=put}
    if(!aborted||await store.exportSave()!==before)throw Error('ABORT_MUTATED');
    for(const action of ['acquire','skip','leave'])v=await store.dispatch(c6.requestFor(v,{type:'box',seriesId:'demo-blue',action,boxId}));
    if(v.wallet.coins!==0||v.inventory.at(-1).catalogId!=='demo-blue-hidden')throw Error('ACQUISITION');
    return {exact,save:await store.exportSave(),wallet:v.wallet,inventory:v.inventory.length};
   },{legacy,original:data.original});
   await p.reload();await p.waitForFunction(()=>!!window.c6);
   const after=await p.evaluate(async db=>{window.store=await c6.openSeriesTestStore({databaseName:db,registry:c6.registry});return store.exportSave()},db);
   assert.equal(after,result.save);assert.equal(result.exact,true);
   const backup=JSON.parse(after);assert.equal(backup.version,5);assert.equal(backup.state.seriesUnlocks.length,1);
   console.log('C6B_BROWSER_PASS '+JSON.stringify({name,legacyExact:true,oneUnlock:true,secretHidden:true,abort:true,reload:true,inventory:result.inventory,wallet:result.wallet}));
   await ctx.close();
  }finally{await browser.close()}
 }
}finally{await new Promise(r=>server.close(r))}
