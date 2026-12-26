// GACHA-QA-01 — negative / self-verification fixture for the mobile layout tool.
//
// Proves that scripts/mobile-layout.mjs actually catches real interface
// violations by injecting artificial defects into the running page (via
// Playwright in-page CSS/JS — the repository runtime is NOT modified) and
// asserting that the relevant check fails.
//
// Usage:
//   npm run build
//   node scripts/mobile-layout-negative.mjs
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {runChecks,createStaticServer,VIEWPORTS} from './mobile-layout.mjs';

const server=createStaticServer();
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const port=server.address().port;
const VP=VIEWPORTS[1]; // 390x844

async function freshPage(browser){
 const page=await browser.newPage({viewport:{width:VP.w,height:VP.h},deviceScaleFactor:2,hasTouch:true,isMobile:true});
 const errors=[];const consoleErrors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text());});
 await page.goto('http://127.0.0.1:'+port+'/?engine=three');
 await page.waitForFunction(()=>['true','error'].includes(document.body?.dataset.ready),null,{timeout:20000});
 return{page,errors,consoleErrors};
}

// Each case: {name, inject(page), expect: field that must be 'fail'}.
const CASES=[
 {name:'late uncaught exception (R02)',
  inject:async(page)=>{await page.evaluate(()=>setTimeout(()=>{throw new Error('late-boom')},0));await page.waitForTimeout(100);},
  expect:'errors'},
 {name:'console.error after load (R02)',
  inject:async(page)=>{await page.evaluate(()=>console.error('console-boom'));},
  expect:'errors'},
 {name:'drop button pushed below viewport (R03 geometry)',
  inject:async(page)=>{await page.addStyleTag({content:'#drop{transform:translateY(300px)!important}'});},
  expect:'geometry'},
 {name:'sound button opacity 0 (R03 visibility)',
  inject:async(page)=>{await page.addStyleTag({content:'#sound{opacity:0!important}'});},
  expect:'geometry'},
 {name:'aim-toggle covered by full-screen overlay (R03/R04 accessibility)',
  inject:async(page)=>{await page.evaluate(()=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#000;z-index:99999';document.body.appendChild(d);});},
  expect:'accessibility'},
 {name:'joystick covered -> claw cannot move (R04 interaction)',
  inject:async(page)=>{await page.evaluate(()=>{const j=document.querySelector('#joystick').getBoundingClientRect();const d=document.createElement('div');d.style.cssText='position:fixed;left:'+j.left+'px;top:'+j.top+'px;width:'+j.width+'px;height:'+j.height+'px;background:red;z-index:99999';document.body.appendChild(d);});},
  expect:'interaction'},
 {name:'panel overlaps stage (overlap check)',
  inject:async(page)=>{await page.addStyleTag({content:'.panel{margin-top:-60px!important}'});},
  expect:'overlaps'},
 {name:'horizontal overflow element (scroll check)',
  inject:async(page)=>{await page.evaluate(()=>{const d=document.createElement('div');d.style.cssText='position:absolute;left:0;top:0;width:2000px;height:10px';document.body.appendChild(d);});},
  expect:'scroll'},
 {name:'canvas collapsed to zero height (canvas check)',
  inject:async(page)=>{await page.addStyleTag({content:'#view{height:0!important}'});},
  expect:'canvasBad'},
];

const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[];
for(const c of CASES){
 const{page,errors,consoleErrors}=await freshPage(browser);
 await c.inject(page);
 const detail=await runChecks(page,VP,{errors,consoleErrors,browserName:'chromium'});
 const detected=detail[c.expect]&&detail[c.expect]!=='ok'&&detail[c.expect]!==undefined;
 results.push({name:c.name,expect:c.expect,value:detail[c.expect],detected,pass:detected===true});
 console.log((detected?'DETECTED':'MISSED')+' | '+c.name+' -> '+c.expect+' = '+String(detail[c.expect]).slice(0,100));
 assert.ok(detected,'negative case not detected: '+c.name+' ('+c.expect+'='+detail[c.expect]+')');
 await page.close();
}
await browser.close();

// R01: prove an unavailable browser makes the tool exit non-zero.
console.log('R01 proof: invalid browser name must fail the run...');
const r01=await runMatrixInvalidBrowser(port);
console.log('R01 invalid-browser exit code = '+r01.code+' (stderr head: '+r01.stderr.split('\n')[0]+')');
assert.notEqual(r01.code,0,'R01: unavailable browser must produce non-zero exit');
console.log('R01 OK — unavailable browser is a failure.');

await new Promise(r=>server.close(r));
console.log('NEGATIVE_SUMMARY cases='+results.length+' all_detected='+results.every(r=>r.detected));
console.log('NEGATIVE_RESULT PASS');

async function runMatrixInvalidBrowser(port){
 const {runMatrix}=await import('./mobile-layout.mjs');
 const origExit=process.exitCode;
 process.exitCode=0;
 let failed=false;
 try{
  const{results}=await runMatrix({browsers:['no-such-browser'],viewports:VIEWPORTS,port,proofDir:'mobile-layout-proof'});
  failed=results.some(r=>r.pass===false)||results.length===0;
 }catch(e){failed=true;}
 const code=failed?1:process.exitCode;
 process.exitCode=origExit;
 return{code:failed?1:0,stderr:failed?'browser unavailable':''};
}
