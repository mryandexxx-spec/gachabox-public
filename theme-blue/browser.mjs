import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
const roots=resolve('blue-dist'),test=resolve('blue-test-dist'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.glb':'model/gltf-binary','.png':'image/png','.svg':'image/svg+xml','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{
 const path=new URL(req.url,'http://127.0.0.1').pathname,testing=path.startsWith('/__test/'),base=testing?test:roots,rel=testing?path.slice(8):path.slice(1),p=resolve(base,rel.endsWith('/')?rel+'index.html':rel);
 if(!p.startsWith(base+sep))throw Error('path');const bytes=await readFile(p);res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(bytes);
}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;await mkdir('blue-proof',{recursive:true});
const load=async(page,path)=>{await page.goto(origin+path);await page.waitForFunction(()=>['true','error'].includes(document.body.dataset.ready),null,{timeout:30000});assert.equal(await page.locator('body').getAttribute('data-ready'),'true');};
const frame=page=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const rgba=async(page,buffer)=>page.evaluate(async base64=>{const img=new Image();img.src='data:image/png;base64,'+base64;await img.decode();const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);const a=x.getImageData(0,0,c.width,c.height).data;let blue=0,rose=0,n=0;
 for(let y=Math.floor(c.height*.12);y<Math.floor(c.height*.88);y++)for(let i=Math.floor(c.width*.10);i<Math.floor(c.width*.90);i++){const p=(y*c.width+i)*4,r=a[p],g=a[p+1],b=a[p+2];if(a[p+3]<128)continue;n++;if(b-r>=9&&b>=g+1&&g>=r-5)blue++;if(r-g>=9&&b>=g-8&&r>b+4)rose++;}
 return {blue:blue/n,rose:rose/n};
},buffer.toString('base64'));
const proof=async(page,name,suffix)=>{await frame(page);await page.screenshot({path:'blue-proof/'+name+'-'+suffix+'.png'});return rgba(page,await page.locator('canvas').screenshot());};
const fits=page=>page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('.panel').getBoundingClientRect().bottom<=innerHeight+1&&document.querySelector('canvas').clientHeight>=110);
const roomState=p=>p.evaluate(()=>window.galleryState()),clawState=p=>p.evaluate(()=>window.labState());
const sorted=a=>[...a].sort((a,b)=>a.id.localeCompare(b.id));
async function gallery(ctx,page,name){
 const h=await ctx.newPage();await h.goto(origin+'/__test/harness.html');await h.waitForFunction(()=>!!window.testRoom);
 const snapshot=await h.evaluate(async()=>{const source=await testRoom.seed();const old=await testRoom.legacyLayout();const s=await testRoom.openRoomStore();try{const initial=await s.getState(),filled=await s.commit({type:'auto'},initial.layout.revision,initial.layout.source.sessionId);return {source,old,layout:filled.layout};}finally{s.close();}});
 await page.bringToFront();
 await load(page,'/__test/baseline-room-r2/');await page.waitForFunction(()=>galleryState().visual.pending===0&&galleryState().visual.rootIds.length===7,null,{timeout:30000});const old=await roomState(page);assert.deepEqual(old.layout,snapshot.layout);const before=await proof(page,name,'room-before');
 await load(page,'/room-blue/');await page.waitForFunction(()=>galleryState().visual.pending===0&&galleryState().visual.rootIds.length===7,null,{timeout:30000});
 const next=await roomState(page);assert.deepEqual(next.layout,snapshot.layout);assert.deepEqual(next.owned,old.owned);assert.deepEqual(sorted(next.visual.poses),sorted(old.visual.poses));assert.deepEqual(sorted(next.visual.furniture),sorted(old.visual.furniture));assert.deepEqual(next.supports,old.supports);assert.deepEqual(next.furnitureBounds,old.furnitureBounds);assert.equal(next.visual.templates.length,5);assert.equal(next.visual.errors,0);assert.equal(next.album.unique,5);assert.ok(await fits(page));
 const css=await page.evaluate(()=>({body:getComputedStyle(document.body).backgroundColor,ink:getComputedStyle(document.body).color,stage:getComputedStyle(document.querySelector('#stage')).backgroundColor}));assert.deepEqual(css,{body:'rgb(231, 240, 247)',ink:'rgb(48, 72, 94)',stage:'rgb(220, 234, 244)'});
 const after=await proof(page,name,'room-blue');assert.ok(after.blue>before.blue+.08,JSON.stringify({before,after}));console.log('BLUE_ROOM_PIXELS '+name+' '+JSON.stringify({before,after,css}));
 await page.locator('#album').tap();assert.equal(await page.locator('#cards img').count(),5);assert.equal(await page.locator('#cards .locked').count(),1);assert.ok(!(await page.locator('#cards').innerText()).includes('Лунный олень'));await page.screenshot({path:'blue-proof/'+name+'-room-album.png'});await page.locator('#album-close').tap();await page.waitForFunction(()=>!document.querySelector('#album-sheet').open);await frame(page);assert.equal(page.url(),origin+'/room-blue/','dialog close must not activate underlying navigation');
 await page.locator('#furniture').tap();await page.locator('#furniture-select').selectOption('cabinet');await page.waitForFunction(()=>!galleryState().visual.settling);await page.locator('#floor-z').evaluate(e=>{e.value='-.52';e.dispatchEvent(new Event('input',{bubbles:true}));});assert.equal((await roomState(page)).furnitureVerdict.valid,true);await page.locator('#furniture-cancel').tap();await page.waitForFunction(()=>galleryState().furnitureDraft===null);await page.locator('#furniture-done').tap();assert.deepEqual((await roomState(page)).layout,snapshot.layout);
 await page.locator('#style').tap();assert.equal(await page.locator('#style-walls option[value="ivory"]').textContent(),'Голубой фарфор');assert.equal(await page.locator('#style-display option[value="champagne"]').textContent(),'Синий и шампань');await page.locator('#style-close').tap();await page.waitForFunction(()=>!document.querySelector('#style-sheet').open);await frame(page);assert.equal(page.url(),origin+'/room-blue/','style close must not navigate');
 await page.locator('#style').press('Enter');assert.equal(await page.locator('#style-sheet').evaluate(e=>e.open),true,'keyboard activation');await page.locator('#style-close').press('Enter');assert.equal(await page.locator('#style-sheet').evaluate(e=>e.open),false,'keyboard close');
 await page.setViewportSize({width:320,height:568});assert.ok(await fits(page));await page.setViewportSize({width:390,height:844});
 const unchanged=await h.evaluate(async()=>{const r=await testRoom.openRoomStore();try{return {source:await testRoom.rawSource(),old:await testRoom.rawLegacy(),layout:(await r.getState()).layout};}finally{r.close();}});assert.deepEqual(unchanged,snapshot);await h.close();
 // A new physical gesture must still be able to follow a real link.
 await page.route(origin+'/forest-boxes/',r=>r.fulfill({status:200,contentType:'text/html',body:'<!doctype html><title>Navigation probe</title>'}));
 await Promise.all([page.waitForURL(origin+'/forest-boxes/'),page.locator('nav a').tap()]);assert.equal(await page.title(),'Navigation probe');
 console.log('BLUE_ROOM '+name+' PASS exact same real instances, layout, geometry, style keys and placement rollback');
}
async function claw(page,name){
 await load(page,'/__test/baseline-forest-claw/');let s=await clawState(page);assert.equal(s.remaining,4);const before=await proof(page,name,'claw-before');
 await load(page,'/claw-blue/');s=await clawState(page);assert.equal(s.remaining,4);assert.equal(s.resources.templates,2);assert.equal(Object.values(s.visual).filter(x=>x.assetId).length,4);assert.ok(await fits(page));
 const css=await page.evaluate(()=>({ink:getComputedStyle(document.documentElement).color,stage:getComputedStyle(document.querySelector('.stage')).backgroundColor}));assert.deepEqual(css,{ink:'rgb(48, 72, 94)',stage:'rgb(220, 234, 244)'});
 const after=await proof(page,name,'claw-blue');assert.ok(after.blue>before.blue+.08,JSON.stringify({before,after}));console.log('BLUE_CLAW_PIXELS '+name+' '+JSON.stringify({before,after,css}));
 await page.locator('#angle').tap();await page.waitForTimeout(100);await proof(page,name,'claw-top');await page.locator('#angle').tap();
 const aim=page.locator('#aim-toggle');if(!(await clawState(page)).aimVisible){await aim.tap();await page.waitForFunction(()=>labState().aimVisible);}
 const stick=await page.locator('#joystick').boundingBox(),x=stick.x+stick.width/2,y=stick.y+stick.height/2,oldX=(await clawState(page)).x;
 if(name==='chromium'){const cdp=await page.context().newCDPSession(page);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+stick.width*.34,y}]});await page.waitForFunction(v=>labState().x>v+.12,oldX,{timeout:3000});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();}
 else{await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+stick.width*.34,y,{steps:5});await page.waitForFunction(v=>labState().x>v+.12,oldX,{timeout:3000});await page.mouse.up();}
 await page.locator('[data-fixture="owl"]').tap();await page.waitForFunction(()=>labState().fixture==='owl'&&labState().remaining===1);await page.locator('#drop').tap();await page.waitForFunction(()=>labState().attempts===1&&labState().phase==='idle'&&labState().wins===1,null,{timeout:25000});s=await clawState(page);assert.equal(s.captured[0].assetId,'owl');assert.ok(s.captured[0].lift>.4&&s.captured[0].speed<.35);
 await page.locator('[data-fixture="empty"]').tap();await page.waitForFunction(()=>labState().fixture==='empty'&&labState().remaining===0);await page.locator('#drop').tap();await page.waitForFunction(()=>labState().attempts===1&&labState().phase==='idle',null,{timeout:25000});assert.equal((await clawState(page)).wins,0);
 await page.setViewportSize({width:320,height:568});assert.ok(await fits(page));console.log('BLUE_CLAW '+name+' PASS real capture, empty miss, joystick and compact layout');
}
try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
 const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});
 try{const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});const page=await ctx.newPage(),errors=[],requests=[];page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>requests.push(r.url()));
 try{await gallery(ctx,page,name);await claw(page,name);assert.deepEqual(errors,[]);assert.ok(requests.every(u=>u.startsWith(origin)||u.startsWith('blob:')||u.startsWith('data:')));}
 catch(e){console.log('BLUE_FAILURE '+name+' '+JSON.stringify({error:String(e),errors,room:await roomState(page).catch(()=>null),claw:await clawState(page).catch(()=>null)}));await page.screenshot({path:'blue-proof/'+name+'-failure.png'}).catch(()=>{});throw e;}finally{await ctx.close();}
 }finally{await browser.close();}
}}finally{await new Promise(r=>server.close(r));}
