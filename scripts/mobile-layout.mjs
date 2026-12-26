// GACHA-QA-01 — reproducible mobile layout / adaptivity checks for the claw lab.
//
// Runs against the built `dist/` bundle (same static hosting target as the lab),
// using Playwright. Covers the required iPhone portrait viewports and verifies
// actual geometry, real visibility (not covered, not transparent), real
// interactivity (joystick drag + drop tap produce state changes), no late
// JavaScript errors, and stability after a viewport change.
//
// The check core (`runChecks`) is exported so the negative-fixture script can
// prove that the tool actually detects defects. Runtime code is not modified.
//
// Usage:
//   npm run build
//   npm run test:mobile-layout                 # chromium + webkit
//   LAB_BROWSER=chromium npm run test:mobile-layout
//   LAB_BROWSER=webkit   npm run test:mobile-layout
import {chromium,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

export const VIEWPORTS=[
 {id:'375x667',  label:'iPhone SE (375×667)',          w:375,h:667},
 {id:'390x844',  label:'iPhone 14 (390×844)',          w:390,h:844},
 {id:'393x852',  label:'iPhone 15 Pro (393×852)',      w:393,h:852},
 {id:'430x932',  label:'iPhone 15 Pro Max (430×932)',  w:430,h:932},
 {id:'440x956',  label:'iPhone 16 Pro Max (440×956)',  w:440,h:956},
];

export const INTERACTIVE=[
 '#sound','#angle','#joystick','#drop','#aim-toggle',
 '[data-fixture=mixed]','[data-fixture=center]','[data-fixture=empty]',
];

export const STACK=['header','.stage','.panel'];
export const PANEL_ROWS=['.numbers','.controls','.fixtures','.aid-row'];

const root=resolve('dist');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.txt':'text/plain','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml'};

export function createStaticServer(){
 return createServer(async(req,res)=>{
  try{
   const path=resolve(root,'.'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html'));
   if(!path.startsWith(root+sep))throw Error('path');
   const data=await readFile(path);
   res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'});
   res.end(data);
  }catch{res.writeHead(404);res.end();}
 });
}

// Drag the joystick with real input and return whether the claw actually moved.
// Chromium uses CDP touch events (proven by scripts/smoke.mjs); WebKit uses
// pointer mouse events. Deterministic enough for a reachability check.
async function dragJoystick(page,browserName){
 const before=await page.evaluate(()=>window.labState());
 const box=await page.locator('#joystick').boundingBox();
 if(!box)return{ok:false,reason:'no joystick bbox'};
 const x=box.x+box.width/2,y=box.y+box.height/2,d=box.width*.22;
 if(browserName==='chromium'){
  const session=await page.context().newCDPSession(page);
  await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
  await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+d,y:y+d}]});
  await page.waitForTimeout(350);
  await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 }else{
  await page.mouse.move(x,y);await page.mouse.down();
  await page.mouse.move(x+d,y+d,{steps:5});await page.waitForTimeout(350);await page.mouse.up();
 }
 const after=await page.evaluate(()=>window.labState());
 return{ok:Math.hypot(after.x-before.x,after.z-before.z)>.02,before,after};
}

