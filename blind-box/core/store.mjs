import * as legacyCore from './session.mjs';
export const DB_NAME='gachabox-blind-box-lab-v1';
const STORE='sessions', KEY='lab';
function openDatabase(name){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open(name,1);let blocked=false;
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE);};
  req.onerror=()=>reject(req.error||Error('DB_OPEN_FAILED'));
  req.onblocked=()=>{blocked=true;reject(Error('DB_BLOCKED'));};
  req.onsuccess=()=>{const db=req.result;if(blocked){db.close();return;}
   db.onversionchange=()=>db.close();resolve(db);};
 });
}
// Read + mutation + write share one serialized IndexedDB readwrite transaction.
// Resolve only on transaction completion, never on request success.
function atomic(db,operation,validateSession){
 return new Promise((resolve,reject)=>{
  let tx,output,problem;
  try{tx=db.transaction(STORE,'readwrite');}catch(e){reject(e);return;}
  tx.oncomplete=()=>resolve(output);
  tx.onabort=()=>reject(problem||tx.error||Error('DB_ABORTED'));
  tx.onerror=()=>{}; // request failure normally aborts transaction; onabort owns rejection.
  const store=tx.objectStore(STORE),read=store.get(KEY);
  read.onsuccess=()=>{
   try{
    const existing=read.result;
    if(existing!==undefined)validateSession(existing);
    const result=operation(existing);
    output=result.value;
    if(result.state!==undefined&&result.state!==existing)store.put(validateSession(result.state),KEY);
   }catch(e){problem=e;tx.abort();}
  };
 });
}
export function createBlindBoxStore(core,defaultName){
 const {newSession,validateSession,transition,publicView,encodeSession,decodeSession}=core;
 return async function openSeriesStore({databaseName=defaultName}={}){
 const db=await openDatabase(databaseName);
 let closed=false;
 const run=fn=>closed?Promise.reject(Error('DB_CLOSED')):atomic(db,fn,validateSession);
 const ensure=existing=>existing===undefined?newSession():existing;
 function command(type,boxId){return run(existing=>{
  const s=ensure(existing),next=transition(s,{type,boxId});return {state:next,value:publicView(next)};
 });}
 return Object.freeze({
  getView:()=>run(existing=>{const s=ensure(existing);return {state:s,value:publicView(s)};}),
  acquire:id=>command('acquire',id),
  resume:id=>command('resume',id),
  carton:id=>command('carton',id),
  bag:id=>command('bag',id),
  reveal:id=>command('reveal',id),
  skip:id=>command('skip',id),
  leave:id=>command('leave',id),
  // Export includes hidden outcomes. Do not expose this string as a player view.
  exportSession:()=>run(existing=>{const s=ensure(existing);return {state:s,value:encodeSession(s)};}),
  // Lab-only restore into an empty database. Never overwrite or merge an existing collection.
  restoreEmpty:json=>run(existing=>{
   const s=decodeSession(json);
   if(existing!==undefined){
    if(encodeSession(existing)!==encodeSession(s))throw Error('RESTORE_REQUIRES_EMPTY_DB');
    return {state:existing,value:publicView(existing)};
   }
   return {state:s,value:publicView(s)};
  }),
  close:()=>{if(!closed){closed=true;db.close();}}
 });
}

}
export const openBlindBoxStore=createBlindBoxStore(legacyCore,DB_NAME);
