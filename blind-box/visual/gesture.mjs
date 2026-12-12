// UI-only gesture mapping. A completed gesture requests a durable B1 command;
// visual progress, time, cancellation and rotation never generate rewards.
export const phaseCommand=Object.freeze({sealed:'carton','carton-open':'bag','bag-open':'reveal'});
export function dragProgress(phase,dx,dy,w,h){
 if(![dx,dy,w,h].every(Number.isFinite)||w<=0||h<=0)return 0;
 const limit=phase==='carton-open'?Math.max(45,w*.22):Math.max(45,h*.17);
 const distance=phase==='carton-open'?Math.abs(dx):-dy;
 return Math.min(1,Math.max(0,distance/limit));
}
export function completed(phase,p){return Object.hasOwn(phaseCommand,phase)&&p>=1?phaseCommand[phase]:null;}
