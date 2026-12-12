import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import {GLADE,DECOR,locationOf,roomProjection,worldPose} from '../core/placement.mjs';
const root=resolve('room-r3-dist'),test=resolve('room-r3-test-dist'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{const path=new URL(req.url,'http://127.0.0.1').pathname,testing=path.startsWith('/__test/'),base=testing?test:root,rel=testing?path.slice(8):path.slice(1),p=resolve(base,rel.endsWith('/')||!rel?rel+'index.html':rel);if(!p.startsWith(base+sep))throw Error('path');const bytes=await readFile(p);res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(bytes);}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;await mkdir('room-r3-proof',{recursive:true});
const harness=async ctx=>{const p=await ctx.newPage();await p.goto(origin+'/__test/harness.html');await p.waitForFunction(()=>!!window.testRoom?.openR3Store);return p;};
const call=(p,method,...args)=>p.evaluate(({method,args})=>window.testRoom[method](...args),{method,args});
const storeCall=(p,method,...args)=>p.evaluate(({method,args})=>window.store[method](...args),{method,args});
const open=async(p,o)=>p.evaluate(async o=>{window.store=await testRoom.openR3Store(o);},o);
const place=(instanceId,supportId,x=0,z=.1,yaw=0)=>({type:'place',instanceId,supportId,x,z,yaw});
const near=(x,y,tol=1e-6)=>assert.ok(Math.abs(x-y)<=tol,x+' != '+y);
function checkVisible(s){
 const poses=s.layout.placements.filter(p=>(p.supportId===GLADE.id)===(s.zone==='glade'));
 assert.deepEqual([...s.visual.rootIds].sort(),poses.map(p=>p.instanceId).sort());
 for(const p of poses){const v=s.visual.poses.find(x=>x.id===p.instanceId),e=worldPose(s.layout,p);for(const k of ['x','y','z','yaw'])near(v[k],e[k]);}
}
async function storage(browser,name){
 const ctx=await browser.newContext(),a=await harness(ctx),b=await harness(ctx);
 try{
  const emptyOptions={databaseName:'r3-empty-layout',ownershipDatabaseName:'r3-empty-source'};await open(a,emptyOptions);
  let e=await storeCall(a,'getState');assert.equal(e.layout.source,null);e=await storeCall(a,'commit',{type:'glade-style',key:'light',value:'twilight'},e.layout.revision,null);
  assert.deepEqual(await call(a,'proveAbsent','r3-empty-source'),{projected:{source:null,items:[]},oldVersion:0});
  await call(a,'seed',{databaseName:'r3-empty-source',sessionId:'forest-r3-bind'});
  const bound=await storeCall(a,'getState');assert.equal(bound.layout.source.sessionId,'forest-r3-bind');assert.equal(bound.layout.revision,e.layout.revision+1);assert.deepEqual(bound.layout.decor,e.layout.decor);assert.deepEqual(bound.layout.gladeStyle,e.layout.gladeStyle);await storeCall(a,'close');
  const source=await call(a,'seed',{databaseName:'r3-source',sessionId:'forest-r3-storage'}),options={databaseName:'r3-layout',ownershipDatabaseName:'r3-source'},old=await call(a,'legacyLayout',options),r2=await call(a,'snapshotR2',options);
  await Promise.all([open(a,options),open(b,options)]);
  const both=await Promise.all([storeCall(a,'getState'),storeCall(b,'getState')]);assert.deepEqual(both[0],both[1]);let s=both[0],id=s.layout.source.sessionId,instance=s.owned.items[0].instanceId,rev=s.layout.revision;
  assert.deepEqual(roomProjection(s.layout),r2.state.layout);
  const changes=await Promise.allSettled([storeCall(a,'commit',place(instance,GLADE.id),rev,id),storeCall(b,'commit',place(instance,'gallery-shelf-2',0,0),rev,id)]);
  assert.equal(changes.filter(x=>x.status==='fulfilled').length,1);assert.ok(changes.some(x=>x.status==='rejected'&&String(x.reason).includes('STALE_LAYOUT')));
  s=await storeCall(a,'getState');assert.equal(s.layout.revision,rev+1);assert.equal(s.layout.placements.length,1);
  if(locationOf(s.layout,instance)!=='glade')s=await storeCall(a,'commit',place(instance,GLADE.id),s.layout.revision,id);
  const saved=await storeCall(a,'exportLayout');await assert.rejects(storeCall(a,'commit',place(instance,GLADE.id,.9,0),s.layout.revision,id),/OUTSIDE_GLADE/);assert.equal(await storeCall(a,'exportLayout'),saved);
  const aborted=await a.evaluate(async({rev,id})=>{const orig=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(...args){const r=orig.apply(this,args);if(this.name==='layouts')r.addEventListener('success',()=>this.transaction.abort(),{once:true});return r;};try{await window.store.commit({type:'glade-style',key:'light',value:'golden'},rev,id);return false;}catch{return true;}finally{IDBObjectStore.prototype.put=orig;}},{rev:s.layout.revision,id});
  assert.equal(aborted,true);assert.equal(await storeCall(a,'exportLayout'),saved);
  assert.equal((await call(a,'snapshotR2',options)).json,r2.json);assert.equal(await call(a,'rawLegacy',options),old);assert.equal(await call(a,'rawSource','r3-source'),source);
  await assert.rejects(storeCall(a,'restoreEmpty',r2.json),/INVALID_LAYOUT/);
  const restored=await a.evaluate(async json=>{const r=await testRoom.openR3Store({databaseName:'r3-restore',ownershipDatabaseName:'r3-source'});try{const state=await r.restoreEmpty(json);await r.restoreEmpty(json);return {state,json:await r.exportLayout()};}finally{r.close();}},saved);assert.deepEqual(restored.state,s);assert.equal(restored.json,saved);
  await storeCall(a,'close');await a.reload();await a.waitForFunction(()=>!!window.testRoom?.openR3Store);await open(a,options);assert.equal(await storeCall(a,'exportLayout'),saved);
  await call(a,'deleteDB','r3-source');await assert.rejects(storeCall(a,'getState'),/SOURCE_MISSING/);assert.equal(await storeCall(a,'exportRecovery'),saved);await storeCall(a,'close');await storeCall(b,'close');
  console.log('R3_STORAGE '+name+' PASS actual acquisition, R1/R2 preserved, concurrent snapshot, transfer conflict/abort, export/restore, recovery');
 }finally{await ctx.close();}
}
async function visual(browser,name){
 const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true,acceptDownloads:true});const page=await ctx.newPage(),errors=[],requests=[];page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>requests.push(r.url()));
 const state=()=>page.evaluate(()=>galleryState()),wait=fn=>page.waitForFunction(fn,null,{timeout:30000}),ready=async()=>{await wait(()=>['true','error'].includes(document.body.dataset.ready));assert.equal(await page.locator('body').getAttribute('data-ready'),'true');};
 const fits=()=>page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('.panel').getBoundingClientRect().bottom<=innerHeight+1&&document.querySelector('#stage').clientHeight>=110);
 const proof=s=>page.screenshot({path:'room-r3-proof/'+name+'-'+s+'.png'}),slider=(id,v)=>page.locator(id).evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}));},v);
 const settled=()=>wait(()=>!galleryState().busy&&!galleryState().visual.settling&&galleryState().visual.pending===0);
 try{
  const h=await harness(ctx),source=await call(h,'seed'),old=await call(h,'legacyLayout'),r2=await call(h,'snapshotR2');await page.bringToFront();await page.goto(origin);await ready();await settled();
  let s=await state();assert.equal(s.layout.schema,3);assert.equal(s.zone,'room');assert.deepEqual(roomProjection(s.layout),r2.state.layout);assert.equal(s.owned.items.length,7);assert.equal(s.visual.errors,0);checkVisible(s);assert.ok(await fits());await proof('blue-room');
  const initial=structuredClone(s.layout),fox=s.owned.items[0].instanceId;await page.locator('#glade').tap();await settled();s=await state();assert.equal(s.zone,'glade');assert.equal(s.visual.rootIds.length,0);assert.deepEqual(s.layout,initial);
  const g=s.gladeBounds;near(g.width,GLADE.width);near(g.depth,GLADE.depth);near(g.top,GLADE.y);assert.equal(g.intrusions,0);
  for(const a of g.decor){const d=DECOR.find(x=>x.id===a.id);assert.ok(d);assert.ok(a.min[0]>=-d.width/2-1e-6&&a.max[0]<=d.width/2+1e-6&&a.min[2]>=-d.depth/2-1e-6&&a.max[2]<=d.depth/2+1e-6&&a.min[1]>=-1e-6&&a.max[1]<=d.height+1e-6,JSON.stringify(a));}
  await proof('empty-glade');assert.ok(!requests.some(u=>u.includes('moon-deer')));
  await page.locator('#arrange').tap();await page.locator('#instance').selectOption(fox);await settled();s=await state();assert.equal(s.draft.supportId,GLADE.id);assert.equal(s.verdict.valid,true);assert.deepEqual(s.layout,initial);
  const start=await page.evaluate(()=>galleryScreenPoint(galleryState().draft)),end=await page.evaluate(()=>galleryScreenPoint({...galleryState().draft,x:.24,z:.14}));
  if(name==='chromium'){const cdp=await ctx.newCDPSession(page);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[start]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[end]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();}
  else{await page.mouse.move(start.x,start.y);await page.mouse.down();await page.mouse.move(end.x,end.y,{steps:5});await page.mouse.up();}
  s=await state();near(s.draft.x,.24,.05);near(s.draft.z,.14,.05);assert.equal(s.verdict.valid,true);assert.deepEqual(s.layout,initial);
  await page.locator('#confirm').tap();await wait(()=>!galleryState().busy&&galleryState().draft===null);await settled();s=await state();assert.equal(locationOf(s.layout,fox),'glade');assert.equal(s.layout.placements.length,1);checkVisible(s);
  await page.locator('#editor-done').tap();await page.locator('#home').tap();await settled();assert.equal((await state()).visual.rootIds.length,0);await page.locator('#glade').tap();await settled();checkVisible(await state());
  const beforeDecor=structuredClone((await state()).layout);await page.locator('#furniture').tap();await page.locator('#furniture-select').selectOption('log');await settled();await slider('#floor-x',.9);assert.equal((await state()).furnitureVerdict.valid,false);assert.equal(await page.locator('#furniture-confirm').isDisabled(),true);await page.locator('#furniture-cancel').tap();assert.deepEqual((await state()).layout,beforeDecor);
  await page.locator('#furniture-select').selectOption('log');await slider('#floor-z',.42);await page.locator('#furniture-rotate').tap();assert.equal((await state()).furnitureVerdict.valid,true);await page.locator('#furniture-confirm').tap();await wait(()=>!galleryState().busy&&galleryState().furnitureDraft===null);s=await state();near(s.layout.decor.find(p=>p.id==='log').z,.42);near(s.visual.decor.find(p=>p.id==='log').z,.42);assert.deepEqual(s.layout.placements,beforeDecor.placements);await page.locator('#furniture-done').tap();
  await page.locator('#arrange').tap();await page.locator('#auto').tap();await wait(()=>!galleryState().busy&&galleryState().layout.placements.length>1);await settled();s=await state();checkVisible(s);assert.equal(new Set(s.layout.placements.map(p=>p.instanceId)).size,s.layout.placements.length);await page.locator('#editor-done').tap();await settled();await proof('filled-glade');
  await page.locator('#album').tap();assert.equal(await page.locator('#cards .locked').count(),1);assert.ok(!(await page.locator('#cards').innerText()).includes('Лунный олень'));assert.ok((await page.locator('#cards').innerText()).includes('В диораме'));await page.locator('#album-close').tap();await wait(()=>!document.querySelector('#album-sheet').open);assert.equal(page.url(),origin+'/');
  await page.locator('#album').tap();await page.locator('[data-inspect="'+fox+'"]').tap();await wait(()=>galleryState().mode==='inspect');await settled();await proof('inspect');await page.locator('#inspect-back').tap();await settled();assert.equal((await state()).zone,'glade');
  const all=structuredClone((await state()).layout);await page.locator('#home').tap();await settled();await page.locator('#arrange').tap();await page.locator('#instance').selectOption(fox);await settled();assert.equal((await state()).verdict.valid,true);await page.locator('#confirm').tap();await wait(()=>!galleryState().busy&&galleryState().draft===null);await settled();s=await state();assert.equal(locationOf(s.layout,fox),'room');assert.equal(s.layout.placements.length,all.placements.length);checkVisible(s);await page.locator('#editor-done').tap();await page.locator('#glade').tap();await settled();checkVisible(await state());
  const beforeStyle=structuredClone((await state()).layout);await page.locator('#style').tap();await page.locator('#glade-light').selectOption('twilight');await wait(()=>!galleryState().busy&&galleryState().layout.gladeStyle.light==='twilight');await page.locator('#glade-background').selectOption('night');await wait(()=>!galleryState().busy&&galleryState().layout.gladeStyle.background==='night');await page.locator('#style-close').tap();await wait(()=>!document.querySelector('#style-sheet').open);assert.equal(page.url(),origin+'/');s=await state();assert.deepEqual(s.layout.placements,beforeStyle.placements);assert.deepEqual(s.layout.decor,beforeStyle.decor);await proof('twilight');
  await page.locator('#photo').tap();await settled();await page.locator('#photo-frame').tap();await settled();s=await state();assert.equal(s.mode,'photo');assert.ok(await fits());const size=s.visual.buffer;
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#photo-save').tap()]);const bytes=await readFile(await download.path());assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],size);assert.ok(bytes.length>10000);const colors=await page.evaluate(async b=>{const i=new Image();i.src='data:image/png;base64,'+b;await i.decode();const c=document.createElement('canvas');c.width=32;c.height=32;const x=c.getContext('2d');x.drawImage(i,0,0,32,32);const a=x.getImageData(0,0,32,32).data,set=new Set();for(let j=0;j<a.length;j+=4)set.add([a[j],a[j+1],a[j+2]].join(','));return set.size;},bytes.toString('base64'));assert.ok(colors>40,'nonblank actual rendered PNG');await proof('photo-mode');await page.locator('#photo-back').tap();
  const saved=structuredClone((await state()).layout);await page.reload();await ready();await settled();assert.deepEqual((await state()).layout,saved);await page.locator('#glade').tap();await settled();checkVisible(await state());assert.equal((await call(h,'snapshotR2')).json,r2.json);assert.equal(await call(h,'rawSource'),source);assert.equal(await call(h,'rawLegacy'),old);
  await page.setViewportSize({width:320,height:568});await settled();assert.ok(await fits());await page.locator('#photo').tap();await settled();assert.ok(await fits());await page.locator('#photo-back').tap();
  assert.ok(!requests.some(u=>u.includes('moon-deer')));assert.ok(requests.every(u=>u.startsWith(origin)||u.startsWith('blob:')||u.startsWith('data:')));assert.deepEqual(errors,[]);
  console.log('R3_VISUAL '+name+' PASS '+JSON.stringify({support:g,placements:saved.placements.length,photoBytes:bytes.length,photoSize:size,colors,resources:(await state()).visual}));await h.close();
 }catch(e){console.log('R3_FAILURE '+name+' '+JSON.stringify({error:String(e),state:await state().catch(()=>null),errors}));await proof('failure').catch(()=>{});throw e;}finally{await ctx.close();}
}
try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});try{await storage(browser,name);await visual(browser,name);}finally{await browser.close();}}}finally{await new Promise(r=>server.close(r));}
