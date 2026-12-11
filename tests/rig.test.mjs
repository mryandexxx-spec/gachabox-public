import test from 'node:test';
import assert from 'node:assert/strict';
import {ClawRig,initPhysics,LIMITS,receiverContains,OPEN_RADIUS,JAW_ENVELOPES,COMPARTMENT} from '../src/lab/rig.mjs';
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

function addProbe(r,id,shape,size,position,density=1){r.spawn({id,shape,size,position,density,color:'#c8b4d8'});for(let i=0;i<100;i++)r.tick();}
test('deliberate miss on a nonempty field does not award or delete the distant toy',()=>{const r=new ClawRig('empty');try{
 addProbe(r,'distant','ball',[.15],[1.30,.22,.85]);for(let i=0;i<100;i++)r.tick(-1,-1);
 assert.ok(r.drop());finish(r);const d=r.diagnostics();
 assert.equal(d.wins,0);assert.equal(d.remaining,1);assert.ok(d.peak.distant-d.initial.distant<.08);
 console.log('MISS_PROBE '+JSON.stringify(d));
 }finally{r.dispose();}});
test('small prize can escape the jaw gap; no guaranteed capture',()=>{const r=new ClawRig('empty');try{
 addProbe(r,'tiny','ball',[.055],[.4,.15,0],.4);assert.ok(r.drop());finish(r);
 const d=r.diagnostics();assert.equal(d.wins,0);assert.equal(d.remaining,1);console.log('SMALL_PROBE '+JSON.stringify(d));
 }finally{r.dispose();}});
test('fixed starting state repeats physical outcome, not history-based odds',()=>{const probes=[];
 for(let i=0;i<3;i++){const r=new ClawRig('center');try{assert.ok(r.drop());finish(r);const d=r.diagnostics();probes.push(d);assert.equal(d.wins,1);}finally{r.dispose();}}
 for(const p of probes){assert.ok(Math.abs(p.peak.rose-probes[0].peak.rose)<.002);assert.equal(p.remaining,0);}
 console.log('REPEAT_PROBE '+JSON.stringify(probes.map(p=>p.peak.rose)));
});
test('mixed shapes and masses conserve every prize over repeated manual attempts',()=>{const r=new ClawRig('mixed');try{
 const original=r.prizes.size,results=[];
 for(const [x,z] of [[0,0],[1,1],[-1,-1],[1,-1],[-1,1]]){
 for(let i=0;i<100;i++)r.tick(x,z);assert.ok(r.drop());finish(r);const d=r.diagnostics();
 assert.equal(d.wins+d.remaining,original);
 assert.ok(Object.values(d.positions).every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isFinite(p.z)));
 results.push({wins:d.lastWin,remaining:d.remaining,peak:d.peak,initial:d.initial,positions:d.positions});
 }
 console.log('MIXED_PROBE '+JSON.stringify(results));assert.equal(r.attempts,5);
 }finally{r.dispose();}});
test('shape and off-axis sweep records lift, escape and receiver outcomes without assuming wins',()=>{
 const results=[];
 for(const spec of [{id:'sphere',shape:'ball',size:[.23],density:.85},{id:'cube',shape:'box',size:[.34,.33,.32],density:1.2},{id:'heavy',shape:'ball',size:[.23],density:3.0}]){
 for(const offset of [0,.17,.34,.56]){const r=new ClawRig('empty');try{
 addProbe(r,spec.id,spec.shape,spec.size,[.4+offset,.35,0],spec.density);assert.ok(r.drop());finish(r);
 const d=r.diagnostics(),lift=d.peak[spec.id]-d.initial[spec.id],end=d.positions[spec.id]?.y??null;
 assert.ok(Number.isFinite(lift));assert.equal(d.wins+d.remaining,1);
 results.push({shape:spec.id,offset,lift:Math.round(lift*1000)/1000,win:d.wins,end,slipped:d.wins===0&&lift>.25&&end!==null&&end<.5});
 }finally{r.dispose();}}}
 console.log('SHAPE_SWEEP '+JSON.stringify(results));
 assert.ok(results.some(x=>x.win===1));assert.ok(results.some(x=>x.win===0));assert.ok(results.filter(x=>x.offset===.56&&x.shape!=='cube').every(x=>x.win===0),'far sphere misses remain possible');
});

test('fixed rail stops keep full-open jaw envelope within prize compartment at all four corners',()=>{
 for(const x of [LIMITS.minX,LIMITS.maxX])for(const z of [LIMITS.minZ,LIMITS.maxZ]){
  const r=OPEN_RADIUS;assert.ok(r>.31&&r<=.55);
  for(let i=0;i<3;i++){const a=i*Math.PI*2/3,c=Math.cos(a),s=Math.sin(a);
   for(const [o,hx,hz] of JAW_ENVELOPES){
    const px=x+c*(r+o),pz=z+s*(r+o),ex=Math.abs(c)*hx+Math.abs(s)*hz,ez=Math.abs(s)*hx+Math.abs(c)*hz;
    assert.ok(px-ex>=COMPARTMENT.minX-.000001&&px+ex<=COMPARTMENT.maxX+.000001&&pz-ez>=COMPARTMENT.minZ-.000001&&pz+ez<=COMPARTMENT.maxZ+.000001,JSON.stringify({x,z,r,px,pz,ex,ez}));
   }
  }
 }
 assert.ok(LIMITS.minX<=-.28&&LIMITS.maxX>=1.10-1e-10&&LIMITS.minZ<=-.66&&LIMITS.maxZ>=.66,'retain R7 rail reach');
});

