import test from 'node:test';
import assert from 'node:assert/strict';
import {COLLECTION_RULESET,ECONOMY_RULESET,ECONOMY_B} from './economy.mjs';
import {gameCoreForRuleset,upgradeI3Save} from './state.mjs';
import {rulesetForDatabase,COLLECTION_DB_NAME,ECONOMY_DB_NAME} from './store.mjs';
import {requestFor} from './adapters.mjs';
import * as F from './forest-b.mjs';
const C=gameCoreForRuleset(COLLECTION_RULESET),E=gameCoreForRuleset(ECONOMY_RULESET);
const profileId='game-12345678-1234-1234-1234-123456789abc';
let seq=0;
const fresh=(core=C,draw=()=>0)=>core.newGame({profileId,draw});
const cmd=(s,c,core=C,id='op-'+(++seq))=>core.applyCommand(s,requestFor(s,c,id),{draw:()=>0});
function buy(s,slot=0,core=C,leave=true){
 const boxId=core.playerView(s).box.shelf[slot].boxId;
 s=cmd(s,{type:'box',action:'acquire',boxId},core);
 s=cmd(s,{type:'box',action:'skip',boxId},core);
 return leave?cmd(s,{type:'box',action:'leave',boxId},core):s;
}
// Synthetic receiver-record inputs for reducer tests; actual physics was
// qualified in I2A. No test claim that this stock is a playable cabinet.
function capture(s,n,core=C,kind='owl'){
 const asset=F.assetByCatalogId('forest-'+kind),stock=Array.from({length:n},(_,i)=>({bodyId:'p-'+i,catalogId:asset.catalogId,assetId:asset.assetId,assetVersion:asset.assetVersion}));
 const generation='rig-'+(++seq);
 s=cmd(s,{type:'start',generation,stock},core);const attemptId=s.attempts.at(-1).id;
 s=cmd(s,{type:'capture',generation,attemptId,prizes:stock},core);
 return cmd(s,{type:'settle',generation,attemptId,mode:'finished',confirmed:false},core);
}
const sell=(s,id,confirmed=true)=>cmd(s,{type:'sell',instanceId:id,confirmed});
const exchange=(s,ids,targetSlot,confirmed=true)=>cmd(s,{type:'exchange',instanceIds:ids,targetSlot,confirmed});
const first=s=>s.inventory[0].instanceId;
const layout=(s,command,core=C)=>cmd(s,{type:'room',layoutRevision:s.layout.revision,command},core);
test('B rules, first discovery only and monotonic level eligibility',()=>{
 let s=fresh();
 assert.equal(s.schema,2);assert.equal(s.ruleset,COLLECTION_RULESET);assert.equal(s.wallet.coins,50);
 assert.ok(!JSON.stringify(C.playerView(s)).includes('forest-moon-deer'));
 s=buy(s);assert.deepEqual(s.progress,{level:1,xp:10});
 s=buy(s);assert.equal(s.progress.xp,10);s=capture(s,1);assert.deepEqual(s.progress,{level:2,xp:20});
 assert.ok(C.playerView(s).collector.eligibility.extraDecor);assert.equal(C.playerView(s).collector.eligibility.nextSeries,false);
 assert.deepEqual(s.unlocks,[F.SERIES_ID]);assert.deepEqual(C.decodeSave(C.encodeSave(s)),s);
});
test('sale protects last/placed/active copies, explicit confirmation and stable IDs',()=>{
 let s=buy(buy(fresh()),0,C,false);const [one,two]=s.inventory.map(i=>i.instanceId),source=s.inventory[1].provenance.boxId;
 assert.throws(()=>sell(s,two),/BOX_VIEW_ACTIVE/);
 s=cmd(s,{type:'box',action:'leave',boxId:source});
 s=layout(s,{type:'place',instanceId:one,supportId:'gallery-shelf-2',x:0,z:0,yaw:0});
 assert.throws(()=>sell(s,one),/COPY_PLACED/);assert.throws(()=>sell(s,two,false),/CONFIRM_DISPOSAL/);
 const request=requestFor(s,{type:'sell',instanceId:two,confirmed:true},'sale-once'),old=s;
 s=C.applyCommand(s,request);assert.equal(s.wallet.coins,32);assert.equal(C.applyCommand(s,request),s);
 assert.equal(old.inventory.length,2);assert.equal(s.history.length,2);assert.deepEqual(s.inventory.map(i=>i.instanceId),[one]);
 assert.equal(s.layout.placements[0].instanceId,one);assert.equal(s.progress.xp,10);
 assert.throws(()=>sell(s,two),/UNOWNED_INSTANCE/);s=layout(s,{type:'store',instanceId:one});assert.throws(()=>sell(s,one),/LAST_COPY_PROTECTED/);
 assert.throws(()=>cmd(s,{type:'box',action:'resume',boxId:source}),/UNOWNED_INSTANCE/);
 s=cmd(s,{type:'box',action:'reveal',boxId:source});assert.equal(s.inventory.length,1);
 s=buy(s);assert.equal(s.inventory.at(-1).instanceId,'item:'+profileId+':3');
 assert.equal(C.playerView(s).box.collection.length,2);assert.equal(s.history.length,3);
});
test('explicit same-series exchange, exact cost, no secret hint and no extra RNG',()=>{
 let s=capture(fresh(),16),ids=s.inventory.slice(1).map(i=>i.instanceId);
 const v=C.playerView(s);assert.equal(v.collector.available,15);assert.equal(v.collector.targetOptions[5].name,'Секретная фигурка');assert.ok(!JSON.stringify(v).includes('forest-moon-deer'));
 assert.throws(()=>exchange(s,ids.slice(0,14),5),/EXCHANGE_COST/);
 assert.throws(()=>exchange(s,[ids[0],...ids.slice(0,14)],5),/INVALID_COPIES/);
 assert.throws(()=>exchange(s,ids,5,false),/CONFIRM_DISPOSAL/);
 assert.throws(()=>exchange(s,ids,6),/INVALID_TARGET/);
 const boxBefore=JSON.stringify(s.box),wallet={...s.wallet},req=requestFor(s,{type:'exchange',instanceIds:ids,targetSlot:5,confirmed:true},'trade-once');
 s=C.applyCommand(s,req,{draw:()=>{throw Error('UNEXPECTED_RNG')}});
 assert.deepEqual(s.wallet,wallet);assert.equal(JSON.stringify(s.box),boxBefore);assert.equal(s.history.length,17);
 assert.equal(s.inventory.length,2);assert.equal(s.inventory[1].catalogId,'forest-moon-deer');assert.equal(s.inventory[1].provenance.kind,'exchange');
 assert.equal(s.progress.xp,20);assert.equal(C.applyCommand(s,req),s);
 assert.equal(C.playerView(s).box.odds.items.at(-1).id,'forest-moon-deer');assert.deepEqual(C.decodeSave(C.encodeSave(s)),s);
});
test('mixed-catalog exchange preserves at least one per type and cannot reuse spent copies',()=>{
 let s=capture(capture(fresh(),3),3,C,'mushroom-postman');
 const owl=s.inventory.filter(i=>i.catalogId==='forest-owl').map(i=>i.instanceId),post=s.inventory.filter(i=>i.catalogId==='forest-mushroom-postman').map(i=>i.instanceId);
 assert.throws(()=>exchange(s,owl,0),/LAST_COPY_PROTECTED/);
 s=exchange(s,[owl[1],owl[2],post[1]],0);
 assert.equal(s.inventory.length,4);assert.deepEqual(s.discovered,['forest-owl','forest-mushroom-postman','forest-fox']);
 assert.throws(()=>exchange(s,[owl[1],post[0],post[2]],0),/UNOWNED_INSTANCE/);
});
function allTypes(core){
 const tickets=[0,4400,6600,8400,9500,2200];let s=fresh(core,()=>tickets.shift());
 s=capture(s,1,core);
 for(let slot=0;slot<5;slot++)s=buy(s,slot,core);
 return s;
}
test('first full series grants certificate, XP and exact reward once; no relock',()=>{
 let s=allTypes(C);
 assert.equal(s.inventory.length,6);assert.deepEqual(s.progress,{level:4,xp:90});
 assert.equal(s.wallet.coins,20);assert.equal(s.wallet.tokens,13);assert.equal(s.rewardClaims.length,1);
 const v=C.playerView(s);assert.ok(v.collector.certificate&&v.collector.completionDecorEntitlement&&v.collector.eligibility.nextSeries);
 assert.deepEqual(v.unlocks,[F.SERIES_ID]);s=capture(s,1);assert.equal(s.wallet.tokens,12);assert.equal(s.progress.xp,90);
 s=sell(s,s.inventory.at(-1).instanceId);assert.equal(s.wallet.coins,22);assert.equal(s.rewardClaims.length,1);assert.equal(s.progress.xp,90);
});
test('replay rejects altered grant/disposal/receipt, wallet, layout or progression',()=>{
 let s=capture(fresh(),4);s=exchange(s,s.inventory.slice(1).map(i=>i.instanceId),0);
 for(const mutate of [
  n=>n.history[0].assetVersion=1,n=>n.history.at(-1).provenance.eventId='wrong',
  n=>n.disposals[0].before=0,n=>n.disposals[0].command.targetSlot=2,
  n=>n.disposals.pop(),n=>n.inventory.push(n.history[1]),n=>n.inventory.reverse(),
  n=>n.wallet.coins++,n=>n.progress.xp++,n=>n.rewardClaims.push('forest-secrets-completed-v1'),
  n=>n.receipts=n.receipts.filter(r=>r.id!==n.disposals[0].id),
  n=>n.layout.placements.push({instanceId:n.history[1].instanceId,supportId:'gallery-shelf-2',x:0,z:0,yaw:0})
 ]){const n=structuredClone(s);mutate(n);assert.throws(()=>C.validateState(n))}
});
test('explicit I3 upgrade preserves paid sealed outcome, placement, IDs and receipts',()=>{
 let s=buy(fresh(E,()=>9999),0,E);s=layout(s,{type:'place',instanceId:first(s),supportId:'gallery-shelf-2',x:0,z:0,yaw:0},E);
 const id=E.playerView(s).box.shelf[1].boxId;s=cmd(s,{type:'box',action:'acquire',boxId:id},E);
 const raw=E.encodeSave(s),v2=upgradeI3Save(raw),n=C.decodeSave(v2);
 assert.equal(n.profileId,s.profileId);assert.equal(n.revision,s.revision+1);assert.equal(n.schema,2);
 for(const k of ['box','wallet','inventory','layout','attempts','receipts','oddsVersion'])assert.deepEqual(n[k],s[k]);
 assert.deepEqual(n.history,s.inventory);assert.equal(n.progress.xp,10);assert.equal(E.encodeSave(s),raw);
 assert.throws(()=>C.decodeSave(raw),/UNSUPPORTED_SAVE/);assert.throws(()=>E.decodeSave(v2),/UNSUPPORTED_SAVE/);
 assert.equal(upgradeI3Save(raw),v2);
 const revealed=cmd(n,{type:'box',action:'skip',boxId:id});assert.equal(revealed.inventory.length,2);assert.equal(revealed.wallet.coins,n.wallet.coins);
 const pending=cmd(s,{type:'start',generation:'pending',stock:[]},E);assert.throws(()=>upgradeI3Save(E.encodeSave(pending)),/ATTEMPT_ACTIVE/);
 assert.equal(rulesetForDatabase(COLLECTION_DB_NAME),COLLECTION_RULESET);assert.equal(rulesetForDatabase(ECONOMY_DB_NAME),ECONOMY_RULESET);
});
test('complete I3 import gets once-only retroactive reward and exact version separation',()=>{
 const old=allTypes(E),raw=E.encodeSave(old),s=C.decodeSave(upgradeI3Save(raw));
 assert.deepEqual(old.wallet,{coins:0,tokens:9});assert.deepEqual(s.wallet,{coins:20,tokens:13});assert.equal(s.progress.xp,90);
 assert.equal(s.rewardClaims.length,1);assert.equal(E.encodeSave(old),raw);
 const n=cmd(s,{type:'box',action:'resume',boxId:C.playerView(s).box.collection[0].sourceBoxId});
 assert.deepEqual(n.wallet,s.wallet);assert.equal(n.rewardClaims.length,1);
 assert.throws(()=>upgradeI3Save(C.encodeSave(s)),/UNSUPPORTED_SAVE/);
});
