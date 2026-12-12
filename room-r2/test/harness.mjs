import {newSession,transition,boxId,encodeSession,openForestBoxStore,DB_NAME} from '../../forest-box/core.mjs';
import {readOwnedCollection} from '../../room/core/ownership.mjs';
import {openRoomStore,ROOM_DB} from '../core/store.mjs';
import {openRoomStore as openR1Store} from '../../room/core/store.mjs';
const tickets=[0,2000,4000,6000,8500,9500];
// Synthetic fixture only, bundled into a separate test directory, never
// shipped to the gallery. Actual accepted acquisition transitions and store.
async function seed({databaseName=DB_NAME,sessionId='forest-room-test',count=7}={}){
 let cursor=0,s=newSession(()=>tickets[cursor++],()=>sessionId);
 for(const serial of [1,2,3,4,5,7,8].slice(0,count)){
  const id=boxId(s,serial);s=transition(s,{type:'acquire',boxId:id});s=transition(s,{type:'skip',boxId:id});s=transition(s,{type:'leave',boxId:id},()=>0);
 }
 const store=await openForestBoxStore({databaseName});try{await store.restoreEmpty(encodeSession(s));return await store.exportSession();}finally{store.close();}
}
async function rawSource(databaseName=DB_NAME){const s=await openForestBoxStore({databaseName});try{return await s.exportSession();}finally{s.close();}}
async function revealSecret(){const s=await openForestBoxStore();try{const v=await s.getView(),id=v.shelf[5].boxId;await s.acquire(id);await s.skip(id);await s.leave(id);return await readOwnedCollection();}finally{s.close();}}
async function proveAbsent(databaseName){
 const projected=await readOwnedCollection({databaseName});const oldVersion=await new Promise((resolve,reject)=>{const req=indexedDB.open(databaseName,1);let old=null;req.onupgradeneeded=e=>{old=e.oldVersion;req.transaction.abort();};req.onerror=()=>{if(req.error?.name==='AbortError')resolve(old);else reject(req.error);};req.onsuccess=()=>{req.result.close();resolve(-1);};});return {projected,oldVersion};
}
async function deleteDB(name){return new Promise((resolve,reject)=>{const r=indexedDB.deleteDatabase(name);r.onsuccess=()=>resolve();r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('blocked'));});}
async function legacyLayout({databaseName=ROOM_DB,ownershipDatabaseName}={}){
 const r=await openR1Store({databaseName,ownershipDatabaseName});try{const s=await r.getState();if(!s.layout||!s.owned.items.length)throw Error('NO_SOURCE');const p={type:'place',instanceId:s.owned.items[0].instanceId,supportId:'gallery-shelf-1',x:-.48,z:.01,yaw:.2};await r.commit(p,s.layout.revision,s.layout.source.sessionId);return await r.exportLayout();}finally{r.close();}
}
async function rawLegacy({databaseName=ROOM_DB,ownershipDatabaseName}={}){const r=await openR1Store({databaseName,ownershipDatabaseName});try{return await r.exportLayout();}finally{r.close();}}
window.testRoom={seed,rawSource,revealSecret,proveAbsent,deleteDB,readOwnedCollection,openRoomStore,legacyLayout,rawLegacy,ROOM_DB,DB_NAME};
