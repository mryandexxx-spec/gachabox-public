import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash,webcrypto} from 'node:crypto';
import {createAssetCache} from './asset-cache.mjs';
const base='https://example.test/assets/',bytes=s=>new TextEncoder().encode(s),rec=(file,s)=>({file:file+'.glb',bytes:bytes(s).length,sha256:createHash('sha256').update(s).digest('hex')});
const a=rec('a','abcd'),b=rec('b','efgh'),c=rec('c','ijkl'),a2=rec('a','mnop');
const key=x=>base+x.file+'?sha256='+x.sha256;
function storage(){
 const data=new Map(),api={async get(k){return data.get(k)?.slice(0)??null},async remove(k){data.delete(k)},async put(k,b,limit){data.delete(k);let total=[...data.values()].reduce((n,x)=>n+x.byteLength,0);for(const [old,x] of data){if(total+b.byteLength<=limit)break;data.delete(old);total-=x.byteLength}data.set(k,b.slice(0))}};
 return Object.assign(api,{data,api});
}
function setup(opts={}){
 const calls=[],store=opts.storage??storage(),bodies=new Map([[key(a),'abcd'],[key(b),'efgh'],[key(c),'ijkl'],[key(a2),'mnop']]);
 const fetcher=async(k,{signal,cache})=>{assert.equal(cache,'no-store');calls.push(k);if(signal.aborted)throw new DOMException('aborted','AbortError');return new Response(bodies.get(k)??'bad')};
 const create=(extra={})=>createAssetCache({assetBase:base,storage:store,fetcher,subtle:webcrypto.subtle,memoryLimit:8,diskLimit:8,...opts,...extra});
 return {calls,store,create};
}
test('network -> RAM -> persistent after new instance; version keys, bounded RAM and disk',async()=>{
 const {calls,store,create}=setup(),cache=create();
 assert.equal((await cache.get(a)).source,'network');assert.equal((await cache.get(a)).source,'memory');await cache.get(b);await cache.flush();
 const reopened=create();assert.equal((await reopened.get(a)).source,'persistent');assert.equal(calls.length,2);
 await cache.get(c);await cache.flush();assert.ok(cache.stats().ramBytes<=8);assert.ok(store.data.size<=2);assert.equal(store.data.has(key(a)),false);
 assert.equal((await reopened.get(a2)).source,'network');await reopened.flush();assert.equal(new TextDecoder().decode((await reopened.get(a2)).bytes),'mnop');assert.ok(store.data.size<=2);
});
test('same-length corruption rejected; repair persistent hit, no poisoned RAM',async()=>{
 const {calls,store,create}=setup();await store.api.put(key(a),bytes('xxxx').buffer,8);const cache=create();
 assert.equal((await cache.get(a)).source,'network');await cache.flush();assert.equal(calls.length,1);assert.equal(new TextDecoder().decode((await create().get(a)).bytes),'abcd');
 const wrong=create({fetcher:async()=>new Response('xxxx'),storage:null});await assert.rejects(wrong.get(a),/ASSET_HASH/);assert.equal(wrong.stats().ramBytes,0);
 const short=create({fetcher:async()=>new Response('x'),storage:null});await assert.rejects(short.get(a),/ASSET_SIZE/);
});
test('coalescing, one consumer cancels without cancelling the other',async()=>{
 let resolve,signal,calls=0;const {create}=setup();const cache=create({storage:null,fetcher:(_,{signal:s})=>{calls++;signal=s;return new Promise(r=>resolve=r)}});
 const one=new AbortController(),two=new AbortController(),p=cache.get(a,{signal:one.signal}),q=cache.get(a,{signal:two.signal});
 await new Promise(r=>setImmediate(r));assert.equal(calls,1);one.abort();await assert.rejects(p,{name:'AbortError'});assert.equal(signal.aborted,false);resolve(new Response('abcd'));assert.equal((await q).source,'network');assert.equal(cache.stats().pending,0);
});
test('last consumer abort, ignored late response, fresh retry and timeout',async()=>{
 let resolves=[],signals=[];const {create}=setup();const cache=create({storage:null,timeoutMs:1000,fetcher:(_,{signal})=>{signals.push(signal);return new Promise(r=>resolves.push(r))}});
 const controller=new AbortController(),p=cache.get(a,{signal:controller.signal});await new Promise(r=>setImmediate(r));controller.abort();await assert.rejects(p,{name:'AbortError'});assert.equal(signals[0].aborted,true);
 const q=cache.get(a);await new Promise(r=>setImmediate(r));assert.equal(resolves.length,2);resolves[0](new Response('abcd'));resolves[1](new Response('abcd'));assert.equal((await q).source,'network');assert.equal(cache.stats().pending,0);
 const hanging=create({storage:null,timeoutMs:20,fetcher:()=>new Promise(()=>{})});await assert.rejects(hanging.get(a),{name:'AbortError'});assert.equal(hanging.stats().pending,0);
});
test('unavailable storage and quota failures do not prevent display',async()=>{
 const {create}=setup();const no=create({storage:null});assert.equal((await no.get(a)).source,'network');await no.flush();assert.equal(no.stats().diskState,'unavailable');const denied=create({storage:{get:async()=>{throw Error('disabled')},put:async()=>{throw Error('disabled')}}});assert.equal((await denied.get(a)).source,'network');await denied.flush();assert.equal(denied.stats().diskState,'write-failed');
 const st=storage();st.api.put=async()=>{throw Error('quota')};const q=create({storage:st});assert.equal((await q.get(a)).source,'network');await q.flush();assert.equal(q.stats().diskState,'write-failed');assert.equal((await q.get(a)).source,'memory');
 assert.throws(()=>q.get({...a,file:'../a.glb'}),/ASSET_MANIFEST/);
});

test('slow disk cannot retain an unbounded write backlog',async()=>{
 const st=storage();let release;const gate=new Promise(r=>release=r),put=st.api.put;st.api.put=async(k,res,limit)=>{await gate;return put(k,res,limit)};
 const {create}=setup({storage:st}),cache=create();await cache.get(a);await cache.get(b);await cache.get(c);assert.ok(cache.stats().queuedBytes<=8);assert.ok(cache.stats().ramBytes<=8);release();await cache.flush();assert.equal(cache.stats().queuedBytes,0);
});
