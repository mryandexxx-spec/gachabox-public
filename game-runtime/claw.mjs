// I2A — no simulated reward path. All prizes originate in ForestRig.award().
import {stockFromRig,captureFromRig} from '../game-core/adapters.mjs';
const controllers=new WeakSet();
export async function createClawController(session,rig,{generation='rig-'+globalThis.crypto.randomUUID()}={}){
 if(controllers.has(session))throw Error('CLAW_ALREADY_OPEN');
 controllers.add(session);
 let view;
 try{view=await session.getView();if(view.pending||rig.phase!=='idle')throw Error('RIG_NOT_READY')}catch(e){controllers.delete(session);throw e}
 let attempt=null,cursor=rig.diagnostics().captured.length,task=Promise.resolve(),busy=false,paused=false,disposed=false,fault=null,lastResult=null,earned=0,earnedItems=[],fillerBaseline=rig.diagnostics().discardedFillers??0;
 const unavailable=()=>disposed||fault||!session.active;
 function update(v){view=v;return v}
 function launch(fn,{fatal=()=>true}={}){
  if(busy)throw Error('CLAW_BUSY');
  busy=true;
  const p=Promise.resolve().then(fn);task=p;
  p.then(()=>{busy=false},e=>{busy=false;if(fatal(e))fault=String(e?.message??e)});
  return p;
 }
 async function collect(){
  const c=captureFromRig(rig,cursor,attempt);
  if(!c.prizes.length)return;
  // Stop stepping until durable receipt and inventory commit together.
  const prior=new Set(view.discovered??[]);
  update(await session.command(c));
  for(const p of c.prizes){const item=view.inventory.find(x=>x.provenance.kind==='claw'&&x.provenance.attemptId===attempt.id&&x.provenance.bodyId===p.bodyId);if(!item)throw Error('CAPTURE_RECEIPT_MISSING');earnedItems.push({instanceId:item.instanceId,catalogId:item.catalogId,newDiscovery:!prior.has(item.catalogId)});prior.add(item.catalogId)}
  cursor+=c.prizes.length;earned+=c.prizes.length;
 }
 async function settle(mode,confirmed=false){
  const a=attempt;
  update(await session.command({type:'settle',attemptId:a.id,generation:a.generation,mode,confirmed}));
  const fillers=(rig.diagnostics().discardedFillers??0)-fillerBaseline;
  if(!Number.isSafeInteger(fillers)||fillers<0)throw Error('FILLER_LOG_ROLLBACK');
  lastResult={attemptId:a.id,mode,prizes:earned,fillers,total:earned+fillers,items:structuredClone(earnedItems),charged:mode==='finished'||mode==='abandoned'||earned>0};
  attempt=null;
 }
 function start(){
  if(unavailable()||paused||busy||attempt||rig.phase!=='idle')return Promise.reject(Error('CLAW_NOT_READY'));
  lastResult=null;earned=0;earnedItems=[];
  // No physics movement from this point until the reservation is acknowledged.
  return launch(async()=>{
   const stock=stockFromRig(rig),diagnostics=rig.diagnostics(),baseline=diagnostics.captured.length;
   fillerBaseline=diagnostics.discardedFillers??0;
   update(await session.command({type:'start',generation,stock}));
   attempt=view.pending;cursor=baseline;
   if(!attempt||attempt.generation!==generation)throw Error('RESERVATION_MISMATCH');
   if(!rig.drop()){
    await settle('failed-start');return false;
   }
   return true;
  },{fatal:()=>!!attempt});
 }
 function tick(dx=0,dz=0){
  if(unavailable()||paused||busy)return false;
  try{
   if(!attempt&&rig.phase!=='idle')throw Error('UNRESERVED_RIG');
   rig.tick(dx,dz);
   if(attempt){
    const count=rig.diagnostics().captured.length;
    if(count<cursor)throw Error('CAPTURE_LOG_ROLLBACK');
    if(count>cursor||rig.phase==='idle'){
     launch(async()=>{await collect();if(rig.phase==='idle')await settle('finished')});
    }
   }
   return true;
  }catch(e){fault=String(e?.message??e);return false}
 }
 async function abandon(confirmed){
  if(confirmed!==true)throw Error('CONFIRM_ABANDON');
  if(unavailable()||busy||!attempt)throw Error('CLAW_NOT_READY');
  paused=true;
  await launch(async()=>{await collect();await settle('abandoned',true)});
  // Physical rig remains stopped; caller must dispose before moving to another scene.
 }
 async function dispose({interrupted=false}={}){
  if(disposed)return;
  paused=true;
  try{await task}catch{}
  if(attempt&&!interrupted){if(!fault)paused=false;throw Error('ATTEMPT_ACTIVE')}
  disposed=true;
  try{rig.dispose()}finally{controllers.delete(session)}
 }
 return Object.freeze({
  start,tick,abandon,dispose,
  setPaused(value){if(!disposed)paused=Boolean(value)},
  drain:()=>task,
  get status(){return {generation,busy,paused,disposed,fault,active:!!attempt,phase:rig.phase,wallet:{...view.wallet},inventoryCount:view.inventory.length,earned,lastResult:lastResult&&structuredClone(lastResult)}}
 });
}
