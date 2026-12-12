import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('game-i2b-dist'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.glb':'model/gltf-binary','.png':'image/png','.svg':'image/svg+xml','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{
 const path=new URL(req.url,'http://127.0.0.1').pathname,p=resolve(root,'.'+path.replace(/\/$/,'/index.html'));
 if(!p.startsWith(root+sep))throw Error('path');
 res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(await readFile(p));
 }catch{if(!res.headersSent)res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
await mkdir('game-i2b-proof',{recursive:true});
try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
 const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true,acceptDownloads:true});
  const p=await ctx.newPage(),errors=[],requests=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',r=>requests.push(r.url()));
  const wait=(fn,arg,timeout=30000)=>p.waitForFunction(fn,arg,{timeout});
  const ready=async()=>{
   await wait(()=>['true','error'].includes(document.body.dataset.ready));
   assert.equal(await p.locator('body').getAttribute('data-ready'),'true',await p.locator('#game-notice').textContent());
  };
  const nav=async route=>{await Promise.all([p.waitForURL('**/'+route),p.locator('[data-game-route="'+route+'"]').tap()]);await ready()};
  const wallet=()=>p.evaluate(()=>Object.fromEntries(['coins','tokens','count'].map(k=>[k,Number(document.getElementById('game-'+k).textContent)])));
  const fit=()=>p.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.getElementById('game-nav').getBoundingClientRect().bottom<=innerHeight+1&&(!document.querySelector('.stage,#stage')||document.querySelector('.stage,#stage').clientHeight>=110));
  const shot=id=>p.screenshot({path:'game-i2b-proof/'+name+'-'+id+'.png'});
  await p.goto(origin+'/');await ready();assert.match(await p.locator('#hub-status').innerText(),/чистого листа/);
  // Synthetic sentinel in actual legacy namespaces, never access real data.
  await p.evaluate(async()=>{
   for(const [dbName,storeName,key] of [['gachabox-forest-box-lab-v1','sessions','lab'],['gachabox-room-lab-v1','layouts','active-r3']]){
    const db=await new Promise((resolve,reject)=>{const r=indexedDB.open(dbName,1);r.onupgradeneeded=()=>r.result.createObjectStore(storeName);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
    await new Promise((resolve,reject)=>{const tx=db.transaction(storeName,'readwrite');tx.objectStore(storeName).put({sentinel:73},key);tx.oncomplete=resolve;tx.onabort=reject});db.close();
   }
  });
  await nav('boxes.html');assert.deepEqual(await wallet(),{coins:20,tokens:8,count:0});assert.ok(await fit());await shot('box-shop');
  await p.locator('[data-slot="0"]').tap();await wait(()=>boxLabState().mode==='inspect');
  await p.locator('#primary').tap();await wait(()=>boxLabState().mode==='sealed'&&!boxLabState().busy);
  assert.deepEqual(await wallet(),{coins:17,tokens:8,count:0});
  await p.locator('#skip').tap();await wait(()=>boxLabState().mode==='revealed'&&!boxLabState().busy&&!boxLabState().visual.loading&&!!boxLabState().visual.loadedId);
  const toy=await p.evaluate(()=>boxLabState().view.active.toy);
  assert.ok(toy.instanceId.startsWith('item:game-'));assert.deepEqual(await wallet(),{coins:17,tokens:8,count:1});await shot('box-reveal');
  await nav('room.html');await wait(()=>!galleryState().busy&&!galleryState().visual.settling&&galleryState().visual.pending===0);
  assert.deepEqual(await wallet(),{coins:17,tokens:8,count:1});assert.ok(await fit());let s=await p.evaluate(()=>galleryState());
  assert.equal(s.owned.items[0].instanceId,toy.instanceId);assert.equal(s.album.totalCopies,1);
  await p.locator('#arrange').tap();await p.locator('#auto').tap();await wait(()=>!galleryState().busy&&galleryState().layout.placements.length===1&&galleryState().visual.pending===0&&!galleryState().visual.settling);
  s=await p.evaluate(()=>galleryState());assert.deepEqual(s.visual.rootIds,[toy.instanceId]);assert.equal(s.visual.errors,0);const placed=s.layout.placements[0];await shot('room');
  await p.locator('#editor-done').tap();await p.locator('#glade').tap();await wait(()=>galleryState().zone==='glade'&&!galleryState().visual.settling);await shot('glade');
  await nav('claw.html');assert.ok(await fit());assert.deepEqual(await wallet(),{coins:17,tokens:8,count:1});
  assert.equal(await p.evaluate(()=>gameClawState().physics.remaining),4);await shot('claw');
  // Normal attempt via actual game button and actual Rapier, not a reward injection.
  await p.locator('#drop').tap();await wait(()=>gameClawState().runtime.active&&gameClawState().runtime.wallet.tokens===7);
  await wait(()=>!gameClawState().runtime.active&&!gameClawState().runtime.busy&&gameClawState().runtime.lastResult?.mode==='finished',null,45000);
  const attempt=await p.evaluate(()=>gameClawState());assert.equal(attempt.runtime.wallet.tokens,7);
  assert.equal(attempt.runtime.lastResult.prizes,attempt.physics.captured.length);
  assert.equal((await wallet()).count,1+attempt.physics.captured.length);
  // Real user movement, then another physical attempt. The I2A test already
  // proves known wins; here preserve actual outcomes in the mixed cabinet.
  const before=attempt.physics.x;
  await p.keyboard.down('ArrowRight');await wait(x=>gameClawState().physics.x>x+.12,before);await p.keyboard.up('ArrowRight');
  await p.locator('#drop').tap();await wait(()=>!gameClawState().runtime.active&&!gameClawState().runtime.busy&&gameClawState().runtime.lastResult?.mode==='finished'&&gameClawState().runtime.wallet.tokens===6,null,45000);
  const terminal=await p.evaluate(()=>gameClawState());assert.equal((await wallet()).count,1+terminal.physics.captured.length);
  await nav('room.html');await wait(()=>galleryState().visual.pending===0&&!galleryState().visual.settling);
  s=await p.evaluate(()=>galleryState());assert.equal(s.owned.items.length,1+terminal.physics.captured.length);assert.deepEqual(s.layout.placements[0],placed);
  await p.reload();await ready();await wait(()=>galleryState().visual.pending===0&&!galleryState().visual.settling);assert.deepEqual((await p.evaluate(()=>galleryState())).layout.placements[0],placed);
  await nav('index.html');const w=await wallet();assert.deepEqual(w,{coins:17,tokens:6,count:1+terminal.physics.captured.length});
  const download= p.waitForEvent('download');await p.locator('#save-export').tap();const d=await download;const path=await d.path(),backup=JSON.parse(await readFile(path,'utf8'));
  assert.equal(backup.state.wallet.tokens,6);assert.deepEqual(backup.state.layout.placements[0],placed);
  await p.locator('#gift').tap();await wait(()=>Number(document.getElementById('game-coins').textContent)===22);assert.equal((await wallet()).tokens,8);
  await p.locator('#gift').tap();await wait(()=>!document.getElementById('gift').disabled);assert.equal((await wallet()).coins,22);
  p.once('dialog',dlg=>dlg.accept());await p.locator('#save-file').setInputFiles(path);await wait(()=>Number(document.getElementById('game-coins').textContent)===17);
  assert.deepEqual(await wallet(),w);
  const sentinel=await p.evaluate(async()=>{
   const rows=[];
   for(const [dbName,storeName,key] of [['gachabox-forest-box-lab-v1','sessions','lab'],['gachabox-room-lab-v1','layouts','active-r3']]){
    const db=await new Promise((resolve,reject)=>{const r=indexedDB.open(dbName,1);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
    const v=await new Promise((resolve,reject)=>{const r=db.transaction(storeName).objectStore(storeName).get(key);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});db.close();rows.push(v.sentinel);
   }return rows;
  });assert.deepEqual(sentinel,[73,73]);
  await p.setViewportSize({width:320,height:568});assert.ok(await fit());
  await nav('boxes.html');assert.ok(await fit());await nav('room.html');assert.ok(await fit());await nav('claw.html');assert.ok(await fit());await nav('index.html');assert.ok(await fit());
  assert.ok(requests.every(u=>u.startsWith(origin)||u.startsWith('blob:')||u.startsWith('data:')));assert.deepEqual(errors,[]);
  console.log('I2B_BROWSER_PASS '+JSON.stringify({name,box:toy.catalogId,canonical:toy.instanceId.startsWith('item:game-'),clawCaptures:terminal.physics.captured.length,coins:w.coins,tokens:w.tokens,collection:w.count,placed:1,legacy:sentinel,compact:true,backup:true}));
  await ctx.close();
 }finally{await browser.close()}
}}finally{await new Promise(r=>server.close(r))}