function aim(r,x,z){for(let i=0;i<200;i++){const dx=x-r.x,dz=z-r.z;if(Math.hypot(dx,dz)<1e-8)return;r.tick(Math.max(-1,Math.min(1,dx/(.78/60))),Math.max(-1,Math.min(1,dz/(.78/60))));}assert.fail('could not aim');}
test('mixed game starts off target; deliberate manual aiming is needed',()=>{const r=new ClawRig('mixed');try{
 assert.ok(Math.hypot(r.x-.4,r.z)>.4);assert.ok(r.drop());finish(r);const d=r.diagnostics();
 console.log('UNAIMED_PROBE '+JSON.stringify(d));
 assert.equal(d.wins,0,'starting position should not hand out a free prize');
 }finally{r.dispose();}
 const aimed=new ClawRig('mixed');try{aim(aimed,.4,0);assert.ok(aimed.drop());finish(aimed);assert.equal(aimed.wins,1,'a deliberate centered aim must still be rewarded');}finally{aimed.dispose();}
});
test('diagonal velocity is bounded by the same max speed as axial velocity',()=>{const r=new ClawRig('empty');try{const x=r.x,z=r.z;r.tick(1,1);assert.ok(Math.abs(Math.hypot(r.x-x,r.z-z)-.78/60)<1e-8);}finally{r.dispose();}});

import {probePerch,probeSweep} from '../scripts/release-probe.mjs';
test('regression: a prize placed on the old horizontal support must drop physically after release',()=>{
 const d=probePerch(ClawRig);console.log('PERCH_NEW '+JSON.stringify(d));assert.equal(d.high.length,0);assert.equal(d.wins+d.remaining,1);
});
test('30 different nonempty release paths do not leave a toy floating in an idle claw',()=>{
 const d=probeSweep(ClawRig);console.log('RELEASE_SWEEP_NEW '+JSON.stringify(d));assert.equal(d.filter(x=>x.hang).length,0);assert.ok(d.some(x=>x.win===1));assert.ok(d.some(x=>x.win===0));assert.ok(d.filter(x=>x.win===1).length<=15,'fixed 30-case sweep must not exceed R6 15 wins');
});

function actualJawRadius(r){const head=r.items.get('head').body.translation(),finger=r.items.get('finger0').body.translation();return Math.hypot(finger.x-head.x,finger.z-head.z);}
test('manual drive and full descent keep the physical aperture constant, with no position-dependent widening',()=>{
 const r=new ClawRig('empty');try{
  for(const [dx,dz] of [[-1,-1],[1,0],[0,1],[-1,0],[1,-1]])for(let i=0;i<180;i++){
   r.tick(dx,dz);assert.ok(Math.abs(actualJawRadius(r)-OPEN_RADIUS)<.00001);
  }
  assert.ok(r.drop());for(let i=0;i<80;i++){r.tick();assert.equal(r.phase,'descend');assert.ok(Math.abs(actualJawRadius(r)-OPEN_RADIUS)<.00001);}
  finish(r);assert.ok(Math.abs(actualJawRadius(r)-OPEN_RADIUS)<.00001);
 }finally{r.dispose();}
});
test('a centered prize at each fixed rail corner can be captured without changing open width',()=>{
 const cases=[];
 for(const x of [LIMITS.minX,LIMITS.maxX])for(const z of [LIMITS.minZ,LIMITS.maxZ]){
  const r=new ClawRig('empty');try{
   addProbe(r,'edge','ball',[.23],[x,.28,z],.85);aim(r,x,z);assert.ok(r.drop());finish(r);
   const d=r.diagnostics();cases.push({x,z,win:d.wins,peak:d.peak.edge,remaining:d.remaining});
   assert.equal(d.wins,1,JSON.stringify(cases));assert.equal(d.remaining,0);
  }finally{r.dispose();}
 }
 console.log('FIXED_EDGE_PROBE '+JSON.stringify(cases));
});


test('six real awarded captures release rigid bodies and colliders without accumulating handles',()=>{
 const r=new ClawRig('empty');
 const counts=()=>({bodies:r.world.bodies.len(),colliders:r.world.colliders.len(),items:r.items.size,prizes:r.prizes.size});
 try{
  const baseline=counts();
  for(let i=0;i<6;i++){
   addProbe(r,'repeat-'+i,'ball',[.23],[.4,.28,0],.85);
   assert.deepEqual(counts(),{bodies:baseline.bodies+1,colliders:baseline.colliders+1,items:baseline.items+1,prizes:1});
   assert.ok(r.drop());finish(r);
   assert.equal(r.wins,i+1);assert.equal(r.attempts,i+1);
   assert.deepEqual(counts(),baseline,'awarded prize must release physics and scene registry handles');
  }
  console.log('HANDLE_CLEANUP '+JSON.stringify({cycles:6,baseline,final:counts()}));
 }finally{r.dispose();r.dispose();}
 assert.equal(r.items.size,0);assert.equal(r.prizes.size,0);
});
