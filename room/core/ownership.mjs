import {DB_NAME,validateSession,publicView,SERIES_ID,CATALOG_VERSION} from '../../forest-box/core.mjs';
import {validateOwnership} from './placement.mjs';
// This module deliberately does not call openForestBoxStore/getView/exportSession.
// Opening a nonexistent DB triggers a versionchange transaction; abort it before
// any schema creation. An existing DB is read with a readonly transaction.
export async function readOwnedCollection({databaseName=DB_NAME}={}){
 const db=await new Promise((resolve,reject)=>{
  const req=indexedDB.open(databaseName,1);let absent=false,blocked=false;
  req.onupgradeneeded=e=>{absent=e.oldVersion===0;req.transaction.abort();};
  req.onblocked=()=>{blocked=true;reject(Error('OWNERSHIP_DB_BLOCKED'));};
  req.onerror=()=>{if(blocked)return;if(absent&&req.error?.name==='AbortError')resolve(null);else reject(Error('OWNERSHIP_DB_OPEN'));};
  req.onsuccess=()=>{if(blocked){req.result.close();return;}resolve(req.result);};
 });
 if(!db)return {source:null,items:[]};
 try{return await new Promise((resolve,reject)=>{
  if(db.version!==1||!db.objectStoreNames.contains('sessions')){reject(Error('OWNERSHIP_SCHEMA'));return;}
  let tx,output,problem;try{tx=db.transaction('sessions','readonly');}catch{reject(Error('OWNERSHIP_READ'));return;}
  tx.oncomplete=()=>resolve(output);tx.onabort=()=>reject(problem||Error('OWNERSHIP_READ'));tx.onerror=()=>{};
  const req=tx.objectStore('sessions').get('lab');
  req.onsuccess=()=>{try{
   if(req.result===undefined){output={source:null,items:[]};return;}
   const s=validateSession(req.result),v=publicView(s);
   output=validateOwnership({source:{sessionId:s.sessionId,seriesId:SERIES_ID,catalogVersion:CATALOG_VERSION,revision:s.revision},items:v.collection.map(x=>({instanceId:x.instanceId,catalogId:x.catalogId,catalogVersion:x.catalogVersion}))});
  }catch{problem=Error('OWNERSHIP_INVALID');tx.abort();}};
 });}finally{db.close();}
}
