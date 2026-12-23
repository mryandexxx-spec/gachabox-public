import {playBurger} from './burger-browser.mjs';
import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import {gameCoreForRuleset} from '../game-core/state.mjs';
import {COLLECTION_RULESET,ACTIVITIES_RULESET} from '../game-core/economy.mjs';
import {requestFor} from '../game-core/adapters.mjs';
const C=gameCoreForRuleset(COLLECTION_RULESET),profileId='game-12345678-1234-1234-1234-123456789abc';
let seq=0,old=C.newGame({profileId,draw:()=>0});
const cmd=c=>{old=C.applyCommand(old,requestFor(old,c,'seed-'+(++seq)),{draw:()=>0})};
// Synthetic, validated prior B-v2 profile. Actual zero balance, not a bypass
// or mutation hook in the published application.
for(let i=0;i<5;i++){
 const boxId=C.playerView(old).box.shelf[0].boxId;
 for(const action of ['acquire','skip','leave'])cmd({type:'box',action,boxId});
}
for(let i=0;i<10;i++){
 const generation='seed-rig-'+i;cmd({type:'start',generation,stock:[]});
 cmd({type:'settle',generation,attemptId:old.attempts.at(-1).id,mode:'finished',confirmed:false});
}
const oldSave=C.encodeSave(old);assert.deepEqual(old.wallet,{coins:0,tokens:0});assert.equal(old.inventory.length,5);
const root=resolve('game-i5-dist'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.glb':'model/gltf-binary','.png':'image/png','.svg':'image/svg+xml','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{
 const path=new URL(req.url,'http://127.0.0.1').pathname,p=resolve(root,'.'+path.replace(/\/$/,'/index.html'));
 if(!p.startsWith(root+sep))throw Error('path');
 res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(await readFile(p));
 }catch{if(!res.headersSent)res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
await mkdir('game-i5-proof',{recursive:true});
try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
 const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true,acceptDownloads:true,timezoneId:'Europe/Amsterdam'});
  const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  const wait=(fn,arg,timeout=30000)=>p.waitForFunction(fn,arg,{timeout});
  const ready=async()=>{await wait(()=>['true','error'].includes(document.body.dataset.ready));assert.equal(await p.locator('body').getAttribute('data-ready'),'true',await p.locator('#game-notice').textContent())};
  const nav=async route=>{await Promise.all([p.waitForURL('**/'+route),p.locator('[data-game-route="'+route+'"]').tap()]);await ready()};
  const wallet=()=>p.evaluate(()=>Object.fromEntries(['coins','tokens','count'].map(k=>[k,Number(document.getElementById('game-'+k).textContent)])));
  const walletWait=async(coins,tokens,count)=>{await wait(({coins,tokens,count})=>['coins','tokens','count'].every((k,i)=>Number(document.getElementById('game-'+k).textContent)===[coins,tokens,count][i])&&!document.getElementById('save-export')?.disabled,{coins,tokens,count});assert.deepEqual(await wallet(),{coins,tokens,count})};
  const oldRaw=()=>p.evaluate(async()=>{
   const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('gachabox-game-economy-b-collection-v2',1);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
   const v=await new Promise((resolve,reject)=>{const r=db.transaction('game').objectStore('game').get('active');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});db.close();return JSON.stringify(v);
  });
  const fit=()=>p.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.getElementById('game-nav').getBoundingClientRect().bottom<=innerHeight+1);
  const exportFile=async()=>{const dl=p.waitForEvent('download');await p.locator('#save-export').tap();const d=await dl;return readFile(await d.path(),'utf8')};
  const importFile=async(json,accept=true)=>{if(accept)p.once('dialog',d=>d.accept());await p.locator('#save-file').setInputFiles({name:'save.json',mimeType:'application/json',buffer:Buffer.from(json)})};
  const board=()=>p.locator('#activity-grid [data-cell]').evaluateAll(nodes=>nodes.map(b=>({index:Number(b.dataset.cell),symbol:b.dataset.symbol===undefined?null:Number(b.dataset.symbol),sorted:b.classList.contains('sorted'),matched:b.classList.contains('matched')})));
  const cell=i=>p.locator('#activity-grid [data-cell="'+i+'"]');
  const bin=i=>p.locator('#activity-bins [data-bin="'+i+'"]');
  const settled=()=>wait(()=>!document.getElementById('activity-close').disabled);
  const progress=(n,total)=>wait(({n,total})=>document.getElementById('activity-progress').textContent.includes(n+' / '+total)&&!document.getElementById('activity-close').disabled,{n,total});
  await p.goto(origin+'/');await ready();assert.match(await p.locator('#hub-status').innerText(),/чистого листа/);
  assert.equal(await p.locator('#income-create').isEnabled(),true);
  await p.evaluate(async json=>{
   const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('gachabox-game-economy-b-collection-v2',1);r.onupgradeneeded=()=>r.result.createObjectStore('game');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
   await new Promise((resolve,reject)=>{const tx=db.transaction('game','readwrite');tx.objectStore('game').put(JSON.parse(json).state,'active');tx.oncomplete=resolve;tx.onabort=reject});db.close();
  },oldSave);
  const oldBefore=await oldRaw();await importFile(oldSave);await walletWait(0,0,5);
  assert.equal(await p.locator('#income-create').isVisible(),false);assert.equal(await p.locator('#income-daily').isEnabled(),true);assert.equal(await p.locator('#income-coins').isEnabled(),true);assert.equal(await p.locator('#income-tokens').isEnabled(),true);
  const zeroBackup=await exportFile();
  await p.locator('#income-coins').tap();await walletWait(10,0,5);
  assert.equal(await p.locator('#income-coins').isDisabled(),true);assert.equal(await p.locator('#income-tokens').isEnabled(),true);
  await p.locator('#income-tokens').tap();await walletWait(10,2,5);
  await p.locator('#income-daily').tap();await walletWait(30,6,5);
  await p.reload();await ready();await walletWait(30,6,5);
  for(const id of ['income-coins','income-tokens','income-daily'])assert.equal(await p.locator('#'+id).isDisabled(),true);
  await p.screenshot({path:'game-i5-proof/'+name+'-gifts.png'});
  // Explicit same-profile restore to the zero-wallet backup, then prove a
  // free mini-game alone recovers both currencies without gift claims.
  await importFile(zeroBackup);await walletWait(0,0,5);
  await p.locator('#activity-start-sort').tap();await wait(()=>document.getElementById('activity-dialog').open);
  await progress(0,12);const initial=await board();assert.equal(initial.length,12);assert.ok(initial.every(c=>c.symbol!==null));
  await cell(0).tap();await bin((initial[0].symbol+1)%3).tap();await wait(()=>document.getElementById('activity-message').textContent.includes('другую ячейку'));
  await settled();await progress(0,12);assert.deepEqual(await wallet(),{coins:0,tokens:0,count:5});
  // Wrong-bin rejection keeps the selected item, without a recorded move.
  await bin(initial[0].symbol).tap();await progress(1,12);
  await p.reload();await ready();await walletWait(0,0,5);
  assert.match(await p.locator('#activity-resume').innerText(),/1\/12/);await p.locator('#activity-resume').tap();await progress(1,12);
  const resumed=await board();assert.deepEqual(resumed.map(c=>c.symbol),initial.map(c=>c.symbol));assert.equal(resumed[0].sorted,true);
  await p.screenshot({path:'game-i5-proof/'+name+'-sort.png'});
  for(let i=1;i<11;i++){
   await cell(i).tap();await bin(resumed[i].symbol).tap();await progress(i+1,12);
  }
  // Real IDB abort on the final rewarding move: no acknowledgement, no
  // wallet credit and no lost progress; the same item can be retried.
  await p.evaluate(()=>{
   const put=IDBObjectStore.prototype.put;
   IDBObjectStore.prototype.put=function(...args){
    const req=put.apply(this,args);
    if(this.name==='game'&&args[1]==='active'){
     IDBObjectStore.prototype.put=put;
     req.addEventListener('success',()=>this.transaction.abort(),{once:true});
    }
    return req;
   };
  });
  await cell(11).tap();await bin(resumed[11].symbol).tap();
  await wait(()=>document.getElementById('activity-message').textContent.includes('Действие не выполнено'));
  await progress(11,12);assert.deepEqual(await wallet(),{coins:0,tokens:0,count:5});
  await bin(resumed[11].symbol).tap();
  await wait(()=>!document.getElementById('activity-finish').hidden&&!document.getElementById('activity-close').disabled);
  await walletWait(10,2,5);assert.match(await p.locator('#activity-finish-text').innerText(),/10 монет/);
  await p.locator('#activity-close').tap();
  await p.locator('#activity-start-pairs').tap();await wait(()=>document.getElementById('activity-dialog').open);await progress(0,6);
  assert.ok((await board()).every(c=>c.symbol===null));
  await p.locator('#activity-hint').tap();await wait(()=>document.getElementById('activity-hint').getAttribute('aria-pressed')==='true'&&!document.getElementById('activity-close').disabled);
  const cards=await board();assert.ok(cards.every(c=>c.symbol!==null));
  await p.screenshot({path:'game-i5-proof/'+name+'-pairs.png'});
  for(let symbol=0;symbol<6;symbol++){
   const indices=cards.filter(c=>c.symbol===symbol).map(c=>c.index);assert.equal(indices.length,2);
   await cell(indices[0]).tap();await settled();await cell(indices[1]).tap();
   if(symbol<5)await progress(symbol+1,6);
  }
  await wait(()=>!document.getElementById('activity-finish').hidden&&!document.getElementById('activity-close').disabled);await walletWait(20,4,5);
  await p.locator('#activity-close').tap();await p.locator('#activity-start-sort').tap();await wait(()=>document.getElementById('activity-dialog').open);
  p.once('dialog',d=>d.dismiss());await p.locator('#activity-cancel').tap();assert.equal(await p.locator('#activity-dialog').isVisible(),true);
  p.once('dialog',d=>d.accept());await p.locator('#activity-cancel').tap();await wait(()=>!document.getElementById('activity-dialog').open);await walletWait(20,4,5);
  assert.match(await p.locator('#activity-total').innerText(),/2/);
  const raw=JSON.parse(await exportFile());assert.equal(raw.version,4);assert.equal(raw.state.ruleset,ACTIVITIES_RULESET);assert.equal(raw.state.rounds.length,3);assert.equal(raw.state.incomeEvents.length,0);
  assert.equal(await oldRaw(),oldBefore);
  // Earned currency works in the actual accepted box scene.
  await nav('boxes.html');assert.deepEqual(await wallet(),{coins:20,tokens:4,count:5});
  await p.locator('[data-slot="0"]').tap();await wait(()=>boxLabState().mode==='inspect');assert.match(await p.locator('#primary').innerText(),/10 монет/);
  await p.locator('#primary').tap();await wait(()=>boxLabState().mode==='sealed'&&!boxLabState().busy);assert.deepEqual(await wallet(),{coins:10,tokens:4,count:5});
  await p.locator('#skip').tap();await wait(()=>boxLabState().mode==='revealed'&&!boxLabState().busy&&!boxLabState().visual.loading&&!!boxLabState().visual.loadedId);
  assert.deepEqual(await wallet(),{coins:10,tokens:4,count:6});
  await nav('room.html');await wait(()=>!galleryState().busy&&galleryState().visual.pending===0&&!galleryState().visual.settling);assert.equal((await p.evaluate(()=>galleryState())).owned.items.length,6);
  await nav('index.html');await walletWait(10,4,6);assert.equal(await oldRaw(),oldBefore);
  await p.setViewportSize({width:320,height:568});assert.ok(await fit());await p.locator('#activity-start-pairs').tap();await wait(()=>document.getElementById('activity-dialog').open);
  assert.ok(await p.evaluate(()=>{const r=document.getElementById('activity-dialog').getBoundingClientRect(),g=document.getElementById('activity-grid').getBoundingClientRect();return r.top>=-1&&r.bottom<=innerHeight+1&&g.width>0&&g.height>0}));
  await p.locator('#activity-close').tap();assert.deepEqual(errors,[]);
  console.log('I5BC_BROWSER_PASS '+JSON.stringify({name,legacyExact:true,upgrade:true,zeroWalletRecovered:true,sort:1,pairs:1,cancel:true,resume:true,gifts:true,duplicateGiftBlocked:true,wrongBin:true,finalRewardAbort:true,hiddenCards:true,boxPurchase:true,coins:10,tokens:4,collection:6,backup:true,compact:true}));
  await ctx.close();
  // Fresh profile can start directly in the boutique, without a purchase.
  const freshCtx=await browser.newContext({viewport:{width:320,height:568},hasTouch:true,isMobile:true});
  const f=await freshCtx.newPage();await f.goto(origin+'/');await f.waitForFunction(()=>document.body.dataset.ready==='true');await f.locator('#income-create').tap();
  await f.waitForFunction(()=>document.getElementById('game-coins').textContent==='50'&&!document.getElementById('activity-start-sort').disabled);
  assert.equal(await f.locator('#game-tokens').textContent(),'10');
  await playBurger(f);
  await freshCtx.close();
 }finally{await browser.close()}
}}finally{await new Promise(r=>server.close(r))}
