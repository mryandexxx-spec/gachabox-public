import {build} from 'esbuild';
import {mkdir,cp,rm,writeFile,readFile,stat,readdir} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {owl,mushroom} from '../toy-series/recipes-v2.mjs';
import {LOCK,versionOf} from '../toy-series/catalog.mjs';
import {PROFILES} from './physics.mjs';
const dir='forest-claw-dist',hash=b=>createHash('sha256').update(b).digest('hex');
const accepted='e3a0b608f1dc58c6d40d7073a2625a1c4af3e5fb';
const profileHash=hash(await readFile('forest-claw/profiles.json'));assert.equal(profileHash,'8a485240ac2af665226e0bb43fce66247580da73f21318ab4b56166b989c2a9f');
const gitBlob=async path=>{const b=await readFile(path);return createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');};
assert.equal(await gitBlob('src/lab/rig.mjs'),'0e0d1205ad1d1419e3d25c2c3a89eca05e1e3b54');assert.equal(await gitBlob('toy-series/recipes-v2.mjs'),'94db88ad7bd2161f80ad8f23837c96d16006fe14');
await rm(dir,{recursive:true,force:true});await mkdir(dir,{recursive:true});
const bindings=[];
for(const [id,maker] of Object.entries({owl,'mushroom-postman':mushroom})){
 const p=PROFILES[id],a=maker(),b=maker(),lock=LOCK[id];assert.ok(a.glb.equals(b.glb));assert.equal(a.record.id,id);assert.equal(p.assetVersion,versionOf(id));assert.equal(p.catalogId,'forest-'+id);assert.equal(hash(a.glb),p.sha256);for(const [k,v] of Object.entries(lock))assert.equal(a.record[k],v);
 // Verify hull samples are actual vertices of the exact admitted GLB, not
 // invented grip surfaces. GLBs from our generator have identity mesh nodes.
 const jlen=a.glb.readUInt32LE(12),doc=JSON.parse(a.glb.toString('utf8',20,20+jlen)),bin=a.glb.subarray(28+jlen);
 assert.ok(doc.nodes.every(n=>!n.matrix&&!n.translation&&!n.rotation&&!n.scale));const verts=[];
 for(const m of doc.meshes)for(const prim of m.primitives){const acc=doc.accessors[prim.attributes.POSITION],bv=doc.bufferViews[acc.bufferView];assert.equal(acc.type,'VEC3');assert.equal(acc.componentType,5126);const off=(bv.byteOffset||0)+(acc.byteOffset||0),stride=bv.byteStride||12;for(let i=0;i<acc.count;i++)verts.push([0,4,8].map(k=>bin.readFloatLE(off+i*stride+k)));}
 const lo=[0,1,2].map(k=>Math.min(...verts.map(v=>v[k]))),hi=[0,1,2].map(k=>Math.max(...verts.map(v=>v[k])));
 assert.ok(Math.abs((hi[1]-lo[1])-p.heightSource)<1e-6);assert.ok(lo.every((x,k)=>Math.abs((x+hi[k])/2-p.center[k])<1e-6));
 const norm=verts.map(v=>v.map((x,k)=>(x-p.center[k])/p.heightSource));
 assert.ok(p.hulls.length>=2&&p.hulls.length<=3&&p.hulls.flat().length<=180&&p.envelope.length<=160);
 for(const pt of p.hulls.flat())assert.ok(norm.some(v=>v.every((x,k)=>Math.abs(x-pt[k])<=1.1e-6)),'non-source hull point');
 for(const direction of [-2,-1,0,1,2].flatMap(x=>[-2,-1,0,1,2].flatMap(y=>[-2,-1,0,1,2].map(z=>[x,y,z]))).filter(v=>v.some(Boolean))){
  const abs=direction.map(Math.abs).sort((a,b)=>a-b).join(',');if(!['0,0,1','0,1,1','1,1,1','0,1,2','1,1,2'].includes(abs))continue;
  const support=points=>Math.max(...points.map(v=>v.reduce((n,x,k)=>n+x*direction[k],0)));
  assert.ok(support(p.envelope)>=support(norm)-1e-6,'visual envelope support');
 }
 const file='assets/models/'+id+'/v'+p.assetVersion+'.glb';await mkdir(dirname(join(dir,file)),{recursive:true});await writeFile(join(dir,file),a.glb);
 bindings.push({id,catalogId:p.catalogId,version:p.assetVersion,file,sha256:p.sha256,bytes:a.record.bytes,triangles:a.record.triangles,height:p.height,density:p.density,hulls:p.hulls.map(h=>h.length),sourceCenter:p.center,sourceHeight:p.heightSource,receiverEnvelopeVertices:p.envelope.length});console.log('FOREST_CLAW_BIND '+id+' '+p.sha256);
}
for(const [src,dest] of [['forest-claw/index.html','index.html'],['forest-claw/manifest.webmanifest','manifest.webmanifest'],['lab/lab.css','lab.css'],['lab/icon.svg','icon.svg']])await cp(src,join(dir,dest));
await mkdir(join(dir,'licenses'),{recursive:true});for(const name of ['three','@dimforge/rapier3d-compat']){const folder=join('node_modules',name);const names=(await readdir(folder)).filter(n=>/^(licen[cs]e|notice|copying)([._-]|$)/i.test(n));assert.ok(names.some(n=>/^(licen[cs]e|copying)/i.test(n)));for(const n of names)if((await stat(join(folder,n))).isFile())await cp(join(folder,n),join(dir,'licenses',name.replace(/[^a-z0-9.-]/gi,'_')+'-'+n));}
await cp('toy-series/NOTICE.txt',dir+'/licenses/ORIGINAL-ASSETS.txt');
await build({entryPoints:['forest-claw/app.mjs'],bundle:true,format:'esm',target:'safari17',minify:true,legalComments:'linked',outfile:dir+'/app.js'});
await writeFile(dir+'/manifest.json',JSON.stringify({scope:'trial-physical-claw-only',acceptedArtHead:accepted,profileHash,bindings},null,2));
const appBytes=(await stat(dir+'/app.js')).size,modelBytes=bindings.reduce((s,b)=>s+b.bytes,0);assert.ok(appBytes+modelBytes<=8*1024*1024,'initial physical lab cap');
await writeFile(dir+'/build-meta.json',JSON.stringify({head:process.env.FOREST_CLAW_HEAD||'local',stage:'GACHA-04-T3.2',acceptedArtHead:accepted,profileHash,appBytes,modelBytes,manifestSha256:hash(await readFile(dir+'/manifest.json'))}));console.log('FOREST_CLAW_BUILD '+JSON.stringify({appBytes,modelBytes}));
