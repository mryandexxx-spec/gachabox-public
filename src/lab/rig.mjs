import RAPIER from '@dimforge/rapier3d-compat';

export const DT=1/60;
export const CENTER=Object.freeze({x:.40,z:0});
export const RECEIVER=Object.freeze({minX:-1.74,maxX:-.77,minZ:-1.27,maxZ:1.27,maxY:.55});
export const OPEN_RADIUS=.55;
const HOME_Y=2.08, LOW_Y=.60, OPEN=OPEN_RADIUS, CLOSED=.36, RECEIVE_X=-1.08;
const TOE_LENGTH=.24, TOE_PIVOT=.03, TOE_FOLD=Math.PI*85/180;
const MIXED_HOME={x:-.25,z:0};
// Clearance envelope of a toe across its entire folding sweep.
export const JAW_ENVELOPES=Object.freeze([[0,.06,.085],[-.068,.146,.095]].map(Object.freeze));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>t<=0?a:t>=1?b:a+(b-a)*t;
const unit=v=>Number.isFinite(v)?clamp(v,-1,1):0;
const yaw=a=>({x:0,y:Math.sin(a/2),z:0,w:Math.cos(a/2)});
const identity={x:0,y:0,z:0,w:1};
// Constant aperture: derive rail stops from the actual full-open claw envelope,
// including the entire folding-toe sweep. No aperture adjustment when driving.
export const COMPARTMENT=Object.freeze({minX:-.69,maxX:1.74,minZ:-1.27,maxZ:1.27});
const CLEARANCE=.012;
function railLimits(radius){
 let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity;
 for(let i=0;i<3;i++){const a=i*Math.PI*2/3,c=Math.cos(a),s=Math.sin(a);
  for(const [offset,hx,hz] of JAW_ENVELOPES){
   const ex=Math.abs(c)*hx+Math.abs(s)*hz,ez=Math.abs(s)*hx+Math.abs(c)*hz;
   const x=c*(radius+offset),z=s*(radius+offset);
   minX=Math.min(minX,x-ex);maxX=Math.max(maxX,x+ex);
   minZ=Math.min(minZ,z-ez);maxZ=Math.max(maxZ,z+ez);
  }
 }
 return {minX:COMPARTMENT.minX-minX+CLEARANCE,maxX:COMPARTMENT.maxX-maxX-CLEARANCE,minZ:COMPARTMENT.minZ-minZ+CLEARANCE,maxZ:COMPARTMENT.maxZ-maxZ-CLEARANCE};
}
export const LIMITS=Object.freeze(railLimits(OPEN));
const durations={descend:1.45,grip:.8,ascend:1.65,travel:1.45,release:1.05,settle:2.05,return:1.45};
let initPromise;
export function initPhysics(){return initPromise??=RAPIER.init();}
export function receiverContains(p,margin){
 return Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isFinite(p.z)&&p.x-margin>=RECEIVER.minX&&p.x+margin<=RECEIVER.maxX&&p.z-margin>=RECEIVER.minZ&&p.z+margin<=RECEIVER.maxZ&&p.y>=0&&p.y+margin<=RECEIVER.maxY;
}
const fixtures={
 center:[{id:'rose',shape:'ball',size:[.23],position:[.4,.28,0],color:'#d99eaf',density:.85}],
 empty:[],
 mixed:[
 {id:'rose',shape:'ball',size:[.23],position:[.40,.28,0],color:'#d99eaf',density:.85},
 {id:'lavender',shape:'box',size:[.34,.33,.32],position:[.83,.23,.49],color:'#b7accf',density:1.2},
 {id:'honey',shape:'ball',size:[.19],position:[.18,.25,-.53],color:'#dab886',density:.65},
 {id:'cream',shape:'box',size:[.33,.27,.39],position:[1.02,.22,-.43],color:'#f0dfc8',density:1.3},
 {id:'mint',shape:'ball',size:[.18],position:[.99,.23,.02],color:'#a9c7bc',density:.95},
 {id:'berry',shape:'ball',size:[.18],position:[-.10,.23,.48],color:'#c6a9d4',density:.75}
 ]};
