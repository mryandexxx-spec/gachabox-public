// Dedicated binary asset store. No access to player-save databases.
export const ASSET_DB='gachabox-f54-asset-bytes-v2';
const DATA='bytes',META='meta';
function error(label,e){return Error(label+(e?.name?':'+e.name:''))}
export function createIndexedAssetStore({databaseName=ASSET_DB,idb,timeoutMs=5000}={}){
 function open(){return new Promise((resolve,reject)=>{
  let req,settled=false;
  const timer=setTimeout(()=>fail(Error('ASSET_DB_OPEN_TIMEOUT')),timeoutMs);
  function fail(e){if(settled)return;settled=true;clearTimeout(timer);reject(e)}
  try{const factory=idb??globalThis.indexedDB;if(!factory)throw Error('ASSET_DB_UNAVAILABLE');req=factory.open(databaseName,1)}
  catch(e){fail(e);return}
  req.onupgradeneeded=()=>{
   if(settled){req.transaction.abort();return}
   if(!req.result.objectStoreNames.contains(DATA))req.result.createObjectStore(DATA);
   if(!req.result.objectStoreNames.contains(META))req.result.createObjectStore(META);
  };
  req.onblocked=()=>fail(Error('ASSET_DB_BLOCKED'));
  req.onerror=()=>fail(error('ASSET_DB_OPEN',req.error));
  req.onsuccess=()=>{const db=req.result;if(settled){db.close();return}settled=true;clearTimeout(timer);db.onversionchange=()=>db.close();resolve(db)};
 })}
 async function atomic(mode,action){
  const db=await open();
  try{return await new Promise((resolve,reject)=>{
   let tx,result,problem,done=false;
   try{tx=db.transaction([DATA,META],mode)}catch(e){reject(error('ASSET_DB_TX',e));return}
   const finish=(ok,value)=>{if(done)return;done=true;clearTimeout(timer);ok?resolve(value):reject(value)};
   const timer=setTimeout(()=>{problem=Error('ASSET_DB_TX_TIMEOUT');try{tx.abort()}catch{}finish(false,problem)},timeoutMs);
   function abort(e){problem=e;try{tx.abort()}catch{finish(false,e)}}
   tx.oncomplete=()=>finish(true,result);tx.onabort=()=>finish(false,problem||error('ASSET_DB_ABORT',tx.error));tx.onerror=()=>{};
   try{action(tx.objectStore(DATA),tx.objectStore(META),v=>{result=v},abort)}catch(e){abort(e)}
  })}finally{db.close()}
 }
 function get(key){return atomic('readonly',(data,meta,set)=>{const req=data.get(key);req.onsuccess=()=>set(req.result??null)})}
 function remove(key){return atomic('readwrite',(data,meta)=>{data.delete(key);meta.delete(key)})}
 function put(key,bytes,limit){
  if(!(bytes instanceof ArrayBuffer)||bytes.byteLength<1||bytes.byteLength>limit)throw Error('ASSET_DB_SIZE');
  // Eviction and insertion in the SAME transaction. Concurrent tabs serialize
  // on these stores. Read only metadata, not every stored GLB.
  return atomic('readwrite',(data,meta,set,abort)=>{
   const entries=[];let total=0;const req=meta.openCursor();
   req.onsuccess=()=>{try{
    const c=req.result;
    if(c){
     const x=c.value;
     if(c.key===key||!x||!Number.isSafeInteger(x.bytes)||x.bytes<=0||x.bytes>limit||!Number.isFinite(x.time)){data.delete(c.key);c.delete()}
     else{total+=x.bytes;entries.push({key:c.key,bytes:x.bytes,time:x.time})}
     c.continue();return
    }
    entries.sort((a,b)=>a.time-b.time||String(a.key).localeCompare(String(b.key)));
    for(const entry of entries){if(total+bytes.byteLength<=limit)break;data.delete(entry.key);meta.delete(entry.key);total-=entry.bytes}
    data.put(bytes,key);meta.put({bytes:bytes.byteLength,time:Date.now()},key);set(true);
   }catch(e){abort(e)}};
  })
 }
 return {get,remove,put};
}
