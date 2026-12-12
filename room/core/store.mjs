import {readOwnedCollection} from './ownership.mjs';
import {readLayout,transition,decodeLayout,encodeLayout,validateLayout} from './placement.mjs';
export const ROOM_DB='gachabox-room-lab-v1';
const STORE='layouts',KEY='active';
function open(name){return new Promise((resolve,reject)=>{
 const req=indexedDB.open(name,1);let blocked=false;
 req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE);};
 req.onblocked=()=>{blocked=true;reject(Error('ROOM_DB_BLOCKED'));};req.onerror=()=>reject(Error('ROOM_DB_OPEN'));
 req.onsuccess=()=>{if(blocked){req.result.close();return;}const db=req.result;db.onversionchange=()=>db.close();resolve(db);};
});}
function atomic(db,mode,operation){return new Promise((resolve,reject)=>{
 let tx,result,problem;try{tx=db.transaction(STORE,mode);}catch{reject(Error('ROOM_DB_TRANSACTION'));return;}
 tx.oncomplete=()=>resolve(result);tx.onabort=()=>reject(problem||Error('ROOM_DB_ABORTED'));tx.onerror=()=>{};
 const store=tx.objectStore(STORE),req=store.get(KEY);
 req.onsuccess=()=>{try{const raw=req.result,out=operation(raw);result=out.value;if(Object.hasOwn(out,'state')&&out.state!==raw){if(mode!=='readwrite')throw Error('READONLY_WRITE');store.put(out.state,KEY);}}catch(e){problem=e;tx.abort();}};
});}
export async function openRoomStore({databaseName=ROOM_DB,ownershipDatabaseName}={}){
 const db=await open(databaseName);let closed=false;
 const run=async(mode,fn)=>{if(closed)throw Error('ROOM_DB_CLOSED');const owned=await readOwnedCollection(ownershipDatabaseName===undefined?{}:{databaseName:ownershipDatabaseName});if(closed)throw Error('ROOM_DB_CLOSED');return atomic(db,mode,raw=>fn(raw,owned));};
 const value=(layout,owned)=>({layout,owned});
 return Object.freeze({
  getState:()=>run('readonly',(raw,owned)=>({value:value(readLayout(raw,owned),owned)})),
  commit:(command,expectedRevision,expectedSessionId)=>run('readwrite',(raw,owned)=>{
   const layout=readLayout(raw,owned);
   if(!layout)throw Error('SOURCE_MISSING');
   if(layout.source.sessionId!==expectedSessionId)throw Error('SOURCE_CHANGED');
   if(layout.revision!==expectedRevision)throw Error('STALE_LAYOUT');
   const next=transition(layout,owned,command);
   return next===layout?{value:value(layout,owned)}:{state:next,value:value(next,owned)};
  }),
  exportLayout:()=>run('readonly',(raw,owned)=>{const layout=readLayout(raw,owned);if(!layout)throw Error('SOURCE_MISSING');return {value:encodeLayout(layout,owned)};}),
  // Recovery copy only of the layout record; never the blind-box DB or raw RNG.
  exportRecovery:()=>{if(closed)return Promise.reject(Error('ROOM_DB_CLOSED'));return atomic(db,'readonly',raw=>({value:raw===undefined?null:JSON.stringify(raw)}));},
  restoreEmpty:json=>run('readwrite',(raw,owned)=>{
   const incoming=decodeLayout(json,owned);
   if(raw!==undefined){const existing=validateLayout(raw,owned);if(encodeLayout(existing,owned)!==encodeLayout(incoming,owned))throw Error('RESTORE_REQUIRES_EMPTY_DB');return {value:value(existing,owned)};}
   return {state:incoming,value:value(incoming,owned)};
  }),
  close:()=>{if(!closed){closed=true;db.close();}}
 });
}
