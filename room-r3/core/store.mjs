import {readOwnedCollection} from '../../room/core/ownership.mjs';
import {ROOM_DB} from '../../room-r2/core/store.mjs';
import {readLayout,transition,decodeLayout,encodeLayout,validateLayout,isPristine} from './placement.mjs';
export {ROOM_DB};
const STORE='layouts',KEY='active-r3',R2='active-r2',R1='active';
function open(name){return new Promise((resolve,reject)=>{
 const req=indexedDB.open(name,1);let blocked=false;
 req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE);};
 req.onblocked=()=>{blocked=true;reject(Error('ROOM_DB_BLOCKED'));};req.onerror=()=>reject(Error('ROOM_DB_OPEN'));
 req.onsuccess=()=>{if(blocked){req.result.close();return;}const db=req.result;db.onversionchange=()=>db.close();resolve(db);};
});}
function atomic(db,mode,operation){return new Promise((resolve,reject)=>{
 let tx,result,problem;try{tx=db.transaction(STORE,mode);}catch{reject(Error('ROOM_DB_TRANSACTION'));return;}
 tx.oncomplete=()=>resolve(result);tx.onabort=()=>reject(problem||Error('ROOM_DB_ABORTED'));tx.onerror=()=>{};
 const store=tx.objectStore(STORE);
 const act=(raw,r2,r1)=>{try{const out=operation(raw,r2,r1);result=out.value;if(Object.hasOwn(out,'state')&&out.state!==raw){if(mode!=='readwrite')throw Error('READONLY_WRITE');store.put(out.state,KEY);}}catch(e){problem=e;tx.abort();}};
 const req=store.get(KEY);req.onsuccess=()=>{if(req.result!==undefined){act(req.result,undefined,undefined);return;}const a=store.get(R2);a.onsuccess=()=>{if(a.result!==undefined){act(undefined,a.result,undefined);return;}const b=store.get(R1);b.onsuccess=()=>act(undefined,undefined,b.result);};};
});}
export async function openRoomStore({databaseName=ROOM_DB,ownershipDatabaseName}={}){
 const db=await open(databaseName);let closed=false;
 const run=async(mode,fn)=>{if(closed)throw Error('ROOM_DB_CLOSED');const owned=await readOwnedCollection(ownershipDatabaseName===undefined?{}:{databaseName:ownershipDatabaseName});if(closed)throw Error('ROOM_DB_CLOSED');return atomic(db,mode,(raw,r2,r1)=>fn(raw,owned,r2,r1));};
 const value=(layout,owned)=>({layout,owned});
 return Object.freeze({
  getState:()=>run('readwrite',(raw,o,r2,r1)=>{const layout=readLayout(raw,o,r2,r1);return {state:layout,value:value(layout,o)};}),
  commit:(command,rev,id)=>run('readwrite',(raw,o,r2,r1)=>{const l=readLayout(raw,o,r2,r1);if((l.source?.sessionId??null)!==id)throw Error('SOURCE_CHANGED');if(l.revision!==rev)throw Error('STALE_LAYOUT');const next=transition(l,o,command);return {state:next,value:value(next,o)};}),
  exportLayout:()=>run('readonly',(raw,o,r2,r1)=>({value:encodeLayout(readLayout(raw,o,r2,r1),o)})),
  exportRecovery:()=>{if(closed)return Promise.reject(Error('ROOM_DB_CLOSED'));return atomic(db,'readonly',(raw,r2,r1)=>({value:raw===undefined&&r2===undefined&&r1===undefined?null:JSON.stringify(raw??r2??r1)}));},
  restoreEmpty:s=>run('readwrite',(raw,o,r2,r1)=>{const incoming=decodeLayout(s,o);if(raw!==undefined||r2!==undefined||r1!==undefined){const existing=readLayout(raw,o,r2,r1);if(encodeLayout(existing,o)===encodeLayout(incoming,o))return {state:existing,value:value(existing,o)};if(!isPristine(existing,o))throw Error('RESTORE_REQUIRES_EMPTY_DB');const next=validateLayout({...incoming,revision:Math.max(existing.revision+1,incoming.revision)},o);return {state:next,value:value(next,o)};}return {state:incoming,value:value(incoming,o)};}),
  close:()=>{if(!closed){closed=true;db.close();}}
 });
}
