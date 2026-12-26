// GACHA-QA-01 — reproducible mobile layout / adaptivity checks for the claw lab.
//
// Runs against the built `dist/` bundle (same static hosting target as the lab),
// using Playwright. Covers the required iPhone portrait viewports and verifies
// actual geometry, visibility, interactivity and viewport-change stability — not
// mere DOM presence.
//
// Usage:
//   npm run build
//   node scripts/mobile-layout.mjs            # chromium + webkit
//   LAB_BROWSER=chromium node scripts/mobile-layout.mjs
//   LAB_BROWSER=webkit node scripts/mobile-layout.mjs
import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';

const root=resolve('dist');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.txt':'text/plain','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
 try{
  const path=resolve(root,'.'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html'));
  if(!path.startsWith(root+sep))throw Error('path');
  const data=await readFile(path);
  res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'});
  res.end(data);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const port=server.address().port;
await mkdir('mobile-layout-proof',{recursive:true});

// Required iPhone portrait viewports (CSS pixels), ordered by height.
const VIEWPORTS=[
 {id:'375x667',  label:'iPhone SE (375×667)',     w:375,h:667},
 {id:'390x844',  label:'iPhone 14 (390×844)',     w:390,h:844},
 {id:'393x852',  label:'iPhone 15 Pro (393×852)', w:393,h:852},
 {id:'430x932',  label:'iPhone 15 Pro Max (430×932)', w:430,h:932},
 {id:'440x956',  label:'iPhone 16 Pro Max (440×956)', w:440,h:956},
];

// Main interactive controls that must remain reachable on every supported size.
const INTERACTIVE=[
 '#sound','#angle','#joystick','#drop','#aim-toggle',
 '[data-fixture=mixed]','[data-fixture=center]','[data-fixture=empty]',
];

// Structural blocks that must not overlap each other.
const STACK=['header','.stage','.panel'];
const PANEL_ROWS=['.numbers','.controls','.fixtures','.aid-row'];

function browserFor(name){
 if(name==='webkit')return webkit.launch({headless:true});
 return chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
}

const requested=process.env.LAB_BROWSER;
const browsers=(requested?[requested]:['chromium','webkit']);
const results=[];

for(const browserName of browsers){
 let browser;
 try{
  browser=await browserFor(browserName);
 }catch(e){
  console.log('BROWSER_UNAVAILABLE '+browserName+' '+e.message);
  results.push({browser:browserName,error:String(e.message)});
  continue;
 }
 for(const vp of VIEWPORTS){
  const page=await browser.newPage({viewport:{width:vp.w,height:vp.h},deviceScaleFactor:2,hasTouch:true,isMobile:true});
  const errors=[];const consoleErrors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text());});
  const start=Date.now();
  await page.goto('http://127.0.0.1:'+port+'/?engine=three');
  let bootOk=false;
  try{await page.waitForFunction(()=>['true','error'].includes(document.body?.dataset.ready),null,{timeout:20000});bootOk=true;}catch{}
  const ready=await page.locator('body').getAttribute('data-ready');
  const detail={browser:browserName,viewport:vp.id,label:vp.label,ready,ms:Date.now()-start,errors:[...errors],consoleErrors};

  // --- 1. Successful load, no critical JS errors ---
  try{
   assert.equal(ready,'true','app did not boot (data-ready='+ready+')');
   assert.deepEqual(errors,[],'unexpected pageerror(s): '+errors.join(' | '));
   detail.load='ok';
  }catch(e){detail.load='fail:'+e.message;}

  // --- 2. No full-page scroll, no horizontal overflow ---
  let scrollOk=true,scrollInfo={};
  try{
   const info=await page.evaluate(()=>{
    const de=document.documentElement;
    return{scrollWidth:de.scrollWidth,scrollHeight:de.scrollHeight,innerWidth,innerHeight,
           scrollLeft:de.scrollLeft,scrollTop:de.scrollTop,
           bodyOverflow:getComputedStyle(document.body).overflow,
           htmlOverflow:getComputedStyle(de).overflow};
   });
   scrollInfo=info;
   // No horizontal overflow allowed on a portrait mobile PWA.
   assert.ok(info.scrollWidth<=info.innerWidth+1,'horizontal overflow: scrollWidth='+info.scrollWidth+' > innerWidth='+info.innerWidth);
   // No full-page scrolling (AGENTS.md: "No full-page scrolling; nested content may scroll").
   assert.ok(info.scrollHeight<=info.innerHeight+1,'vertical page overflow: scrollHeight='+info.scrollHeight+' > innerHeight='+info.innerHeight);
   detail.scroll='ok';
  }catch(e){scrollOk=false;detail.scroll='fail:'+e.message;}
  detail.scrollInfo=scrollInfo;

  // --- 3 & 4. Interactive elements: geometry within viewport + visible ---
  const geomFailures=[];
  const rects=await page.evaluate((selectors)=>selectors.map(s=>{
   const el=document.querySelector(s);
   if(!el)return{selector:s,missing:true};
   const r=el.getBoundingClientRect();
   const cs=getComputedStyle(el);
   return{selector:s,missing:false,x:r.x,y:r.y,width:r.width,height:r.height,top:r.top,left:r.left,bottom:r.bottom,right:r.right,
          display:cs.display,visibility:cs.visibility,opacity:cs.opacity,disabled:el.disabled??false,ariaHidden:el.getAttribute('aria-hidden')};
  }),INTERACTIVE);
  const iw=vp.w,ih=vp.h;
  for(const r of rects){
   if(r.missing){geomFailures.push(r.selector+': missing');continue;}
   if(r.width<=0||r.height<=0){geomFailures.push(r.selector+': zero size '+r.width+'x'+r.height);continue;}
   if(r.display==='none'||r.visibility==='hidden'){geomFailures.push(r.selector+': hidden ('+r.display+'/'+r.visibility+')');continue;}
   if(r.top<-1){geomFailures.push(r.selector+': top '+r.top+' above viewport');}
   if(r.left<-1){geomFailures.push(r.selector+': left '+r.left+' left of viewport');}
   if(r.bottom>ih+1){geomFailures.push(r.selector+': bottom '+r.bottom+' below viewport '+ih);}
   if(r.right>iw+1){geomFailures.push(r.selector+': right '+r.right+' right of viewport '+iw);}
  }
  detail.geometry=geomFailures.length?'fail:'+geomFailures.join('; '):'ok';
  detail.rects=rects;

  // Canvas must keep a usable rendering area (not collapsed).
  const canvasRect=await page.evaluate(()=>{const c=document.querySelector('#view');if(!c)return null;const r=c.getBoundingClientRect();return{width:r.width,height:r.height};});
  detail.canvas=canvasRect;
  if(!canvasRect||canvasRect.width<=0||canvasRect.height<=0)detail.canvasBad='canvas collapsed';

  // --- 5. No unacceptable overlaps between structural blocks ---
  const overlapFailures=[];
  const overlapInfo=await page.evaluate(([stack,rows])=>{
   const grab=(sel)=>{const el=document.querySelector(sel);if(!el)return null;const r=el.getBoundingClientRect();return{sel,top:r.top,bottom:r.bottom,left:r.left,right:r.right,h:r.height};};
   return{stack:stack.map(grab),rows:rows.map(grab)};
  },[STACK,PANEL_ROWS]);
  const s=overlapInfo.stack.filter(Boolean);
  for(let i=0;i<s.length-1;i++){
   if(s[i].bottom>s[i+1].top+2)overlapFailures.push(s[i].sel+' overlaps '+s[i+1].sel+' (bottom '+s[i].bottom+' > top '+s[i+1].top+')');
  }
  const rows=overlapInfo.rows.filter(Boolean);
  for(let i=0;i<rows.length-1;i++){
   if(rows[i].bottom>rows[i+1].top+2)overlapFailures.push(rows[i].sel+' overlaps '+rows[i+1].sel+' (bottom '+rows[i].bottom+' > top '+rows[i+1].top+')');
  }
  detail.overlaps=overlapFailures.length?'fail:'+overlapFailures.join('; '):'ok';

  // --- 6. Interactivity of main controls ---
  const interactionFailures=[];
  if(ready==='true'){
   try{
    const aid=page.locator('#aim-toggle');
    assert.equal(await aid.getAttribute('aria-pressed'),'false','aim-toggle initial');
    await aid.tap();
    await page.waitForFunction(()=>window.labState().aimVisible===true,null,{timeout:5000});
    assert.equal(await aid.getAttribute('aria-pressed'),'true','aim-toggle pressed');
    await aid.tap();
    await page.waitForFunction(()=>window.labState().aimVisible===false,null,{timeout:5000});
    assert.equal(await aid.getAttribute('aria-pressed'),'false','aim-toggle released');
   }catch(e){interactionFailures.push('aim-toggle: '+e.message);}

   try{
    const angle=page.locator('#angle');
    assert.equal(await angle.getAttribute('aria-pressed'),'false','angle initial');
    await angle.tap();
    assert.equal(await angle.getAttribute('aria-pressed'),'true','angle pressed');
    await angle.tap();
    assert.equal(await angle.getAttribute('aria-pressed'),'false','angle released');
   }catch(e){interactionFailures.push('angle: '+e.message);}

   try{
    const center=page.locator('[data-fixture=center]');
    await center.tap();
    assert.equal(await center.getAttribute('aria-pressed'),'true','center fixture selected');
    const remaining=await page.evaluate(()=>window.labState().remaining);
    assert.ok(Number.isFinite(remaining)&&remaining>=0,'fixture state readable, remaining='+remaining);
   }catch(e){interactionFailures.push('fixture: '+e.message);}

   try{
    const drop=page.locator('#drop');
    const disabled=await drop.evaluate(el=>el.disabled);
    assert.equal(disabled,false,'drop button must be enabled in idle phase');
   }catch(e){interactionFailures.push('drop: '+e.message);}
  }else{
   interactionFailures.push('skipped: app not ready');
  }
  detail.interaction=interactionFailures.length?'fail:'+interactionFailures.join('; '):'ok';

  const pass=detail.load==='ok'&&detail.scroll==='ok'&&detail.geometry==='ok'&&!detail.canvasBad&&detail.overlaps==='ok'&&detail.interaction==='ok';
  detail.pass=pass;
  results.push(detail);

  await page.screenshot({path:'mobile-layout-proof/'+browserName+'-'+vp.id+'.png'});
  console.log((pass?'PASS':'FAIL')+' '+browserName+' '+vp.id+' '+vp.label+' ['+detail.load+'|'+detail.scroll+'|geom:'+detail.geometry.slice(0,40)+'|overlap:'+detail.overlaps+'|inter:'+detail.interaction.slice(0,40)+']');
  await page.close();
 }

 // --- 7. Stability after viewport change (one probe per browser) ---
 const probe=VIEWPORTS[1];
 const page=await browser.newPage({viewport:{width:probe.w,height:probe.h},deviceScaleFactor:2,hasTouch:true,isMobile:true});
 const errs2=[];page.on('pageerror',e=>errs2.push(String(e)));
 await page.goto('http://127.0.0.1:'+port+'/?engine=three');
 await page.waitForFunction(()=>['true','error'].includes(document.body.dataset.ready),null,{timeout:20000});
 assert.equal(await page.locator('body').getAttribute('data-ready'),'true');
 await page.locator('#aim-toggle').tap();
 await page.waitForFunction(()=>window.labState().aimVisible===true,null,{timeout:5000});
 // Resize to the smallest required viewport and confirm app keeps working + layout still fits.
 await page.setViewportSize({width:VIEWPORTS[0].w,height:VIEWPORTS[0].h});
 await page.waitForTimeout(150);
 const stillReady=await page.locator('body').getAttribute('data-ready');
 const stillFits=await page.evaluate(()=>{
  const de=document.documentElement;
  return de.scrollWidth<=innerWidth+1&&de.scrollHeight<=innerHeight+1&&
         document.querySelector('#drop').getBoundingClientRect().bottom<=innerHeight+1&&
         document.querySelector('#aim-toggle').getBoundingClientRect().bottom<=innerHeight+1;
 });
 const aimStill=await page.evaluate(()=>window.labState().aimVisible);
 const resizeDetail={browser:browserName,from:probe.id,to:VIEWPORTS[0].id,stillReady,stillFits,aimStill,errors:errs2};
 const resizePass=stillReady==='true'&&stillFits===true&&aimStill===true&&errs2.length===0;
 results.push({browser:browserName,viewport:'resize-stability',resize:resizeDetail,pass:resizePass});
 console.log((resizePass?'PASS':'FAIL')+' '+browserName+' resize-stability '+probe.id+'->'+VIEWPORTS[0].id+' ready='+stillReady+' fits='+stillFits+' aim='+aimStill+' errors='+errs2.length);
 await page.close();
 await browser.close();
}

await new Promise(r=>server.close(r));

const failed=results.filter(r=>r.pass===false);
console.log('SUMMARY browsers='+browsers.join(',')+' viewports='+VIEWPORTS.length+' total='+results.length+' failed='+failed.length);
for(const r of failed){
 console.log('  FAIL_DETAIL '+JSON.stringify({browser:r.browser,viewport:r.viewport,load:r.load,scroll:r.scroll,geometry:r.geometry,canvasBad:r.canvasBad,overlaps:r.overlaps,interaction:r.interaction,resize:r.resize}));
}
assert.equal(failed.length,0,JSON.stringify(failed.map(r=>({browser:r.browser,viewport:r.viewport,issues:[r.load,r.scroll,r.geometry,r.canvasBad,r.overlaps,r.interaction].filter(Boolean)}))));
