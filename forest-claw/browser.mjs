import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('forest-claw-dist'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.glb':'model/gltf-binary','.svg':'image/svg+xml','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{const p=resolve(root,'.'+new URL(req.url,'http://127.0.0.1').pathname.replace(/\/$/,'/index.html'));if(!p.startsWith(root+sep))throw Error('path');const data=await readFile(p);res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream'});res.end(data);}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));await mkdir('forest-claw-proof',{recursive:true});const origin='http://127.0.0.1:'+server.address().port;
try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
 const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});try{
  const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});const errors=[],requests=[];page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>requests.push(r.url()));
  const state=()=>page.evaluate(()=>window.labState()),fits=()=>page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#drop').getBoundingClientRect().bottom<=innerHeight+1&&document.querySelector('#aim-toggle').getBoundingClientRect().bottom<=innerHeight+1);
  await page.goto(origin);await page.waitForFunction(()=>['true','error'].includes(document.body.dataset.ready),null,{timeout:30000});assert.equal(await page.locator('body').getAttribute('data-ready'),'true',await page.locator('#note').innerText());assert.ok(await fits());let s=await state();assert.equal(s.remaining,4);assert.equal(s.resources.templates,2);assert.equal(requests.filter(u=>u.endsWith('.glb')).length,2);assert.equal(Object.values(s.visual).filter(v=>v.assetId).length,4);
  await page.screenshot({path:'forest-claw-proof/'+name+'-mixed.png'});await page.locator('#angle').tap();await page.waitForTimeout(100);await page.screenshot({path:'forest-claw-proof/'+name+'-top.png'});await page.locator('#angle').tap();
  const aim=page.locator('#aim-toggle');assert.equal(s.aimVisible,false);await aim.tap();await page.waitForFunction(()=>window.labState().aimVisible);await aim.tap();
  const stick=await page.locator('#joystick').boundingBox(),x=stick.x+stick.width/2,y=stick.y+stick.height/2,oldX=(await state()).x;
  if(name==='chromium'){const cdp=await page.context().newCDPSession(page);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+stick.width*.34,y}]});await page.waitForFunction(v=>window.labState().x>v+.12,oldX,{timeout:3000});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();}
  else{await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+stick.width*.34,y,{steps:5});await page.waitForFunction(v=>window.labState().x>v+.12,oldX,{timeout:3000});await page.mouse.up();}
  await page.waitForTimeout(120);const released=(await state()).x;await page.waitForTimeout(160);assert.ok(Math.abs((await state()).x-released)<.02);
  for(const [fixture,id] of [['owl','owl'],['postman','mushroom-postman']]){
   await page.locator('[data-fixture="'+fixture+'"]').tap();await page.waitForFunction(id=>window.labState().fixture===id&&Object.values(window.labState().visual).filter(x=>x.assetId).length===1,fixture);
   s=await state();assert.equal(s.remaining,1);assert.equal(s.wins,0);assert.equal(Object.values(s.visual).find(x=>x.assetId).assetId,id);
   await page.screenshot({path:'forest-claw-proof/'+name+'-'+fixture+'-start.png'});
   await page.locator('#drop').tap();await page.waitForFunction(()=>window.labState().phase==='ascend'&&Object.entries(window.labState().peak).some(([id,y])=>y-window.labState().initial[id]>.35),null,{timeout:12000});
   await page.screenshot({path:'forest-claw-proof/'+name+'-'+fixture+'-lift.png'});
   await page.waitForFunction(()=>window.labState().attempts===1&&window.labState().phase==='idle'&&window.labState().wins===1&&Object.values(window.labState().visual).every(x=>!x.assetId),null,{timeout:25000});s=await state();assert.equal(s.captured[0].assetId,id);assert.equal(s.remaining,0);assert.ok(s.captured[0].speed<.35&&s.captured[0].lift>.4);console.log('FOREST_CLAW_CAPTURE '+name+' '+fixture+' '+JSON.stringify(s.captured[0]));
  }
  await page.locator('[data-fixture="empty"]').tap();await page.waitForFunction(()=>window.labState().fixture==='empty'&&Object.values(window.labState().visual).every(x=>!x.assetId));
  await page.locator('#drop').tap();await page.waitForFunction(()=>window.labState().attempts===1&&window.labState().phase==='idle',null,{timeout:25000});assert.equal((await state()).wins,0);
  for(let i=0;i<3;i++){await page.locator('[data-fixture="mixed"]').tap();await page.waitForFunction(()=>Object.values(window.labState().visual).filter(x=>x.assetId).length===4);await page.locator('[data-fixture="empty"]').tap();await page.waitForFunction(()=>Object.values(window.labState().visual).every(x=>!x.assetId));assert.equal((await state()).resources.templates,2);}
  await page.setViewportSize({width:320,height:568});assert.ok(await fits());assert.equal(requests.filter(u=>u.endsWith('.glb')).length,2);assert.ok(requests.every(u=>u.startsWith(origin)||u.startsWith('blob:')||u.startsWith('data:')));assert.deepEqual(errors,[]);console.log('FOREST_CLAW_BROWSER '+name+' PASS (two physical captures, empty miss, joystick, reset, shared meshes, compact portrait)');await page.close();
 }finally{await browser.close();}
}}finally{await new Promise(r=>server.close(r));}
