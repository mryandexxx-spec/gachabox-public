// I2A — the integrated fixture has exactly one live writer. No timed takeover.
import {openGameStore,DB_NAME} from '../game-core/store.mjs';
import {requestFor} from '../game-core/adapters.mjs';
export async function acquireLease(name,locks=globalThis.navigator?.locks){
 if(!locks||typeof locks.request!=='function')throw Error('GAME_LOCK_UNAVAILABLE');
 let announce,reject,release,held=false;
 const acquired=new Promise((resolve,fail)=>{announce=resolve;reject=fail});
 const gate=new Promise(resolve=>{release=resolve});
 let request;
 try{request=locks.request('gachabox-integrated:'+name,{mode:'exclusive',ifAvailable:true},async lock=>{
  if(!lock){reject(Error('GAME_ALREADY_OPEN'));return}
  held=true;announce();try{await gate}finally{held=false}
 })}catch(e){reject(e)}
 const finished=Promise.resolve(request);
 finished.catch(reject);
 await acquired;
 return Object.freeze({get active(){return held},async release(){release();await finished}});
}
export async function openGameSession({databaseName=DB_NAME,fixtureOptions,locks}={}){
 const lease=await acquireLease(databaseName,locks);
 let store;
 try{
  store=await openGameStore({databaseName,fixtureOptions});
  let v=await store.getView();
  // Only here, after acquiring the exclusive lifetime lock, can an abandoned
  // prior rig be considered destroyed. Visibility/blur never runs recovery.
  if(v.pending){
   const a=v.pending;
   v=await store.dispatch(requestFor(v,{type:'settle',attemptId:a.id,generation:a.generation,mode:'interrupted',confirmed:false},'recover-'+globalThis.crypto.randomUUID()));
  }
  let closing=false,closeTask=null,tail=Promise.resolve();
  const run=fn=>{
   if(closing||!lease.active)return Promise.reject(Error('GAME_SESSION_CLOSED'));
   const task=tail.then(()=>{if(!lease.active)throw Error('GAME_LEASE_LOST');return fn()});
   tail=task.catch(()=>{});return task;
  };
  return Object.freeze({
   getView:()=>run(()=>store.getView()),
   dispatch:r=>run(()=>store.dispatch(r)),
   command:(command,id)=>run(async()=>store.dispatch(requestFor(await store.getView(),command,id))),
   exportSave:()=>run(()=>store.exportSave()),
   exportRaw:()=>run(()=>store.exportRaw()),
   exportRecovery:()=>run(()=>store.exportRecovery()),
   replace:(json,opts)=>run(()=>store.replace(json,opts)),
   restoreCorrupt:(json,opts)=>run(()=>store.restoreCorrupt(json,opts)),
   get active(){return !closing&&lease.active},
   close(){if(!closeTask){closing=true;closeTask=tail.then(async()=>{store.close();await lease.release()})}return closeTask}
  });
 }catch(e){store?.close();await lease.release();throw e}
}
