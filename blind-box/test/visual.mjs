import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';import {readFile,mkdir} from 'node:fs/promises';import {resolve,sep,extname} from 'node:path';import assert from 'node:assert/strict';
const root=resolve('blind-dist');const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.glb':'model/gltf-binary','.md':'text/plain','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{const p=resolve(root,'.'+new URL(req.url,'http://127.0.0.1').pathname.replace(/\/$/,'/index.html'));if(!p.startsWith(root+sep))throw Error('path');const data=await readFile(p);res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream'});res.end(data);}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));await mkdir('box-proof',{recursive:true});
try{
 for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
  const browser=await type.launch(name==='chromium'?{headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{headless:true});
  try{
   const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
   const errors=[],models=[],warnings=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.text().startsWith('BOX_ACTION_FAILED'))warnings.push(m.text());});page.on('request',r=>{if(r.url().endsWith('.glb'))models.push(r.url());});
   await page.addInitScript(()=>{
    window.inputTrace=[];
    for(const type of ['pointerdown','pointerup','pointercancel','lostpointercapture','click'])document.addEventListener(type,e=>{
     const node=e.target instanceof Element?e.target.closest('button,canvas'):null;
     if(!node)return;
     window.inputTrace.push({type,target:node.id||node.dataset.slot||node.tagName,pointerType:e.pointerType??'',id:e.pointerId??null,detail:e.detail??null,x:e.clientX,y:e.clientY,disabled:!!node.disabled});
     if(window.inputTrace.length>40)window.inputTrace.shift();
    },true);
   });
   const url='http://127.0.0.1:'+server.address().port+'/';
   const boot=async()=>{await page.goto(url);await page.waitForFunction(()=>['true','error'].includes(document.body.dataset.ready));assert.equal(await page.locator('body').getAttribute('data-ready'),'true',await page.locator('#hint').innerText());};
   const state=()=>page.evaluate(()=>window.boxLabState());
   const wait=async mode=>{
    try{await page.waitForFunction(mode=>window.boxLabState().mode===mode&&!window.boxLabState().busy,mode,{timeout:15000});}
    catch(e){const diagnostic=await page.evaluate(()=>({mode:window.boxLabState?.().mode,busy:window.boxLabState?.().busy,visual:window.boxLabState?.().visual,button:document.querySelector('#primary')?.textContent,error:document.querySelector('#error')?.textContent,trace:window.inputTrace}));console.log('BOX_FAILURE '+JSON.stringify({name,expected:mode,diagnostic,errors,warnings}));await page.screenshot({path:'box-proof/'+name+'-failure.png'}).catch(()=>{});throw e;}
   };
   const fits=()=>page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('.panel').getBoundingClientRect().bottom<=innerHeight+1);
   await boot();await wait('shelf');assert.equal(await fits(),true);
   const original=(await state()).view.shelf.map(b=>b.boxId);assert.equal(models.length,0);
   await page.locator('#odds').tap();assert.equal(await page.locator('#sheet').isVisible(),true);assert.ok(!(await page.locator('#sheet-body').innerText()).includes('Рыжий котёнок'));await page.locator('#sheet-close').tap();
   await page.screenshot({path:'box-proof/'+name+'-shelf.png'});
   const point=(await state()).slots[1];assert.ok(point);await page.touchscreen.tap(point.x,point.y);await wait('inspect');
   assert.equal((await state()).selected,original[1]);await page.locator('#primary').tap();await wait('sealed');assert.equal(models.length,0);
   const box=await page.locator('#view').boundingBox();
   const session=name==='chromium'?await page.context().newCDPSession(page):null;
   async function drag(dx,dy,cancel=false){
    const r=await page.locator('#view').boundingBox(),x=r.x+r.width*.5,y=r.y+r.height*.65;
    if(name==='chromium'){const s=session;await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
     for(let i=1;i<=5;i++)await s.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx*i/5,y:y+dy*i/5}]});
     await s.send('Input.dispatchTouchEvent',{type:cancel?'touchCancel':'touchEnd',touchPoints:[]});
    }else{await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+dx,y+dy,{steps:5});await page.mouse.up();}
   }
   if(name==='chromium'){await drag(0,-box.height*.24,true);await wait('sealed');assert.equal((await state()).visual.progress,0);}
   await drag(0,-box.height*.27);await wait('carton-open');await page.screenshot({path:'box-proof/'+name+'-carton.png'});
   await page.reload();await page.waitForFunction(()=>document.body.dataset.ready==='true');await wait('carton-open');assert.equal((await state()).view.active.boxId,original[1]);assert.equal(models.length,0);
   await drag(box.width*.30,0);await wait('bag-open');assert.equal(models.length,0);await page.screenshot({path:'box-proof/'+name+'-bag.png'});
   await drag(0,-box.height*.27);await wait('revealed');await page.waitForFunction(()=>!!window.boxLabState().visual.loadedId,{timeout:20000});
   const captured=await state();assert.equal(captured.view.collection.length,1);assert.equal(captured.visual.loadedId,captured.view.active.toy.catalogId);assert.equal(models.length,1);
   await page.waitForTimeout(700);await page.screenshot({path:'box-proof/'+name+'-toy.png'});
   const a=captured.visual.angle;await drag(box.width*.17,0);assert.ok(Math.abs((await state()).visual.angle-a)>.1);
   // Keep the real immediate native touch tap after rotation. No click fallback,
   // synthetic dispatch, artificial delay or retry is used to get a PASS.
   await page.locator('#primary').tap();await wait('shelf');console.log('POST_ROTATE_TAP '+name+' PASS');const restocked=(await state()).view.shelf.map(b=>b.boxId);assert.notEqual(restocked[1],original[1]);assert.deepEqual(restocked.filter((_,i)=>i!==1),original.filter((_,i)=>i!==1));
   await page.locator('[data-slot="0"]').tap();await wait('inspect');await page.locator('#primary').tap();await wait('sealed');await page.locator('#back').tap();await wait('shelf');
   await page.locator('#owned').tap();await page.locator('#sheet-body button').first().tap();await wait('sealed');await page.locator('#skip').tap();await wait('revealed');await page.waitForFunction(()=>!!window.boxLabState().visual.loadedId,{timeout:20000});assert.equal((await state()).view.collection.length,2);
   await page.setViewportSize({width:320,height:568});assert.equal(await fits(),true);await page.locator('#primary').tap();await wait('shelf');assert.equal(await fits(),true);assert.deepEqual(errors,[]);assert.deepEqual(warnings,[]);await session?.detach();
   console.log('BOX_RITUAL '+name+' PASS (3D pick, drag, cancel where supported, reload, secret fetch boundary, full/fast reveal, resume, restock, compact layout)');await page.close();
  }finally{await browser.close();}
 }
}finally{await new Promise(r=>server.close(r));}