export class ClawRig{
 constructor(fixture='center'){
  if(!Object.hasOwn(fixtures,fixture))throw Error('unknown fixture');
  this.fixture=fixture;this.lowY=LOW_Y;this.world=new RAPIER.World({x:0,y:-9.81,z:0});this.world.timestep=DT;
  this.world.numSolverIterations=8;
  this.items=new Map();this.prizes=new Map();this.attempts=0;this.wins=0;this.lastWin=0;this.phase='idle';this.elapsed=0;this.x=fixture==='mixed'?MIXED_HOME.x:CENTER.x;this.z=fixture==='mixed'?MIXED_HOME.z:CENTER.z;this.y=HOME_Y;this.radius=OPEN;this.aim={x:this.x,z:this.z};this.eligible=new Set();this.lifts={};this.peak={};this.disposed=false;
  this.fixed('floor',[3.56,.12,2.62],[0,-.06,0],'#dfc4ae');
  this.fixed('left',[.08,.40,2.62],[-1.78,.20,0],'#d4a9ac');
  this.fixed('right',[.08,.40,2.62],[1.78,.20,0],'#d4a9ac');
  this.fixed('back',[3.56,.45,.08],[0,.225,-1.31],'#d4a9ac');
  this.fixed('front',[3.56,.32,.08],[0,.16,1.31],'#d4a9ac');
  this.fixed('divider',[.08,.29,2.54],[-.73,.145,0],'#b79786');
  // Receiver overlay is decoration only, not a second collider.
  this.items.set('receiver-mat',{id:'receiver-mat',shape:'box',size:[.91,.008,2.46],color:'#b7accf',position:{x:-1.25,y:.005,z:0},rotation:identity});
  for(const spec of fixtures[fixture])this.spawn(spec);
  this.makeJaw('head',[.40,.16,.40],'#c9a477');
  for(let i=0;i<3;i++){this.makeJaw('finger'+i,[.12,.40,.17],'#c9a477');this.makeJaw('toe'+i,[TOE_LENGTH,.095,.19],'#d9b786');}
  this.pose(true);
  for(let i=0;i<90;i++)this.world.step();
 }
 fixed(id,size,xyz,color){
  const [x,y,z]=xyz,b=this.world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(x,y,z));
  this.world.createCollider(RAPIER.ColliderDesc.cuboid(...size.map(v=>v/2)).setFriction(.8).setRestitution(.02),b);
  this.items.set(id,{id,body:b,shape:'box',size,color});
 }
 spawn(spec){
  const [x,y,z]=spec.position;
  const b=this.world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(x,y,z).setCcdEnabled(true).setLinearDamping(.25).setAngularDamping(.4));
  let desc=spec.shape==='ball'?RAPIER.ColliderDesc.ball(spec.size[0]):RAPIER.ColliderDesc.cuboid(...spec.size.map(v=>v/2));
  this.world.createCollider(desc.setDensity(spec.density).setFriction(.72).setRestitution(.03),b);
  const margin=spec.shape==='ball'?spec.size[0]:Math.hypot(...spec.size)/2;
  const item={id:spec.id,body:b,shape:spec.shape,size:spec.size,color:spec.color,margin,prize:true};
  this.prizes.set(item.id,item);this.items.set(item.id,item);
 }
 makeJaw(id,size,color){
  const b=this.world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased());
  this.world.createCollider(RAPIER.ColliderDesc.cuboid(...size.map(v=>v/2)).setFriction(.72).setRestitution(0),b);
  this.items.set(id,{id,body:b,shape:'box',size,color});
 }
 pose(initial=false){
  const put=(id,p,q)=>{const b=this.items.get(id).body;if(initial){b.setTranslation(p,true);b.setRotation(q,true);}else{b.setNextKinematicTranslation(p);b.setNextKinematicRotation(q);}};
  put('head',{x:this.x,y:this.y,z:this.z},identity);
  const radius=this.radius;
  // Opening mechanically folds the flat support toes down, never moves a prize directly.
  const fold=this.phase==='idle'||this.phase==='settle'||this.phase==='return'?1:
    this.phase==='descend'?clamp(1-this.elapsed/.42,0,1):
    this.phase==='release'?clamp((this.elapsed-.22)/.65,0,1):0;
  const theta=TOE_FOLD*fold, cs=Math.cos(theta/2),sn=Math.sin(theta/2);
  const reach=radius+TOE_PIVOT-TOE_LENGTH/2*Math.cos(theta);
  const ty=this.y-.51-TOE_LENGTH/2*Math.sin(theta);
  for(let i=0;i<3;i++){
   const a=i*Math.PI*2/3,c=Math.cos(a),s=Math.sin(a),q=yaw(-a);
   put('finger'+i,{x:this.x+c*radius,y:this.y-.26,z:this.z+s*radius},q);
   // q_yaw * q_localZ: the inward-facing toe rotates downward around its outer hinge.
   const tq={x:q.y*sn,y:q.y*cs,z:q.w*sn,w:q.w*cs};
   put('toe'+i,{x:this.x+c*reach,y:ty,z:this.z+s*reach},tq);
  }
 }
 move(dx,dz){
  if(this.phase!=='idle')return false;
  dx=unit(dx);dz=unit(dz);const norm=Math.max(1,Math.hypot(dx,dz));
  this.x=clamp(this.x+dx/norm*DT*.78,LIMITS.minX,LIMITS.maxX);
  this.z=clamp(this.z+dz/norm*DT*.78,LIMITS.minZ,LIMITS.maxZ);return true;
 }
 drop(){
  if(this.phase!=='idle')return false;
  this.attempts++;this.lastWin=0;this.aim={x:this.x,z:this.z};
  this.eligible=new Set();this.lifts={};this.peak={};
  for(const [id,p] of this.prizes){const t=p.body.translation();if(!receiverContains(t,p.margin))this.eligible.add(id);this.peak[id]=t.y;this.lifts[id]=t.y;}
  this.phase='descend';this.elapsed=0;return true;
 }
 next(phase){this.phase=phase;this.elapsed=0;}
 award(){
  // Only previously outside prizes physically settled inside receiver can be counted.
  // Never teleport, attach, select, or modify a dynamic prize to manufacture a win.
  for(const [id,p] of this.prizes){
   const t=p.body.translation(),v=p.body.linvel();
   if(this.eligible.has(id)&&receiverContains(t,p.margin)&&Math.hypot(v.x,v.y,v.z)<.35){
    this.lastWin++;this.wins++;this.eligible.delete(id);this.world.removeRigidBody(p.body);this.prizes.delete(id);this.items.delete(id);
   }
  }
 }
 tick(dx=0,dz=0){
  if(this.disposed)throw Error('disposed');
  if(this.phase==='idle')this.move(dx,dz);
  else{
   const phase=this.phase,d=durations[phase];this.elapsed+=DT;const t=this.elapsed+1e-8>=d?1:clamp(this.elapsed/d,0,1);
   if(phase==='descend')this.y=lerp(HOME_Y,this.lowY,t);
   if(phase==='grip')this.radius=lerp(OPEN,CLOSED,t);
   if(phase==='ascend')this.y=lerp(this.lowY,HOME_Y,t);
   if(phase==='travel'){this.x=lerp(this.aim.x,RECEIVE_X,t);this.z=lerp(this.aim.z,0,t);}
   if(phase==='release')this.radius=lerp(CLOSED,OPEN,t);
   if(phase==='return'){this.radius=OPEN;this.x=lerp(RECEIVE_X,this.aim.x,t);this.z=lerp(0,this.aim.z,t);}
  }
  this.pose();this.world.step();
  if(this.phase==='idle')return;
  for(const [id,p] of this.prizes)this.peak[id]=Math.max(this.peak[id]??-Infinity,p.body.translation().y);
  if(this.elapsed+1e-8<durations[this.phase])return;
  const sequence={descend:'grip',grip:'ascend',ascend:'travel',travel:'release',release:'settle',settle:'return',return:'idle'};
  if(this.phase==='settle')this.award();
  this.next(sequence[this.phase]);
 }
 snapshot(){
  return [...this.items.values()].map(({body,position,rotation,id,shape,size,color,prize})=>({id,shape,size,color,prize:!!prize,position:body?body.translation():position,rotation:body?body.rotation():rotation}));
 }
 diagnostics(){
  return {phase:this.phase,x:this.x,z:this.z,radius:this.radius,attempts:this.attempts,wins:this.wins,lastWin:this.lastWin,remaining:this.prizes.size,peak:{...this.peak},initial:{...this.lifts},positions:Object.fromEntries([...this.prizes].map(([id,p])=>{const t=p.body.translation();return [id,{x:t.x,y:t.y,z:t.z}]}))};
 }
 dispose(){if(this.disposed)return;this.disposed=true;this.items.clear();this.prizes.clear();this.world.free();}
}
