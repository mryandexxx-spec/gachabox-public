import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import {GEOMETRY} from '../core/placement.mjs';
const root=resolve('room-dist'),testRoot=resolve('room-test-dist'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{
 const path=new URL(req.url,'http://127.0.0.1').pathname,testing=path.startsWith('/__test/'),base=testing?testRoot:root,rel=testing?path.slice('/__test/'.length):path.slice(1),p=resolve(base,rel||'index.html');
 if(!p.startsWith(base+sep))throw Error('path');const bytes=await readFile(p);res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(bytes);
}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;await mkdir('room-proof',{recursive:true});
const harness=async ctx=>{const p=await ctx.newPage();await p.goto(origin+'/__test/harness.html');await p.waitForFunction(()=>!!window.testRoom);return p;};
const call=(p,method,...args)=>p.evaluate(({method,args})=>window.testRoom[method](...args),{method,args});
const storeCall=(p,method,...args)=>p.evaluate(({method,args})=>window.store[method](...args),{method,args});
async function storage(browser,name){
 const ctx=await browser.newContext(),a=await harness(ctx),b=await harness(ctx);try{
  const missing=await call(a,'proveAbsent','room-absent-source-test');assert.deepEqual(missing,{projected:{source:null,items:[]},oldVersion:0});
  const source=await call(a,'seed',{databaseName:'room-source-test',sessionId:'forest-room-storage'});
  const read=await a.evaluate(async()=>{const original=IDBDatabase.prototype.transaction,modes=[];IDBDatabase.prototype.transaction=function(names,mode,...rest){if(this.name==='room-source-test')modes.push(mode);return original.call(this,names,mode,...rest);};const rng=Crypto.prototype.getRandomValues;let draws=0;Crypto.prototype.getRandomValues=function(arr){draws++;return rng.call(this,arr);};try{return {owned:await testRoom.readOwnedCollection({databaseName:'room-source-test'}),modes,draws};}finally{IDBDatabase.prototype.transaction=original;Crypto.prototype.getRandomValues=rng;}});
  assert.equal(read.owned.items.length,7);assert.deepEqual(read.modes,['readonly']);assert.equal(read.draws,0);assert.ok(!JSON.stringify(read.owned).includes('moon-deer'));
  for(const p of [a,b])await p.evaluate(async()=>{window.store=await testRoom.openRoomStore({databaseName:'room-layout-test',ownershipDatabaseName:'room-source-test'});});
  const s=await storeCall(a,'getState');assert.equal(s.layout.revision,0);assert.deepEqual(s.owned,read.owned);const i=s.owned.items;
  const place=(index,x)=>({type:'place',instanceId:i[index].instanceId,supportId:'gallery-shelf-1',x,z:0,yaw:0}),id=s.layout.source.sessionId;
  const results=await Promise.allSettled([storeCall(a,'commit',place(0,-.48),0,id),storeCall(b,'commit',place(1,0),0,id)]);assert.equal(results.filter(x=>x.status==='fulfilled').length,1);assert.ok(results.some(x=>x.status==='rejected'&&String(x.reason).includes('STALE_LAYOUT')));
  let after=await storeCall(a,'getState');assert.equal(after.layout.revision,1);assert.equal(after.layout.placements.length,1);const before=await storeCall(a,'exportLayout');
  const aborted=await a.evaluate(async({command,rev,id})=>{const orig=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(...args){const r=orig.apply(this,args);if(this.name==='layouts')r.addEventListener('success',()=>this.transaction.abort(),{once:true});return r;};try{await window.store.commit(command,rev,id);return false;}catch{return true;}finally{IDBObjectStore.prototype.put=orig;}},{command:{type:'auto'},rev:1,id});
  assert.equal(aborted,true);assert.equal(await storeCall(a,'exportLayout'),before);assert.equal(await storeCall(b,'exportLayout'),before);
  await assert.rejects(storeCall(a,'commit',{...place(2,0),instanceId:'not-owned'},1,id),/UNOWNED_INSTANCE/);
  const filled=await storeCall(b,'commit',{type:'auto'},1,id);assert.equal(filled.layout.placements.length,7);assert.equal(filled.layout.revision,2);const json=await storeCall(a,'exportLayout');
  await assert.rejects(storeCall(a,'restoreEmpty',before),/RESTORE_REQUIRES_EMPTY_DB/);assert.equal(await storeCall(a,'exportLayout'),json);
  const restored=await a.evaluate(async json=>{const r=await testRoom.openRoomStore({databaseName:'room-restore-test',ownershipDatabaseName:'room-source-test'});try{const s=await r.restoreEmpty(json);await r.restoreEmpty(json);return {s,json:await r.exportLayout()};}finally{r.close();}},json);assert.deepEqual(restored.s,filled);assert.equal(restored.json,json);
  await storeCall(a,'close');await a.reload();await a.waitForFunction(()=>!!window.testRoom);await a.evaluate(async()=>{window.store=await testRoom.openRoomStore({databaseName:'room-layout-test',ownershipDatabaseName:'room-source-test'});});assert.equal(await storeCall(a,'exportLayout'),json);
  assert.equal(await call(a,'rawSource','room-source-test'),source,'ownership bytes changed');
  await call(a,'seed',{databaseName:'room-other-source-test',sessionId:'forest-other-storage'});
  const wrong=await a.evaluate(async json=>{const r=await testRoom.openRoomStore({databaseName:'room-other-layout-test',ownershipDatabaseName:'room-other-source-test'});try{await r.restoreEmpty(json);return false;}catch(e){return e.message==='SOURCE_CHANGED';}finally{r.close();}},json);assert.equal(wrong,true);
  await call(a,'deleteDB','room-source-test');await assert.rejects(storeCall(a,'getState'),/SOURCE_MISSING/);assert.equal(await storeCall(a,'exportRecovery'),json);await storeCall(a,'close');await storeCall(b,'close');
  console.log('ROOM_STORAGE '+name+' PASS (missing DB not created, readonly, no RNG, real revealed data, two tabs, abort, reload, restore, source isolation and recovery)');
 }finally{await ctx.close();}
}
async function visual(browser,name){
 const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true,acceptDownloads:true});const page=await ctx.newPage(),errors=[],requests=[];page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>requests.push(r.url()));
 await page.addInitScript(()=>{window.roomInputTrace=[];for(const type of ['pointerdown','pointerup','pointercancel','lostpointercapture','click'])document.addEventListener(type,e=>{const target=e.target;window.roomInputTrace.push({type,id:target?.id||target?.tagName,pointer:e.pointerId??null,pointerType:e.pointerType??'',detail:e.detail??null});if(window.roomInputTrace.length>80)window.roomInputTrace.shift();},true);});
 const state=()=>page.evaluate(()=>window.galleryState());
 const ready=async()=>{await page.waitForFunction(()=>['true','error'].includes(document.body.dataset.ready),null,{timeout:30000});assert.equal(await page.locator('body').getAttribute('data-ready'),'true',await page.locator('#error').textContent());};
 const wait=fn=>page.waitForFunction(fn,null,{timeout:20000});
 const models=()=>requests.filter(u=>u.endsWith('.glb'));
 const fits=()=>page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('.panel').getBoundingClientRect().bottom<=innerHeight+1&&document.querySelector('#stage').clientHeight>=110);
 const proof=(suffix)=>page.screenshot({path:'room-proof/'+name+'-'+suffix+'.png'});
 try{
  await page.goto(origin);await ready();let s=await state();assert.equal(s.owned.items.length,0);assert.equal(s.layout,null);assert.equal(models().length,0);assert.equal(s.album.unique,0);assert.ok(await fits());
  for(const g of s.supports){const expected=GEOMETRY.supports.find(x=>x.id===g.id);assert.ok(expected);assert.ok(Math.abs(g.width-expected.width)<1e-6&&Math.abs(g.depth-expected.depth)<1e-6&&Math.abs(g.top-expected.y)<1e-6);assert.equal(g.intrusions,0);}
  await proof('empty');const h=await harness(ctx);const source=await call(h,'seed');await page.reload();await ready();s=await state();assert.equal(s.owned.items.length,7);assert.equal(s.album.unique,5);assert.equal(s.layout.placements.length,0);assert.equal(models().length,0);
  await page.locator('#album').tap();assert.equal(await page.locator('#cards .locked').count(),1);assert.equal(await page.locator('#cards img').count(),5);assert.ok(!(await page.locator('#cards').innerText()).includes('Лунный олень'));assert.ok(!requests.some(u=>u.includes('moon-deer')));await proof('album');
  const fox=s.owned.items[0].instanceId;await page.route('**/models/fox/v1.glb',r=>r.abort('failed'));await page.locator('[data-place="'+fox+'"]').tap();
  await wait(()=>window.galleryState().visual.errors===1);assert.equal((await state()).layout.placements.length,0);await page.unroute('**/models/fox/v1.glb');await page.locator('#retry').tap();await wait(()=>window.galleryState().visual.pending===0&&window.galleryState().visual.errors===0&&window.galleryState().visual.rootIds.length===1);
  assert.equal((await state()).draft.instanceId,fox);await wait(()=>!window.galleryState().visual.settling);
  const start=await page.evaluate(()=>galleryScreenPoint(galleryState().draft)),end=await page.evaluate(()=>galleryScreenPoint({...galleryState().draft,x:-.30,z:.02}));
  const cdp=name==='chromium'?await page.context().newCDPSession(page):null;
  if(cdp){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[start]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[end]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
  else{await page.mouse.move(start.x,start.y);await page.mouse.down();await page.mouse.move(end.x,end.y,{steps:5});await page.mouse.up();}
  s=await state();assert.ok(Math.abs(s.draft.x+.30)<.04&&Math.abs(s.draft.z-.02)<.04,JSON.stringify(s.draft));assert.equal(s.layout.placements.length,0);assert.equal(s.verdict.valid,true);await proof('draft');
  await page.locator('#cancel').tap();await page.waitForFunction(()=>window.galleryState().draft===null,null,{timeout:2000});assert.equal((await state()).draft,null);assert.equal((await state()).layout.placements.length,0);
  await page.locator('#instance').selectOption(fox);await wait(()=>!window.galleryState().visual.settling);
  const angle0=(await state()).draft.yaw;await page.locator('#rotate').tap();assert.ok(Math.abs((await state()).draft.yaw-angle0-Math.PI/12)<1e-8,'one touch rotates exactly once');await page.locator('#confirm').tap();await wait(()=>!window.galleryState().busy&&window.galleryState().layout.placements.length===1);
  s=await state();const committed=s.layout.placements[0],rev=s.layout.revision,second=s.owned.items[1].instanceId;
  await page.locator('#instance').selectOption(second);await page.locator('#support').selectOption(committed.supportId);
  await page.locator('#pos-x').evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}));},committed.x);
  await page.locator('#pos-z').evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}));},committed.z);
  assert.equal((await state()).verdict.valid,false);assert.equal(await page.locator('#confirm').isDisabled(),true);assert.equal((await state()).layout.revision,rev);await page.locator('#cancel').tap();
  await page.locator('#instance').selectOption(fox);await page.locator('#support').selectOption('gallery-shelf-2');await wait(()=>!window.galleryState().visual.settling);
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));});assert.equal((await state()).draft,null);assert.deepEqual((await state()).layout.placements,[committed]);
  await page.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));});await wait(()=>!window.galleryState().busy);
  await page.locator('#auto').tap();await wait(()=>!window.galleryState().busy&&window.galleryState().layout.placements.length===7&&window.galleryState().visual.pending===0&&window.galleryState().visual.rootIds.length===7);
  s=await state();assert.deepEqual(s.layout.placements[0],committed);assert.equal(s.album.displayed,7);assert.equal(s.visual.templates.length,5);assert.equal(new Set(s.visual.rootIds).size,7);await wait(()=>!window.galleryState().visual.settling);await proof('display');
  await page.locator('#editor-done').tap();await wait(()=>!window.galleryState().visual.settling);await proof('room');
  await page.locator('#album').tap();await page.locator('[data-inspect="'+fox+'"]').tap();await wait(()=>window.galleryState().mode==='inspect'&&!window.galleryState().visual.settling&&window.galleryState().visual.pending===0);
  const camera=(await state()).visual.camera,box=await page.locator('#canvas').boundingBox(),cx=box.x+box.width*.5,cy=box.y+box.height*.52;
  if(cdp){const points=r=>[{x:cx-r,y:cy,id:1},{x:cx+r,y:cy,id:2}];await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points(box.width*.10)});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:points(box.width*.20)});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
  else await page.locator('#canvas').dispatchEvent('wheel',{deltaY:-240,deltaMode:0,bubbles:true,cancelable:true});
  await page.waitForFunction(c=>window.galleryState().visual.camera.some((v,i)=>Math.abs(v-c[i])>.04),camera);await proof('inspect');await page.locator('#inspect-back').tap();
  await page.reload();await ready();await wait(()=>window.galleryState().visual.rootIds.length===7&&window.galleryState().visual.pending===0);assert.deepEqual((await state()).layout,s.layout);assert.equal(await call(h,'rawSource'),source);
  await page.locator('#arrange').tap();await page.locator('#instance').selectOption(fox);await page.locator('#store-toy').tap();await wait(()=>!window.galleryState().busy&&window.galleryState().layout.placements.length===6);assert.equal((await state()).owned.items.length,7);
  await page.locator('#auto').tap();await wait(()=>!window.galleryState().busy&&window.galleryState().layout.placements.length===7);await page.locator('#editor-done').tap();
  await call(h,'revealSecret');await page.reload();await ready();s=await state();assert.equal(s.owned.items.length,8);assert.equal(s.album.unique,6);assert.ok(!models().some(u=>u.includes('moon-deer')));
  await page.locator('#album').tap();const deer=s.owned.items.find(i=>i.catalogId==='forest-moon-deer').instanceId;assert.ok((await page.locator('#cards').innerText()).includes('Лунный олень'));await page.locator('[data-inspect="'+deer+'"]').tap();await wait(()=>window.galleryState().visual.templates.includes('forest-moon-deer')&&!window.galleryState().visual.settling);assert.ok(models().some(u=>u.includes('moon-deer')));await proof('secret');await page.locator('#inspect-back').tap();
  await page.locator('#arrange').tap();await page.locator('#auto').tap();await wait(()=>!window.galleryState().busy&&window.galleryState().layout.placements.length===8&&window.galleryState().visual.pending===0);s=await state();assert.equal(s.album.totalCopies,8);assert.equal(s.album.displayed,8);assert.equal(s.visual.templates.length,6);await page.locator('#editor-done').tap();
  await page.locator('#backup').tap();const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#export-layout').tap()]);const bytes=await readFile(await download.path());assert.deepEqual(JSON.parse(bytes.toString()),s.layout);await page.locator('#import-file').setInputFiles({name:'layout.json',mimeType:'application/json',buffer:bytes});await page.waitForFunction(()=>document.querySelector('#backup-status').textContent.includes('восстановлена'));assert.deepEqual((await state()).layout,s.layout);await page.locator('#backup-close').tap();
  await page.setViewportSize({width:320,height:568});assert.ok(await fits());await page.locator('#arrange').tap();await page.locator('#instance').selectOption(fox);assert.ok(await fits());await page.locator('#cancel').tap();await page.locator('#editor-done').tap();
  assert.ok(requests.every(u=>u.startsWith(origin)||u.startsWith('blob:')||u.startsWith('data:')));assert.deepEqual(errors,[]);await cdp?.detach();await h.close();
  console.log('ROOM_VISUAL '+name+' PASS '+JSON.stringify({supportFit:s.supports,instances:s.owned.items.length,placed:s.layout.placements.length,triangles:s.visual.triangles,templates:s.visual.templates.length,geometries:s.visual.geometries,textures:s.visual.textures,zoom:name==='chromium'?'native CDP pinch':'synthetic wheel'}));
 }catch(e){console.log('ROOM_VISUAL_FAILURE '+name+' '+JSON.stringify({error:String(e),state:await state().catch(()=>null),inputTrace:await page.evaluate(()=>window.roomInputTrace).catch(()=>[]),errors}));await proof('failure').catch(()=>{});throw e;}finally{await ctx.close();}
}
try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});try{await storage(browser,name);await visual(browser,name);}finally{await browser.close();}}}finally{await new Promise(r=>server.close(r));}
