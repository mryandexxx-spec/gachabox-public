import {ForestRig,worldBounds,fitsReceiver} from './physics.mjs';
import {receiverContains,COMPARTMENT} from '../src/lab/rig.mjs';
import {PACKED_PROFILES,FIELD,layoutFor} from '../game-series/claw-stock.mjs';
const settledSpeed=p=>{const v=p.body.linvel();return Math.hypot(v.x,v.y,v.z)};
function bounds(p){return worldBounds(p.profile,p.body.translation(),p.body.rotation())}
export class PackedRig extends ForestRig{
 constructor(ids,{seed=1}={}){
  super('empty',{profiles:PACKED_PROFILES});
  this.forestFixture='packed';this.lowY=FIELD.lowY;this.fillers=new Map();this.discardedFillers=0;this.initialCount=FIELD.total;
  this.world.removeRigidBody(this.items.get('divider').body);this.items.delete('divider');
  this.fixed('divider',[.08,FIELD.divider,2.54],[-.73,FIELD.divider/2,0],'#b79786');
  this.x=-.25;this.z=0;this.aim={x:this.x,z:this.z};this.pose(true);
  try{
   const plan=layoutFor(ids,seed);
   for(const p of plan.filter(p=>p.layer===0))this.addPacked(p,.025);
   for(let i=0;i<150;i++)this.world.step();
   for(const p of plan.filter(p=>p.layer===1)){
    const near=[...this.prizes.values()].filter(q=>{const t=q.body.translation();return Math.hypot(t.x-p.x,t.z-p.z)<.43});
    const fillers=[...this.fillers.values()].filter(q=>{const t=q.body.translation();return Math.hypot(t.x-p.x,t.z-p.z)<.43});
    const top=Math.max(.12,...near.map(q=>bounds(q).max[1]),...fillers.map(q=>q.body.translation().y+q.size[0]));
    this.addPacked(p,top+.025);
   }
   for(let i=0;i<300;i++)this.world.step();
   this.checkField();
  }catch(e){this.dispose();throw e}
 }
 addPacked(p,baseY){
  if(p.catalogId){const a=PACKED_PROFILES[p.catalogId];return this.spawnToy(p.id,p.catalogId,[p.x,baseY+a.height/2,p.z],p.yaw)}
  this.spawn({id:p.id,shape:'ball',size:[p.radius],position:[p.x,baseY+p.radius,p.z],color:p.color,density:.30});
  const item=this.prizes.get(p.id);this.prizes.delete(p.id);item.prize=false;item.filler=true;this.fillers.set(p.id,item);return item;
 }
 checkField(){
  for(const p of this.prizes.values()){
   const t=p.body.translation(),b=bounds(p),m=p.body.mass();
   if(!Number.isFinite(m)||m<=0||!Object.values(t).every(Number.isFinite)||t.x<COMPARTMENT.minX||t.x>COMPARTMENT.maxX||Math.abs(t.z)>COMPARTMENT.maxZ||t.y<0||b.max[1]>1.35||settledSpeed(p)>.35||fitsReceiver(b,t))throw Error('PACKED_INITIAL_FIELD '+p.id);
  }
  for(const p of this.fillers.values()){
   const t=p.body.translation(),r=p.size[0];
   if(!Object.values(t).every(Number.isFinite)||t.x<COMPARTMENT.minX||t.x>COMPARTMENT.maxX||Math.abs(t.z)>COMPARTMENT.maxZ||t.y<0||t.y+r>1.35||settledSpeed(p)>.35)throw Error('PACKED_INITIAL_FILLER '+p.id);
  }
  return true;
 }
 drop(){const ok=super.drop();if(ok)this.eligibleFillers=new Set([...this.fillers].filter(([,p])=>!receiverContains(p.body.translation(),p.size[0])).map(([id])=>id));return ok}
 award(){
  super.award();
  for(const [id,p] of this.fillers){if(this.eligibleFillers?.has(id)&&receiverContains(p.body.translation(),p.size[0])&&settledSpeed(p)<.35){this.world.removeRigidBody(p.body);this.items.delete(id);this.fillers.delete(id);this.eligibleFillers.delete(id);this.discardedFillers++}}
 }
 snapshot(){return super.snapshot().map(i=>this.fillers.has(i.id)?{...i,filler:true}:i)}
 diagnostics(){return {...super.diagnostics(),fillers:this.fillers.size,discardedFillers:this.discardedFillers,total:this.prizes.size+this.fillers.size,divider:FIELD.divider,initialCount:this.initialCount}}
 dispose(){this.fillers?.clear();super.dispose()}
}
// Reject unsuitable initial packing before accepting payment. No reset after a loss.
export function createPackedRig(ids,seed){let error;for(let i=0;i<8;i++){try{return new PackedRig(ids,{seed:(seed+i*7919)>>>0})}catch(e){if(!String(e.message).startsWith('PACKED_INITIAL_'))throw e;error=e}}throw error}