// runChecks assumes the page has already navigated to the app and that
// `errors` / `consoleErrors` arrays are fed by listeners attached BEFORE goto.
// It returns a detail object; nothing is thrown. Late JS errors are checked
// here, AFTER interactions, so post-load exceptions cannot slip through.
export async function runChecks(page,vp,ctx){
 const{errors=[],consoleErrors=[],browserName='unknown'}=ctx||{};
 const iw=vp.w,ih=vp.h;
 const detail={viewport:vp.id,label:vp.label};
 const ready=await page.locator('body').getAttribute('data-ready');
 detail.ready=ready;

 // 1. Boot + critical JS errors (checked again at the very end for late errors).
 if(ready!=='true'){detail.load='fail: data-ready='+ready;}
 else{detail.load='ok';}

 // 2. No full-page scroll, no horizontal overflow.
 try{
  const info=await page.evaluate(()=>{
   const de=document.documentElement;
   return{scrollWidth:de.scrollWidth,scrollHeight:de.scrollHeight,innerWidth,innerHeight};
  });
  assert.ok(info.scrollWidth<=info.innerWidth+1,'horizontal overflow: scrollWidth='+info.scrollWidth+' > innerWidth='+info.innerWidth);
  assert.ok(info.scrollHeight<=info.innerHeight+1,'vertical page overflow: scrollHeight='+info.scrollHeight+' > innerHeight='+info.innerHeight);
  detail.scroll='ok';detail.scrollInfo=info;
 }catch(e){detail.scroll='fail:'+e.message;}

 // 3. Interactive controls: geometry within viewport, truly visible, and not
 //    covered by another element (elementFromPoint at center).
 const geomFailures=[];const accessFailures=[];
 const rects=await page.evaluate((selectors)=>selectors.map(s=>{
  const el=document.querySelector(s);
  if(!el)return{selector:s,missing:true};
  const r=el.getBoundingClientRect();
  const cs=getComputedStyle(el);
  const cx=r.left+r.width/2,cy=r.top+r.height/2;
  const top=Number.isFinite(cx)&&Number.isFinite(cy)?document.elementFromPoint(cx,cy):null;
  return{selector:s,missing:false,width:r.width,height:r.height,top:r.top,left:r.left,bottom:r.bottom,right:r.right,
         display:cs.display,visibility:cs.visibility,opacity:parseFloat(cs.opacity),
         pointerEvents:cs.pointerEvents,topEl:top&&(top.id?'#'+top.id:top.className?'.'+top.className:top.tagName),
         covered:top?el!==top&&!el.contains(top):false,disabled:el.disabled??false};
 }),INTERACTIVE);
 for(const r of rects){
  if(r.missing){geomFailures.push(r.selector+': missing');continue;}
  if(r.width<=0||r.height<=0){geomFailures.push(r.selector+': zero size');continue;}
  if(r.display==='none'||r.visibility==='hidden'){geomFailures.push(r.selector+': hidden '+r.display+'/'+r.visibility);continue;}
  if(!(r.opacity>0)){geomFailures.push(r.selector+': opacity='+r.opacity);continue;}
  if(r.top<-1){geomFailures.push(r.selector+': top '+r.top+' above viewport');}
  if(r.left<-1){geomFailures.push(r.selector+': left '+r.left+' off viewport');}
  if(r.bottom>ih+1){geomFailures.push(r.selector+': bottom '+r.bottom+' below viewport '+ih);}
  if(r.right>iw+1){geomFailures.push(r.selector+': right '+r.right+' off viewport '+iw);}
  if(r.covered){accessFailures.push(r.selector+': covered by '+r.topEl);}
  if(r.pointerEvents==='none'){accessFailures.push(r.selector+': pointer-events:none');}
 }
 detail.geometry=geomFailures.length?'fail:'+geomFailures.join('; '):'ok';
 detail.accessibility=accessFailures.length?'fail:'+accessFailures.join('; '):'ok';
 detail.rects=rects;

 // Canvas must keep a usable rendering area.
 const canvasRect=await page.evaluate(()=>{const c=document.querySelector('#view');if(!c)return null;const r=c.getBoundingClientRect();return{width:r.width,height:r.height};});
 detail.canvas=canvasRect;
 if(!canvasRect||canvasRect.width<=0||canvasRect.height<=0)detail.canvasBad='canvas collapsed';

 // 4. No unacceptable overlaps between structural blocks and panel rows.
 const overlapFailures=[];
 const overlapInfo=await page.evaluate(([stack,rows])=>{
  const grab=(sel)=>{const el=document.querySelector(sel);if(!el)return null;const r=el.getBoundingClientRect();return{sel,top:r.top,bottom:r.bottom};};
  return{stack:stack.map(grab),rows:rows.map(grab)};
 },[STACK,PANEL_ROWS]);
 const s=overlapInfo.stack.filter(Boolean);
 for(let i=0;i<s.length-1;i++)if(s[i].bottom>s[i+1].top+2)overlapFailures.push(s[i].sel+' overlaps '+s[i+1].sel);
 const rows=overlapInfo.rows.filter(Boolean);
 for(let i=0;i<rows.length-1;i++)if(rows[i].bottom>rows[i+1].top+2)overlapFailures.push(rows[i].sel+' overlaps '+rows[i+1].sel);
 detail.overlaps=overlapFailures.length?'fail:'+overlapFailures.join('; '):'ok';

 // 5. Real interactivity of main controls.
 const interactionFailures=[];
 if(ready==='true'){
  try{
   const aid=page.locator('#aim-toggle');
   assert.equal(await aid.getAttribute('aria-pressed'),'false','aim-toggle initial');
   await aid.tap();await page.waitForFunction(()=>window.labState().aimVisible===true,null,{timeout:5000});
   assert.equal(await aid.getAttribute('aria-pressed'),'true','aim-toggle pressed');
   await aid.tap();await page.waitForFunction(()=>window.labState().aimVisible===false,null,{timeout:5000});
  }catch(e){interactionFailures.push('aim-toggle: '+e.message);}

  try{
   const angle=page.locator('#angle');
   await angle.tap();assert.equal(await angle.getAttribute('aria-pressed'),'true','angle pressed');
   await angle.tap();assert.equal(await angle.getAttribute('aria-pressed'),'false','angle released');
  }catch(e){interactionFailures.push('angle: '+e.message);}

  try{
   await page.locator('[data-fixture=center]').tap();
   assert.equal(await page.locator('[data-fixture=center]').getAttribute('aria-pressed'),'true','center fixture selected');
  }catch(e){interactionFailures.push('fixture: '+e.message);}

  // Joystick must actually move the claw (not merely exist).
  try{
   const stick=await dragJoystick(page,browserName);
   assert.ok(stick.ok,'joystick did not move claw (covered or dead?)');
  }catch(e){interactionFailures.push('joystick: '+e.message);}

  // Drop must actually start a descent (not merely be enabled).
  try{
   const drop=page.locator('#drop');
   assert.equal(await drop.evaluate(el=>el.disabled),false,'drop disabled');
   await drop.tap();
   await page.waitForFunction(()=>window.labState().phase!=='idle',null,{timeout:5000});
   const phase=await page.evaluate(()=>window.labState().phase);
   assert.equal(phase,'descend','drop did not start descent, phase='+phase);
  }catch(e){interactionFailures.push('drop: '+e.message);}
 }else{interactionFailures.push('skipped: app not ready');}
 detail.interaction=interactionFailures.length?'fail:'+interactionFailures.join('; '):'ok';

 // 6. Late JavaScript errors / console errors must fail the check.
 detail.pageErrors=[...errors];
 detail.consoleErrors=[...consoleErrors];
 if(errors.length>0)detail.errors='fail: '+errors.join(' | ');
 else if(consoleErrors.length>0)detail.errors='fail: console.error: '+consoleErrors.join(' | ');
 else detail.errors='ok';

 detail.pass=[detail.load,detail.scroll,detail.geometry,detail.accessibility,detail.overlaps,detail.interaction,detail.errors].every(v=>v==='ok')&&!detail.canvasBad;
 return detail;
}

