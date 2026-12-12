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
const url='http://127.0.0.1:'+server.address().port+'/game-core/harness.html';
try{
 for(const [name,engine] of [['chromium',chromium],['webkit',webkit]]){
  const browser=await engine.launch({headless:true});
  try{
   const ctx=await browser.newContext(),p=await ctx.newPage(),q=await ctx.newPage();
   for(const page of [p,q]){await page.goto(url);await page.waitForFunction(()=>!!window.core)}
   const db='gachabox-game-i1-test-'+name;
   const opts={databaseName:db,fixtureOptions:{profileId:'game-12345678-1234-1234-1234-123456789abc'}};
   // Create a separate synthetic lab sentinel; no production DB is touched.
   await p.evaluate(async()=>{
    const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('gachabox-i1-synthetic-lab',1);r.onupgradeneeded=()=>r.result.createObjectStore('sessions');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
    await new Promise((resolve,reject)=>{const tx=db.transaction('sessions','readwrite');tx.objectStore('sessions').put({sentinel:73},'lab');tx.oncomplete=resolve;tx.onabort=reject});db.close();
   });
   for(const page of [p,q])await page.evaluate(async opts=>{window.store=await core.openGameStore(opts)},opts);
   const v=await p.evaluate(()=>store.getView());
   const request={profileId:v.profileId,expectedRevision:v.revision,id:'buy-once',command:{type:'box',action:'acquire',boxId:v.box.shelf[0].boxId}};
   const both=await Promise.all([p,q].map(page=>page.evaluate(req=>store.dispatch(req),request)));
   assert.equal(both[0].wallet.coins,17);assert.equal(both[1].wallet.coins,17);assert.equal(both[0].revision,both[1].revision);
   const conflict={...request,id:'stale',command:{type:'fixture-credit'}};
   assert.equal(await q.evaluate(async c=>{try{await store.dispatch(c);return 'BAD'}catch(e){return e.message}},conflict),'STALE_REVISION');
   let result=await p.evaluate(async()=>{
    const v=await store.getView(),before=await store.exportSave();
    try{await store.dispatch(core.requestFor(v,{type:'capture',attemptId:'wrong',generation:'wrong',prizes:[]}));throw Error('BAD')}catch(e){if(e.message==='BAD')throw e}
    if(await store.exportSave()!==before)throw Error('ABORT_CHANGED_STATE');
    const box=core.createBoxAdapter(store);await box.skip(v.box.active.boxId);
    const after=await store.getView();return {count:after.inventory.length,coins:after.wallet.coins,save:await store.exportSave()};
   });
   assert.equal(result.count,1);assert.equal(result.coins,17);
   await p.reload();await p.waitForFunction(()=>!!window.core);
   await p.evaluate(async opts=>{window.store=await core.openGameStore(opts)},opts);
   assert.equal(await p.evaluate(()=>store.exportSave()),result.save);
   const proof=await p.evaluate(async initial=>{
    let v=await store.getView();
    v=await store.dispatch(core.requestFor(v,{type:'start',generation:'rig-one',stock:[{bodyId:'owl-1',catalogId:'forest-owl',assetId:'owl',assetVersion:2}]}));
    v=await store.dispatch(core.requestFor(v,{type:'capture',attemptId:v.pending.id,generation:v.pending.generation,prizes:v.pending.stock}));
    v=await store.dispatch(core.requestFor(v,{type:'settle',attemptId:v.pending.id,generation:v.pending.generation,mode:'interrupted',confirmed:false}));
    if(v.wallet.tokens!==7||v.inventory.length!==2)throw Error('CAPTURE_RECOVERY');
    const room=core.createRoomAdapter(store);const r=await room.getState();
    const placed=await room.commit({type:'auto',target:'room'},r.layout.revision,r.profileId,r.revision);
    if(!placed.layout.placements.length)throw Error('NO_PLACEMENT');
    const old=await store.exportSave();v=await store.getView();
    try{await store.replace('invalid',{confirmed:true,profileId:v.profileId,expectedRevision:v.revision});throw Error('BAD')}catch(e){if(e.message==='BAD')throw e}
    if(await store.exportSave()!==old)throw Error('INVALID_IMPORT_CHANGED_STATE');
    const restored=await store.replace(initial,{confirmed:true,profileId:v.profileId,expectedRevision:v.revision});
    if(restored.inventory.length!==1||restored.revision<=v.revision||JSON.stringify(JSON.parse(old).state)!==await store.exportRecovery())throw Error('RESTORE');
    const empty=await core.openGameStore({databaseName:'gachabox-game-i1-test-restore'});
    const imported=await empty.restoreEmpty(initial);if(imported.inventory.length!==1)throw Error('EMPTY_RESTORE');empty.close();
    const legacy=await new Promise((resolve,reject)=>{const r=indexedDB.open('gachabox-i1-synthetic-lab',1);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
    const sentinel=await new Promise((resolve,reject)=>{const r=legacy.transaction('sessions').objectStore('sessions').get('lab');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});legacy.close();
    if(sentinel.sentinel!==73)throw Error('LAB_MODIFIED');
    return {restored:restored.inventory.length,revision:restored.revision,placed:placed.layout.placements.length,sentinel:sentinel.sentinel};
   },result.save);
   assert.equal(proof.restored,1);assert.equal(proof.sentinel,73);
   // Deliberately corrupt the game record via test-only raw IDB, then prove no reset.
   const recovery=await p.evaluate(async({db,save})=>{
    store.close();
    const handle=await new Promise((resolve,reject)=>{const r=indexedDB.open(db,1);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
    const bad=JSON.parse(save).state;bad.wallet.coins=-1;
    await new Promise((resolve,reject)=>{const tx=handle.transaction('game','readwrite');tx.objectStore('game').put(bad,'active');tx.oncomplete=resolve;tx.onabort=reject});handle.close();
    window.store=await core.openGameStore({databaseName:db});
    try{await store.getView();throw Error('BAD')}catch(e){if(e.message==='BAD')throw e}
    const raw=await store.exportRaw();if(JSON.parse(raw).wallet.coins!==-1)throw Error('SILENT_RESET');
    const view=await store.restoreCorrupt(save,{confirmed:true,expectedRaw:raw});
    if(await store.exportRecovery()!==raw||view.inventory.length!==1)throw Error('CORRUPT_RECOVERY');
    return view.wallet.coins;
   },{db,save:result.save});
   assert.equal(recovery,17);console.log('I1_BROWSER_PASS '+JSON.stringify({name,...proof,recovery}));
   await ctx.close();
  }finally{await browser.close()}
 }
}finally{await new Promise(r=>server.close(r))}
