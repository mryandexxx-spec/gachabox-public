import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newGame,applyCommand,playerView,encodeSave,decodeSave,validateState,FIXTURE,MAX_SAVE_BYTES} from './state.mjs';
import {requestFor,stockFromRig,captureFromRig} from './adapters.mjs';
const profileId='game-12345678-1234-1234-1234-123456789abc';
const fresh=()=>newGame({profileId,draw:()=>9999});
let seq=0;
const cmd=(s,c,id='op-'+(++seq))=>applyCommand(s,requestFor(s,c,id),{draw:()=>0});
const box=(s,action,boxId)=>cmd(s,{type:'box',action,boxId});
const stock=[{bodyId:'owl-1',catalogId:'forest-owl',assetId:'owl',assetVersion:2},{bodyId:'postman-1',catalogId:'forest-mushroom-postman',assetId:'mushroom-postman',assetVersion:2}];
const start=(s,generation='rig-1',p=stock)=>cmd(s,{type:'start',generation,stock:p});
const cap=(s,prizes=stock)=>{const a=s.attempts.at(-1);return cmd(s,{type:'capture',attemptId:a.id,generation:a.generation,prizes})};
const settle=(s,mode,confirmed=false)=>{const a=s.attempts.at(-1);return cmd(s,{type:'settle',attemptId:a.id,generation:a.generation,mode,confirmed})};
test('fresh isolated profile, hidden secret and exact backup',()=>{
 const s=fresh(),v=playerView(s);assert.equal(v.inventory.length,0);assert.equal(v.wallet.coins,FIXTURE.coins);
 assert.ok(!JSON.stringify(v).includes('forest-moon-deer'));assert.deepEqual(decodeSave(encodeSave(s)),s);
 assert.throws(()=>decodeSave(encodeSave(s).replace('"version":1','"version":2')),/UNSUPPORTED_SAVE/);
});
test('acquire once, reveal once, resume and skip preserve original hidden outcome',()=>{
 let s=fresh();const id=playerView(s).box.shelf[0].boxId;
 const req=requestFor(s,{type:'box',action:'acquire',boxId:id},'purchase');
 s=applyCommand(s,req);assert.equal(s.wallet.coins,17);assert.equal(applyCommand(s,req),s);
 s=box(s,'acquire',id);assert.equal(s.wallet.coins,17);
 s=box(s,'carton',id);s=decodeSave(encodeSave(s));s=box(s,'skip',id);s=box(s,'reveal',id);
 assert.equal(s.inventory.length,1);assert.equal(s.inventory[0].catalogId,'forest-moon-deer');assert.ok(s.inventory[0].instanceId.startsWith('item:game-'));
 assert.equal(playerView(s).box.active.toy.instanceId,s.inventory[0].instanceId);
 s=box(s,'leave',id);assert.equal(playerView(s).box.shelf.length,6);
});
test('stale requests and conflicting IDs rejected, original state untouched',()=>{
 const s=fresh(),req=requestFor(s,{type:'fixture-credit'},'once'),n=applyCommand(s,req);
 assert.equal(n.wallet.coins,25);assert.equal(applyCommand(n,req),n);
 assert.throws(()=>applyCommand(n,{...req,id:'different'}),/STALE_REVISION/);
 assert.throws(()=>applyCommand(n,{...req,command:{type:'start',stock,generation:'g'}}),/REQUEST_CONFLICT/);
 assert.equal(s.wallet.coins,20);
});
test('insufficient funds cannot change box or inventory',()=>{
 let s=fresh();
 for(let i=0;i<6;i++){let id=playerView(s).box.shelf[0].boxId;s=box(s,'acquire',id);s=box(s,'skip',id);s=box(s,'leave',id)}
 const snapshot=encodeSave(s),id=playerView(s).box.shelf[0].boxId;
 assert.throws(()=>box(s,'acquire',id),/INSUFFICIENT_FUNDS/);assert.equal(encodeSave(s),snapshot);
});
test('multi-capture, replay and exact stock binding; no second grant on reload',()=>{
 let s=start(fresh());assert.equal(s.wallet.tokens,7);
 assert.throws(()=>start(s),/ATTEMPT_ACTIVE/);
 assert.throws(()=>cap(s,[{...stock[0],assetVersion:1}]),/PRIZE_BINDING/);
 assert.throws(()=>cap(s,[{...stock[0],bodyId:'foreign'}]),/CAPTURE_NOT_ELIGIBLE/);
 s=cap(s);s=decodeSave(encodeSave(s));s=cap(s);assert.equal(s.inventory.length,2);
 s=settle(s,'finished');s=cap(s);assert.equal(s.inventory.length,2);assert.equal(s.wallet.tokens,7);
 assert.throws(()=>start(s,'rig-1'),/STOCK_ALREADY_CAPTURED/);
 s=start(s,'rig-2');s=cap(s,[stock[0]]);assert.equal(s.inventory.length,3);
});
test('normal loss charged; interruptions and failed starts refund once; prize never refunded',()=>{
 let s=start(fresh());s=settle(s,'finished');assert.equal(s.wallet.tokens,7);
 s=start(s,'rig-2');s=settle(s,'interrupted');s=settle(s,'interrupted');assert.equal(s.wallet.tokens,7);
 s=start(s,'rig-3');s=settle(s,'failed-start');assert.equal(s.wallet.tokens,7);
 s=start(s,'rig-4');s=cap(s,[stock[0]]);s=settle(s,'interrupted');assert.equal(s.wallet.tokens,6);assert.equal(s.inventory.length,1);
 s=start(s,'rig-5');assert.throws(()=>settle(s,'abandoned'),/CONFIRM_ABANDON/);s=settle(s,'abandoned',true);assert.equal(s.wallet.tokens,5);
});
test('real R3 geometry, both origins, stable canonical identities, stale and invalid placement',()=>{
 let s=start(fresh());s=cap(s,[stock[0]]);s=settle(s,'finished');
 let id=playerView(s).box.shelf[0].boxId;s=box(s,'acquire',id);s=box(s,'skip',id);
 const old=s.layout.revision;s=cmd(s,{type:'room',layoutRevision:old,command:{type:'auto',target:'room'}});
 assert.ok(s.layout.placements.length>=1);
 assert.ok(s.layout.placements.every(p=>s.inventory.some(i=>i.instanceId===p.instanceId)));
 assert.equal(s.layout.source.sessionId,s.profileId);
 assert.throws(()=>cmd(s,{type:'room',layoutRevision:old,command:{type:'auto',target:'glade'}}),/STALE_LAYOUT/);
 assert.throws(()=>cmd(s,{type:'room',layoutRevision:s.layout.revision,command:{type:'store',instanceId:'fake'}}),/UNOWNED_INSTANCE/);
 assert.deepEqual(decodeSave(encodeSave(s)),s);
});
test('tampering with balances, receipt IDs, ownership, box profile or layout rejected',()=>{
 const s=fresh();
 for(const mutate of [x=>x.wallet.coins++,x=>x.inventory.push({}),x=>x.box.sessionId='forest-other',x=>x.layout.source.sessionId='wrong',x=>x.discovered.push('forest-owl'),x=>x.ruleset='release']){
  const n=structuredClone(s);mutate(n);assert.throws(()=>validateState(n));
 }
 const n=cmd(s,{type:'fixture-credit'});n.receipts.push(n.receipts[0]);n.revision++;assert.throws(()=>validateState(n),/INVALID_RECEIPT/);
});
test('adapter maps only actual diagnostic records and explicit baseline',()=>{
 const capture={id:'owl-1',catalogId:'forest-owl',assetId:'owl',assetVersion:2};
 const rig={phase:'idle',snapshot:()=>[capture,{id:'wall'}],diagnostics:()=>({captured:[capture]})};
 assert.deepEqual(stockFromRig(rig),[stock[0]]);
 assert.deepEqual(captureFromRig(rig,0,{id:'a',generation:'g'}).prizes,[stock[0]]);
 assert.deepEqual(captureFromRig(rig,1,{id:'a',generation:'g'}).prizes,[]);
 assert.throws(()=>captureFromRig(rig,2,{id:'a',generation:'g'}),/INVALID_CAPTURE_BASELINE/);
});