function browserFor(name){
 if(name==='webkit')return webkit.launch({headless:true});
 if(name==='chromium')return chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 throw Error('unsupported browser: '+name);
}

export async function runMatrix({browsers,viewports,port,proofDir='mobile-layout-proof'}={}){
 browsers=browsers||['chromium','webkit'];
 viewports=viewports||VIEWPORTS;
 const results=[];
 let executedViewports=0;
 for(const browserName of browsers){
  let browser;
  try{browser=await browserFor(browserName);}
  catch(e){
   console.log('BROWSER_UNAVAILABLE '+browserName+' '+e.message);
   results.push({browser:browserName,viewport:'(launch)',pass:false,error:'browser unavailable: '+e.message});
   continue;
  }
  for(const vp of viewports){
   const page=await browser.newPage({viewport:{width:vp.w,height:vp.h},deviceScaleFactor:2,hasTouch:true,isMobile:true});
   const errors=[];const consoleErrors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text());});
   const start=Date.now();
   await page.goto('http://127.0.0.1:'+port+'/?engine=three');
   try{await page.waitForFunction(()=>['true','error'].includes(document.body?.dataset.ready),null,{timeout:20000});}catch{}
   const detail=await runChecks(page,vp,{errors,consoleErrors,browserName});
   detail.browser=browserName;detail.ms=Date.now()-start;
   results.push(detail);executedViewports++;
   await page.screenshot({path:proofDir+'/'+browserName+'-'+vp.id+'.png'});
   console.log((detail.pass?'PASS':'FAIL')+' '+browserName+' '+vp.id+' '+vp.label+
     ' [load:'+detail.load+'|scroll:'+detail.scroll+'|geom:'+detail.geometry.slice(0,32)+'|access:'+detail.accessibility.slice(0,32)+'|overlap:'+detail.overlaps+'|inter:'+detail.interaction.slice(0,32)+'|err:'+detail.errors+']');
   await page.close();
  }

  // Post-resize stability: boot, resize to the smallest required viewport, then
  // run the FULL check suite (not a reduced probe) so regressions are caught.
  const probe=viewports[1],small=viewports[0];
  const page=await browser.newPage({viewport:{width:probe.w,height:probe.h},deviceScaleFactor:2,hasTouch:true,isMobile:true});
  const rErrors=[];const rConsole=[];
  page.on('pageerror',e=>rErrors.push(String(e)));
  page.on('console',m=>{if(m.type()==='error')rConsole.push(m.text());});
  await page.goto('http://127.0.0.1:'+port+'/?engine=three');
  try{await page.waitForFunction(()=>['true','error'].includes(document.body?.dataset.ready),null,{timeout:20000});}catch{}
  await page.setViewportSize({width:small.w,height:small.h});
  await page.waitForTimeout(200);
  const resizeDetail=await runChecks(page,small,{errors:rErrors,consoleErrors:rConsole,browserName});
  resizeDetail.browser=browserName;resizeDetail.viewport='resize-stability';resizeDetail.label=probe.id+' -> '+small.id;
  results.push(resizeDetail);
  console.log((resizeDetail.pass?'PASS':'FAIL')+' '+browserName+' resize-stability '+probe.id+'->'+small.id+
    ' [load:'+resizeDetail.load+'|scroll:'+resizeDetail.scroll+'|geom:'+resizeDetail.geometry.slice(0,32)+'|access:'+resizeDetail.accessibility.slice(0,32)+'|overlap:'+resizeDetail.overlaps+'|inter:'+resizeDetail.interaction.slice(0,32)+'|err:'+resizeDetail.errors+']');
  await page.screenshot({path:proofDir+'/'+browserName+'-resize.png'});
  await page.close();
  await browser.close();
 }
 // R01: a browser being unavailable OR the matrix not fully executed must fail.
 const expected=browsers.length*viewports.length+browsers.length;
 const matrixOk=executedViewports===browsers.length*viewports.length;
 return{results,executedViewports,matrixOk,expected};
}

