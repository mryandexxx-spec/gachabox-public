import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import {newGame,encodeSave} from '../game-core/state.mjs';
import {FIXTURE_RULESET,ECONOMY_RULESET} from '../game-core/economy.mjs';
const root=resolve('game-i3-dist'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.glb':'model/gltf-binary','.png':'image/png','.svg':'image/svg+xml','.txt':'text/plain'};
const oldSave=encodeSave(newGame({profileId:'game-12345678-1234-1234-1234-123456789abc',draw:()=>9999}));
const server=createServer(async(req,res)=>{try{
 const path=new URL(req.url,'http://127.0.0.1').pathname,p=resolve(root,'.'+path.replace(/\/$/,'/index.html'));
 if(!p.startsWith(root+sep))throw Error('path');
 res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(await readFile(p));
 }catch{if(!res.headersSent)res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
await mkdir('game-i3-proof',{recursive:true});
try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
 const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true,acceptDownloads:true});
  const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  const wait=(fn,arg,timeout=30000)=>p.waitForFunction(fn,arg,{timeout});
  const ready=async()=>{await wait(()=>['true','error'].includes(document.body.dataset.ready));assert.equal(await p.locator('body').getAttribute('data-ready'),'true',await p.locator('#game-notice').textContent())};
  const nav=async route=>{await Promise.all([p.waitForURL('**/'+route),p.locator('[data-game-route="'+route+'"]').tap()]);await ready()};
  const wallet=()=>p.evaluate(()=>Object.fromEntries(['coins','tokens','count'].map(k=>[k,Number(document.getElementById('game-'+k).textContent)])));
  const oldRaw=async()=>p.evaluate(async()=>{
   const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('gachabox-game-i1-fixture-v1',1);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
   const v=await new Promise((resolve,reject)=>{const r=db.transaction('game').objectStore('game').get('active');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});db.close();return JSON.stringify(v);
  });
  await p.goto(origin+'/');await ready();assert.match(await p.locator('#hub-status').innerText(),/чистого листа/);
  // Real valid old profile in its original namespace, no mutation by I3.
  await p.evaluate(async json=>{
   const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('gachabox-game-i1-fixture-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('game');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
   await new Promise((resolve,reject)=>{const tx=db.transaction('game','readwrite');tx.objectStore('game').put(JSON.parse(json).state,'active');tx.oncomplete=resolve;tx.onabort=reject});db.close();
  },oldSave);
  const old=await oldRaw();assert.equal(JSON.parse(old).ruleset,FIXTURE_RULESET);
  await p.locator('#save-file').setInputFiles({name:'fixture.json',mimeType:'application/json',buffer:Buffer.from(oldSave)});
  await wait(()=>document.getElementById('game-notice').textContent.includes('другой версии'));
  assert.equal(await oldRaw(),old);assert.match(await p.locator('#hub-status').innerText(),/чистого листа/);
  await nav('boxes.html');assert.deepEqual(await wallet(),{coins:50,tokens:10,count:0});
  await p.locator('#odds').tap();await wait(()=>document.getElementById('sheet').open);
  const odds=await p.evaluate(()=>boxLabState().view.odds);
  assert.equal(odds.oddsVersion,'forest-secrets-b-v1');assert.equal(odds.balanceApproved,true);
  assert.deepEqual(odds.items.map(x=>x.weight),[2200,2200,2200,1800,1100,500]);assert.equal(odds.items.at(-1).id,undefined);
  await p.screenshot({path:'game-i3-proof/'+name+'-odds.png'});
  await p.locator('#sheet-close').tap();await wait(()=>!document.getElementById('sheet').open);
  await p.locator('[data-slot="0"]').tap();await wait(()=>boxLabState().mode==='inspect');
  assert.match(await p.locator('#primary').innerText(),/10 монет/);assert.match(await p.locator('#hint').innerText(),/10 монет/);
  await p.locator('#primary').tap();await wait(()=>boxLabState().mode==='sealed'&&!boxLabState().busy);
  assert.deepEqual(await wallet(),{coins:40,tokens:10,count:0});
  await p.locator('#skip').tap();await wait(()=>boxLabState().mode==='revealed'&&!boxLabState().busy&&!boxLabState().visual.loading&&!!boxLabState().visual.loadedId);
  const toy=await p.evaluate(()=>boxLabState().view.active.toy);
  assert.ok(toy.instanceId.startsWith('item:game-'));assert.deepEqual(await wallet(),{coins:40,tokens:10,count:1});
  await nav('room.html');await wait(()=>!galleryState().busy&&!galleryState().visual.settling&&galleryState().visual.pending===0);
  assert.equal((await p.evaluate(()=>galleryState())).owned.items[0].instanceId,toy.instanceId);
  await p.locator('#arrange').tap();await p.locator('#auto').tap();await wait(()=>!galleryState().busy&&galleryState().layout.placements.length===1&&galleryState().visual.pending===0&&!galleryState().visual.settling);
  await nav('claw.html');assert.deepEqual(await wallet(),{coins:40,tokens:10,count:1});
  await p.locator('#drop').tap();await wait(()=>gameClawState().runtime.active&&gameClawState().runtime.wallet.tokens===9);
  await wait(()=>!gameClawState().runtime.active&&!gameClawState().runtime.busy&&gameClawState().runtime.lastResult?.mode==='finished',null,45000);
  const a=await p.evaluate(()=>gameClawState());assert.equal(a.runtime.wallet.tokens,9);
  assert.equal((await wallet()).count,1+a.physics.captured.length);
  await nav('index.html');const w=await wallet();assert.deepEqual(w,{coins:40,tokens:9,count:1+a.physics.captured.length});
  assert.equal(await p.locator('#gift').isVisible(),false);
  const download=p.waitForEvent('download');await p.locator('#save-export').tap();const d=await download,path=await d.path(),backup=JSON.parse(await readFile(path,'utf8'));
  assert.equal(backup.state.ruleset,ECONOMY_RULESET);assert.equal(backup.state.oddsVersion,'forest-secrets-b-v1');assert.equal(backup.state.wallet.coins,40);assert.equal(backup.state.wallet.tokens,9);
  assert.equal(backup.state.layout.placements[0].instanceId,toy.instanceId);
  await p.reload();await ready();assert.deepEqual(await wallet(),w);assert.equal(await oldRaw(),old);
  assert.deepEqual(errors,[]);
  console.log('I3_BROWSER_PASS '+JSON.stringify({name,ruleset:backup.state.ruleset,odds:odds.items.map(x=>x.weight),coins:w.coins,tokens:w.tokens,collection:w.count,oldProfileExact:true,foreignImportRejected:true,layout:true,fixtureCreditHidden:true}));
  await ctx.close();
 }finally{await browser.close()}
}}finally{await new Promise(r=>server.close(r))}
