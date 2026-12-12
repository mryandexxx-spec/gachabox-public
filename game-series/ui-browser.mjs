import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import {gameCoreForRuleset} from '../game-core/state.mjs';
import {ACTIVITIES_RULESET} from '../game-core/economy.mjs';
import {requestFor} from '../game-core/adapters.mjs';
import {PROFILE,forestDraw} from './fixture.mjs';
const V4=gameCoreForRuleset(ACTIVITIES_RULESET);
let seq=0,old=V4.newGame({profileId:PROFILE,draw:forestDraw()});
const cmd=c=>{old=V4.applyCommand(old,requestFor(old,c,'seed-'+(++seq)),{draw:()=>0,today:'2026-12-12'})};
for(let i=0;i<4;i++){
 const boxId=V4.playerView(old).box.shelf[i].boxId;
 for(const action of ['acquire','skip','leave'])cmd({type:'box',action,boxId});
}
cmd({type:'daily-gift'});
cmd({type:'room',layoutRevision:old.layout.revision,command:{type:'place',instanceId:old.inventory[0].instanceId,supportId:'gallery-shelf-1',x:0,z:0,yaw:0}});
const oldSave=V4.encodeSave(old),first=old.layout.placements[0];
assert.deepEqual(old.wallet,{coins:30,tokens:14});
const root=resolve('game-c6-test-dist'),meta=JSON.parse(await readFile(resolve(root,'build-meta.json'),'utf8'));
assert.equal(meta.fixtureOnly,true);assert.equal(meta.saveVersion,5);
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.glb':'model/gltf-binary','.png':'image/png','.svg':'image/svg+xml','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{
 const path=new URL(req.url,'http://127.0.0.1').pathname,p=resolve(root,'.'+path.replace(/\/$/,'/index.html'));
 if(!p.startsWith(root+sep))throw Error('path');
 res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(await readFile(p));
 }catch{if(!res.headersSent)res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
await mkdir('game-c6-proof',{recursive:true});
try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
 const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true,acceptDownloads:true,timezoneId:'Europe/Amsterdam'});
  const p=await ctx.newPage(),errors=[],requests=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',req=>requests.push(req.url()));
  const wait=(fn,arg,timeout=30000)=>p.waitForFunction(fn,arg,{timeout});
  const ready=async()=>{await wait(()=>['true','error'].includes(document.body.dataset.ready));assert.equal(await p.locator('body').getAttribute('data-ready'),'true',await p.locator('#game-notice').textContent())};
  const nav=async route=>{await Promise.all([p.waitForURL('**/'+route),p.locator('[data-game-route="'+route+'"]').tap()]);await ready()};
  const fit=()=>p.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.getElementById('game-nav').getBoundingClientRect().bottom<=innerHeight+1);
  const oldRaw=()=>p.evaluate(async()=>{
   const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('gachabox-game-economy-b-activities-v4',1);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
   const v=await new Promise((resolve,reject)=>{const r=db.transaction('game').objectStore('game').get('active');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});db.close();return JSON.stringify(v);
  });
  const wallet=()=>p.evaluate(()=>Object.fromEntries(['coins','tokens','count'].map(k=>[k,Number(document.getElementById('game-'+k).textContent)])));
  const walletWait=async(coins,tokens,count)=>{await wait(({coins,tokens,count})=>['coins','tokens','count'].every((k,i)=>Number(document.getElementById('game-'+k).textContent)===[coins,tokens,count][i]),{coins,tokens,count});assert.deepEqual(await wallet(),{coins,tokens,count})};
  await p.goto(origin+'/');await ready();
  await p.evaluate(async json=>{
   const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('gachabox-game-economy-b-activities-v4',1);r.onupgradeneeded=()=>r.result.createObjectStore('game');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
   await new Promise((resolve,reject)=>{const tx=db.transaction('game','readwrite');tx.objectStore('game').put(JSON.parse(json).state,'active');tx.oncomplete=resolve;tx.onabort=reject});db.close();
  },oldSave);
  const before=await oldRaw();
  p.once('dialog',d=>d.accept());await p.locator('#save-file').setInputFiles({name:'old-save.json',mimeType:'application/json',buffer:Buffer.from(oldSave)});
  await walletWait(30,14,4);assert.equal(await oldRaw(),before);
  await nav('boxes.html');await walletWait(30,14,4);assert.ok(await fit(),'shop fit');
  assert.equal(await p.locator('#series-select').inputValue(),'forest-secrets');
  for(const [sid,cost,count] of [['demo-blue',20,5],['demo-gold',8,6]]){
   await p.locator('#series-select').selectOption(sid);
   await wait(id=>window.boxLabState?.().view.seriesId===id&&!window.boxLabState().busy,sid);
   assert.ok(!requests.some(u=>u.includes('/models/'+sid+'/')||u.includes('/previews/'+sid+'/')),'hidden asset fetched before reveal');
   assert.ok(await fit(),'switch fit');
   await p.locator('[data-slot="0"]').tap();await wait(()=>window.boxLabState().mode==='inspect');
   assert.match(await p.locator('#primary').textContent(),sid==='demo-blue'?/10 монет/:/12 монет/);
   await p.locator('#primary').tap();await wait(()=>window.boxLabState().mode==='sealed'&&!window.boxLabState().busy);
   assert.equal(await p.locator('#series-select').isDisabled(),true);
   await p.locator('#skip').tap();await wait(()=>{const s=window.boxLabState();return s.mode==='revealed'&&!s.busy&&!!s.visual.loadedId&&!s.visual.loading&&!s.visual.error},null,60000);
   const v=await p.evaluate(()=>window.boxLabState());assert.ok(v.view.active.toy.catalogId.startsWith(sid+'-'));assert.ok(v.visual.modelTriangles>0);
   await walletWait(cost,14,count);await p.screenshot({path:'game-c6-proof/'+name+'-'+sid+'-box.png'});
   await p.locator('#primary').tap();await wait(()=>window.boxLabState().mode==='shelf'&&!window.boxLabState().busy);
  }
  await nav('room.html');await walletWait(8,14,6);assert.ok(await fit(),'room fit');
  await p.locator('#album').tap();await wait(()=>document.getElementById('album-sheet').open);
  const placed=[];
  for(const sid of ['demo-blue','demo-gold']){
   if(!await p.locator('#album-sheet').evaluate(e=>e.open))await p.locator('#album').tap();
   await p.locator('#album-series').selectOption(sid);
   assert.equal(await p.locator('#cards .toy-card').count(),2);assert.equal(await p.locator('#cards .toy-card[data-discovered="false"] img').count(),0);
   const button=p.locator('#cards [data-place]').first(),id=await button.getAttribute('data-place');assert.ok(id);await button.tap();
   await wait(()=>window.galleryState?.().mode==='arrange'&&window.galleryState().verdict?.valid===true&&!window.galleryState().busy);
   await p.locator('#confirm').tap();await wait(id=>{const s=window.galleryState();return !s.busy&&s.layout.placements.some(x=>x.instanceId===id)},id);
   placed.push(id);
   // Finish editing before returning to album.
   await p.locator('#editor-done').tap();await wait(()=>window.galleryState().mode==='browse');
  }
  await wait(()=>{const v=window.galleryState().visual;return !v.pending&&!v.errors&&v.rootIds.length>=3&&v.triangles>0},null,60000);
  const state=await p.evaluate(()=>window.galleryState());assert.deepEqual(state.layout.placements.find(x=>x.instanceId===first.instanceId),first);
  assert.ok(placed.every(id=>state.visual.rootIds.includes(id)));assert.ok(await fit(),'placed room fit');
  await p.screenshot({path:'game-c6-proof/'+name+'-room.png'});
  await p.reload();await ready();await wait(ids=>{const s=window.galleryState?.();return s&&!s.visual.pending&&!s.visual.errors&&ids.every(id=>s.visual.rootIds.includes(id))},placed,60000);
  const restored=await p.evaluate(()=>window.galleryState());assert.deepEqual(restored.layout,state.layout);
  await nav('index.html');await walletWait(8,14,6);assert.equal(await oldRaw(),before);assert.equal(errors.length,0,errors.join('\n'));
  assert.ok(requests.every(u=>u.startsWith(origin)||u.startsWith('data:')||u.startsWith('blob:')),'unexpected remote request');
  console.log('C6C_BROWSER_PASS '+JSON.stringify({name,legacyExact:true,series:2,priceExact:true,hiddenUntilReveal:true,placed:3,reload:true,compact:true,wallet:await wallet()}));
  await ctx.close();
 }finally{await browser.close()}
}}finally{await new Promise(r=>server.close(r))}
