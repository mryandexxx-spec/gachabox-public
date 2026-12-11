import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('dist');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.txt':'text/plain','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{try{const path=resolve(root,'.'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html'));if(!path.startsWith(root+sep))throw Error('path');const data=await readFile(path);res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'});res.end(data);}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));await mkdir('lab-proof',{recursive:true});
const browserName=process.env.LAB_BROWSER==='webkit'?'webkit':'chromium';
let browser;
try{
 browser=browserName==='webkit'?await webkit.launch({headless:true}):await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 for(const engine of ['three','babylon']){
  const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  const start=Date.now();await page.goto('http://127.0.0.1:'+server.address().port+'/?engine='+engine);
  await page.waitForFunction(()=>['true','error'].includes(document.body.dataset.ready),null,{timeout:30000});
  assert.equal(await page.locator('body').getAttribute('data-ready'),'true',await page.locator('#note').innerText());
  console.log('BOOT '+JSON.stringify({browser:browserName,engine,ms:Date.now()-start}));
  const fits=()=>page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#drop').getBoundingClientRect().bottom<=innerHeight+1&&document.querySelector('#aim-toggle').getBoundingClientRect().bottom<=innerHeight+1);
  assert.equal(await fits(),true);
  const aid=page.locator('#aim-toggle');
  assert.equal(await aid.getAttribute('aria-pressed'),'false');
  assert.equal(await page.evaluate(()=>window.labState().aimVisible),false);
  assert.equal(await page.locator('#aim-help').isVisible(),false);
  const oldAttempt=await page.evaluate(()=>window.labState().attempts);
  await aid.tap();await page.waitForFunction(()=>window.labState().aimVisible===true);
  assert.equal(await aid.getAttribute('aria-pressed'),'true');
  assert.equal(await page.evaluate(()=>window.labState().attempts),oldAttempt);
  await page.reload();await page.waitForFunction(()=>document.body.dataset.ready==='true',null,{timeout:30000});
  assert.equal(await aid.getAttribute('aria-pressed'),'true');assert.equal(await page.evaluate(()=>window.labState().aimVisible),true);
  await aid.tap();await page.waitForFunction(()=>window.labState().aimVisible===false);
  assert.equal(await aid.getAttribute('aria-pressed'),'false');
  await page.waitForTimeout(1100);
  await page.screenshot({path:'lab-proof/'+browserName+'-'+engine+'.png'});
  await page.locator('#angle').tap();assert.equal(await page.locator('#angle').getAttribute('aria-pressed'),'true');
  await page.waitForTimeout(200);await page.screenshot({path:'lab-proof/'+browserName+'-'+engine+'-top.png'});
  await page.locator('#angle').tap();assert.equal(await page.locator('#angle').getAttribute('aria-pressed'),'false');
  await page.locator('#sound').tap();assert.equal(await page.locator('#sound').getAttribute('aria-pressed'),'false');
  // Real pointer movement: diagonal analog drag, then release and cancellation.
  const before=await page.evaluate(()=>window.labState()),box=await page.locator('#joystick').boundingBox();
  const x=box.x+box.width/2,y=box.y+box.height/2,d=box.width*.22;
  if(browserName==='chromium'){
   const session=await page.context().newCDPSession(page);
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
   await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+d,y:y+d}]});
   await page.waitForTimeout(600);
   await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   const after=await page.evaluate(()=>window.labState());assert.ok(after.x>before.x+.04&&after.z>before.z+.04,engine+' native diagonal touch');
   await page.waitForTimeout(250);const stopped=await page.evaluate(()=>window.labState());assert.ok(Math.hypot(stopped.x-after.x,stopped.z-after.z)<.04,engine+' release');
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x+d,y}]});await session.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
   const cancelled=await page.evaluate(()=>window.labState());await page.waitForTimeout(200);const later=await page.evaluate(()=>window.labState());assert.ok(Math.hypot(later.x-cancelled.x,later.z-cancelled.z)<.04,engine+' cancel');
  }else{
   await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+d,y+d,{steps:5});await page.waitForTimeout(600);await page.mouse.up();
   const after=await page.evaluate(()=>window.labState());assert.ok(after.x>before.x+.04&&after.z>before.z+.04,engine+' diagonal pointer');
   await page.waitForTimeout(250);const stopped=await page.evaluate(()=>window.labState());assert.ok(Math.hypot(stopped.x-after.x,stopped.z-after.z)<.04,engine+' pointer release');
  }
  // Test the production visibilitychange handler with a simulated hidden flag;
  // this is not native iOS backgrounding or a thermal benchmark.
  async function hide(){
   return page.evaluate(()=>{
    Object.defineProperty(document,'hidden',{configurable:true,value:true});
    document.dispatchEvent(new Event('visibilitychange'));return window.labState();
   });
  }
  async function show(){
   return page.evaluate(()=>{
    delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));
    return new Promise(resolve=>requestAnimationFrame(()=>resolve(window.labState())));
   });
  }
  const movingFrom=await page.evaluate(()=>window.labState().x);
  await page.keyboard.down('ArrowLeft');
  await page.waitForFunction(x=>window.labState().x<x-.04,movingFrom,{timeout:5000});
  const hiddenIdle=await hide();await page.waitForTimeout(300);
  assert.deepEqual(await page.evaluate(()=>window.labState()),hiddenIdle,engine+' hidden idle freeze');
  await show();await page.waitForTimeout(300);
  const resumedIdle=await page.evaluate(()=>window.labState());
  assert.equal(resumedIdle.x,hiddenIdle.x,engine+' stale movement must clear');
  assert.equal(resumedIdle.z,hiddenIdle.z);
  await page.keyboard.up('ArrowLeft');
  await page.locator('[data-fixture=center]').tap();await page.locator('#drop').tap();
  await page.waitForFunction(()=>window.labState().phase==='descend'&&window.labState().visual.head.y<2.0,null,{timeout:8000});
  const hiddenDrop=await hide();assert.equal(hiddenDrop.attempts,1);
  await page.waitForTimeout(600);
  assert.deepEqual(await page.evaluate(()=>window.labState()),hiddenDrop,engine+' hidden active attempt freeze');
  const firstFrame=await show();
  assert.deepEqual(firstFrame,hiddenDrop,engine+' no elapsed-time catch-up on first resumed frame');
  await page.waitForFunction(()=>window.labState().phase==='idle'&&window.labState().attempts===1,null,{timeout:45000});
  console.log('LIFECYCLE_SMOKE '+browserName+' '+engine+' PASS (simulated visibilitychange; real input cleared; paused attempt resumed)');
  const capture=await page.evaluate(()=>window.labState());assert.equal(capture.wins,1,engine+' actual capture');assert.equal(capture.remaining,0);assert.ok(!('rose' in capture.visual),engine+' collected object removed from scene');
  await page.setViewportSize({width:320,height:568});assert.equal(await fits(),true);await page.setViewportSize({width:390,height:844});
  await page.locator('[data-fixture=empty]').tap();await aid.tap();await page.waitForFunction(()=>window.labState().aimVisible===true);await page.locator('#drop').tap();
  await page.waitForFunction(()=>window.labState().phase!=='idle'&&window.labState().aimVisible===false);
  await page.waitForFunction(()=>window.labState().phase==='idle'&&window.labState().attempts===1,null,{timeout:45000});
  assert.equal(await page.evaluate(()=>window.labState().wins),0);await page.waitForFunction(()=>window.labState().aimVisible===true);await aid.tap();await page.waitForFunction(()=>window.labState().aimVisible===false);assert.deepEqual(errors,[]);
  const emptyKeys=await page.evaluate(()=>Object.keys(window.labState().visual).sort());
  for(let i=0;i<4;i++){
   await page.locator('[data-fixture=mixed]').tap();
   await page.waitForFunction(n=>window.labState().remaining===6&&Object.keys(window.labState().visual).length===n+6,emptyKeys.length);
   await page.locator('[data-fixture=empty]').tap();
   await page.waitForFunction(n=>window.labState().remaining===0&&Object.keys(window.labState().visual).length===n,emptyKeys.length);
   assert.deepEqual(await page.evaluate(()=>Object.keys(window.labState().visual).sort()),emptyKeys,engine+' reset object registry');
  }
  assert.deepEqual(errors,[]);
  console.log('RESET_SMOKE '+browserName+' '+engine+' PASS (4 mixed/empty cycles, stable visual roots; no heap claim)');
  console.log('RENDERER_SMOKE '+browserName+' '+engine+' PASS (emulated browser, not iPhone)');await page.close();
 }
}finally{await browser?.close();await new Promise(r=>server.close(r));}
