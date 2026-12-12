import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import {GEOMETRY,FURNITURE,worldPose} from '../core/placement.mjs';
const root=resolve('room-r2-dist'),testRoot=resolve('room-r2-test-dist'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{
 const path=new URL(req.url,'http://127.0.0.1').pathname,testing=path.startsWith('/__test/'),base=testing?testRoot:root,rel=testing?path.slice('/__test/'.length):path.slice(1),p=resolve(base,rel||'index.html');
 if(!p.startsWith(base+sep))throw Error('path');const bytes=await readFile(p);res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(bytes);
}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;await mkdir('room-r2-proof',{recursive:true});
const harness=async ctx=>{const p=await ctx.newPage();await p.goto(origin+'/__test/harness.html');await p.waitForFunction(()=>!!window.testRoom);return p;};
const call=(p,method,...args)=>p.evaluate(({method,args})=>window.testRoom[method](...args),{method,args});
const storeCall=(p,method,...args)=>p.evaluate(({method,args})=>window.store[method](...args),{method,args});
const near=(x,y,tol=1e-6)=>assert.ok(Math.abs(x-y)<=tol,x+' != '+y);
function checkVisualPose(s,layout=s.layout){
 for(const p of layout.placements){const expected=worldPose(layout,p),v=s.visual.poses.find(x=>x.id===p.instanceId);assert.ok(v,'missing actual root '+p.instanceId);for(const k of ['x','y','z','yaw'])near(v[k],expected[k]);}
 for(const p of layout.furniture){const v=s.visual.furniture.find(x=>x.id===p.id);assert.ok(v);for(const k of ['x','z','yaw'])near(v[k],p[k]);}
}
async function storage(browser,name){
 const ctx=await browser.newContext(),a=await harness(ctx),b=await harness(ctx);try{
 const missing=await call(a,'proveAbsent','r2-absent');assert.deepEqual(missing,{projected:{source:null,items:[]},oldVersion:0});
 await a.evaluate(async()=>{window.store=await testRoom.openRoomStore({databaseName:'r2-empty-layout',ownershipDatabaseName:'r2-absent'});});
 let empty=await storeCall(a,'getState');assert.equal(empty.layout.source,null);assert.equal(empty.owned.items.length,0);
 empty=await storeCall(a,'commit',{type:'style',key:'walls',value:'lavender'},empty.layout.revision,null);
 empty=await storeCall(a,'commit',{type:'furniture',id:'pedestal',x:0,z:1.10,yaw:.2},empty.layout.revision,null);assert.equal(empty.layout.style.walls,'lavender');
 assert.deepEqual(await call(a,'proveAbsent','r2-absent'),{projected:{source:null,items:[]},oldVersion:0});
 await call(a,'seed',{databaseName:'r2-absent',sessionId:'forest-bind-test'});const bound=await storeCall(a,'getState');assert.equal(bound.layout.source.sessionId,'forest-bind-test');assert.equal(bound.layout.revision,empty.layout.revision+1);assert.deepEqual(bound.layout.furniture,empty.layout.furniture);assert.deepEqual(bound.layout.style,empty.layout.style);assert.equal(bound.layout.placements.length,0);await storeCall(a,'close');
 const source=await call(a,'seed',{databaseName:'r2-source',sessionId:'forest-r2-storage'}),options={databaseName:'r2-layout',ownershipDatabaseName:'r2-source'},old=await call(a,'legacyLayout',options);
 for(const p of [a,b])await p.evaluate(async o=>{window.store=await testRoom.openRoomStore(o);},options);
 const both=await Promise.all([storeCall(a,'getState'),storeCall(b,'getState')]);assert.deepEqual(both[0],both[1]);let s=both[0],id=s.layout.source.sessionId;assert.equal(s.layout.schema,2);assert.deepEqual(s.layout.placements,JSON.parse(old).placements);assert.equal(s.owned.items.length,7);
 const initial=s.layout,rev=initial.revision;
 const settled=await Promise.allSettled([storeCall(a,'commit',{type:'furniture',id:'cabinet',x:0,z:-.52,yaw:.12},rev,id),storeCall(b,'commit',{type:'style',key:'light',value:'warm'},rev,id)]);
 assert.equal(settled.filter(x=>x.status==='fulfilled').length,1);assert.ok(settled.some(x=>x.status==='rejected'&&String(x.reason).includes('STALE_LAYOUT')));
 s=await storeCall(a,'getState');assert.equal(s.layout.revision,rev+1);assert.deepEqual(s.layout.placements,initial.placements);
 const before=await storeCall(a,'exportLayout');await assert.rejects(storeCall(a,'commit',{type:'furniture',id:'cabinet',x:1.27,z:-.82,yaw:0},s.layout.revision,id),/FLOOR_BOUNDARY|FURNITURE_OVERLAP/);assert.equal(await storeCall(a,'exportLayout'),before);
 const aborted=await a.evaluate(async({rev,id})=>{const orig=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(...args){const r=orig.apply(this,args);if(this.name==='layouts')r.addEventListener('success',()=>this.transaction.abort(),{once:true});return r;};try{await window.store.commit({type:'style',key:'floor',value:'walnut'},rev,id);return false;}catch{return true;}finally{IDBObjectStore.prototype.put=orig;}},{rev:s.layout.revision,id});
 assert.equal(aborted,true);assert.equal(await storeCall(a,'exportLayout'),before);
 const next=await storeCall(a,'commit',{type:'auto'},s.layout.revision,id);assert.equal(next.layout.placements.length,7);assert.equal(await call(a,'rawLegacy',options),old);assert.equal(await call(a,'rawSource','r2-source'),source);
 const saved=await storeCall(a,'exportLayout');await assert.rejects(storeCall(a,'restoreEmpty',old),/RESTORE_REQUIRES_EMPTY_DB/);assert.equal(await storeCall(a,'exportLayout'),saved);
 const restored=await a.evaluate(async json=>{const r=await testRoom.openRoomStore({databaseName:'r2-restore',ownershipDatabaseName:'r2-source'});try{const s=await r.restoreEmpty(json);await r.restoreEmpty(json);return {s,json:await r.exportLayout()};}finally{r.close();}},saved);assert.deepEqual(restored.s,next);assert.equal(restored.json,saved);
 await storeCall(a,'close');await a.reload();await a.waitForFunction(()=>!!window.testRoom);await a.evaluate(async o=>{window.store=await testRoom.openRoomStore(o);},options);assert.equal(await storeCall(a,'exportLayout'),saved);
 await call(a,'deleteDB','r2-source');await assert.rejects(storeCall(a,'getState'),/SOURCE_MISSING/);assert.equal(await storeCall(a,'exportRecovery'),saved);await storeCall(a,'close');await storeCall(b,'close');
 console.log('R2_STORAGE '+name+' PASS (empty, first source bind, concurrent migration, preserved R1 and ownership, revision conflict, abort, export/restore, recovery)');
 }finally{await ctx.close();}
}
async function visual(browser,name){
 const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true,acceptDownloads:true});const page=await ctx.newPage(),errors=[],requests=[];page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>requests.push(r.url()));
 await page.addInitScript(()=>{window.roomInputTrace=[];for(const type of ['pointerdown','pointerup','pointercancel','lostpointercapture','click'])document.addEventListener(type,e=>{const target=e.target;window.roomInputTrace.push({type,id:target?.id||target?.tagName,pointer:e.pointerId??null,pointerType:e.pointerType??'',detail:e.detail??null});if(window.roomInputTrace.length>80)window.roomInputTrace.shift();},true);});
 const state=()=>page.evaluate(()=>window.galleryState());
 const ready=async()=>{await page.waitForFunction(()=>['true','error'].includes(document.body.dataset.ready),null,{timeout:30000});assert.equal(await page.locator('body').getAttribute('data-ready'),'true',await page.locator('#error').textContent());};
 const wait=fn=>page.waitForFunction(fn,null,{timeout:20000}),models=()=>requests.filter(u=>u.endsWith('.glb'));
 const fits=()=>page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('.panel').getBoundingClientRect().bottom<=innerHeight+1&&document.querySelector('#stage').clientHeight>=110);
 const proof=(suffix)=>page.screenshot({path:'room-r2-proof/'+name+'-'+suffix+'.png'});
 const slider=(id,v)=>page.locator(id).evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}));},v);
 const setStyle=async(key,value)=>{await page.locator('#style-'+key).selectOption(value);await page.waitForFunction(({key,value})=>!galleryState().busy&&galleryState().layout.style[key]===value,{key,value});};
 try{
 const h=await harness(ctx),source=await call(h,'seed'),old=await call(h,'legacyLayout');
 await page.goto(origin);await ready();await wait(()=>galleryState().visual.pending===0&&galleryState().visual.rootIds.length===1);
 let s=await state();assert.equal(s.layout.schema,2);assert.equal(s.owned.items.length,7);assert.deepEqual(s.layout.placements,JSON.parse(old).placements);assert.equal(s.layout.furniture.length,6);assert.ok(await fits());checkVisualPose(s);
 for(const g of s.supports){const e=GEOMETRY.supports.find(x=>x.id===g.id);near(g.width,e.width);near(g.depth,e.depth);near(g.top,e.y);assert.equal(g.intrusions,0);}
 for(const g of s.furnitureBounds){const f=FURNITURE.find(x=>x.id===g.id);assert.ok(g.min[0]>=-f.width/2-1e-6&&g.max[0]<=f.width/2+1e-6&&g.min[2]>=-f.depth/2-1e-6&&g.max[2]<=f.depth/2+1e-6&&g.min[1]>=-1e-6&&g.max[1]<=f.height+1e-6,JSON.stringify(g));}
 assert.ok(!requests.some(u=>u.includes('moon-deer')));await proof('gallery');
 const baseline=structuredClone(s.layout),fox=s.owned.items[0].instanceId,cdp=name==='chromium'?await page.context().newCDPSession(page):null;
 await page.locator('#furniture').tap();await page.locator('#furniture-select').selectOption('cabinet');await wait(()=>!galleryState().visual.settling);
 const start=await page.evaluate(()=>galleryScreenPoint(galleryState().furnitureDraft)),end=await page.evaluate(()=>galleryScreenPoint({...galleryState().furnitureDraft,x:0,z:-.52}));
 if(cdp){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[start]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[end]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 else{await page.mouse.move(start.x,start.y);await page.mouse.down();await page.mouse.move(end.x,end.y,{steps:5});await page.mouse.up();}
 s=await state();near(s.furnitureDraft.z,-.52,.04);near(s.furnitureDraft.x,0,.04);assert.equal(s.furnitureVerdict.valid,true);assert.deepEqual(s.layout,baseline);
 let preview={...s.layout,furniture:s.layout.furniture.map(p=>p.id==='cabinet'?s.furnitureDraft:p)};checkVisualPose(s,preview);await proof('moving');
 await page.locator('#furniture-cancel').tap();await wait(()=>galleryState().furnitureDraft===null);s=await state();assert.deepEqual(s.layout,baseline);checkVisualPose(s);
 await page.locator('#furniture-select').selectOption('cabinet');await slider('#floor-z',-.52);await slider('#floor-x',0);await page.locator('#furniture-rotate').tap();s=await state();near(s.furnitureDraft.yaw,Math.PI/12);assert.equal(s.furnitureVerdict.valid,true,JSON.stringify(s.furnitureDraft));
 await page.locator('#furniture-confirm').tap();await page.waitForFunction(v=>!galleryState().busy&&galleryState().furnitureDraft===null&&galleryState().layout.revision===v,baseline.revision+1);
 s=await state();assert.deepEqual(s.layout.placements,baseline.placements);checkVisualPose(s);const moved=structuredClone(s.layout);
 await page.locator('#furniture-select').selectOption('cabinet');await slider('#floor-x',1.27);await slider('#floor-z',-.82);assert.equal((await state()).furnitureVerdict.valid,false);assert.equal(await page.locator('#furniture-confirm').isDisabled(),true);assert.deepEqual((await state()).layout,moved);await proof('invalid');
 await page.locator('#furniture-cancel').tap();await wait(()=>galleryState().furnitureDraft===null);checkVisualPose(await state());
 await page.locator('#furniture-select').selectOption('pedestal');await slider('#floor-z',1.10);await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));});assert.equal((await state()).furnitureDraft,null);assert.deepEqual((await state()).layout,moved);await page.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));});
 await page.locator('#furniture-done').tap();await wait(()=>galleryState().mode==='browse');assert.equal(await page.locator('#album-sheet').evaluate(e=>e.open),false,'no retargeted compatibility click after furniture mode switch');await page.locator('#arrange').tap();const second=s.owned.items[1].instanceId,third=s.owned.items[2].instanceId;
 await page.locator('#instance').selectOption(second);await page.locator('#support').selectOption('console-top');await slider('#pos-x',0);await slider('#pos-z',0);assert.equal((await state()).verdict.valid,true);await page.locator('#confirm').tap();await wait(()=>!galleryState().busy&&galleryState().layout.placements.length===2);
 await page.locator('#instance').selectOption(third);await page.locator('#support').selectOption('pedestal-top');await slider('#pos-x',0);await slider('#pos-z',0);assert.equal((await state()).verdict.valid,true);await page.locator('#confirm').tap();await wait(()=>!galleryState().busy&&galleryState().layout.placements.length===3);
 await page.locator('#auto').tap();await wait(()=>!galleryState().busy&&galleryState().layout.placements.length===7&&galleryState().visual.pending===0&&galleryState().visual.rootIds.length===7);
 s=await state();assert.equal(s.album.displayed,7);checkVisualPose(s);assert.deepEqual(s.layout.placements[0],baseline.placements[0]);await page.locator('#editor-done').tap();await wait(()=>!galleryState().visual.settling);await proof('composed');
 await page.locator('#style').tap();const beforeStyle=structuredClone(s.layout);await setStyle('walls','lavender');await setStyle('floor','walnut');await setStyle('display','plum');await setStyle('light','evening');await page.locator('#style-close').tap();
 s=await state();assert.deepEqual(s.layout.furniture,beforeStyle.furniture);assert.deepEqual(s.layout.placements,beforeStyle.placements);assert.deepEqual(s.visual.style,s.layout.style);await proof('evening');const saved=structuredClone(s.layout);
 await page.reload();await ready();await wait(()=>galleryState().visual.pending===0&&galleryState().visual.rootIds.length===7);assert.deepEqual((await state()).layout,saved);checkVisualPose(await state());
 assert.equal(await call(h,'rawSource'),source);assert.equal(await call(h,'rawLegacy'),old);
 await page.locator('#album').tap();assert.equal(await page.locator('#cards .locked').count(),1);assert.ok(!(await page.locator('#cards').innerText()).includes('Лунный олень'));await page.locator('[data-inspect="'+fox+'"]').tap();await wait(()=>galleryState().mode==='inspect'&&!galleryState().visual.settling&&galleryState().visual.pending===0);await proof('inspect');await page.locator('#inspect-back').tap();
 await call(h,'revealSecret');await page.reload();await ready();assert.equal((await state()).album.unique,6);assert.ok(!models().some(u=>u.includes('moon-deer')));
 await page.locator('#album').tap();const deer=(await state()).owned.items.find(i=>i.catalogId==='forest-moon-deer').instanceId;await page.locator('[data-inspect="'+deer+'"]').tap();await wait(()=>galleryState().visual.templates.includes('forest-moon-deer'));await page.locator('#inspect-back').tap();
 await page.locator('#backup').tap();const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#export-layout').tap()]);const bytes=await readFile(await download.path());assert.deepEqual(JSON.parse(bytes.toString()),saved);await page.locator('#import-file').setInputFiles({name:'layout.json',mimeType:'application/json',buffer:bytes});await page.waitForFunction(()=>document.querySelector('#backup-status').textContent.includes('восстановлена'));assert.deepEqual((await state()).layout,saved);await page.locator('#backup-close').tap();
 await page.setViewportSize({width:320,height:568});assert.ok(await fits());await page.locator('#furniture').tap();await page.locator('#furniture-select').selectOption('cabinet');assert.ok(await fits());await page.locator('#furniture-cancel').tap();await page.locator('#furniture-done').tap();
 assert.ok(requests.every(u=>u.startsWith(origin)||u.startsWith('blob:')||u.startsWith('data:')));assert.deepEqual(errors,[]);await cdp?.detach();await h.close();console.log('R2_VISUAL '+name+' PASS '+JSON.stringify({supportFit:s.supports,furnitureBounds:s.furnitureBounds,instances:s.owned.items.length,placed:s.layout.placements.length,triangles:s.visual.triangles,templates:s.visual.templates.length,geometries:s.visual.geometries,textures:s.visual.textures}));
 }catch(e){console.log('R2_VISUAL_FAILURE '+name+' '+JSON.stringify({error:String(e),state:await state().catch(()=>null),inputTrace:await page.evaluate(()=>window.roomInputTrace).catch(()=>[]),errors}));await proof('failure').catch(()=>{});throw e;}finally{await ctx.close();}
}
try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});try{await storage(browser,name);await visual(browser,name);}finally{await browser.close();}}}finally{await new Promise(r=>server.close(r));}