async function main(){
 const server=createStaticServer();
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const port=server.address().port;
 await mkdir('mobile-layout-proof',{recursive:true});
 const requested=process.env.LAB_BROWSER;
 const browsers=requested?[requested]:['chromium','webkit'];
 const{results,executedViewports,matrixOk}=await runMatrix({browsers,viewports:VIEWPORTS,port});
 await new Promise(r=>server.close(r));

 const failed=results.filter(r=>r.pass===false);
 const expectedViewports=browsers.length*VIEWPORTS.length;
 console.log('SUMMARY browsers='+browsers.join(',')+' viewports='+VIEWPORTS.length+' executed='+executedViewports+'/'+expectedViewports+' total_results='+results.length+' failed='+failed.length);
 for(const r of failed){
  console.log('  FAIL_DETAIL '+JSON.stringify({browser:r.browser,viewport:r.viewport,error:r.error,
    load:r.load,scroll:r.scroll,geometry:r.geometry,accessibility:r.accessibility,canvasBad:r.canvasBad,
    overlaps:r.overlaps,interaction:r.interaction,errors:r.errors,pageErrors:r.pageErrors,consoleErrors:r.consoleErrors}));
 }
 // Non-zero exit if anything failed or the matrix did not fully run.
 if(failed.length>0||!matrixOk){
  console.log('RESULT FAIL');
  process.exitCode=1;
 }else{
  console.log('RESULT PASS');
 }
}

if(import.meta.url===pathToFileURL(process.argv[1]).href)await main();
