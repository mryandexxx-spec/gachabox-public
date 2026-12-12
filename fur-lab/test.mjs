import {chromium,webkit} from 'playwright';
import assert from 'node:assert/strict';
import {readFile,mkdir} from 'node:fs/promises';
import {createServer} from 'node:http';
import {join,resolve,sep,extname} from 'node:path';
const root=resolve('fur-dist'),records=JSON.parse(await readFile(join(root,'assets/manifest.json'),'utf8'));
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.glb':'model/gltf-binary'};
const server=createServer(async(req,res)=>{try{const p=new URL(req.url,'http://127.0.0.1').pathname,f=resolve(root,'.'+(p==='/'?'/index.html':p));if(!f.startsWith(root+sep))throw Error('path');const b=await readFile(f);res.writeHead(200,{'Content-Type':mime[extname(f)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));await mkdir('fur-proof',{recursive:true});
try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});try{const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});const errors=[],requests=[];page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>requests.push(r.url()));const origin='http://127.0.0.1:'+server.address().port;await page.goto(origin);await page.waitForFunction(()=>window.furAudit?.stats().id==='mobile',null,{timeout:45000});const clean=await page.evaluate(()=>window.furAudit.clear());assert.equal(clean.drawn,0);let ref;
for(const r of records){const s=await page.evaluate(id=>window.furAudit.show(id),r.id);assert.equal(s.triangles,r.triangles);assert.equal(s.drawn,r.triangles);assert.equal(s.quantized,r.id==='compact'||r.id==='mobile'?1:0);assert.ok(s.originalBounds.flat().every(Number.isFinite));if(r.id==='reference')ref=s.originalBounds;if(r.id==='compact'||r.id==='mobile'){assert.ok(ref);assert.ok(s.originalBounds.flat().every((v,i)=>Math.abs(v-ref.flat()[i])<.025))};await page.screenshot({path:'fur-proof/'+name+'-'+r.id+'.png'});const empty=await page.evaluate(()=>window.furAudit.clear());assert.equal(empty.drawn,0);assert.equal(empty.geometries,clean.geometries);assert.equal(empty.textures,clean.textures);console.log('FUR_RENDER',name,r.id,JSON.stringify(s))}
await page.locator('[data-mode="mobile"]').tap();await page.waitForFunction(()=>window.furAudit.stats().id==='mobile');assert.ok(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1));const probe=await page.evaluate(()=>window.furAudit.benchOne(1100));assert.equal(probe.id,'mobile');assert.ok(probe.frames>0&&Number.isFinite(probe.fps));
// Exercise the actual user button, not just benchOne. Trigger ResizeObserver by changing
// the stage's CSS geometry while measuring. The locked framebuffer must stay identical.
await page.locator('#bench').tap();
await page.waitForFunction(()=>window.furAudit.progress().measuring,null,{timeout:20000});
const fixed=await page.evaluate(()=>window.furAudit.progress().session.viewport);
await page.evaluate(()=>{document.querySelector('#stage').style.marginBottom='18px'});
await page.waitForFunction(()=>window.furAudit.progress().session?.resizeEvents>0,null,{timeout:10000});
assert.deepEqual(await page.evaluate(()=>window.furAudit.stats().viewport),fixed);
await page.evaluate(()=>{document.querySelector('#stage').style.marginBottom='0px'});
await page.waitForFunction(()=>window.furAudit.getReport()!==null&&!window.furAudit.progress().running,null,{timeout:90000});
const report=await page.evaluate(()=>window.furAudit.getReport());
assert.equal(report.schema,2);assert.equal(report.build,'F5.2-R2');assert.equal(report.complete,true);assert.ok(report.resizeEvents>0);
assert.deepEqual(report.fixedViewport,fixed);assert.deepEqual(report.results.map(x=>x.id),['base','reference','compact','mobile']);
for(const row of report.results){assert.equal(row.invalid,false);assert.deepEqual(row.viewport,fixed);assert.ok(row.frames>1&&Number.isFinite(row.fps)&&row.fps>0&&Number.isFinite(row.p95Ms));assert.equal(row.triangles,records.find(x=>x.id===row.id).triangles)}
assert.equal(await page.locator('#copy').isEnabled(),true);
console.log('FUR_BATCH_RESIZE',name,'PASS',JSON.stringify(report));
// A real orientation change must still invalidate the probe.
const pending=page.evaluate(()=>window.furAudit.benchOne(6000));
await page.waitForFunction(()=>window.furAudit.progress().measuring,null,{timeout:20000});
await page.setViewportSize({width:844,height:390});
const aborted=await pending;assert.equal(aborted.invalid,true);assert.equal(aborted.reason,'orientation-changed');console.log('FUR_ORIENTATION_ABORT',name,'PASS',JSON.stringify(aborted));
await page.setViewportSize({width:390,height:844});await page.waitForFunction(()=>!window.furAudit.progress().running);
assert.ok(requests.every(u=>u.startsWith(origin)||u.startsWith('blob:')||u.startsWith('data:')));assert.deepEqual(errors,[]);await page.close();console.log('FUR_VIEWER',name,'PASS')}finally{await browser.close()}}}finally{await new Promise(r=>server.close(r))}
