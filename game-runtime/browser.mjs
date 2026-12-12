import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {createServer} from 'node:http';
import {chromium,webkit} from 'playwright';
const bundled=await build({entryPoints:['game-runtime/harness.mjs'],bundle:true,format:'esm',target:'safari17',write:false});
const js=bundled.outputFiles[0].contents;
const server=createServer((req,res)=>{
 if(req.url==='/app.js'){res.setHeader('content-type','text/javascript');res.end(js)}
 else{res.setHeader('content-type','text/html');res.end('<!doctype html><meta charset="utf-8"><script type="module" src="/app.js"></script>')}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';
try{
 for(const [name,engine] of [['chromium',chromium],['webkit',webkit]]){
  const browser=await engine.launch({headless:true});
  try{
   const ctx=await browser.newContext(),p=await ctx.newPage(),q=await ctx.newPage();
   for(const page of [p,q]){await page.goto(url);await page.waitForFunction(()=>!!window.runtime)}
   const db='gachabox-game-i1-test-i2a-'+name;
   const opts={databaseName:db};
   await p.evaluate(async opts=>{window.session=await runtime.openGameSession(opts);window.rig=new runtime.ForestRig('owl');window.claw=await runtime.createClawController(session,rig)},opts);
   await p.evaluate(()=>claw.start());
   const blocked=await q.evaluate(async opts=>{try{const s=await runtime.openGameSession(opts);await s.close();return 'BAD'}catch(e){return e.message}},opts);
   assert.equal(blocked,'GAME_ALREADY_OPEN');
   const phase=await p.evaluate(async()=>{claw.setPaused(true);let x=rig.phase;for(let i=0;i<10;i++)if(claw.tick())throw Error('PAUSED_TICK');if((await session.getView()).pending===null)throw Error('PAUSE_RECOVERY');claw.setPaused(false);return x});
   assert.equal(phase,'descend');
   // Destroy before any receiver capture. Browser releases its Web Lock.
   await p.close();
   // Retry only acquisition for actual browser lock release, never steal it.
   let reopened=false;
   for(let i=0;i<30&&!reopened;i++){
    reopened=await q.evaluate(async opts=>{try{window.session=await runtime.openGameSession(opts);return true}catch(e){if(e.message!=='GAME_ALREADY_OPEN')throw e;return false}},opts);
    if(!reopened)await new Promise(r=>setTimeout(r,50));
   }
   assert.ok(reopened,'lock not released on document destruction');
   const recovered=await q.evaluate(()=>session.getView());assert.equal(recovered.wallet.tokens,8);assert.equal(recovered.pending,null);assert.equal(recovered.inventory.length,0);
   // Actual Rapier win with durable capture before terminal; stop then reopen.
   const proof=await q.evaluate(async()=>{
    window.rig=new runtime.ForestRig('owl');window.claw=await runtime.createClawController(session,rig);
    await claw.start();
    for(let i=0;i<800;i++){
     if(claw.status.busy)await claw.drain();
     if(claw.status.earned===1)break;
     if(!claw.tick())throw Error(claw.status.fault??'tick');
    }
    const v=await session.getView(),d=rig.diagnostics();
    if(d.captured.length!==1||v.inventory.length!==1||!v.pending||v.wallet.tokens!==7)throw Error('REAL_CAPTURE');
    await claw.dispose({interrupted:true});await session.close();
    return {catalogId:v.inventory[0].catalogId,instanceId:v.inventory[0].instanceId,captures:d.captured.length};
   });
   await q.reload();await q.waitForFunction(()=>!!window.runtime);
   const after=await q.evaluate(async opts=>{
    window.session=await runtime.openGameSession(opts);
    const v=await session.getView(),raw=JSON.parse(await session.exportSave()).state;
    return {tokens:v.wallet.tokens,inventory:v.inventory,pending:v.pending,status:raw.attempts.map(a=>a.status)};
   },opts);
   assert.equal(after.tokens,7);assert.equal(after.pending,null);assert.equal(after.inventory.length,1);assert.equal(after.inventory[0].instanceId,proof.instanceId);
   assert.deepEqual(after.status,['refunded','interrupted']);
   // A second actual rig generation can reuse the same rigid-body ID without
   // duplicating the prior receipt; finish normally.
   const terminal=await q.evaluate(async()=>{
    window.rig=new runtime.ForestRig('owl');window.claw=await runtime.createClawController(session,rig);await claw.start();
    for(let i=0;i<800;i++){if(claw.status.busy)await claw.drain();if(!claw.status.active)break;if(!claw.tick())throw Error(claw.status.fault??'tick')}
    const v=await session.getView();await claw.dispose();await session.close();
    return {tokens:v.wallet.tokens,ids:v.inventory.map(x=>x.instanceId),pending:v.pending};
   });
   assert.equal(terminal.tokens,6);assert.equal(terminal.pending,null);assert.equal(new Set(terminal.ids).size,2);
   console.log('I2A_BROWSER_PASS '+JSON.stringify({name,blocked,refunded:recovered.wallet.tokens,physicalCaptures:proof.captures,afterCapture:after.tokens,terminalTokens:terminal.tokens,unique:terminal.ids.length}));
   await ctx.close();
  }finally{await browser.close()}
 }
}finally{await new Promise(r=>server.close(r))}
