import test from 'node:test';
import assert from 'node:assert/strict';
import {createClawBoxGameCore,createSeriesGameCore,upgradeToClawBoxSave} from '../game-core/state.mjs';
import {registry,PROFILE,forestDraw} from './fixture.mjs';
const V5=createSeriesGameCore(registry),G=createClawBoxGameCore(registry),F='forest-secrets';
let serial=0;
const fresh=(core=G)=>core.newGame({profileId:PROFILE,draw:forestDraw()});
const req=(s,c,id='r3-'+(++serial))=>({profileId:s.profileId,expectedRevision:s.revision,id,command:c});
const cmd=(s,c,draw=()=>0,core=G)=>core.applyCommand(s,req(s,c),{draw,today:'2026-12-13'});
const box=(s,action,boxId,seriesId=F,core=G)=>cmd(s,{type:'box',action,boxId,seriesId},()=>0,core);
const carton=(bodyId,seriesId=F)=>({bodyId,kind:'box',seriesId,catalogVersion:registry.get(seriesId).definition.catalogVersion});
const toy=(bodyId,catalogId='forest-owl')=>{const a=registry.type(catalogId).asset;return {bodyId,catalogId,assetId:a.assetId,assetVersion:a.assetVersion}};
const start=(s,stock)=>cmd(s,{type:'start',generation:'rig-'+(++serial),stock});
const capture=(s,prizes,draw=()=>0)=>{const a=s.attempts.at(-1);return cmd(s,{type:'capture',attemptId:a.id,generation:a.generation,prizes},draw)};
const finish=(s,mode='finished')=>{const a=s.attempts.at(-1);return cmd(s,{type:'settle',attemptId:a.id,generation:a.generation,mode,confirmed:false})};
const queue=s=>G.playerView(s).earnedQueue;
test('v5 migration preserves paid and active boxes, wallet, all history, layout and pending attempt',()=>{
 let old=fresh(V5);
 old=box(old,'acquire',V5.playerView(old).box.shelf[1].boxId,F,V5);
 old=cmd(old,{type:'start',generation:'old-rig',stock:[toy('a')]},()=>0,V5);
 const raw=V5.encodeSave(old),s=G.decodeSave(upgradeToClawBoxSave(raw,registry));
 assert.equal(s.schema,6);assert.deepEqual(s.earnedBoxes,[]);
 for(const k of Object.keys(old).filter(k=>!['schema','ruleset','revision'].includes(k)))assert.deepEqual(s[k],old[k],k);
 assert.equal(V5.encodeSave(old),raw);assert.throws(()=>V5.decodeSave(G.encodeSave(s)),/UNSUPPORTED_SAVE/);
 assert.equal(finish(s,'interrupted').wallet.tokens,old.wallet.tokens+1);
});
test('mixed toy and two earned cartons: one paid token, no coin debit, once-only committed outcomes, FIFO and existing paid box',()=>{
 let s=fresh(),paid=G.playerView(s).box.shelf[0].boxId;
 s=box(s,'acquire',paid);const shelf=structuredClone(s.box.slots),wallet=structuredClone(s.wallet);
 const a=carton('c1'),b=carton('c2'),t=toy('t');
 s=start(s,[a,t,b]);let draws=0;const at=s.attempts.at(-1),r=req(s,{type:'capture',attemptId:at.id,generation:at.generation,prizes:[a,t,b]},'capture-once');
 s=G.applyCommand(s,r,{draw:()=>{draws++;return draws===1?9500:0}});assert.equal(draws,2);
 const raw=G.encodeSave(s);assert.equal(G.applyCommand(s,r,{draw:()=>{throw Error('REROLL')}}),s);
 s=G.decodeSave(raw);s=capture(s,[a,b],()=>{throw Error('REROLL')});
 assert.equal(s.inventory.length,1);assert.equal(s.earnedBoxes.length,2);assert.equal(s.wallet.coins,wallet.coins);assert.equal(s.wallet.tokens,wallet.tokens-1);assert.deepEqual(s.box.slots,shelf);
 assert.equal(G.playerView(s).box.active.boxId,paid);
 s=finish(s);const [one,two]=queue(s);assert.equal(one.stage,'sealed');assert.equal(two.stage,'sealed');
 assert.ok(!JSON.stringify(queue(s)).includes('forest-moon-deer'));assert.throws(()=>box(s,'acquire',one.boxId),/EARNED_BOX_NOT_PURCHASE/);
 assert.throws(()=>box(s,'resume',two.boxId),/EARNED_BOX_QUEUE/);assert.throws(()=>box(s,'resume',one.boxId),/ACTIVE_BOX/);
 s=box(s,'leave',paid);assert.ok(G.playerView(s).box.unopened.some(b=>b.boxId===paid));
 s=box(s,'resume',one.boxId);s=box(s,'carton',one.boxId);
 s=G.decodeSave(G.encodeSave(s));assert.equal(queue(s)[0].stage,'carton-open');
 s=box(s,'bag',one.boxId);s=box(s,'reveal',one.boxId);
 assert.equal(s.inventory.at(-1).catalogId,'forest-moon-deer');assert.equal(queue(s)[0].boxId,one.boxId);assert.equal(queue(s)[0].stage,'revealed');
 s=box(s,'leave',one.boxId);assert.equal(queue(s)[0].boxId,two.boxId);
 s=box(s,'resume',two.boxId);s=box(s,'skip',two.boxId);s=box(s,'leave',two.boxId);assert.equal(queue(s).length,0);
 assert.equal(s.inventory.length,3);assert.equal(s.wallet.coins,wallet.coins);assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);
});
test('locked series, false capture and ledger tampering rejected; interrupted earned capture retained',()=>{
 let s=fresh();assert.throws(()=>start(s,[carton('locked','demo-blue')]),/PRIZE_NOT_AVAILABLE/);
 const c=carton('c');s=start(s,[c]);assert.throws(()=>capture(s,[carton('wrong')]),/CAPTURE_NOT_ELIGIBLE/);
 s=capture(s,[c]);s=finish(s,'interrupted');assert.equal(s.wallet.tokens,9);assert.equal(s.inventory.length,0);assert.equal(queue(s).length,1);
 for(const mutate of [n=>n.earnedBoxes=[],n=>n.earnedBoxes[0].bodyId='forged',n=>n.earnedBoxes[0].boxId=G.playerView(s).box.shelf[0].boxId,n=>n.earnedBoxes[0].receiptId='forged',n=>n.wallet.coins++,n=>n.earnedBoxes.push(n.earnedBoxes[0])]){
  const n=structuredClone(s);mutate(n);assert.throws(()=>G.validateState(n));
 }
});
test('unlocked series cartons use the correct independent catalog and no shelf substitution',()=>{
 let s=fresh();for(let i=0;i<4;i++){const id=G.playerView(s).box.shelf[i].boxId;for(const action of ['acquire','skip','leave'])s=box(s,action,id)}
 s=cmd(s,{type:'series-unlock',seriesId:'demo-blue'},()=>9999);
 const before=structuredClone(s.extraSeries['demo-blue'].session),coins=s.wallet.coins;
 const c=carton('blue','demo-blue');s=finish(capture(start(s,[c]),[c],()=>9999));
 assert.deepEqual(s.extraSeries['demo-blue'].session.slots,before.slots);assert.equal(s.extraSeries['demo-blue'].session.boxes.length,before.boxes.length+1);
 const id=queue(s)[0].boxId;assert.throws(()=>box(s,'resume',id,F),/EARNED_BOX_NOT_PURCHASE/);
 s=box(s,'resume',id,'demo-blue');s=box(s,'skip',id,'demo-blue');s=box(s,'leave',id,'demo-blue');
 assert.equal(s.inventory.at(-1).catalogId,'demo-blue-hidden');assert.equal(s.wallet.coins,coins);assert.equal(queue(s).length,0);
 assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);
});
