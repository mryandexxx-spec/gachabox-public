import {chromium,webkit} from 'playwright';
import assert from 'node:assert/strict';
import {readFile,mkdir} from 'node:fs/promises';
import {createServer} from 'node:http';
import {join,resolve,sep,extname} from 'node:path';
const root=resolve('shelf-dist'),records=JSON.parse(await readFile(join(root,'assets/manifest.json'),'utf8'));
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.glb':'model/gltf-binary'};
const server=createServer(async(req,res)=>{try{const p=new URL(req.url,'http://127.0.0.1').pathname,f=resolve(root,'.'+(p==='/'?'/index.html':p));if(!f.startsWith(root+sep))throw Error('path');const b=await readFile(f);res.writeHead(200,{'Content-Type':mime[extname(f)]||'application/octet-stream'});res.end(b)}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));await mkdir('shelf-proof',{recursive:true});
const counts=Object.fromEntries(records.map(x=>[x.id,x.triangles]));
const check=(s,n,base,mobile,compact)=>{assert.equal(s.count,n);assert.deepEqual(s.visible,{base,mobile,compact});assert.equal(s.triangles,base*counts.base+mobile*counts.mobile+compact*counts.compact);assert.equal(s.drawn,s.triangles);assert.equal(s.heldGeometries,n*3+(s.visible.mobile+s.visible.compact)*4-(s.detailSlots===0?(s.visible.mobile+s.visible.compact)*3:0));assert.equal(s.heldMaterials,s.heldGeometries);assert.ok(s.heldTextures>=n*2);assert.ok(s.cacheBytes<=12*1024*1024)};
try{
 for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
  const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});
  try{
   const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
   const errors=[],requests=[];page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>requests.push(r.url()));
   const origin='http://127.0.0.1:'+server.address().port;await page.goto(origin);
   await page.waitForFunction(()=>window.shelfAudit?.stats().count===6&&!window.shelfAudit.progress().busy,null,{timeout:60000});
   const empty=await page.evaluate(()=>window.shelfAudit.clear());assert.equal(empty.drawn,0);
   // All independent GLTF parses; expected actual drawn triangles and resource identity counts.
   for(const n of [6,12,19]){const s=await page.evaluate(n=>window.shelfAudit.setAll(n),n);check(s,n,n,0,0);console.log('SHELF_BASE',name,n,JSON.stringify(s))}
   assert.equal(requests.filter(u=>/\/assets\/(mobile|compact)\.glb/.test(u)).length,0);
   await page.screenshot({path:'shelf-proof/'+name+'-19-base.png'});
   const b=await page.evaluate(()=>window.shelfAudit.stats());
   const m=await page.evaluate(()=>window.shelfAudit.setDetail('mobile'));check(m,19,18,1,0);assert.equal(m.detailSlots,1);assert.equal(m.heldGeometries,b.heldGeometries+4);
   const c=await page.evaluate(()=>window.shelfAudit.setDetail('compact'));check(c,19,18,0,1);assert.equal(c.detailSlots,1);assert.equal(c.heldGeometries,b.heldGeometries+4);
   const restored=await page.evaluate(()=>window.shelfAudit.setDetail('base'));check(restored,19,19,0,0);assert.equal(restored.rendererGeometries,b.rendererGeometries);assert.equal(restored.rendererTextures,b.rendererTextures);
   const m6=await page.evaluate(()=>window.shelfAudit.setAll(6,'mobile'));check(m6,6,0,6,0);await page.screenshot({path:'shelf-proof/'+name+'-6-mobile.png'});
   const m19=await page.evaluate(()=>window.shelfAudit.setAll(19,'mobile'));check(m19,19,0,19,0);console.log('SHELF_STRESS_RENDER',name,JSON.stringify(m19));
   const clean=await page.evaluate(()=>window.shelfAudit.clear());assert.equal(clean.drawn,0);assert.equal(clean.rendererGeometries,empty.rendererGeometries);assert.equal(clean.rendererTextures,empty.rendererTextures);
   await page.locator('[data-count="6"]').tap();await page.waitForFunction(()=>window.shelfAudit.stats().count===6&&!window.shelfAudit.progress().busy,null,{timeout:60000});
   // Run the same batch engine with shortened samples for functional qualification, not a hardware performance claim.
   const pending=page.evaluate(()=>window.shelfAudit.benchBatch(false,2200));
   await page.waitForFunction(()=>window.shelfAudit.progress().measuring,null,{timeout:60000});
   await page.evaluate(()=>{document.querySelector('#stage').style.marginBottom='12px'});
   await page.waitForFunction(()=>window.shelfAudit.progress().session?.resizeEvents>0,null,{timeout:10000});
   await page.evaluate(()=>{document.querySelector('#stage').style.marginBottom='0px'});
   const report=await pending;
   assert.equal(report.build,'F5.3-R1');assert.equal(report.complete,true,JSON.stringify(report));assert.equal(report.results.length,6);assert.ok(report.resizeEvents>0);
   assert.deepEqual(report.results.map(x=>x.id),['6-base','12-base','19-base','19-one-mobile','19-one-compact','6-mobile']);
   for(const row of report.results){assert.equal(row.invalid,false);assert.deepEqual(row.viewport,report.fixedViewport);assert.equal(row.drawn,row.triangles);assert.ok(row.frames>1&&Number.isFinite(row.fps)&&row.fps>0)}
   assert.deepEqual(report.loadProbes.map(x=>[x.mode,x.phase,x.source]),[['mobile','no-store','http-no-store'],['compact','no-store','http-no-store'],['compact','memory-repeat','memory']]);
   assert.equal(await page.locator('#copy').isEnabled(),true);assert.ok(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1));
   assert.ok(requests.every(u=>u.startsWith(origin)||u.startsWith('blob:')||u.startsWith('data:')));assert.deepEqual(errors,[]);
   console.log('SHELF_BATCH',name,'PASS',JSON.stringify(report));await page.close();
  }finally{await browser.close()}
 }
}finally{await new Promise(r=>server.close(r))}
