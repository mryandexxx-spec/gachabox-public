import {chromium,webkit} from 'playwright';
import {build} from 'esbuild';
import {createHash} from 'node:crypto';
import {readFile,mkdir,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {createServer} from 'node:http';
import {resolve,join,sep} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('blind-box/assets/toys');
const manifest=JSON.parse(await readFile(join(root,'manifest.json'),'utf8'));
assert.equal(manifest.assets.length,5);assert.equal(manifest.assets.reduce((n,a)=>n+a.bytes,0),1310512);
for(const a of manifest.assets){
 const bytes=await readFile(join(root,a.file));assert.equal(bytes.length,a.bytes);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),a.sha256);
 assert.equal(bytes.toString('ascii',0,4),'glTF');assert.equal(bytes.readUInt32LE(4),2);assert.equal(bytes.readUInt32LE(8),bytes.length);
 const size=bytes.readUInt32LE(12);assert.equal(bytes.toString('ascii',16,20),'JSON');
 const doc=JSON.parse(bytes.toString('utf8',20,20+size));
 assert.ok([...(doc.buffers||[]),...(doc.images||[])].every(x=>!Object.hasOwn(x,'uri')));
 assert.ok((doc.extensionsRequired||[]).every(x=>x==='KHR_mesh_quantization'));
 assert.equal((doc.animations||[]).length,0);
}
const dir=await mkdtemp(join(tmpdir(),'gacha-toy-audit-'));
await build({entryPoints:['blind-box/test/toy-harness.mjs'],bundle:true,format:'esm',target:'safari17',outfile:join(dir,'harness.js')});
const html='<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4e8df}canvas{display:block;width:360px;height:420px}</style><canvas></canvas><script type="module" src="/harness.js"></script>';
const server=createServer(async(req,res)=>{try{
 const path=new URL(req.url,'http://127.0.0.1').pathname;
 if(path==='/'){res.writeHead(200,{'Content-Type':'text/html'});res.end(html);return;}
 if(path==='/harness.js'){res.writeHead(200,{'Content-Type':'text/javascript'});res.end(await readFile(join(dir,'harness.js')));return;}
 const file=resolve(root,path.replace(/^\/assets\/toys\//,''));
 if(!path.startsWith('/assets/toys/')||!file.startsWith(root+sep)||!file.endsWith('.glb'))throw Error('path');
 const bytes=await readFile(file);res.writeHead(200,{'Content-Type':'model/gltf-binary'});res.end(bytes);
 }catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));await mkdir('toy-proof',{recursive:true});
try{
 for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
  const browser=name==='chromium'?await type.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}):await type.launch({headless:true});
  try{
   const page=await browser.newPage({viewport:{width:360,height:420},deviceScaleFactor:1});
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   await page.goto('http://127.0.0.1:'+server.address().port);
   await page.waitForFunction(()=>!!window.toyAudit,null,{timeout:20000});
   const report=[];
   for(const a of manifest.assets){
    const r=await page.evaluate(id=>window.toyAudit.show(id,.38),a.id);
    assert.ok(Math.abs(r.size[1]-1)<.0002,JSON.stringify(r));assert.equal(r.triangles,a.triangles);assert.equal(r.drawnTriangles,a.triangles);
    assert.ok(r.meshes>=a.meshNodes);assert.equal(r.materials,a.materials);
    report.push(r);
    if(name==='chromium'){
     await page.screenshot({path:'toy-proof/'+a.id+'-front.png'});
     await page.evaluate(id=>window.toyAudit.show(id,Math.PI+.38),a.id);
     await page.screenshot({path:'toy-proof/'+a.id+'-back.png'});
    }
    const clean=await page.evaluate(()=>window.toyAudit.clear());assert.equal(clean.triangles,0);assert.equal(clean.geometries,0);
   }
   assert.deepEqual(errors,[]);console.log('TOY_IMPORT '+name+' PASS '+JSON.stringify(report));await page.close();
  }finally{await browser.close();}
 }
}finally{await new Promise(r=>server.close(r));await rm(dir,{recursive:true,force:true});}
