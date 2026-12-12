import {readOwnedCollection} from '../../room/core/ownership.mjs';
import {readLayout,transition,decodeLayout,encodeLayout,validateLayout,isPristine} from './placement.mjs';
export const ROOM_DB='gachabox-room-lab-v1';
const STORE='layouts',KEY='active-r2',LEGACY='active';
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
 const act=(raw,legacy)=>{try{const out=operation(raw,legacy);result=out.value;if(Object.hasOwn(out,'state')&&out.state!==raw){if(mode!=='readwrite')throw Error('READONLY_WRITE');store.put(out.state,KEY);}}catch(e){problem=e;tx.abort();}};
 req.onsuccess=()=>{const raw=req.result;if(raw!==undefined){act(raw,undefined);return;}const old=store.get(LEGACY);old.onsuccess=()=>act(undefined,old.result);};
});}
export async function openRoomStore({databaseName=ROOM_DB,ownershipDatabaseName}={}){
 const db=await open(databaseName);let closed=false;
 const run=async(mode,fn)=>{if(closed)throw Error('ROOM_DB_CLOSED');const owned=await readOwnedCollection(ownershipDatabaseName===undefined?{}:{databaseName:ownershipDatabaseName});if(closed)throw Error('ROOM_DB_CLOSED');return atomic(db,mode,(raw,legacy)=>fn(raw,owned,legacy));};
 const value=(layout,owned)=>({layout,owned});
 return Object.freeze({
  getState:()=>run('readwrite',(raw,owned,legacy)=>{const layout=readLayout(raw,owned,legacy);return {state:layout,value:value(layout,owned)};}),
  commit:(command,expectedRevision,expectedSessionId)=>run('readwrite',(raw,owned,legacy)=>{
   const layout=readLayout(raw,owned,legacy);
   if((layout.source?.sessionId??null)!==expectedSessionId)throw Error('SOURCE_CHANGED');
   if(layout.revision!==expectedRevision)throw Error('STALE_LAYOUT');
   const next=transition(layout,owned,command);return {state:next,value:value(next,owned)};
  }),
  exportLayout:()=>run('readonly',(raw,owned,legacy)=>({value:encodeLayout(readLayout(raw,owned,legacy),owned)})),
  exportRecovery:()=>{if(closed)return Promise.reject(Error('ROOM_DB_CLOSED'));return atomic(db,'readonly',(raw,legacy)=>({value:raw===undefined?(legacy===undefined?null:JSON.stringify(legacy)):JSON.stringify(raw)}));},
  restoreEmpty:json=>run('readwrite',(raw,owned,legacy)=>{
   const incoming=decodeLayout(json,owned);
   if(raw!==undefined||legacy!==undefined){const existing=readLayout(raw,owned,legacy);if(encodeLayout(existing,owned)===encodeLayout(incoming,owned))return {state:existing,value:value(existing,owned)};
    if(!isPristine(existing,owned))throw Error('RESTORE_REQUIRES_EMPTY_DB');
    const next=validateLayout({...incoming,revision:Math.max(existing.revision+1,incoming.revision)},owned);return {state:next,value:value(next,owned)};
   }return {state:incoming,value:value(incoming,owned)};
  }),
  close:()=>{if(!closed){closed=true;db.close();}}
 });
}
