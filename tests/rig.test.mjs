import test from 'node:test';
import assert from 'node:assert/strict';
import {ClawRig,initPhysics,LIMITS,receiverContains} from '../src/lab/rig.mjs';
await initPhysics();
function finish(r){for(let i=0;i<800&&r.phase!=='idle';i++)r.tick();assert.equal(r.phase,'idle');}
test('real physics: centered body settles on physical floor',()=>{const r=new ClawRig();try{const p=r.prizes.get('rose').body.translation();assert.ok(p.y>.19&&p.y<.27,JSON.stringify(p));}finally{r.dispose();}});
test('manual bounds, reject duplicate drops, empty fixture never awards',()=>{const r=new ClawRig('empty');try{for(let i=0;i<200;i++)r.tick(1,-1);assert.equal(r.x,LIMITS.maxX);assert.equal(r.z,LIMITS.minZ);assert.equal(r.drop(),true);assert.equal(r.drop(),false);finish(r);assert.equal(r.attempts,1);assert.equal(r.wins,0);assert.equal(r.x,LIMITS.maxX);assert.equal(r.z,LIMITS.minZ);}finally{r.dispose();}});
test('receiver geometry rejects outside, straddling and airborne bodies',()=>{assert.equal(receiverContains({x:-1.08,y:.24,z:0},.23),true);assert.equal(receiverContains({x:-.75,y:.24,z:0},.23),false);assert.equal(receiverContains({x:-1.08,y:1,z:0},.23),false);assert.equal(receiverContains({x:.4,y:.24,z:0},.23),false);});
test('an object entering receiver under gravity is awarded once, not before settling',()=>{const r=new ClawRig('empty');try{
 // Test-only initial fixture, no gameplay path sets a prize transform.
 r.spawn({id:'probe',shape:'ball',size:[.15],position:[-1.08,1.3,0],color:'#fff',density:1});r.eligible.add('probe');
 r.award();assert.equal(r.wins,0);
 for(let i=0;i<150;i++)r.world.step();
 r.award();r.award();assert.equal(r.wins,1);assert.equal(r.prizes.size,0);
 }finally{r.dispose();}});
test('centered physical claw must lift and deliver the sphere; no joint or scripted reward',()=>{const r=new ClawRig();try{
 assert.equal(r.drop(),true);finish(r);const d=r.diagnostics();console.log('CENTER_PROBE '+JSON.stringify(d));assert.ok(d.peak.rose-d.initial.rose>.6,'physical lift not qualified');assert.equal(d.wins,1,'receiver delivery not qualified');assert.equal(d.remaining,0);
 }finally{r.dispose();}});
test('repeat cycle and reset maintain object count and no phantom prizes',()=>{for(let j=0;j<3;j++){const r=new ClawRig('empty');try{const n=r.items.size;for(let i=0;i<2;i++){assert.ok(r.drop());finish(r);}assert.equal(r.items.size,n);assert.equal(r.wins,0);}finally{r.dispose();}}});
