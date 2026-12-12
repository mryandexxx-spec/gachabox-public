import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import {gameCoreForRuleset} from '../game-core/state.mjs';
import {ECONOMY_RULESET,COLLECTION_RULESET} from '../game-core/economy.mjs';
import {requestFor} from '../game-core/adapters.mjs';
const E=gameCoreForRuleset(ECONOMY_RULESET),profileId='game-12345678-1234-1234-1234-123456789abc';
let seq=0;const tickets=[0,4400,6600,8400,0,2200];
let old=E.newGame({profileId,draw:()=>tickets.shift()});
const cmd=c=>{old=E.applyCommand(old,requestFor(old,c,'seed-'+(++seq)),{draw:()=>0})};
// Synthetic, validated prior B backup for a deterministic UI test. Not a
// claimed physical cabinet configuration or mutation hook in published app.
const stock=Array.from({length:18},(_,i)=>({bodyId:'seed-'+i,catalogId:'forest-owl',assetId:'owl',assetVersion:2}));
cmd({type:'start',generation:'seed-rig',stock});const attemptId=old.attempts.at(-1).id;
cmd({type:'capture',generation:'seed-rig',attemptId,prizes:stock});cmd({type:'settle',generation:'seed-rig',attemptId,mode:'finished',confirmed:false});
for(let slot=0;slot<4;slot++){const boxId=E.playerView(old).box.shelf[slot].boxId;for(const action of ['acquire','skip','leave'])cmd({type:'box',action,boxId})}
const placed=old.inventory[0].instanceId;cmd({type:'room',layoutRevision:old.layout.revision,command:{type:'place',instanceId:placed,supportId:'gallery-shelf-2',x:0,z:0,yaw:0}});
const oldSave=E.encodeSave(old);assert.equal(old.inventory.length,22);assert.deepEqual(old.wallet,{coins:10,tokens:9});
const root=resolve('game-i4-dist'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.glb':'model/gltf-binary','.png':'image/png','.svg':'image/svg+xml','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{
 const path=new URL(req.url,'http://127.0.0.1').pathname,p=resolve(root,'.'+path.replace(/\/$/,'/index.html'));
 if(!p.startsWith(root+sep))throw Error('path');
 res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(await readFile(p));
 }catch{if(!res.headersSent)res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
await mkdir('game-i4-proof',{recursive:true});
try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
 const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true,acceptDownloads:true});
  const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  const wait=(fn,arg,timeout=30000)=>p.waitForFunction(fn,arg,{timeout});
  const ready=async()=>{await wait(()=>['true','error'].includes(document.body.dataset.ready));assert.equal(await p.locator('body').getAttribute('data-ready'),'true',await p.locator('#game-notice').textContent())};
  const nav=async route=>{await Promise.all([p.waitForURL('**/'+route),p.locator('[data-game-route="'+route+'"]').tap()]);await ready()};
  const wallet=()=>p.evaluate(()=>Object.fromEntries(['coins','tokens','count'].map(k=>[k,Number(document.getElementById('game-'+k).textContent)])));
  const oldRaw=()=>p.evaluate(async()=>{
   const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('gachabox-game-economy-b-v1',1);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
   const v=await new Promise((resolve,reject)=>{const r=db.transaction('game').objectStore('game').get('active');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});db.close();return JSON.stringify(v);
  });
  const fit=()=>p.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.getElementById('game-nav').getBoundingClientRect().bottom<=innerHeight+1);
  await p.goto(origin+'/');await ready();assert.match(await p.locator('#hub-status').innerText(),/чистого листа/);
  assert.equal(await p.locator('#collector-open').isDisabled(),true);
  await p.evaluate(async json=>{
   const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('gachabox-game-economy-b-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('game');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
   await new Promise((resolve,reject)=>{const tx=db.transaction('game','readwrite');tx.objectStore('game').put(JSON.parse(json).state,'active');tx.oncomplete=resolve;tx.onabort=reject});db.close();
  },oldSave);
  const oldBefore=await oldRaw();
  p.once('dialog',d=>d.accept());await p.locator('#save-file').setInputFiles({name:'i3-save.json',mimeType:'application/json',buffer:Buffer.from(oldSave)});
  await wait(()=>document.getElementById('collector-level').textContent==='3'&&!document.getElementById('collector-open').disabled);
  assert.deepEqual(await wallet(),{coins:10,tokens:9,count:22});assert.match(await p.locator('#collector-xp').innerText(),/50 XP/);assert.equal(await oldRaw(),oldBefore);
  assert.equal(await p.locator('#i3-import-info').isVisible(),false);assert.equal(await p.locator('#collector-certificate').isVisible(),false);assert.ok(await fit());
  await p.screenshot({path:'game-i4-proof/'+name+'-level3.png'});
  await p.locator('#save-file').setInputFiles({name:'i3-save.json',mimeType:'application/json',buffer:Buffer.from(oldSave)});
  await wait(()=>document.getElementById('game-notice').textContent.includes('только до начала'));
  assert.deepEqual(await wallet(),{coins:10,tokens:9,count:22});
  await p.locator('#collector-open').tap();await wait(()=>document.getElementById('collector-dialog').open);
  assert.equal(await p.locator('[data-sell-id="'+placed+'"]').isDisabled(),true);
  assert.match(await p.locator('[data-copy-id="'+placed+'"]').innerText(),/хранение/);
  assert.equal(await p.locator('[data-sell-id="'+old.inventory.at(-1).instanceId+'"]').isDisabled(),true);
  const sold=old.inventory[1].instanceId;
  p.once('dialog',d=>d.accept());await p.locator('[data-sell-id="'+sold+'"]').tap();
  await wait(()=>document.getElementById('game-coins').textContent==='12'&&!document.getElementById('collector-close').disabled);
  assert.deepEqual(await wallet(),{coins:12,tokens:9,count:21});assert.equal(await p.locator('[data-copy-id="'+sold+'"]').count(),0);
  assert.match(await p.locator('#collector-target option[value="5"]').textContent(),/Секретная фигурка · 15/);
  assert.equal(await p.locator('#collector-exchange').isDisabled(),true);
  await p.locator('#collector-target').selectOption('5');
  for(const i of old.inventory.slice(2,17))await p.locator('input[value="'+i.instanceId+'"]').check();
  assert.match(await p.locator('#collector-selection').innerText(),/15 из 15/);
  assert.equal(await p.locator('#collector-exchange').isDisabled(),false);
  await p.screenshot({path:'game-i4-proof/'+name+'-exchange.png'});
  p.once('dialog',d=>d.dismiss());await p.locator('#collector-exchange').tap();assert.deepEqual(await wallet(),{coins:12,tokens:9,count:21});
  p.once('dialog',d=>d.accept());await p.locator('#collector-exchange').tap();
  await wait(()=>document.getElementById('collector-level').textContent==='4'&&!document.getElementById('collector-close').disabled);
  assert.deepEqual(await wallet(),{coins:32,tokens:13,count:7});assert.match(await p.locator('#collector-xp').innerText(),/90 XP/);
  await p.locator('#collector-close').tap();await wait(()=>!document.getElementById('collector-dialog').open);
  assert.equal(await p.locator('#collector-certificate').isVisible(),true);assert.equal(await p.locator('[data-earned="true"]').count(),4);
  await p.screenshot({path:'game-i4-proof/'+name+'-complete.png'});
  await nav('room.html');await wait(()=>!galleryState().busy&&galleryState().visual.pending===0&&!galleryState().visual.settling);
  const g=await p.evaluate(()=>galleryState());assert.equal(g.owned.items.length,7);assert.equal(g.album.unique,6);assert.equal(g.layout.placements[0].instanceId,placed);
  await nav('index.html');assert.deepEqual(await wallet(),{coins:32,tokens:13,count:7});
  await p.reload();await ready();assert.deepEqual(await wallet(),{coins:32,tokens:13,count:7});assert.equal(await oldRaw(),oldBefore);
  const download=p.waitForEvent('download');await p.locator('#save-export').tap();const d=await download,path=await d.path(),backup=JSON.parse(await readFile(path,'utf8'));
  assert.equal(backup.version,2);assert.equal(backup.state.ruleset,COLLECTION_RULESET);assert.equal(backup.state.history.length,23);assert.equal(backup.state.disposals.length,2);assert.equal(backup.state.rewardClaims.length,1);
  await p.setViewportSize({width:320,height:568});assert.ok(await fit());await p.locator('#collector-open').tap();
  assert.ok(await p.evaluate(()=>{const r=document.getElementById('collector-dialog').getBoundingClientRect(),l=document.getElementById('collector-copy-list');return r.top>=-1&&r.bottom<=innerHeight+1&&l.clientHeight>=55}));
  await p.locator('#collector-close').tap();assert.deepEqual(errors,[]);
  console.log('I4B_BROWSER_PASS '+JSON.stringify({name,legacyExact:true,upgrade:true,protectedCopy:true,cancel:true,sale:2,exchange:15,level:4,xp:90,coins:32,tokens:13,collection:7,unique:6,certificate:true,layout:true,backup:true,compact:true}));
  await ctx.close();
 }finally{await browser.close()}
}}finally{await new Promise(r=>server.close(r))}
