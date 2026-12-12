import RAPIER from '@dimforge/rapier3d-compat';
import {ClawRig,RECEIVER,initPhysics,DT,LIMITS,OPEN_RADIUS} from '../src/lab/rig.mjs';
import raw from './profiles.json' with {type:'json'};
const freeze=o=>{if(o&&typeof o==='object'&&!Object.isFrozen(o)){Object.freeze(o);for(const v of Object.values(o))freeze(v);}return o;};
export const PROFILES=freeze(raw);
export {initPhysics,DT,LIMITS,OPEN_RADIUS};
const fixtures=freeze({
 empty:[],
 owl:[['owl-single','owl',.4,0,Math.PI/2]],
 postman:[['postman-single','mushroom-postman',.4,0,Math.PI/2]],
 mixed:[['owl-1','owl',.4,0,Math.PI/2],['postman-1','mushroom-postman',1.04,.60,Math.PI/2],['owl-2','owl',.20,-.61,0],['postman-2','mushroom-postman',1.03,-.57,Math.PI]]
});
const profileFor=id=>{if(!Object.hasOwn(PROFILES,id))throw Error('Unknown forest profile');return PROFILES[id];};
// A conservative visual envelope derived offline from the exact GLB surface.
// Test its world-space support, not a sphere around a tall or asymmetric toy.
export function worldBounds(profile,t,q){
 const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
 for(const [x,y,z] of profile.envelope){
  const a=x*profile.height,b=y*profile.height,c=z*profile.height;
  const u=2*(q.y*c-q.z*b),v=2*(q.z*a-q.x*c),w=2*(q.x*b-q.y*a);
  const p=[t.x+a+q.w*u+q.y*w-q.z*v,t.y+b+q.w*v+q.z*u-q.x*w,t.z+c+q.w*w+q.x*v-q.y*u];
  if(!p.every(Number.isFinite))throw Error('NONFINITE_POSE');
  for(let i=0;i<3;i++){min[i]=Math.min(min[i],p[i]);max[i]=Math.max(max[i],p[i]);}
 }
 return {min,max};
}
export function fitsReceiver(bounds,t){
 return bounds.min.every(Number.isFinite)&&bounds.max.every(Number.isFinite)&&Number.isFinite(t.y)&&t.y>=0&&bounds.min[0]>=RECEIVER.minX&&bounds.max[0]<=RECEIVER.maxX&&bounds.min[2]>=RECEIVER.minZ&&bounds.max[2]<=RECEIVER.maxZ&&bounds.max[1]<=RECEIVER.maxY;
}
const itemBounds=p=>worldBounds(p.profile,p.body.translation(),p.body.rotation());
const inside=p=>fitsReceiver(itemBounds(p),p.body.translation());
export class ForestRig extends ClawRig{
 constructor(fixture='mixed',{profiles=PROFILES}={}){
  if(!Object.hasOwn(fixtures,fixture))throw Error('Unknown forest fixture');
  super('empty');
  this.forestFixture=fixture;this.captured=[];this.profileMap=profiles;
  // The old lab has only lower collision walls. Solid glass above them
  // contains irregular prizes, without changing jaw geometry or controls.
  for(const [id,bottom] of [['left',.4],['right',.4],['front',.32],['back',.45]]){
   const old=this.items.get(id),top=2.42,h=top-bottom+.02,hx=old.size[0]/2,hz=old.size[2]/2;
   this.world.createCollider(RAPIER.ColliderDesc.cuboid(hx,h/2,hz).setTranslation(0,bottom+h/2-.02-old.body.translation().y,0).setFriction(.8).setRestitution(.02),old.body);
  }
  if(fixture==='mixed'){this.x=-.25;this.z=0;this.aim={x:this.x,z:this.z};this.pose(true);}
  for(const [id,assetId,x,z,yaw] of fixtures[fixture]){const p=profileFor(assetId);this.spawnToy(id,assetId,[x,p.height*.5+.045,z],yaw);}
  if(fixture!=='empty')for(let i=0;i<100;i++)this.tick();
 }
 spawnToy(id,assetId,position,yaw=0){
  if(this.items.has(id)||!Array.isArray(position)||position.length!==3||!position.every(Number.isFinite)||!Number.isFinite(yaw))throw Error('INVALID_TOY_SPAWN');
  const profile=this.profileMap[assetId];if(!profile)throw Error('Unknown prize profile');const height=profile.height;
  const b=this.world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(...position).setRotation({x:0,y:Math.sin(yaw/2),z:0,w:Math.cos(yaw/2)}).setCcdEnabled(true).setLinearDamping(.25).setAngularDamping(.4));
  try{
   for(const hull of profile.hulls){
    const desc=RAPIER.ColliderDesc.convexHull(Float32Array.from(hull.flat().map(x=>x*height)));
    if(!desc)throw Error('INVALID_CONVEX_HULL');
    this.world.createCollider(desc.setDensity(profile.density).setFriction(.72).setRestitution(.03),b);
   }
   const item={id,assetId:profile.assetId??assetId,catalogId:profile.catalogId,assetVersion:profile.assetVersion,profile,body:b,shape:'forest-toy',size:[height],color:'#fff',margin:profile.radiusPerHeight*height,prize:true};
   this.prizes.set(id,item);this.items.set(id,item);return item;
  }catch(e){this.world.removeRigidBody(b);throw e;}
 }
 drop(){
  const ok=super.drop();
  if(ok)this.eligible=new Set([...this.prizes].filter(([,p])=>!inside(p)).map(([id])=>id));
  return ok;
 }
 award(){
  // Same physical receiver/settled/previously-outside rule as the accepted rig.
  // Only the geometric containment calculation differs for compound shapes.
  for(const [id,p] of this.prizes){
   const t=p.body.translation(),q=p.body.rotation(),v=p.body.linvel(),speed=Math.hypot(v.x,v.y,v.z),bounds=worldBounds(p.profile,t,q);
   if(this.eligible.has(id)&&fitsReceiver(bounds,t)&&speed<.35){
    this.captured.push({id,assetId:p.assetId,catalogId:p.catalogId,assetVersion:p.assetVersion,position:{...t},bounds,speed,lift:this.peak[id]-this.lifts[id]});
    this.lastWin++;this.wins++;this.eligible.delete(id);this.world.removeRigidBody(p.body);this.prizes.delete(id);this.items.delete(id);
   }
  }
 }
 snapshot(){return super.snapshot().map(i=>{const p=this.prizes.get(i.id);return p?{...i,assetId:p.assetId,assetVersion:p.assetVersion,catalogId:p.catalogId}:i;});}
 diagnostics(){return {...super.diagnostics(),fixture:this.forestFixture,captured:structuredClone(this.captured),prizeTypes:Object.fromEntries([...this.prizes].map(([id,p])=>[id,p.assetId])),handles:{bodies:this.world.bodies.len(),colliders:this.world.colliders.len()}};}
}
