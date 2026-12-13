import test from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync,mkdirSync} from 'node:fs';
import {ForestRig,initPhysics,DT,OPEN_RADIUS,LIMITS,worldBounds,fitsReceiver} from './physics.mjs';
import {PackedRig,createPackedRig} from './packed.mjs';
import {PACKED_PROFILES,FIELD,eligiblePrizes} from '../game-series/claw-stock.mjs';
import {stockFromRig,captureFromRig,requestFor} from '../game-core/adapters.mjs';
import {createClawController} from '../game-runtime/claw.mjs';
import {createSeriesRegistry} from '../game-series/registry.mjs';
import {createSeriesGameCore} from '../game-core/state.mjs';
import {extraDefinitions,extraGeometry,presentation} from '../game-c7-input/content-pack.mjs';
import {PROFILE,forestDraw} from '../game-series/fixture.mjs';
await initPhysics();
const R=createSeriesRegistry(extraDefinitions,{geometry:extraGeometry,presentation}),G=createSeriesGameCore(R),all=Object.keys(PACKED_PROFILES),forest=eligiblePrizes(R,['forest-secrets'],[]);
function aim(r,x,z){for(let i=0;i<300;i++){const dx=x-r.x,dz=z-r.z;if(Math.hypot(dx,dz)<1e-6)return;r.tick(Math.max(-1,Math.min(1,dx/(.78*DT))),Math.max(-1,Math.min(1,dz/(.78*DT))))}assert.fail('manual aim unreachable')}
function finish(r){for(let i=0;i<800&&r.phase!=='idle';i++)r.tick();assert.equal(r.phase,'idle')}
function safe(r){for(const p of [...r.prizes.values(),...r.fillers.values()]){const t=p.body.translation();assert.ok([t.x,t.y,t.z].every(Number.isFinite));assert.ok(t.y>=-.025&&t.y<=2.25&&Math.abs(t.x)<=1.79&&Math.abs(t.z)<=1.32,'escaped '+p.id)}assert.equal(r.prizes.size+r.fillers.size+r.captured.length+r.discardedFillers,FIELD.total);assert.equal(new Set(r.captured.map(c=>c.id)).size,r.captured.length);for(const c of r.captured){assert.ok(fitsReceiver(c.bounds,c.position));assert.ok(c.speed<.35)}}
test('all exact compound colliders have finite mass and settle without spontaneous grant',()=>{
 for(const id of all){const p=PACKED_PROFILES[id],r=new ForestRig('empty',{profiles:PACKED_PROFILES});try{const x=r.spawnToy('probe',id,[.4,p.height/2+.025,0],.1);for(let n=0;n<150;n++)r.tick();assert.ok(x.body.mass()>.001&&x.body.mass()<.15,id);assert.equal(x.body.numColliders(),p.hulls.length);assert.equal(r.captured.length,0);assert.ok(x.body.translation().y>=0&&x.body.translation().y<.7);assert.equal(x.catalogId,id)}finally{r.dispose()}}
});
test('packed field has real toys and non-granting fillers; fixed aperture, raised partition, bounded contact simulation',()=>{
 for(const [ids,seed] of [[forest,7],[forest,17],[all,31]]){const r=createPackedRig(ids,seed);try{const d=r.diagnostics();assert.equal(d.total,FIELD.total);assert.equal(d.remaining,Math.max(FIELD.minimumPrizes,ids.length));assert.equal(d.fillers,FIELD.total-d.remaining);assert.equal(d.divider,.68);assert.equal(stockFromRig(r).length,d.remaining);assert.equal(r.captured.length,0);assert.equal(r.radius,OPEN_RADIUS);assert.ok(r.world.colliders.len()<175);assert.ok(ids.every(id=>stockFromRig(r).some(x=>x.catalogId===id)));safe(r);
  aim(r,.4,0);assert.ok(r.drop());finish(r);safe(r);console.log('C7_PACKED '+JSON.stringify({seed,types:ids.length,prizes:d.remaining,fillers:d.fillers,captured:r.captured.length,colliders:r.world.colliders.len()}));
 }finally{r.dispose()}}
});
test('R2 real physical multiple and mixed captures; committed result counts every item without awarding fillers',async()=>{
 const found={};
 const targets=[[.4,0],[.4,.48],[.4,-.48],[.98,0],[.04,0],[.98,.49],[.04,-.49],[.98,-.49],[.04,.49]];
 for(const seed of [17,7,31,53,71,97,113,139,157,181,211,239,271,307]){
  for(const [x,z] of targets){
   const q=createPackedRig(forest,seed);let s=G.newGame({profileId:PROFILE,draw:forestDraw()}),serial=0;
   const session={active:true,getView:async()=>G.playerView(s),command:async c=>G.playerView(s=G.applyCommand(s,requestFor(s,c,'c7-r2-'+(++serial)),{draw:()=>0}))};
   const ctl=await createClawController(session,q,{generation:'rig-c7-r2-test'});
   try{
    for(let i=0;i<300&&Math.hypot(x-q.x,z-q.z)>1e-6;i++)ctl.tick(Math.max(-1,Math.min(1,(x-q.x)/(.78*DT))),Math.max(-1,Math.min(1,(z-q.z)/(.78*DT))));
    assert.equal(q.radius,OPEN_RADIUS);await ctl.start();
    for(let i=0;i<800&&ctl.status.active;i++){if(ctl.status.busy)await ctl.drain();else ctl.tick()}
    if(ctl.status.busy)await ctl.drain();assert.equal(ctl.status.active,false,ctl.status.fault);safe(q);
    const result=ctl.status.lastResult,prizes=q.captured.length,fillers=q.discardedFillers;
    assert.equal(s.wallet.tokens,9);assert.equal(s.inventory.length,prizes);assert.equal(result.items.length,prizes);assert.equal(result.prizes,prizes);assert.equal(result.fillers,fillers);assert.equal(result.total,prizes+fillers);
    assert.ok(result.items.every(i=>s.inventory.some(p=>p.instanceId===i.instanceId&&p.catalogId===i.catalogId)));assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);
    const proof={seed,x,z,captures:prizes,fillers,result};
    if(prizes&&!found.win)found.win=proof;
    if(prizes>=2&&!found.multi)found.multi=proof;
    if(prizes&&fillers&&!found.mixed)found.mixed=proof;
    if(!prizes&&fillers&&!found.fillersOnly)found.fillersOnly=proof;
    if(found.multi&&found.mixed)break;
   }finally{await ctl.dispose({interrupted:true})}
  }
  if(found.multi&&found.mixed)break;
 }
 console.log('C7_R2_PHYSICAL_CASES '+JSON.stringify(Object.fromEntries(Object.entries(found).map(([k,v])=>[k,{seed:v.seed,x:v.x,z:v.z,captures:v.captures,fillers:v.fillers}]))));
 assert.ok(found.multi,'No real multiple-prize capture found');assert.ok(found.mixed,'No real mixed prize/filler capture found');
 // The live browser drives one axis at a time and may idle while WebGL loads.
 // Select physically verified, tolerant aims for that path independently of
 // the exact multi/mixed receipt cases. Never adjust the game or capture rules.
 const candidates=[];
 function probe(seed,x,z,wait,dx,dz,speed){
  const q=createPackedRig(forest,seed);try{
   for(let i=0;i<wait;i++)q.tick();
   for(const [axis,target] of [['x',x+dx],['z',z+dz]]){
    for(let i=0;i<400&&Math.abs(q[axis]-target)>1e-6;i++){
     const a=Math.max(-speed,Math.min(speed,(target-q[axis])/(.78*DT)));
     q.tick(axis==='x'?a:0,axis==='z'?a:0);
    }
    assert.ok(Math.abs(q[axis]-target)<.001,'probe target unreachable');
   }
   for(let i=0;i<12;i++)q.tick();
   assert.ok(q.drop());finish(q);safe(q);
   return q.captured.length;
  }finally{q.dispose()}
 }
 // Prioritize centerline targets to minimize input time in software WebGL.
 for(const seed of [7,17,31,53,71,97]){
  for(const [x,z] of [[.4,0],[.7,0],[.98,0],[.25,0],[.4,.48],[.4,-.48],[.98,.49],[.98,-.49]]){
   const trials=[[60,0,0,.7],[180,.025,0,.6],[360,-.025,0,.7],[120,0,.025,.5],[240,0,-.025,.6]];
   const wins=[];
   for(const [wait,dx,dz,speed] of trials){
    wins.push(probe(seed,x,z,wait,dx,dz,speed));
    if(wins.length===1&&wins[0]===0)break;
   }
   if(wins.length===trials.length&&wins.filter(Boolean).length>=4)candidates.push({seed,x,z,wins});
   if(candidates.length>=3&&candidates.some(c=>c.wins.every(Boolean)))break;
  }
  if(candidates.length>=3&&candidates.some(c=>c.wins.every(Boolean)))break;
 }
 candidates.sort((a,b)=>b.wins.filter(Boolean).length-a.wins.filter(Boolean).length||Math.abs(a.z)-Math.abs(b.z));
 console.log('C7_R2_BROWSER_AIMS '+JSON.stringify(candidates));
 assert.ok(candidates.length,'No tolerant real physical browser aim found');
 mkdirSync('game-c7-proof',{recursive:true});writeFileSync('game-c7-proof/manual-win.json',JSON.stringify({...found.multi,cases:found,browserAims:candidates.slice(0,3)}));console.log('C7_REAL_WIN '+JSON.stringify({seed:found.multi.seed,x:found.multi.x,z:found.multi.z,captures:found.multi.captures,fillers:found.multi.fillers}));
});
