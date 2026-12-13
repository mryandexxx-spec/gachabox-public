import {chromium,webkit} from 'playwright';
import {build} from 'esbuild';
import {FIELD} from './claw-stock.mjs';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import {createSeriesRegistry} from './registry.mjs';
import {createSeriesGameCore} from '../game-core/state.mjs';
import {extraDefinitions,extraGeometry,presentation} from '../game-c7-input/content-pack.mjs';
import {PROFILE,forestDraw} from './fixture.mjs';
import {requestFor} from '../game-core/adapters.mjs';
const R=createSeriesRegistry(extraDefinitions,{geometry:extraGeometry,presentation}),G=createSeriesGameCore(R),dbName='gachabox-game-c6d-private-review-v5';
let s=G.newGame({profileId:PROFILE,draw:forestDraw()}),n=0;
const apply=c=>{s=G.applyCommand(s,requestFor(s,c,'seed-'+(++n)),{draw:()=>0,today:'2026-12-12'})};
const low=G.encodeSave(s);for(let i=0;i<4;i++){const boxId=G.playerView(s).box.shelf[i].boxId;for(const action of ['acquire','skip','leave'])apply({type:'box',action,boxId})}
const high=G.encodeSave(s);assert.equal(s.progress.level,3);const proof=JSON.parse(await readFile('game-c7-proof/manual-win.json','utf8'));assert.ok(proof.browserAims?.length);
const root=resolve('game-c7-preview'),mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.glb':'model/gltf-binary','.png':'image/png','.svg':'image/svg+xml','.txt':'text/plain'};
// Test-only renderer of genuine Node physical receipts; never in the release tree.
const testBundle=(await build({stdin:{contents:"import {createWinPopup} from './game-ui/claw-win.mjs'; window.testPopup=createWinPopup(()=>{});",resolveDir:process.cwd()},bundle:true,format:'esm',target:'safari17',write:false,plugins:[{name:'exact-content',setup(b){b.onResolve({filter:/^\.\/content\.mjs$/},args=>args.importer.endsWith('/game-series/registry.mjs')?{path:'./content-pack.mjs',external:true}:null)}}]})).outputFiles[0].contents;
const server=createServer(async(req,res)=>{try{const path=new URL(req.url,'http://127.0.0.1').pathname;
 if(path==='/__popup-test.html'){res.writeHead(200,{'Content-Type':'text/html'});res.end('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/claw-win.css"><script type="module" src="/__popup-test.js"></script>');return}
 if(path==='/__popup-test.js'){res.writeHead(200,{'Content-Type':'text/javascript'});res.end(testBundle);return}
 const p=resolve(root,'.'+path.replace(/\/$/,'/index.html'));if(!p.startsWith(root+sep))throw Error('path');res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(await readFile(p))}catch{if(!res.headersSent)res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
await mkdir('game-c7-proof',{recursive:true});
try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
 const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});try{
  for(const [level,save] of [[1,low],[3,high]]){
   const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true,acceptDownloads:true});
   const p=await ctx.newPage(),errors=[],requests=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',req=>requests.push(req.url()));
   // Deterministic field shuffle only in test context, no production debug grant path.
   await ctx.addInitScript(seed=>{window.__testFieldSeed=seed;const original=crypto.getRandomValues.bind(crypto);crypto.getRandomValues=a=>{if(a instanceof Uint32Array&&a.length===1){a[0]=window.__testFieldSeed;return a}return original(a)}},proof.browserAims[0].seed);
   const wait=(fn,arg,timeout=60000)=>p.waitForFunction(fn,arg,{timeout});const ready=async()=>{await wait(()=>['true','error'].includes(document.body.dataset.ready),null,120000);assert.equal(await p.locator('body').getAttribute('data-ready'),'true',await p.locator('body').innerText())};
   const fit=()=>p.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.getElementById('game-nav').getBoundingClientRect().bottom<=innerHeight+1);
   await p.goto(origin+'/');await ready();p.once('dialog',d=>d.accept());await p.locator('#save-file').setInputFiles({name:'save.json',mimeType:'application/json',buffer:Buffer.from(save)});await wait(count=>Number(document.getElementById('game-count').textContent)===count,level===1?0:4);
   await Promise.all([p.waitForURL('**/claw.html'),p.locator('[data-game-route="claw.html"]').tap()]);await ready();assert.ok(await fit());
   let v=await p.evaluate(()=>gameClawState());assert.equal(v.physics.total,FIELD.total);assert.equal(v.physics.remaining,FIELD.minimumPrizes);assert.equal(v.physics.fillers,FIELD.total-FIELD.minimumPrizes);assert.equal(v.resources.templates,level===1?5:24);assert.equal(v.physics.divider,.68);assert.equal(v.popup,false);assert.ok(!requests.some(u=>u.includes('/moon-deer/')));assert.ok(!requests.some(u=>u.includes('/detail.glb')));if(level===1)assert.ok(!requests.some(u=>u.includes('/fan-')));
   // A ready flag and instantiated mesh roots are not proof of composited WebGL pixels.
   // Observe two consecutive nonblank screenshots without manual render, input or resize.
   const paintSamples=[];let consecutive=0;
   for(let i=0;i<12;i++){
    if(i)await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const bytes=await p.locator('#view').screenshot({timeout:10000});
    const sample=await p.evaluate(async encoded=>{
     const image=new Image();image.src='data:image/png;base64,'+encoded;await image.decode();
     const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
     const c=canvas.getContext('2d');c.drawImage(image,0,0,64,64);const pixels=c.getImageData(0,0,64,64).data;
     const colors=new Map();let total=0;
     for(let y=9;y<55;y++)for(let x=5;x<59;x++){const k=(y*64+x)*4,key=(pixels[k]<<16)|(pixels[k+1]<<8)|pixels[k+2];colors.set(key,(colors.get(key)||0)+1);total++;}
     return {colors:colors.size,coverage:1-Math.max(...colors.values())/total};
    },bytes.toString('base64'));
    const valid=sample.colors>=80&&sample.coverage>=.15;paintSamples.push({...sample,valid});
    consecutive=valid?consecutive+1:0;
    if(consecutive>=2){await p.locator('#view').screenshot({path:'game-c7-proof/'+name+'-level'+level+'-canvas.png'});break;}
   }
   console.log('C7_FIRST_PAINT '+JSON.stringify({name,level,samples:paintSamples}));
   await p.screenshot({path:'game-c7-proof/'+name+'-level'+level+'.png'});
   assert.ok(consecutive>=2,'No actual composited claw scene: '+name+' L'+level);
   if(level===1){
    const move=async(axis,target)=>{
     const pos=()=>p.evaluate(a=>gameClawState().physics[a],axis),r=await p.locator('#joystick').boundingBox(),cx=r.x+r.width/2,cy=r.y+r.height/2;
     for(let i=0;i<5;i++){
      const before=await pos(),distance=target-before;if(Math.abs(distance)<.021)return;
      const sign=Math.sign(distance),norm=Math.abs(distance)>.12?.84:.32,epsilon=norm>.5?.045:.008;
      await p.mouse.move(cx,cy);await p.mouse.down();
      try{
       await p.mouse.move(cx+(axis==='x'?sign*norm*r.width*.32:0),cy+(axis==='z'?sign*norm*r.width*.32:0));
       await wait(({axis,target,sign,epsilon})=>sign*(target-gameClawState().physics[axis])<=epsilon,{axis,target,sign,epsilon},45000);
      }catch(e){const d=await p.evaluate(()=>gameClawState());throw Error('JOYSTICK_AIM '+JSON.stringify({axis,target,before,after:d.physics[axis],fault:d.runtime.fault,busy:d.runtime.busy,paused:d.runtime.paused,phase:d.physics.phase})+' '+e.message)}
      finally{await p.mouse.up()}
     }
     assert.ok(Math.abs(target-await pos())<.025,'aim '+axis+' not reached');
    };
    // Real pointer movement and physical drops on the unmodified integrated build.
    // Aim perturbations and idle time are qualified in Node first. A normal
    // miss is allowed, but each engine must still produce a real toy capture.
    let won=false;
    for(let trial=0;trial<Math.min(2,proof.browserAims.length);trial++){
     const aim=proof.browserAims[trial];
     if(trial){
      await p.evaluate(seed=>{window.__testFieldSeed=seed},aim.seed);
      await p.locator('#refill').tap();
      await wait(()=>{const s=gameClawState();return !document.getElementById('drop').disabled&&s.physics.attempts===0&&s.physics.total===43});
     }
     const before=await p.evaluate(()=>gameClawState());
     await move('x',aim.x);await move('z',aim.z);
     const aimed=await p.evaluate(()=>gameClawState().physics);
     await p.locator('#drop').tap();await wait(()=>gameClawState().runtime.active);
     await wait(()=>!gameClawState().runtime.active&&!gameClawState().runtime.busy&&gameClawState().runtime.lastResult?.mode==='finished',null,120000);
     v=await p.evaluate(()=>gameClawState());const result=v.runtime.lastResult;
     const captured=v.physics.captured.length-before.physics.captured.length,fillers=v.physics.discardedFillers-before.physics.discardedFillers;
     assert.equal(v.runtime.wallet.tokens,before.runtime.wallet.tokens-1);assert.equal(v.runtime.inventoryCount,before.runtime.inventoryCount+captured);
     assert.equal(result.items.length,captured);assert.equal(result.prizes,captured);assert.equal(result.fillers,fillers);assert.equal(result.total,captured+fillers);
     console.log('C7_R2_MANUAL '+JSON.stringify({name,trial,seed:aim.seed,target:[aim.x,aim.z],actual:[aimed.x,aimed.z],prizes:captured,fillers}));
     if(result.total){
      await wait(()=>document.getElementById('claw-win').open);
      assert.equal(await p.locator('#claw-win .claw-win-card:not(.claw-win-filler)').count(),result.prizes);
      assert.equal(await p.locator('#claw-win .claw-win-filler').count(),result.fillers?1:0);
      for(const attr of ['prizes','fillers','total'])assert.equal(await p.locator('#claw-win-summary').getAttribute('data-'+attr),String(result[attr]));
      assert.ok(await p.locator('#drop').isDisabled());
      await p.locator('#claw-win').screenshot({path:'game-c7-proof/'+name+'-attempt-'+trial+'.png',animations:'disabled'});
      await p.locator('#claw-win-done').tap();await wait(()=>!document.getElementById('claw-win').open);
      assert.equal(await p.evaluate(()=>gameClawState().runtime.inventoryCount),v.runtime.inventoryCount);
     }else assert.equal(v.popup,false);
     if(captured){won=true;break;}
    }
    assert.ok(won,'No real manual toy win after qualified browser aims: '+name);
   }
   assert.equal(errors.length,0,errors.join('\n'));assert.ok(requests.every(u=>u.startsWith(origin)||u.startsWith('data:')||u.startsWith('blob:')));console.log('C7_BROWSER_PASS '+JSON.stringify({name,level,templates:v.resources.templates,prizes:v.physics.remaining,fillers:v.physics.fillers,captures:v.physics.captured.length,popup:v.popup,compact:true}));await ctx.close();
  }
  for(const key of ['multi','mixed','fillersOnly']){
   const receipt=proof.cases[key]?.result??(key==='fillersOnly'?{attemptId:'presentation-only-filler',mode:'finished',items:[],prizes:0,fillers:2,total:2}:null);assert.ok(receipt,key);
   const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});try{
    const p=await ctx.newPage();await p.goto(origin+'/__popup-test.html');await p.waitForFunction(()=>!!window.testPopup);
    assert.equal(await p.evaluate(r=>testPopup.show(r),receipt),true);assert.equal(await p.locator('#claw-win').evaluate(d=>d.open),true);
    assert.equal(await p.locator('.claw-win-card:not(.claw-win-filler)').count(),receipt.prizes);assert.equal(await p.locator('.claw-win-filler').count(),receipt.fillers?1:0);
    for(const attr of ['prizes','fillers','total'])assert.equal(await p.locator('#claw-win-summary').getAttribute('data-'+attr),String(receipt[attr]));
    const b=await p.locator('#claw-win-done').boundingBox();assert.ok(b&&b.y>=0&&b.y+b.height<=844);
    await p.locator('#claw-win').screenshot({path:'game-c7-proof/'+name+'-popup-'+key+'.png',animations:'disabled'});
    await p.locator('#claw-win-done').tap();await p.waitForFunction(()=>!document.getElementById('claw-win').open);assert.equal(await p.evaluate(r=>testPopup.show(r),receipt),false);
    console.log('C7_R2_POPUP_PASS '+JSON.stringify({name,key,prizes:receipt.prizes,fillers:receipt.fillers,total:receipt.total,physicalReceipt:!!proof.cases[key]}));
   }finally{await ctx.close()}
  }
 }finally{await browser.close()}
}}finally{await new Promise(r=>server.close(r))}
