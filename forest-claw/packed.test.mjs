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
 for(const [ids,seed] of [[forest,7],[forest,17],[all,31]]){const r=createPackedRig(ids,seed);try{const d=r.diagnostics();assert.equal(d.total,33);assert.equal(d.remaining,Math.max(20,ids.length));assert.equal(d.fillers,33-d.remaining);assert.equal(d.divider,.68);assert.equal(stockFromRig(r).length,d.remaining);assert.equal(r.captured.length,0);assert.equal(r.radius,OPEN_RADIUS);assert.ok(r.world.colliders.len()<140);assert.ok(ids.every(id=>stockFromRig(r).some(x=>x.catalogId===id)));safe(r);
  aim(r,.4,0);assert.ok(r.drop());finish(r);safe(r);console.log('C7_PACKED '+JSON.stringify({seed,types:ids.length,prizes:d.remaining,fillers:d.fillers,captured:r.captured.length,colliders:r.world.colliders.len()}));
 }finally{r.dispose()}}
});
test('actual dense-field manual capture commits one receipt and genuine win items, no artificial award',async()=>{
 let proof=null;
 for(const seed of [17,7,31]){
  const targets=[[.4,0],[.4,.48],[.4,-.48],[.98,0],[.04,0],[.98,.49],[.04,-.49]];
   // Separate real rig per first-attempt probe to preserve reproducible initial field.
   for(const [x,z] of targets){const q=createPackedRig(forest,seed);let s=G.newGame({profileId:PROFILE,draw:forestDraw()}),serial=0;
    const session={active:true,getView:async()=>G.playerView(s),command:async c=>G.playerView(s=G.applyCommand(s,requestFor(s,c,'c7-physical-'+(++serial)),{draw:()=>0}))};
    const ctl=await createClawController(session,q,{generation:'rig-c7-test'});
    try{for(let i=0;i<300&&Math.hypot(x-q.x,z-q.z)>1e-6;i++)ctl.tick(Math.max(-1,Math.min(1,(x-q.x)/(.78*DT))),Math.max(-1,Math.min(1,(z-q.z)/(.78*DT))));assert.equal(q.radius,OPEN_RADIUS);await ctl.start();for(let i=0;i<800&&ctl.status.active;i++){if(ctl.status.busy)await ctl.drain();else ctl.tick()}if(ctl.status.busy)await ctl.drain();assert.equal(ctl.status.active,false,ctl.status.fault);safe(q);assert.equal(s.wallet.tokens,9);assert.equal(s.inventory.length,q.captured.length);assert.equal(ctl.status.lastResult.items.length,s.inventory.length);if(q.captured.length){assert.ok(ctl.status.lastResult.items.every(i=>s.inventory.some(p=>p.instanceId===i.instanceId&&p.catalogId===i.catalogId)));assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);proof={seed,x,z,captures:q.captured.length,items:ctl.status.lastResult.items.map(x=>x.catalogId)};break;}}
    finally{await ctl.dispose({interrupted:true})}
   }
  if(proof)break;
 }
 assert.ok(proof,'no physical prize captured in dense field');mkdirSync('game-c7-proof',{recursive:true});writeFileSync('game-c7-proof/manual-win.json',JSON.stringify(proof));console.log('C7_REAL_WIN '+JSON.stringify(proof));
});
