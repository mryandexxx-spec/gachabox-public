// These contracts connect to the accepted scenes in I2. No UI, real rig
// lifecycle or release economy is wired here. The runtime trusts its own
// physics controller, not arbitrary client-supplied data as anti-cheat proof.
export function requestFor(view,command,id='op-'+globalThis.crypto.randomUUID()){
 return {profileId:view.profileId,expectedRevision:view.revision,id,command};
}
export function createBoxAdapter(store){
 const action=async(action,boxId)=>{const v=await store.getView();return (await store.dispatch(requestFor(v,{type:'box',action,boxId}))).box};
 return Object.freeze({getView:async()=> (await store.getView()).box,
 acquire:id=>action('acquire',id),resume:id=>action('resume',id),carton:id=>action('carton',id),bag:id=>action('bag',id),reveal:id=>action('reveal',id),skip:id=>action('skip',id),leave:id=>action('leave',id),
 close:()=>store.close()});
}
export function createRoomAdapter(store){
 return Object.freeze({
  getState:async()=>{const v=await store.getView();return {layout:v.room.layout,owned:v.room.owned,revision:v.revision,profileId:v.profileId,...(v.room.displayTheme?{displayTheme:v.room.displayTheme,displayThemes:v.room.displayThemes}:{})}},
  commit:async(command,layoutRevision,profileId,expectedRevision)=>{
   const v=await store.getView();
   if(v.profileId!==profileId||v.revision!==expectedRevision)throw Error('STALE_REVISION');
   const n=await store.dispatch(requestFor(v,{type:'room',layoutRevision,command}));
   return {layout:n.room.layout,owned:n.room.owned,revision:n.revision,profileId:n.profileId,...(n.room.displayTheme?{displayTheme:n.room.displayTheme,displayThemes:n.room.displayThemes}:{})};
  },
  close:()=>store.close()
 });
}
const binding=p=>({bodyId:p.id,catalogId:p.catalogId,assetId:p.assetId,assetVersion:p.assetVersion});
export function stockFromRig(rig){
 if(rig.phase!=='idle')throw Error('RIG_NOT_IDLE');
 return rig.snapshot().filter(p=>p.catalogId!==undefined).map(binding);
}
// Consume only the accepted rig's cumulative receiver records after the
// caller's baseline index. The generation and attempt identity are explicit.
export function captureFromRig(rig,baseline,attempt){
 const captures=rig.diagnostics().captured;
 if(!Number.isSafeInteger(baseline)||baseline<0||baseline>captures.length)throw Error('INVALID_CAPTURE_BASELINE');
 return {type:'capture',attemptId:attempt.id,generation:attempt.generation,prizes:captures.slice(baseline).map(binding)};
}
