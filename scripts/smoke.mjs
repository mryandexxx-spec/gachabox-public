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
  const fits=()=>page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#drop').getBoundingClientRect().bottom<=innerHeight+1);
  assert.equal(await fits(),true);
  await page.waitForTimeout(1100);
  await page.screenshot({path:'lab-proof/'+browserName+'-'+engine+'.png'});
  await page.locator('#angle').tap();assert.equal(await page.locator('#angle').getAttribute('aria-pressed'),'true');
  await page.waitForTimeout(200);await page.screenshot({path:'lab-proof/'+browserName+'-'+engine+'-top.png'});
  await page.locator('#angle').tap();assert.equal(await page.locator('#angle').getAttribute('aria-pressed'),'false');
  await page.locator('#sound').tap();assert.equal(await page.locator('#sound').getAttribute('aria-pressed'),'false');
  // Native input via Chromium CDP; WebKit uses real mouse pointer hold + touch tap.
  const before=await page.evaluate(()=>window.labState().x),box=await page.locator('[data-dir=right]').boundingBox();
  const x=box.x+box.width/2,y=box.y+box.height/2;
  if(browserName==='chromium'){
   const session=await page.context().newCDPSession(page);
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
   await page.waitForTimeout(600);
   await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   const after=await page.evaluate(()=>window.labState().x);assert.ok(after>before+.04,engine+' native touch hold');
   await page.waitForTimeout(250);assert.ok(Math.abs(await page.evaluate(()=>window.labState().x)-after)<.04,engine+' release');
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await session.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
   const cancelled=await page.evaluate(()=>window.labState().x);await page.waitForTimeout(200);assert.ok(Math.abs(await page.evaluate(()=>window.labState().x)-cancelled)<.04,engine+' cancel');
  }else{
   await page.mouse.move(x,y);await page.mouse.down();await page.waitForTimeout(600);await page.mouse.up();
   assert.ok(await page.evaluate(()=>window.labState().x)>before+.04,engine+' pointer hold');
  }
  await page.setViewportSize({width:320,height:568});assert.equal(await fits(),true);await page.setViewportSize({width:390,height:844});
  await page.locator('[data-fixture=empty]').tap();await page.locator('#drop').tap();
  await page.waitForFunction(()=>window.labState().phase==='idle'&&window.labState().attempts===1,null,{timeout:45000});
  assert.equal(await page.evaluate(()=>window.labState().wins),0);assert.deepEqual(errors,[]);
  console.log('RENDERER_SMOKE '+browserName+' '+engine+' PASS (emulated browser, not iPhone)');await page.close();
 }
}finally{await browser?.close();await new Promise(r=>server.close(r));}
