import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('dist');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.txt':'text/plain'};
const server=createServer(async(req,res)=>{try{const path=resolve(root,'.'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html'));if(!path.startsWith(root+sep))throw Error('path');const data=await readFile(path);res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'});res.end(data);}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 for(const engine of ['three','babylon']){
  const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.goto('http://127.0.0.1:'+server.address().port+'/?engine='+engine);
  await page.waitForFunction(()=>['true','error'].includes(document.body.dataset.ready),null,{timeout:30000});
  assert.equal(await page.locator('body').getAttribute('data-ready'),'true',await page.locator('#note').innerText());
  assert.equal(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1),true);
  const before=await page.evaluate(()=>window.labState().x);
  // Native keyboard hold in the automated desktop browser; native iPhone touch remains a device gate.
  await page.keyboard.down('ArrowRight');await page.waitForTimeout(500);await page.keyboard.up('ArrowRight');
  const after=await page.evaluate(()=>window.labState().x);assert.ok(after>before+.04,engine+' manual motion');
  await page.locator('[data-fixture=empty]').click();await page.locator('#drop').click();
  await page.waitForFunction(()=>window.labState().phase==='idle'&&window.labState().attempts===1,null,{timeout:30000});
  assert.equal(await page.evaluate(()=>window.labState().wins),0);assert.deepEqual(errors,[]);
  console.log('RENDERER_SMOKE '+engine+' PASS (desktop software WebGL, not iPhone)');await page.close();
 }
}finally{await browser?.close();await new Promise(r=>server.close(r));}
