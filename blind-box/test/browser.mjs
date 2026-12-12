import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import assert from 'node:assert/strict';
const forest=process.env.BOX_VARIANT==='forest';
const root=resolve(forest?'.':'blind-box');
const server=createServer(async(req,res)=>{
 try{const p=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(root+sep))throw Error('path');
 const data=await readFile(p);res.writeHead(200,{'Content-Type':extname(p)==='.mjs'?'text/javascript':'text/html'});res.end(data);}
 catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+(forest?'/forest-box/test/harness.html':'/test/harness.html');
try{
 for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
  const browser=await type.launch({headless:true});
  try{
   const context=await browser.newContext(),a=await context.newPage(),b=await context.newPage();
   const errors=[];for(const p of [a,b])p.on('pageerror',e=>errors.push(String(e)));
   const boot=async p=>{await p.goto(url);await p.waitForFunction(()=>typeof window.openTestStore==='function');await p.evaluate(async()=>{window.store=await window.openTestStore();});};
   const call=(p,method,...args)=>p.evaluate(({method,args})=>window.store[method](...args),{method,args});
   await Promise.all([boot(a),boot(b)]);
   const legacySnapshot=forest?await a.evaluate(async()=>{const r=await window.openLegacyStore();try{const v=await r.getView();await r.acquire(v.shelf[0].boxId);await r.carton(v.shelf[0].boxId);return await r.exportSession();}finally{r.close();}}):null;
   const [first,other]=await Promise.all([call(a,'getView'),call(b,'getView')]);assert.deepEqual(first,other);
   assert.equal(first.shelf.length,6);
   const id=first.shelf[0].boxId,id2=first.shelf[1].boxId;
   // Competing acquisitions of the same physical box serialize and are idempotent.
   await Promise.all([call(a,'acquire',id),call(b,'acquire',id)]);
   let v=await call(a,'getView');assert.equal(v.active.boxId,id);assert.equal(v.unopened.length,1);assert.equal(v.shelf[0],null);
   await assert.rejects(call(b,'acquire',id2),/ACTIVE_BOX/);
   await call(a,'carton',id);const backup=await call(a,'exportSession');
   // New page after reload must see the same committed outcome and exact ritual step.
   await call(a,'close');await boot(a);assert.equal(await call(a,'exportSession'),backup);
   assert.equal((await call(a,'getView')).active.stage,'carton-open');
   await call(a,'bag',id);
   const preAbort=await call(a,'exportSession');
   // Abort after the actual put request succeeds, before transaction commit.
   const aborted=await a.evaluate(async id=>{
    const original=IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put=function(...args){
     const request=original.apply(this,args);request.addEventListener('success',()=>this.transaction.abort(),{once:true});return request;
    };
    try{await window.store.reveal(id);return false;}catch{return true;}finally{IDBObjectStore.prototype.put=original;}
   },id);
   assert.equal(aborted,true);assert.equal(await call(a,'exportSession'),preAbort);
   assert.equal((await call(b,'getView')).collection.length,0);
   await Promise.all([call(a,'reveal',id),call(b,'skip',id)]);
   v=await call(b,'getView');assert.equal(v.collection.length,1);const instance=v.collection[0].instanceId;
   await Promise.all([call(a,'leave',id),call(b,'leave',id)]);
   v=await call(a,'getView');assert.equal(v.shelf.filter(Boolean).length,6);assert.notEqual(v.shelf[0].boxId,id);
   assert.deepEqual(v.shelf.slice(1).map(x=>x.boxId),first.shelf.slice(1).map(x=>x.boxId));
   assert.equal(v.collection[0].instanceId,instance);
   await call(a,'acquire',id2);await call(a,'carton',id2);await call(a,'leave',id2);
   v=await call(b,'getView');assert.equal(v.unopened.length,1);assert.equal(v.unopened[0].stage,'carton-open');
   await call(b,'resume',id2);await call(b,'skip',id2);await call(b,'leave',id2);
   v=await call(a,'getView');assert.equal(v.collection.length,2);
   const exported=await call(a,'exportSession');
   const restored=await a.evaluate(async ({json,databaseName})=>{
    const r=await window.openTestStore({databaseName});
    try{const v=await r.restoreEmpty(json);await r.restoreEmpty(json);return {v,json:await r.exportSession()};}finally{r.close();}
   },{json:exported,databaseName:forest?'gachabox-forest-box-restore-test':'gachabox-blind-box-restore-test'});
   assert.deepEqual(restored.v,v);assert.equal(restored.json,exported);
   await assert.rejects(call(a,'restoreEmpty',backup),/RESTORE_REQUIRES_EMPTY_DB/);
   assert.equal(await call(a,'exportSession'),exported);
   if(forest){
    await assert.rejects(call(a,'restoreEmpty',legacySnapshot),/INVALID_SAVE/);
    const old=await a.evaluate(async json=>{const r=await window.openLegacyStore();try{let rejected=false;try{await r.restoreEmpty(json)}catch(e){rejected=String(e.message).includes('INVALID_SAVE')}return {json:await r.exportSession(),rejected}}finally{r.close();}},exported);
    assert.equal(old.json,legacySnapshot);assert.equal(old.rejected,true);assert.equal(await call(a,'exportSession'),exported);console.log('FOREST_DB_ISOLATION '+name+' PASS');
   }
   assert.deepEqual(errors,[]);
   await call(a,'close');await call(b,'close');await context.close();
   console.log('BLIND_BOX_STORAGE '+name+' PASS (two pages, reload, abort, exactly-once, restock, restore)');
  }finally{await browser.close();}
 }
}finally{await new Promise(r=>server.close(r));}
