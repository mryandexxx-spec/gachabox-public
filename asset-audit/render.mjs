// Import selected GLBs with the already locked Three.js. No data leaves this runner.
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import assert from 'node:assert/strict';
const dir=resolve(process.env.RUNNER_TEMP,'toy-audit'),modules=resolve('node_modules');
const html='<!doctype html><meta charset="utf-8"><script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script><canvas id="view"></canvas>';
const server=createServer(async(req,res)=>{
 try{
  const path=new URL(req.url,'http://localhost').pathname;
  if(path==='/'){res.writeHead(200,{'Content-Type':'text/html'});res.end(html);return;}
  const base=path.startsWith('/models/')?dir:modules;
  const file=resolve(base,path.startsWith('/models/')?path.slice(8):'.'+path);
  if(!file.startsWith(base+sep))throw Error('path');
  res.writeHead(200,{'Content-Type':extname(file)==='.glb'?'model/gltf-binary':'text/javascript'});res.end(await readFile(file));
 }catch{res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
 await page.goto('http://127.0.0.1:'+server.address().port);
 const results=await page.evaluate(async()=>{
  const T=await import('three'),{GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');
  const r=new T.WebGLRenderer({canvas:document.querySelector('#view'),antialias:true});
  r.setSize(360,480,false);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,.75,.01,100);
  scene.add(new T.HemisphereLight(0xfff8ef,0xa88e82,2.0));
  const light=new T.DirectionalLight(0xfff2dc,2);light.position.set(2,4,3);scene.add(light);
  const rows=[];
  for(const id of ['bear','puppy','duckling','dino','ginger-cat']){
   const {scene:model}=await new GLTFLoader().loadAsync('/models/'+id+'.glb');
   const box=new T.Box3().setFromObject(model),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());
   if(![...size.toArray(),...center.toArray()].every(Number.isFinite)||size.y<=0)throw Error('invalid bounds '+id);
   let meshes=0;model.traverse(x=>{if(x.isMesh)meshes++;});if(!meshes)throw Error('empty model '+id);
   const max=Math.max(size.x,size.y,size.z);camera.position.copy(center).add(new T.Vector3(max*1.3,max*.9,max*2.7));camera.lookAt(center);
   scene.add(model);r.render(scene,camera);rows.push({id,size:size.toArray(),min:box.min.toArray(),meshes,triangles:r.info.render.triangles});scene.remove(model);
   model.traverse(x=>{if(x.isMesh){x.geometry.dispose();for(const m of Array.isArray(x.material)?x.material:[x.material])m.dispose();}});
  }
  r.dispose();return rows;
 });
 assert.equal(results.length,5);console.log('THREE_IMPORT '+JSON.stringify(results));
}finally{await browser.close();await new Promise(r=>server.close(r));}
