import {chromium,webkit} from 'playwright';
import assert from 'node:assert/strict';
import {readFile,mkdir} from 'node:fs/promises';
import {createServer} from 'node:http';
import {join,resolve,sep,extname} from 'node:path';
const root=resolve('cache-dist'),records=JSON.parse(await readFile(join(root,'assets/manifest.json'),'utf8'));
const mime={'.mjs':'text/javascript','.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.glb':'model/gltf-binary'};
let behavior='normal';
const server=createServer(async(req,res)=>{try{
 const p=new URL(req.url,'http://127.0.0.1').pathname,f=resolve(root,'.'+(p==='/'?'/index.html':p));if(!f.startsWith(root+sep))throw Error('path');
 const b=await readFile(p==='/test-indexed-store.mjs'?resolve('cache-lab/indexed-store.mjs'):f);if(p.endsWith('/compact.glb')){const mode=behavior;if(mode==='slow')await new Promise(r=>setTimeout(r,800));if(mode==='corrupt')b[0]^=255;if(mode==='fail'){res.writeHead(503);res.end();return}}
 res.writeHead(200,{'Content-Type':mime[extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b)
}catch{if(!res.headersSent)res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));await mkdir('cache-proof',{recursive:true});
const origin='http://127.0.0.1:'+server.address().port,dbName='gachabox-f54-asset-bytes-v2',baseTriangles=6*records.find(x=>x.id==='base').triangles;
const state=page=>page.evaluate(()=>window.cacheAudit.stats()),detail=(page,mode)=>page.evaluate(mode=>window.cacheAudit.setDetail(mode),mode);
const waitReady=page=>page.waitForFunction(()=>window.cacheAudit?.stats().ready,null,{timeout:60000});

const checkBase=(s,b)=>{assert.equal(s.mode,'base');assert.equal(s.baseVisible,6);assert.equal(s.detailSlots,0);assert.equal(s.triangles,baseTriangles);assert.equal(s.geometries,b.geometries);assert.equal(s.textures,b.textures);assert.equal(s.heldGeometries,b.heldGeometries)};
try{
 for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
  behavior='normal';const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});
  try{
   const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});const errors=[],requests=[];
   page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>requests.push(r.url()));
   // Observe application storage calls in every document, including the first boot
   // and the reload. Never depend on unrelated Cache Storage persistence.
   await page.addInitScript(()=>{
    const audit=window.__storageAudit={cacheOps:[],dbOps:[],wrapped:[]};
    function wrap(proto,method,kind){
     const descriptor=proto&&Object.getOwnPropertyDescriptor(proto,method);
     if(!descriptor||typeof descriptor.value!=='function')return;
     const original=descriptor.value;
     Object.defineProperty(proto,method,{...descriptor,value:function(...args){
      audit[kind].push({method,name:typeof args[0]==='string'?args[0]:null});
      return Reflect.apply(original,this,args);
     }});
     audit.wrapped.push(kind+':'+method);
    }
    for(const method of ['open','delete','keys','has','match'])wrap(globalThis.CacheStorage?.prototype,method,'cacheOps');
    for(const method of ['put','delete','add','addAll','keys','match','matchAll'])wrap(globalThis.Cache?.prototype,method,'cacheOps');
    for(const method of ['open','deleteDatabase','databases'])wrap(globalThis.IDBFactory?.prototype,method,'dbOps');
   });
   const checkIsolation=async()=>{
    const a=await page.evaluate(()=>window.__storageAudit);
    for(const method of ['open','delete'])assert.ok(a.wrapped.includes('cacheOps:'+method),'CacheStorage instrumentation missing: '+method);
    for(const method of ['open','deleteDatabase'])assert.ok(a.wrapped.includes('dbOps:'+method),'IDB instrumentation missing: '+method);
    assert.deepEqual(a.cacheOps,[],'Application must not touch Cache Storage');
    assert.ok(a.dbOps.length>0);
    const allowed=[dbName,'gachabox-f54-ci-eviction','gachabox-f54-ci-unrelated-save'];
    assert.ok(a.dbOps.every(op=>op.method==='open'&&allowed.includes(op.name)),JSON.stringify(a.dbOps));
    return {cacheOps:a.cacheOps.length,dbOps:a.dbOps.length,databases:[...new Set(a.dbOps.map(op=>op.name))]};
   };
   const unrelatedSave=async(write)=>page.evaluate(async(write)=>{
    const db=await new Promise((resolve,reject)=>{
     const req=indexedDB.open('gachabox-f54-ci-unrelated-save',1);
     req.onupgradeneeded=()=>req.result.createObjectStore('progress');
     req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
    });
    try{return await new Promise((resolve,reject)=>{
     const tx=db.transaction('progress',write?'readwrite':'readonly'),store=tx.objectStore('progress');let result;
     if(write)store.put({revision:17,items:['keep','sentinel']},'active');
     const req=store.get('active');req.onsuccess=()=>{result=req.result};
     tx.oncomplete=()=>resolve(result);tx.onabort=()=>reject(tx.error||Error('sentinel transaction aborted'));
    })}finally{db.close()}
   },write);
   const expectedSave={revision:17,items:['keep','sentinel']};
   await page.goto(origin);await waitReady(page);
   const idb=await page.evaluate(async()=>{
    const {createIndexedAssetStore}=await import('/test-indexed-store.mjs');
    const config={databaseName:'gachabox-f54-ci-eviction'},a=createIndexedAssetStore(config),b=createIndexedAssetStore(config);
    const bytes=n=>new Uint8Array(4).fill(n).buffer;
    await a.put('one',bytes(1),8);await new Promise(r=>setTimeout(r,5));await a.put('two',bytes(2),8);await new Promise(r=>setTimeout(r,5));await b.put('three',bytes(3),8);
    const first=await a.get('one'),second=await b.get('two'),third=await a.get('three');
    await Promise.all([a.put('four',bytes(4),8),b.put('five',bytes(5),8)]);
    const values=await Promise.all(['one','two','three','four','five'].map(k=>a.get(k)));
    return {evicted:first===null,retained:[new Uint8Array(second)[0],new Uint8Array(third)[0]],total:values.reduce((n,x)=>n+(x?.byteLength??0),0),four:values[3]!==null,five:values[4]!==null}
   });
   assert.deepEqual(idb,{evicted:true,retained:[2,3],total:8,four:true,five:true});console.log('CACHE_IDB_ATOMIC',name,'PASS',JSON.stringify(idb));
   const b=await state(page);assert.equal(b.triangles,baseTriangles);assert.equal(b.baseVisible,6);assert.equal(requests.filter(u=>/\/assets\/(mobile|compact)\.glb/.test(u)).length,0);
   assert.deepEqual(await unrelatedSave(true),expectedSave);
   const m=await detail(page,'mobile');assert.equal(m.ok,true);assert.equal(m.source,'network');let s=await state(page);assert.equal(s.detailSlots,1);assert.equal(s.baseVisible,5);assert.equal(s.triangles,baseTriangles-22336+77336);await detail(page,'base');checkBase(await state(page),b);
   behavior='slow';const request=page.waitForRequest(r=>r.url().includes('/compact.glb?'));const delayed=detail(page,'compact');await request;assert.equal((await state(page)).baseVisible,6);await page.locator('#next').tap();assert.equal((await delayed).ok,false);await page.waitForTimeout(900);checkBase(await state(page),b);assert.equal((await state(page)).selected,1);
   behavior='corrupt';const invalid=await detail(page,'compact');assert.equal(invalid.ok,false);assert.match(invalid.reason,/ASSET_HASH/);checkBase(await state(page),b);
   behavior='fail';assert.equal((await detail(page,'compact')).ok,false);checkBase(await state(page),b);
   behavior='normal';const full=await detail(page,'compact');assert.equal(full.ok,true);assert.equal(full.source,'network');s=await state(page);assert.equal(s.triangles,baseTriangles-22336+187336);assert.equal(s.detailSlots,1);assert.equal(s.baseVisible,5);await page.screenshot({path:'cache-proof/'+name+'-detail.png'});
   await detail(page,'base');checkBase(await state(page),b);assert.equal((await detail(page,'compact')).source,'memory');
   await page.evaluate(()=>window.cacheAudit.flush());console.log('CACHE_BEFORE_RELOAD',name,JSON.stringify(await state(page)));
   const compactRequests=()=>requests.filter(u=>u.includes('/compact.glb?')).length;
   const beforeReload=compactRequests();const preIsolation=await checkIsolation();console.log('CACHE_ISOLATION_PRE_RELOAD',name,JSON.stringify(preIsolation));await page.reload();await waitReady(page);assert.deepEqual(await unrelatedSave(false),expectedSave);const reloaded=await detail(page,'compact');console.log('CACHE_RELOAD',name,JSON.stringify(reloaded),JSON.stringify(await state(page)));assert.equal(reloaded.source,'persistent');assert.equal(compactRequests(),beforeReload);
   await detail(page,'base');await page.evaluate(async({name,record})=>{
    const db=await new Promise((resolve,reject)=>{const r=indexedDB.open(name,1);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
    try{await new Promise((resolve,reject)=>{const tx=db.transaction(['bytes','meta'],'readwrite'),url=new URL('./assets/'+record.file,document.baseURI);url.searchParams.set('sha256',record.sha256);tx.objectStore('bytes').put(new ArrayBuffer(record.bytes),url.href);tx.objectStore('meta').put({bytes:record.bytes,time:Date.now()},url.href);tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)})}finally{db.close()}window.cacheAudit.clearMemory()
   },{name:dbName,record:records.find(x=>x.id==='compact')});
   assert.equal((await detail(page,'compact')).source,'network');await page.evaluate(()=>window.cacheAudit.flush());
   await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true})));assert.equal((await state(page)).suspended,true);checkBase(await state(page),b);await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));assert.equal((await state(page)).suspended,false);assert.equal((await detail(page,'mobile')).ok,true);await detail(page,'base');checkBase(await state(page),b);
   const report=await page.evaluate(()=>window.cacheAudit.probe());assert.equal(report.build,'F5.4-R2');assert.equal(report.complete,true,JSON.stringify(report));assert.equal(report.rows[2].source,'memory');assert.equal(report.rows[3].source,'persistent');assert.ok(report.cache.ramBytes<=12*1024*1024);assert.equal(await page.locator('#copy').isEnabled(),true);
   assert.deepEqual(await unrelatedSave(false),expectedSave);const postIsolation=await checkIsolation();console.log('CACHE_ISOLATION',name,'PASS',JSON.stringify({before:preIsolation,after:postIsolation,unrelatedSave:'exact'}));
   await detail(page,'base');checkBase(await state(page),b);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1));assert.ok(requests.every(u=>u.startsWith(origin)||u.startsWith('blob:')||u.startsWith('data:')));assert.deepEqual(errors,[]);
   console.log('CACHE_BROWSER',name,'PASS',JSON.stringify(report));await page.close();
  }finally{await browser.close()}
 }
}finally{await new Promise(r=>server.close(r))}