test('save cap includes the envelope; a transaction cannot commit an unexportable state',()=>{
 // Large but schema-valid imported receipt history; no economic grants.
 const s=fresh();
 const large=JSON.stringify({note:'x'.repeat(16000),type:'fixture-credit'});
 for(let i=0;i<250;i++)s.receipts.push({id:'history-'+i,fingerprint:large});
 s.revision=s.receipts.length;
 const req=requestFor(s,{type:'fixture-credit'},'limit-check');
 const n=applyCommand(s,req);
 assert.ok(new TextEncoder().encode(encodeSave(n)).length<=MAX_SAVE_BYTES);
 // Fill exactly until the next otherwise-valid command would exceed the
 // full backup size. The synthetic history is only a boundary fixture.
 while(new TextEncoder().encode(encodeSave(s)).length+16400<MAX_SAVE_BYTES){
  s.receipts.push({id:'history-'+s.receipts.length,fingerprint:large});s.revision++;
 }
 const remaining=MAX_SAVE_BYTES-new TextEncoder().encode(encodeSave(s)).length;
 const sample={id:'padding',fingerprint:JSON.stringify({note:'',type:'fixture-credit'})};
 const baseBytes=new TextEncoder().encode(JSON.stringify(sample)).length+1;
 if(remaining>baseBytes){
  const n=Math.min(remaining-baseBytes,16000);
  s.receipts.push({id:'padding',fingerprint:JSON.stringify({note:'x'.repeat(n),type:'fixture-credit'})});s.revision++;
 }
 // If escaping or padding leaves a few bytes, a valid maximum-sized
 // command is still rejected before persistence.
 const r=requestFor(s,{type:'start',generation:'rig-boundary',stock},'boundary-operation');
 assert.throws(()=>applyCommand(s,r),/SAVE_LIMIT/);
 assert.ok(new TextEncoder().encode(encodeSave(s)).length<=MAX_SAVE_BYTES);
});
