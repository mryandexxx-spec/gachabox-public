import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';import {readFile,mkdir} from 'node:fs/promises';import {resolve,sep,extname} from 'node:path';import assert from 'node:assert/strict';
const forest=process.env.BOX_VARIANT==='forest',proof=forest?'forest-proof':'box-proof';
const root=resolve(forest?'forest-dist':'blind-dist');const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.glb':'model/gltf-binary','.md':'text/plain','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{const p=resolve(root,'.'+new URL(req.url,'http://127.0.0.1').pathname.replace(/\/$/,'/index.html'));if(!p.startsWith(root+sep))throw Error('path');const data=await readFile(p);res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream'});res.end(data);}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));await mkdir(proof,{recursive:true});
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
   if(forest)await page.addInitScript(()=>{const original=Crypto.prototype.getRandomValues,values=[0,2000,4000,6000,8500,9500];let cursor=0;Crypto.prototype.getRandomValues=function(arr){if(arr instanceof Uint32Array&&arr.length===1&&cursor<values.length){arr[0]=values[cursor++];return arr;}return original.call(this,arr);};});
   const url='http://127.0.0.1:'+server.address().port+'/';
   const boot=async()=>{await page.goto(url);await page.waitForFunction(()=>['true','error'].includes(document.body.dataset.ready));assert.equal(await page.locator('body').getAttribute('data-ready'),'true',await page.locator('#hint').innerText());};
   const state=()=>page.evaluate(()=>window.boxLabState());
   const wait=async mode=>{
    try{await page.waitForFunction(mode=>window.boxLabState().mode===mode&&!window.boxLabState().busy,mode,{timeout:15000});}
    catch(e){const diagnostic=await page.evaluate(()=>({mode:window.boxLabState?.().mode,busy:window.boxLabState?.().busy,visual:window.boxLabState?.().visual,button:document.querySelector('#primary')?.textContent,error:document.querySelector('#error')?.textContent,trace:window.inputTrace}));console.log('BOX_FAILURE '+JSON.stringify({name,expected:mode,diagnostic,errors,warnings}));await page.screenshot({path:proof+'/'+name+'-failure.png'}).catch(()=>{});throw e;}
   };
   const fits=()=>page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('.panel').getBoundingClientRect().bottom<=innerHeight+1);
   await boot();await wait('shelf');assert.equal(await fits(),true);
   const original=(await state()).view.shelf.map(b=>b.boxId);assert.equal(models.length,0);
   await page.locator('#odds').tap();assert.equal(await page.locator('#sheet').isVisible(),true);
   const odds=(await state()).view.odds;
   assert.equal(odds.fixture,true);assert.equal(odds.items.reduce((n,x)=>n+x.weight,0),10000);
   const shownOdds=await page.locator('#sheet-body .item-row').allTextContents();
   assert.equal(shownOdds.length,forest?6:5);for(let i=0;i<shownOdds.length;i++){assert.ok(shownOdds[i].includes(odds.items[i].name));assert.ok(shownOdds[i].includes(String(odds.items[i].weight/100)+'%'));}
   assert.ok(!(await page.locator('#sheet-body').innerText()).includes(forest?'Лунный олень':'Рыжий котёнок'));await page.locator('#sheet-close').tap();
   await page.screenshot({path:proof+'/'+name+'-shelf.png'});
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
   // Simulate only the browser visibility handler, using real pointer input.
   // Native OS suspension/eviction is a separate device qualification.
   async function visibility(hidden){await page.evaluate(h=>{
    if(h)Object.defineProperty(document,'hidden',{configurable:true,value:true});
    else delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
   },hidden);}
   async function pressAt(x,y){if(session)await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});else{await page.mouse.move(x,y);await page.mouse.down();}}
   async function moveAt(x,y){if(session)await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y}]});else await page.mouse.move(x,y,{steps:5});}
   async function release(){if(session)await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});else await page.mouse.up();}
   const sealed=(await state()).view,gestureBox=await page.locator('#view').boundingBox();
   const gx=gestureBox.x+gestureBox.width*.5,gy=gestureBox.y+gestureBox.height*.65;
   await pressAt(gx,gy);await moveAt(gx,gy-gestureBox.height*.28);
   await page.waitForFunction(()=>window.boxLabState().visual.progress>=1);
   await visibility(true);assert.equal((await state()).visual.progress,0);assert.deepEqual((await state()).view,sealed);
   await visibility(false);await release();await page.waitForTimeout(180);await wait('sealed');assert.deepEqual((await state()).view,sealed);
   const primary=await page.locator('#primary').boundingBox();
   await pressAt(primary.x+primary.width/2,primary.y+primary.height/2);
   await visibility(true);await visibility(false);await release();await page.waitForTimeout(180);
   await wait('sealed');assert.deepEqual((await state()).view,sealed);
   console.log('BOX_LIFECYCLE '+name+' PASS (simulated visibilitychange, real interrupted drag/button, no commit)');
   await drag(0,-box.height*.27);await wait('carton-open');await page.screenshot({path:proof+'/'+name+'-carton.png'});
   await page.reload();await page.waitForFunction(()=>document.body.dataset.ready==='true');await wait('carton-open');assert.equal((await state()).view.active.boxId,original[1]);assert.equal(models.length,0);
   await drag(box.width*.30,0);await wait('bag-open');assert.equal(models.length,0);await page.screenshot({path:proof+'/'+name+'-bag.png'});
   await drag(0,-box.height*.27);await wait('revealed');await page.waitForFunction(()=>!!window.boxLabState().visual.loadedId,{timeout:20000});
   const captured=await state();assert.equal(captured.view.collection.length,1);assert.equal(captured.visual.loadedId,captured.view.active.toy.catalogId);assert.equal(models.length,1);
   await page.waitForTimeout(700);if(forest){assert.equal(captured.visual.loadedId,'forest-owl');assert.ok(Math.abs((await state()).visual.modelHeight-1.58)<.001);assert.equal((await state()).visual.modelTriangles,14396);}await page.screenshot({path:proof+'/'+name+'-toy.png'});
   // Native two-finger gesture in Chromium. WebKit's available input API
   // has no multitouch move; its wheel handler is exercised synthetically.
   const beforeZoom=await state();
   if(session){
    const r=await page.locator('#view').boundingBox(),cx=r.x+r.width*.5,cy=r.y+r.height*.50;
    const points=radius=>[{x:cx-radius,y:cy,id:1},{x:cx+radius,y:cy,id:2}];
    await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points(r.width*.12)});
    await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:points(r.width*.18)});
    await page.waitForFunction(z=>window.boxLabState().visual.zoom>z+.1,beforeZoom.visual.zoom);
    await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    const pinched=await state();assert.ok(pinched.visual.zoom<=1.5);assert.ok(Math.abs(pinched.visual.angle-beforeZoom.visual.angle)<.00001);
    console.log('BOX_ZOOM chromium PASS (native two-finger pinch)');
   }else{
    await page.locator('#view').dispatchEvent('wheel',{deltaY:-240,cancelable:true,bubbles:true});
    await page.waitForFunction(z=>window.boxLabState().visual.zoom>z+.1,beforeZoom.visual.zoom);
    console.log('BOX_ZOOM webkit PASS (synthetic wheel, not native pinch)');
   }
   assert.deepEqual((await state()).view,beforeZoom.view);
   const a=(await state()).visual.angle;await drag(box.width*.17,0);assert.ok(Math.abs((await state()).visual.angle-a)>.1);
   // Keep the real immediate native touch tap after rotation. No click fallback,
   // synthetic dispatch, artificial delay or retry is used to get a PASS.
   await page.locator('#primary').tap();await wait('shelf');console.log('POST_ROTATE_TAP '+name+' PASS');const restocked=(await state()).view.shelf.map(b=>b.boxId);assert.notEqual(restocked[1],original[1]);assert.deepEqual(restocked.filter((_,i)=>i!==1),original.filter((_,i)=>i!==1));
   await page.locator('[data-slot="0"]').tap();await wait('inspect');await page.locator('#primary').tap();await wait('sealed');await page.locator('#back').tap();await wait('shelf');
   await page.locator('#owned').tap();await page.locator('#sheet-body button').first().tap();await wait('sealed');
   let failedRequests=0;const failModel=async route=>{failedRequests++;await route.abort('failed');};
   await page.route('**/*.glb',failModel);
   await page.locator('#skip').tap();await wait('revealed');
   await page.waitForFunction(()=>!!window.boxLabState().visual.error&&!window.boxLabState().visual.loading,null,{timeout:15000});
   const failed=await state();assert.equal(failedRequests,1);assert.equal(failed.view.collection.length,2);assert.equal(failed.visual.loadedId,null);
   assert.equal(await page.locator('#retry').isVisible(),true);
   await page.unroute('**/*.glb',failModel);
   await page.locator('#retry').tap();await page.waitForFunction(()=>!!window.boxLabState().visual.loadedId&&!window.boxLabState().visual.loading,null,{timeout:20000});
   const recovered=await state();assert.equal(recovered.visual.loadedId,failed.view.active.toy.catalogId);assert.deepEqual(recovered.view,failed.view);
   assert.equal(await page.locator('#retry').isVisible(),false);
   console.log('BOX_MODEL_RETRY '+name+' PASS (actual blocked GLB request, ownership retained, same asset retry)');
   await page.setViewportSize({width:320,height:568});assert.equal(await fits(),true);await page.locator('#primary').tap();await wait('shelf');assert.equal(await fits(),true);
   if(forest){
    const expected=[['forest-mushroom-postman','mushroom-postman/v2.glb',19868],['forest-firefly','firefly/v1.glb',20076],['forest-acorn-turtle','acorn-turtle/v2.glb',24012],['forest-moon-deer','moon-deer/v2.glb',23688]];
    assert.equal(recovered.visual.loadedId,'forest-fox');assert.equal(recovered.visual.modelTriangles,22336);assert.ok(Math.abs(recovered.visual.modelHeight-1.58)<.001);
    for(let i=0;i<expected.length;i++){const [id,file,triangles]=expected[i];const before=models.length;
     await page.locator('[data-slot="'+(i+2)+'"]').tap();await wait('inspect');await page.locator('#primary').tap();await wait('sealed');assert.equal(models.length,before);
     if(i===3){assert.ok(!(await state()).view.odds.items.some(r=>r.id===id));assert.ok(!models.some(u=>u.includes('moon-deer')));}
     await page.locator('#skip').tap();await wait('revealed');await page.waitForFunction(id=>window.boxLabState().visual.loadedId===id,id,{timeout:20000});await page.waitForFunction(()=>Math.abs(window.boxLabState().visual.modelHeight-1.58)<.001,null,{timeout:5000});
     const v=await state();assert.equal(v.view.active.toy.catalogId,id);assert.equal(v.visual.modelTriangles,triangles);assert.equal(models.length,before+1);assert.ok(models.at(-1).endsWith('/models/'+file));
     await page.screenshot({path:proof+'/'+name+'-'+id+'.png'});await page.locator('#primary').tap();await wait('shelf');
    }
    const final=await state();assert.equal(final.view.collection.length,6);assert.equal(new Set(final.view.collection.map(x=>x.instanceId)).size,6);assert.equal(new Set(final.view.collection.map(x=>x.catalogId)).size,6);assert.ok(final.view.odds.items.some(x=>x.id==='forest-moon-deer'));console.log('FOREST_ALL_MODELS '+name+' PASS (six distinct committed GLBs, normalized extraction, secret before/after)');
   }
   assert.deepEqual(errors,[]);assert.deepEqual(warnings,[]);await session?.detach();
   console.log('BOX_RITUAL '+name+' PASS (3D pick, drag, cancel where supported, reload, secret fetch boundary, full/fast reveal, resume, restock, compact layout)');await page.close();
  }finally{await browser.close();}
 }
}finally{await new Promise(r=>server.close(r));}
