// Content-addressed raw GLB cache. Returned ArrayBuffers are read-only by contract.
import {createIndexedAssetStore} from './indexed-store.mjs';
const abortError=()=>new DOMException('Asset request cancelled','AbortError');
function check(signal){if(signal.aborted)throw abortError()}
async function valid(record,bytes,subtle){
 if(bytes.byteLength!==record.bytes)throw Error('ASSET_SIZE');
 const hash=Array.from(new Uint8Array(await subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
 if(hash!==record.sha256)throw Error('ASSET_HASH');
}
function raceAbort(p,signal){
 if(signal.aborted)return Promise.reject(abortError());
 return new Promise((resolve,reject)=>{
  const abort=()=>{signal.removeEventListener('abort',abort);reject(abortError())};
  signal.addEventListener('abort',abort,{once:true});
  p.then(v=>{signal.removeEventListener('abort',abort);resolve(v)},e=>{signal.removeEventListener('abort',abort);reject(e)});
 });
}
export function createAssetCache({assetBase,storage=createIndexedAssetStore(),fetcher=globalThis.fetch.bind(globalThis),subtle=globalThis.crypto.subtle,memoryLimit=12*1024*1024,diskLimit=24*1024*1024,timeoutMs=20000}={}){
 const ram=new Map(),pending=new Map();let ramBytes=0,queuedBytes=0,queue=Promise.resolve(),diskState='unknown',lastStorageError=null;
 const base=new URL(assetBase);
 function key(record){
  if(!(typeof record.file==='string'&&record.file.split('/').every(p=>/^[a-zA-Z0-9_-][a-zA-Z0-9._-]*$/.test(p)&&p!=='.'&&p!=='..')&&record.file.endsWith('.glb'))||!/^[a-f0-9]{64}$/.test(record.sha256)||!Number.isSafeInteger(record.bytes)||record.bytes<1||record.bytes>memoryLimit)throw Error('ASSET_MANIFEST');
  const url=new URL(record.file,base);url.searchParams.set('sha256',record.sha256);return url.href;
 }
 function keep(k,b){
  if(ram.has(k)){ramBytes-=ram.get(k).byteLength;ram.delete(k)}
  while(ramBytes+b.byteLength>memoryLimit&&ram.size){const first=ram.keys().next().value;ramBytes-=ram.get(first).byteLength;ram.delete(first)}
  ram.set(k,b);ramBytes+=b.byteLength;
 }
 function diskProblem(state,e){diskState=state;lastStorageError=String(e?.message||e)}
 async function read(record,k,signal){
  check(signal);
  if(storage){
   let hit=null;
   try{hit=await storage.get(k);diskState='available';check(signal)}
   catch(e){check(signal);diskProblem('read-failed',e)}
   if(hit!==null){
    try{if(!(hit instanceof ArrayBuffer))throw Error('ASSET_TYPE');await valid(record,hit,subtle);check(signal);return {bytes:hit,source:'persistent'}}
    catch(e){check(signal);diskProblem('corrupt',e);try{await storage.remove(k)}catch{}}
   }
  }else diskState='unavailable';
  check(signal);
  const response=await fetcher(k,{cache:'no-store',signal});if(!response.ok)throw Error('ASSET_HTTP_'+response.status);
  const bytes=await response.arrayBuffer();await valid(record,bytes,subtle);check(signal);return {bytes,source:'network'};
 }
 // Bounded serialized write backlog; the store atomically evicts and inserts.
 function persist(k,bytes){
  if(!storage||bytes.byteLength>diskLimit||queuedBytes+bytes.byteLength>memoryLimit)return;
  queuedBytes+=bytes.byteLength;
  queue=queue.then(async()=>{
   try{await storage.put(k,bytes,diskLimit);diskState='available'}
   catch(e){diskProblem('write-failed',e)}
  }).catch(e=>diskProblem('write-failed',e)).finally(()=>{queuedBytes-=bytes.byteLength});
 }
 function get(record,{signal}={}){
  const started=performance.now(),k=key(record);
  if(signal?.aborted)return Promise.reject(abortError());
  if(ram.has(k)){const b=ram.get(k);keep(k,b);return Promise.resolve({bytes:b,source:'memory',elapsedMs:Math.round(performance.now()-started)})}
  let job=pending.get(k);
  if(!job){
   const controller=new AbortController();job={controller,users:0};pending.set(k,job);
   const current=job,timer=setTimeout(()=>controller.abort(),timeoutMs);
   job.promise=raceAbort(read(record,k,controller.signal),controller.signal).then(got=>{
    check(controller.signal);keep(k,got.bytes);if(got.source==='network')persist(k,got.bytes);return got;
   }).finally(()=>{clearTimeout(timer);if(pending.get(k)===current)pending.delete(k)});
  }
  job.users++;
  return new Promise((resolve,reject)=>{
   let done=false;
   const finish=()=>{if(done)return false;done=true;signal?.removeEventListener('abort',cancel);job.users--;return true};
   const cancel=()=>{if(!finish())return;reject(abortError());if(!job.users){if(pending.get(k)===job)pending.delete(k);job.controller.abort()}};
   signal?.addEventListener('abort',cancel,{once:true});
   job.promise.then(got=>{if(finish())resolve({...got,elapsedMs:Math.round(performance.now()-started)})},e=>{if(finish())reject(e)});
  });
 }
 return {get,clearMemory(){ram.clear();ramBytes=0},flush(){return queue},stats(){return {ramBytes,ramEntries:ram.size,queuedBytes,pending:pending.size,diskState,lastStorageError,memoryLimit,diskLimit}}};
}
