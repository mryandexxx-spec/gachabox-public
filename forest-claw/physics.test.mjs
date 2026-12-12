import test from 'node:test';
import assert from 'node:assert/strict';
import {ForestRig,PROFILES,initPhysics,LIMITS,DT,OPEN_RADIUS,worldBounds,fitsReceiver} from './physics.mjs';
await initPhysics();
const ids=Object.keys(PROFILES);
function finish(r){for(let i=0;i<800&&r.phase!=='idle';i++)r.tick();assert.equal(r.phase,'idle');}
function aim(r,x,z){for(let i=0;i<200;i++){const dx=x-r.x,dz=z-r.z;if(Math.hypot(dx,dz)<1e-8)return;r.tick(Math.max(-1,Math.min(1,dx/(.78*DT))),Math.max(-1,Math.min(1,dz/(.78*DT))));}assert.fail('manual aim unreachable');}
const counts=r=>({bodies:r.world.bodies.len(),colliders:r.world.colliders.len(),items:r.items.size,prizes:r.prizes.size});
const settled=r=>{for(let i=0;i<100;i++)r.tick();};
function safe(r){
 for(const [id,p] of r.prizes){const t=p.body.translation();assert.ok([t.x,t.y,t.z].every(Number.isFinite));assert.ok(t.y>=-.025&&t.y<=.65&&Math.abs(t.x)<=1.78&&Math.abs(t.z)<=1.31,'escaped/hung '+id+' '+JSON.stringify(t));}
}
function validCapture(c){assert.ok(fitsReceiver(c.bounds,c.position));assert.ok(c.speed<.35);assert.ok(c.lift>.4,'award without physical lift');}
test('exact compound shape, finite actual mass/COM, no raw triangle colliders',()=>{for(const id of ids){const r=new ForestRig('empty');try{const base=counts(r),p=PROFILES[id],item=r.spawnToy('probe',id,[.4,p.height/2+.045,0],Math.PI/2);settled(r);const b=item.body,m=b.mass(),c=b.localCom();assert.ok(m>.005&&m<.10);assert.ok([c.x,c.y,c.z].every(Number.isFinite));assert.equal(b.numColliders(),p.hulls.length);assert.equal(r.world.colliders.len(),base.colliders+p.hulls.length);assert.equal(r.world.bodies.len(),base.bodies+1);safe(r);console.log('FOREST_MASS '+JSON.stringify({id,mass:m,com:c,colliders:p.hulls.length,bounds:worldBounds(p,b.translation(),b.rotation())}));}finally{r.dispose();}}});
test('fixed shapes: 66 actual aim/orientation probes preserve miss, lift, release and containment',()=>{
 const offsets=[[0,0],[.12,0],[-.12,0],[0,.12],[0,-.12],[.2,.12],[-.2,.12],[.2,-.12],[-.2,-.12],[.55,.50],[-.5,-.5]];
 for(const id of ids){const rows=[];for(const yaw of [0,Math.PI/2,Math.PI])for(const offset of offsets){const r=new ForestRig('empty');try{const p=PROFILES[id],baseline=counts(r);r.spawnToy('probe',id,[.4,p.height*.5+.045,0],yaw);settled(r);aim(r,.4+offset[0],offset[1]);assert.ok(r.drop());assert.equal(r.drop(),false);finish(r);safe(r);
  const d=r.diagnostics(),lift=d.peak.probe-d.initial.probe,end=d.positions.probe??null;assert.ok(Number.isFinite(lift));assert.equal(d.wins+d.remaining,1);assert.equal(d.captured.length,d.wins);
  for(const c of d.captured)validCapture(c);if(d.wins)assert.deepEqual(counts(r),baseline);r.award();assert.equal(r.wins,d.wins);
  if(Math.hypot(...offset)>.5)assert.equal(d.wins,0,'far aim must miss');
  rows.push({yaw,offset,win:d.wins,lift,end,slipped:d.wins===0&&lift>.4&&end&&end.y<.55});
 }finally{r.dispose();}}
 const stats={id,cases:rows.length,wins:rows.filter(x=>x.win).length,slips:rows.filter(x=>x.slipped).length,misses:rows.filter(x=>!x.win).length,rows};
 assert.ok(stats.wins>0&&stats.wins<rows.length);assert.ok(stats.slips>0);console.log('FOREST_SWEEP '+JSON.stringify(stats));
 }
});
test('single known physical trial captures both models, receiver removes handles exactly once',()=>{for(const [fixture,id] of [['owl','owl'],['postman','mushroom-postman']]){const r=new ForestRig(fixture);try{const before=counts(r);assert.equal(r.prizes.size,1);assert.ok(r.drop());finish(r);assert.equal(r.wins,1);assert.equal(r.captured[0].assetId,id);validCapture(r.captured[0]);assert.deepEqual(counts(r),{bodies:before.bodies-1,colliders:before.colliders-PROFILES[id].hulls.length,items:before.items-1,prizes:0});r.award();assert.equal(r.wins,1);assert.ok(r.drop());finish(r);assert.equal(r.wins,1);}finally{r.dispose();r.dispose();}}});
test('receiver bounds reject outside, straddling and airborne shapes; pre-existing prize not granted',()=>{const p=PROFILES.owl,q={x:0,y:0,z:0,w:1};for(const t of [{x:.4,y:.27,z:0},{x:-.78,y:.27,z:0},{x:-1.08,y:1,z:0}])assert.equal(fitsReceiver(worldBounds(p,t,q),t),false);
 const r=new ForestRig('empty');try{r.spawnToy('old','owl',[-1.25,.32,0],0);settled(r);const item=r.prizes.get('old'),t=item.body.translation();assert.ok(fitsReceiver(worldBounds(p,t,item.body.rotation()),t));assert.ok(r.drop());assert.equal(r.eligible.has('old'),false);finish(r);assert.equal(r.wins,0);assert.equal(r.prizes.size,1);safe(r);}finally{r.dispose();}
});
test('mixed four-prize field: manual movement, fixed aperture, conservation, no runaway or duplicate',()=>{const r=new ForestRig('mixed');try{assert.equal(r.prizes.size,4);assert.ok(Math.hypot(r.x-.4,r.z)>.4);
 for(const target of [[r.x,r.z],[.4,0],[.20,-.61],[1.04,.60],[1.03,-.57]]){aim(r,target[0],target[1]);assert.equal(r.radius,OPEN_RADIUS);assert.ok(r.drop());finish(r);safe(r);assert.equal(r.wins+r.prizes.size,4);assert.equal(new Set(r.captured.map(c=>c.id)).size,r.wins);for(const c of r.captured)assert.ok(fitsReceiver(c.bounds,c.position)&&c.speed<.35);}
 console.log('FOREST_MIXED '+JSON.stringify(r.diagnostics()));
 }finally{r.dispose();}
});
