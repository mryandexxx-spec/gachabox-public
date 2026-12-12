import {chromium,webkit} from 'playwright';
import {build} from 'esbuild';
import {createServer} from 'node:http';
import {readFile,mkdir,writeFile,rm} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {resolve,dirname,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
// Exercise the exact already published candidate, not a fresh render build.
const HEAD='8e06a55c26e9a6fda11ff31fd3ab5468d0474477',PAGES='1c3aca2427fdbcaeab9e29149907a61a4e69fc14',TREE='0d4992cc47f0f4a014627624295bf6813dfc1559';
const git=(...args)=>execFileSync('git',args,{maxBuffer:24*1024*1024});
assert.equal(git('rev-parse',HEAD+'^{tree}').toString().trim(),TREE);
const root=resolve('r4-exact-preview'),source=resolve('r4-pinned-source'),test=resolve('r4-test-only'),proof=resolve('r4-proof');
for(const p of [root,source,test,proof]){await rm(p,{recursive:true,force:true});await mkdir(p,{recursive:true});}
const files=git('ls-tree','-r','--name-only',PAGES,'--','room-r3/').toString().trim().split('\n');assert.equal(files.length,20);
for(const p of files){assert.ok(p.startsWith('room-r3/'));const d=resolve(root,p.slice('room-r3/'.length));assert.ok(d.startsWith(root+sep));await mkdir(dirname(d),{recursive:true});await writeFile(d,git('show',PAGES+':'+p));}
const meta=JSON.parse(await readFile(resolve(root,'build-meta.json'),'utf8'));
assert.equal(meta.head,HEAD);assert.equal(meta.geometryVersion,3);assert.equal(meta.stage,'GACHA-05-R3');assert.equal(meta.assetBindings.length,12);
for(const a of meta.assetBindings){const b=await readFile(resolve(root,a.file));assert.equal(b.length,a.bytes);assert.equal(createHash('sha256').update(b).digest('hex'),a.sha256);}
assert.equal((await readFile(resolve(root,'app.js'))).length,meta.appBytes);
// The only rebuilt entry is the already admitted synthetic seed harness, outside the served preview.
const archive=git('archive',HEAD,'room','room-r2','room-r3','forest-box','blind-box','toy-series');
execFileSync('tar',['-xf','-','-C',source],{input:archive});
await build({entryPoints:[resolve(source,'room-r3/test/harness.mjs')],bundle:true,format:'esm',target:'safari17',outfile:resolve(test,'harness.js'),nodePaths:[resolve('node_modules')]});
await writeFile(resolve(test,'harness.html'),'<!doctype html><meta charset="utf-8"><title>R4 test only</title><script type="module" src="harness.js"></script>');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{
 const path=new URL(req.url,'http://127.0.0.1').pathname,testing=path.startsWith('/__test/'),base=testing?test:root,rel=testing?path.slice(8):path.slice(1),p=resolve(base,rel.endsWith('/')||!rel?rel+'index.html':rel);
 if(!p.startsWith(base+sep))throw Error('path');const b=await readFile(p);res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(b);
}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const snapshot=page=>page.evaluate(()=>galleryState());
const ready=async page=>{await page.waitForFunction(()=>['true','error'].includes(document.body.dataset.ready),null,{timeout:30000});assert.equal(await page.locator('body').getAttribute('data-ready'),'true');};
const settled=(page,zone,roots)=>page.waitForFunction(({zone,roots})=>{const s=galleryState();return s.zone===zone&&!s.busy&&!s.stale&&!s.visual.settling&&s.visual.pending===0&&s.visual.errors===0&&s.visual.rootIds.length===roots;},{zone,roots},{timeout:20000});
const decode=(page,buf)=>page.evaluate(async b=>{
 const img=new Image();img.src='data:image/png;base64,'+b;await img.decode();
 const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.drawImage(img,0,0,64,64);const a=x.getImageData(0,0,64,64).data;
 let changed=0;const colors=new Set(),pixels=[];
 // Ignore canvas margins, never count DOM overlays. Default scene background is #dceaf4.
 for(let y=5;y<59;y++)for(let j=3;j<61;j++){const k=(y*64+j)*4,r=a[k],g=a[k+1],b=a[k+2];pixels.push(r,g,b);colors.add((r<<16)|(g<<8)|b);if(Math.max(Math.abs(r-220),Math.abs(g-234),Math.abs(b-244))>12)changed++;}
 return {colors:colors.size,coverage:changed/(54*58),pixels};
},buf.toString('base64'));
const distance=(a,b)=>a.pixels.reduce((n,x,i)=>n+Math.abs(x-b.pixels[i]),0)/a.pixels.length;
const raf=page=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
async function firstPaint(page,name,caseId,previous=null,expected=null){
 const start=Date.now(),samples=[];let consecutive=0,last=null,accepted=null;
 // No app draw/capturePNG calls, input or resize during sampling. Observe
 // actual composited canvas pixels and require two stable nonblank samples.
 for(let n=0;n<12&&Date.now()-start<5500;n++){
  if(n>0)await raf(page);
  const bytes=await page.locator('#canvas').screenshot({timeout:5000}),p=await decode(page,bytes),d=previous?distance(p,previous):null,e=expected?distance(p,expected):null;
  const valid=p.colors>=80&&p.coverage>=.08&&(d===null||d>=6)&&(e===null||e<=8);
  samples.push({ms:Date.now()-start,colors:p.colors,coverage:p.coverage,deltaPrevious:d,deltaExpected:e,valid});
  consecutive=valid&&(last===null||distance(p,last)<=6)?consecutive+1:valid?1:0;last=valid?p:null;
  if(consecutive>=2){accepted={p,bytes};break;}
 }
 console.log('R4_FIRST_PAINT '+JSON.stringify({engine:name,case:caseId,samples}));
 if(!accepted){await page.screenshot({path:resolve(proof,name+'-'+caseId+'-FAIL.png')}).catch(()=>{});throw Error('FIRST_PAINT '+name+' '+caseId);}
 await writeFile(resolve(proof,name+'-'+caseId+'-canvas.png'),accepted.bytes);
 await page.screenshot({path:resolve(proof,name+'-'+caseId+'.png')});
 return accepted.p;
}
async function run(browser,name,seeded){
 const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
 const page=await ctx.newPage(),errors=[],requests=[];page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>requests.push(r.url()));
 const label=seeded?'seeded':'fresh';
 try{
  if(seeded){const h=await ctx.newPage();await h.goto(origin+'/__test/harness.html');await h.waitForFunction(()=>!!window.testRoom?.openR3Store);await h.evaluate(async()=>{await testRoom.seed();await testRoom.legacyLayout();await testRoom.snapshotR2();});await h.close();}
  await page.bringToFront();await page.goto(origin);await ready(page);await settled(page,'room',seeded?1:0);
  const baseline=(await snapshot(page)).layout,room=await firstPaint(page,name,label+'-initial-room');
  assert.ok((await snapshot(page)).visual.triangles>0);
  await page.locator('#glade').tap();await settled(page,'glade',0);const glade=await firstPaint(page,name,label+'-empty-glade',room);
  await page.locator('#home').tap();await settled(page,'room',seeded?1:0);await firstPaint(page,name,label+'-return-room',glade,room);
  assert.deepEqual((await snapshot(page)).layout,baseline);
  // A second switch followed by an explicit visibility lifecycle probe.
  await page.locator('#glade').tap();await settled(page,'glade',0);
  await firstPaint(page,name,label+'-repeat-glade',room,glade);
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));});
  await page.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));});
  await settled(page,'glade',0);await firstPaint(page,name,label+'-visibility-return',null,glade);
  await page.reload();await ready(page);await settled(page,'room',seeded?1:0);await firstPaint(page,name,label+'-reload-room',glade,room);
  assert.deepEqual((await snapshot(page)).layout,baseline);assert.deepEqual(errors,[]);assert.ok(!requests.some(u=>u.includes('moon-deer')));assert.ok(requests.every(u=>u.startsWith(origin)||u.startsWith('blob:')||u.startsWith('data:')));
  console.log('R4_CASE '+name+' '+label+' PASS exact published bundle, no manual draw, 6 composited checkpoints, same layout');
 }finally{await ctx.close();}
}
try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});try{await run(browser,name,false);await run(browser,name,true);}finally{await browser.close();}}}finally{await new Promise(r=>server.close(r));}
