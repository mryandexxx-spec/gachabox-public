import {chromium,webkit} from 'playwright';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile,mkdir,writeFile,stat} from 'node:fs/promises';
import {createServer} from 'node:http';
import {join,resolve,sep,extname} from 'node:path';
import {validateManifest,LIMITS,LOCK} from './catalog.mjs';
const root=resolve('series-dist'),assets=join(root,'assets'),manifestPath=join(assets,'manifest.json'),manifest=JSON.parse(await readFile(manifestPath,'utf8'));
validateManifest(manifest);
const negative=[['ASSET_ID',m=>m.assets[1].assetId=m.assets[0].assetId],['ASSET_PATH',m=>m.assets[0].file='../fox.glb'],['IMMUTABLE_ASSET_VERSION',m=>m.assets[0].sha256='0'.repeat(64)],['BOUNDS',m=>m.assets[0].bounds[1][1]=-1],['PIVOT_OR_PHYSICS',m=>m.assets[0].physics={mass:1}],['PROVENANCE',m=>delete m.assets[0].provenance],['GAMEPLAY_FIELD',m=>m.catalog[0].weight=1],['CATALOG_BINDING',m=>m.catalog[0].trialTypeId='bear'],['PACKAGE_ID',m=>m.series.packaging.sameForAllItems=false],['ASSET_ID',m=>m.assets.find(a=>a.assetId==='owl').assetVersion=1],['CATALOG_BINDING',m=>m.catalog.find(c=>c.assetId==='owl').assetVersion=1],['PROVENANCE',m=>m.assets.find(a=>a.assetId==='owl').provenance.recipeBlob='0'.repeat(40)]];
for(const [code,mutate] of negative){const x=structuredClone(manifest);mutate(x);assert.throws(()=>validateManifest(x),e=>e.message===code,code)}
const changed=structuredClone(manifest);changed.catalog[0].displayName='New label';validateManifest(changed);
console.log('SERIES_MANIFEST PASS '+(negative.length+2)+' expected outcomes');
const hash=b=>createHash('sha256').update(b).digest('hex');
for(const a of manifest.assets){
 const b=await readFile(join(assets,a.file));assert.equal(b.length,a.bytes);assert.equal(hash(b),a.sha256);assert.equal(hash(b),LOCK[a.assetId].sha256);assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.readUInt32LE(4),2);assert.equal(b.readUInt32LE(8),b.length);
 const size=b.readUInt32LE(12);assert.equal(b.toString('ascii',16,20),'JSON');const doc=JSON.parse(b.toString('utf8',20,20+size));assert.ok([...(doc.buffers||[]),...(doc.images||[])].every(x=>!Object.hasOwn(x,'uri')));assert.equal(doc.extensionsRequired?.length||0,0);assert.equal(doc.images?.length||0,a.textures);assert.equal(doc.materials.length,a.materials);assert.ok(doc.meshes.every(m=>m.primitives.every(p=>p.attributes.NORMAL!==undefined&&p.attributes.POSITION!==undefined)));assert.equal(doc.meshes.reduce((s,m)=>s+m.primitives.reduce((t,p)=>t+doc.accessors[p.indices].count/3,0),0),a.triangles);
 console.log('SERIES_GLB '+a.assetId+' PASS '+a.sha256);
}
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{const p=new URL(req.url,'http://127.0.0.1').pathname;const f=resolve(root,'.'+(p==='/'?'/index.html':p));if(!f.startsWith(root+sep))throw Error('path');const bytes=await readFile(f);res.writeHead(200,{'Content-Type':mime[extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(bytes)}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;await mkdir(join(assets,'previews'),{recursive:true});await mkdir('series-proof',{recursive:true});
const ready=page=>page.waitForFunction(()=>window.toySeriesAudit?.stats().id==='fox'&&document.querySelector('#status').hidden,null,{timeout:30000});
const launch=(type,name)=>type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});
const show=(page,id)=>page.evaluate(id=>window.toySeriesAudit.show(id),id);
const stats=page=>page.evaluate(()=>window.toySeriesAudit.stats());
const clean=page=>page.evaluate(()=>window.toySeriesAudit.clear());
async function screenshot(page,path){await page.locator('canvas').screenshot({path,timeout:15000})}
try{
 // Static thumbnails are actual small renders of these exact assets, generated before publishing.
 const thumbBrowser=await launch(chromium,'chromium');try{const page=await thumbBrowser.newPage({viewport:{width:192,height:192},deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.goto(origin+'/?capture=1');await ready(page);
  for(const a of [...manifest.assets,{assetId:'packaging',preview:manifest.series.packaging.preview}]){await show(page,a.assetId);const path=join(assets,a.preview.file);await screenshot(page,path);const bytes=await readFile(path);assert.equal(bytes.readUInt32BE(16),192);assert.equal(bytes.readUInt32BE(20),192);Object.assign(a.preview,{status:'ready',sha256:hash(bytes),bytes:bytes.length});}
  assert.deepEqual(errors,[]);await page.close();
 }finally{await thumbBrowser.close()}
 validateManifest(manifest,{requirePreviews:true});await writeFile(manifestPath,JSON.stringify(manifest,null,2)+'\n');
 for(const a of [...manifest.assets,{preview:manifest.series.packaging.preview}]){const bytes=await readFile(join(assets,a.preview.file));assert.equal(hash(bytes),a.preview.sha256);assert.equal(bytes.length,a.preview.bytes);}
 const staticBytes=(await Promise.all(['app.js','style.css','index.html','assets/manifest.json'].map(async p=>(await stat(join(root,p))).size))).reduce((a,b)=>a+b,0);
 const previewBytes=manifest.assets.reduce((n,a)=>n+a.preview.bytes,0),packagePreviewBytes=manifest.series.packaging.preview.bytes;
 const bootWithoutModel=staticBytes+previewBytes,bootWithModel=bootWithoutModel+manifest.assets[0].bytes,modelBytesTotal=manifest.assets.reduce((n,a)=>n+a.bytes,0);
 assert.ok(bootWithoutModel<=LIMITS.bootWithoutModel);assert.ok(bootWithModel<=LIMITS.bootWithModel);console.log('SERIES_PAYLOAD '+JSON.stringify({staticBytes,previewBytes,packagePreviewBytes,bootWithoutModel,bootWithModel,modelBytesTotal}));
 for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
  const browser=await launch(type,name);try{const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});const errors=[],requests=[];page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>requests.push(r.url()));
   await page.goto(origin);await ready(page);await page.waitForFunction(()=>[...document.querySelectorAll('#catalog img')].every(i=>i.complete&&i.naturalWidth===192));assert.equal(await page.locator('[data-toy]').count(),6);
   assert.deepEqual(requests.filter(u=>u.endsWith('.glb')),[origin+'/assets/'+manifest.assets[0].file]);const empty=await clean(page);assert.equal(empty.drawn,0);
   for(const a of manifest.assets){await page.locator('[data-toy="'+a.assetId+'"]').tap();await page.waitForFunction(id=>window.toySeriesAudit.stats().id===id&&document.querySelector('#status').hidden,a.assetId);const s=await stats(page);assert.equal(s.triangles,a.triangles);assert.equal(s.drawn,a.triangles);assert.equal(s.materials,a.materials);assert.ok(Math.abs(s.size[1]-1)<.0002);
    for(const view of ['front','side','back','quarter']){await page.locator('[data-view="'+view+'"]').tap();await page.screenshot({path:'series-proof/'+name+'-'+a.assetId+'-'+view+'.png'});}
    const before=(await stats(page)).camera;const box=await page.locator('canvas').boundingBox();await page.mouse.move(box.x+box.width*.50,box.y+box.height*.52);await page.mouse.down();await page.mouse.move(box.x+box.width*.73,box.y+box.height*.54,{steps:6});await page.mouse.up();assert.notDeepEqual(before,(await stats(page)).camera);
    const preZoom=(await stats(page)).camera;await page.locator('canvas').evaluate(el=>el.dispatchEvent(new WheelEvent('wheel',{deltaY:-120,deltaMode:0,bubbles:true,cancelable:true})));assert.notDeepEqual(preZoom,(await stats(page)).camera);
    const c=await clean(page);assert.equal(c.drawn,0);assert.equal(c.geometries,empty.geometries);assert.equal(c.textures,empty.textures);console.log('SERIES_RENDER '+name+' '+a.assetId+' PASS '+JSON.stringify(s));
   }
   await page.locator('#packaging').tap();await page.waitForFunction(()=>window.toySeriesAudit.stats().id==='packaging');const ps=await stats(page);assert.equal(ps.drawn,12);assert.equal(ps.materials,6);for(const view of ['front','side','back','quarter']){await page.locator('[data-view="'+view+'"]').tap();await page.screenshot({path:'series-proof/'+name+'-packaging-'+view+'.png'});}
   const pempty=await clean(page);assert.equal(pempty.geometries,empty.geometries);assert.equal(pempty.textures,empty.textures);
   await show(page,'fox');const pattern='**/'+manifest.assets.find(a=>a.assetId==='owl').file;await page.route(pattern,r=>r.abort());await assert.rejects(show(page,'owl'));assert.equal((await stats(page)).id,'fox');await page.unroute(pattern);await show(page,'owl');assert.equal((await stats(page)).id,'owl');console.log('SERIES_RETRY '+name+' PASS');
   // Force a delayed request, switch during it, then verify the stale result cannot take over.
   let release,entered;const gate=new Promise(r=>release=r),seen=new Promise(r=>entered=r);await page.route(pattern,async r=>{entered();await gate;await r.continue().catch(()=>{})});await page.evaluate(()=>{window.delayed=window.toySeriesAudit.show('owl')});await Promise.race([seen,new Promise((_,rej)=>setTimeout(()=>rej(Error('no delayed request')),10000))]);try{await show(page,'firefly');}finally{release()}assert.equal(await page.evaluate(()=>window.delayed),null);assert.equal((await stats(page)).id,'firefly');await page.unroute(pattern);const c=await clean(page);assert.equal(c.geometries,empty.geometries);assert.equal(c.textures,empty.textures);
   await show(page,'fox');await page.setViewportSize({width:320,height:568});assert.ok(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#stage').clientHeight>=120));assert.ok(requests.every(u=>u.startsWith(origin)||u.startsWith('blob:')||u.startsWith('data:')));assert.deepEqual(errors,[]);console.log('SERIES_VIEWER '+name+' PASS');await page.close();
  }finally{await browser.close()}
 }
 await writeFile(join(root,'build-meta.json'),JSON.stringify({head:process.env.SERIES_HEAD||'local',stage:'GACHA-04-T2-polish-R2',reviewRevision:2,state:'qualified',staticBytes,previewBytes,packagePreviewBytes,bootWithoutModel,bootWithModel,modelBytesTotal,manifestSha256:hash(await readFile(manifestPath))}));
}finally{await new Promise(r=>server.close(r))}
