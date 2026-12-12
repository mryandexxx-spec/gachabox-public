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
const url='http://127.0.0.1:'+server.address().port+'/game-core/income-harness.html';
try{
 for(const [name,engine] of [['chromium',chromium],['webkit',webkit]]){
  const browser=await engine.launch({headless:true});
  try{
   const ctx=await browser.newContext({timezoneId:'Europe/Amsterdam'}),p=await ctx.newPage(),q=await ctx.newPage();
   for(const page of [p,q]){await page.goto(url);await page.waitForFunction(()=>!!window.i5)}
   const db='gachabox-game-i5-test-'+name,legacy='gachabox-game-i4-test-i5-'+name;
   const data=await p.evaluate(async ({db,legacy})=>{
    const old=await i5.openGameStore({databaseName:legacy,fixtureOptions:{draw:()=>0}});
    let v=await old.getView();
    for(let i=0;i<5;i++){
     const boxId=v.box.shelf[0].boxId;for(const action of ['acquire','skip','leave'])v=await old.dispatch(i5.requestFor(v,{type:'box',action,boxId}));
    }
    for(let i=0;i<10;i++){
     const generation='rig-'+i;v=await old.dispatch(i5.requestFor(v,{type:'start',generation,stock:[]}));
     v=await old.dispatch(i5.requestFor(v,{type:'settle',generation,attemptId:v.pending.id,mode:'finished',confirmed:false}));
    }
    if(v.wallet.coins||v.wallet.tokens)throw Error('NOT_EMPTY');
    const original=await old.exportSave();old.close();
    window.store=await i5.openGameStore({databaseName:db});
    try{await store.restoreEmpty(original);throw Error('BAD')}catch(e){if(e.message==='BAD')throw e}
    if(await store.exportRaw()!==null)throw Error('FOREIGN_IMPORT_MUTATED');
    const n=await store.restoreEmpty(i5.upgradeI4Save(original));
    if(n.wallet.coins||n.wallet.tokens||!n.income.daily.available||!n.income.reserve.coins.available||!n.income.reserve.tokens.available)throw Error('UPGRADE');
    return {original,view:n};
   },{db,legacy});
   await q.evaluate(async db=>{window.store=await i5.openGameStore({databaseName:db})},db);
   const v=data.view,request={profileId:v.profileId,expectedRevision:v.revision,id:'reserve-once',command:{type:'reserve-gift',currency:'coins'}};
   const both=await Promise.all([p,q].map(page=>page.evaluate(req=>store.dispatch(req),request)));
   for(const x of both){assert.deepEqual(x.wallet,{coins:10,tokens:0});assert.equal(x.income.reserve.coins.claimed,true)}
   assert.equal(both[0].revision,both[1].revision);
   const result=await p.evaluate(async ({legacy,original})=>{
    const old=await i5.openGameStore({databaseName:legacy});const exact=await old.exportSave()===original;old.close();
    let v=await store.getView(),before=await store.exportSave();
    try{await store.dispatch(i5.requestFor(v,{type:'reserve-gift',currency:'coins'}));throw Error('BAD')}catch(e){if(e.message!=='GIFT_ALREADY_CLAIMED')throw e}
    if(await store.exportSave()!==before)throw Error('DUPLICATE_MUTATED');
    v=await store.dispatch(i5.requestFor(v,{type:'reserve-gift',currency:'tokens'}));
    if(v.wallet.tokens!==2||v.wallet.coins!==10)throw Error('INDEPENDENT_RESERVE');
    before=await store.exportSave();
    const put=IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put=function(...args){const r=put.apply(this,args);if(this.name==='game'&&args[1]==='active')r.addEventListener('success',()=>this.transaction.abort(),{once:true});return r};
    try{await store.dispatch(i5.requestFor(v,{type:'daily-gift'}));throw Error('BAD')}catch(e){if(e.message==='BAD')throw e}finally{IDBObjectStore.prototype.put=put}
    if(await store.exportSave()!==before)throw Error('ABORT_MUTATED');
    v=await store.dispatch(i5.requestFor(v,{type:'daily-gift'}));
    if(v.wallet.coins!==30||v.wallet.tokens!==6||!v.income.daily.claimed)throw Error('DAILY');
    return {exact,wallet:v.wallet,date:v.income.date,save:await store.exportSave()};
   },{legacy,original:data.original});
   await p.reload();await p.waitForFunction(()=>!!window.i5);
   const after=await p.evaluate(async db=>{
    window.store=await i5.openGameStore({databaseName:db});const v=await store.getView();
    if(v.income.daily.available||v.income.reserve.coins.available||v.income.reserve.tokens.available)throw Error('RELOAD_CLAIMS');
    return store.exportSave();
   },db);
   assert.equal(after,result.save);assert.equal(result.exact,true);
   const backup=JSON.parse(after);assert.equal(backup.version,3);assert.equal(backup.state.incomeEvents.length,3);
   console.log('I5A_BROWSER_PASS '+JSON.stringify({name,legacyExact:result.exact,zeroWalletRecovered:true,coins:result.wallet.coins,tokens:result.wallet.tokens,claims:3,abort:true,reload:true,date:result.date}));
   await ctx.close();
  }finally{await browser.close()}
 }
}finally{await new Promise(r=>server.close(r))}
