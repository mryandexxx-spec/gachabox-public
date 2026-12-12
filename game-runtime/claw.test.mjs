import test from 'node:test';
import assert from 'node:assert/strict';
import {ForestRig,initPhysics,DT} from '../forest-claw/physics.mjs';
import {newGame,applyCommand,playerView,encodeSave,decodeSave} from '../game-core/state.mjs';
import {requestFor} from '../game-core/adapters.mjs';
import {createClawController} from './claw.mjs';
import {acquireLease} from './session.mjs';
await initPhysics();
function memory(){
 let s=newGame({draw:()=>0}),n=0;
 return {active:true,getView:async()=>playerView(s),command:async c=>playerView(s=applyCommand(s,requestFor(s,c,'op-'+(++n)))),save:()=>decodeSave(encodeSave(s))};
}
async function advance(c,until=()=>!c.status.active){
 for(let i=0;i<800;i++){
  if(c.status.busy)await c.drain();
  if(until())return;
  assert.ok(c.tick(),c.status.fault??'unexpected blocked tick');
 }
 assert.fail('physical attempt did not finish');
}
test('real accepted owl and postman receiver paths debit before motion and grant once',async()=>{
 for(const fixture of ['owl','postman']){
  const s=memory(),r=new ForestRig(fixture),c=await createClawController(s,r);
  try{
   const p=c.start();assert.equal(r.phase,'idle');assert.equal(c.tick(),false);
   assert.equal(await p,true);assert.equal(c.status.wallet.tokens,7);
   await advance(c);const v=await s.getView(),d=r.diagnostics();
   assert.equal(d.captured.length,1);assert.equal(v.inventory.length,1);assert.equal(v.pending,null);
   assert.equal(v.inventory[0].catalogId,d.captured[0].catalogId);assert.equal(c.status.lastResult.prizes,1);
   assert.equal(v.wallet.tokens,7);assert.equal(s.save().attempts[0].status,'finished');
   for(let i=0;i<10;i++)c.tick();assert.equal((await s.getView()).inventory.length,1);
   console.log('I2A_PHYSICAL_WIN '+JSON.stringify({fixture,captures:d.captured.length,coins:v.wallet.coins,tokens:v.wallet.tokens}));
  }finally{await c.dispose({interrupted:true})}
 }
});
test('real manual far aim miss consumes token with no consolation',async()=>{
 const s=memory(),r=new ForestRig('owl'),c=await createClawController(s,r);
 try{
  for(let i=0;i<70;i++)c.tick(-1,1);
  assert.ok(Math.hypot(r.x-.4,r.z)>.5);
  await c.start();await advance(c);
  assert.equal(c.status.lastResult.prizes,0);assert.equal(c.status.wallet.tokens,7);assert.equal((await s.getView()).inventory.length,0);
 }finally{await c.dispose({interrupted:true})}
});
test('pause is not recovery; a durable capture before terminal survives interruption',async()=>{
 const s=memory(),r=new ForestRig('owl'),c=await createClawController(s,r);
 try{
  await c.start();c.setPaused(true);
  const phase=r.phase;for(let i=0;i<10;i++)assert.equal(c.tick(),false);assert.equal(r.phase,phase);assert.equal((await s.getView()).pending.status,'pending');
  c.setPaused(false);
  await advance(c,()=>c.status.earned===1);
  assert.equal(c.status.active,true);assert.equal((await s.getView()).inventory.length,1);
  await assert.rejects(c.dispose(),/ATTEMPT_ACTIVE/);
  const a=(await s.getView()).pending;await c.dispose({interrupted:true});
  await s.command({type:'settle',attemptId:a.id,generation:a.generation,mode:'interrupted',confirmed:false});
  assert.equal((await s.getView()).wallet.tokens,7);assert.equal((await s.getView()).inventory.length,1);
 }finally{await c.dispose({interrupted:true})}
});
test('failed start is refunded; explicit abandon charges and requires confirmation',async()=>{
 const s=memory(),r=new ForestRig('empty'),original=r.drop.bind(r);
 r.drop=()=>false;
 const c=await createClawController(s,r);
 try{
  assert.equal(await c.start(),false);assert.equal(c.status.wallet.tokens,8);
  assert.equal(s.save().attempts[0].status,'refunded');
  r.drop=original;await c.start();await assert.rejects(c.abandon(false),/CONFIRM_ABANDON/);
  await c.abandon(true);assert.equal(c.status.wallet.tokens,7);assert.equal(s.save().attempts[1].status,'abandoned');
 }finally{await c.dispose({interrupted:true})}
});
test('double controller and no lock capability fail closed',async()=>{
 const s=memory(),r=new ForestRig('empty'),c=await createClawController(s,r),other=new ForestRig('empty');
 try{
  await assert.rejects(createClawController(s,other),/CLAW_ALREADY_OPEN/);
  await assert.rejects(acquireLease('probe',{}),/GAME_LOCK_UNAVAILABLE/);
 }finally{other.dispose();await c.dispose({interrupted:true})}
});
