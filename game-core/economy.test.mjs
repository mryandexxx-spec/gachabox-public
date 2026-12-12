import test from 'node:test';
import assert from 'node:assert/strict';
import {ECONOMY_B,ECONOMY_RULESET,FIXTURE_RULESET,FIXTURE,rulesFor} from './economy.mjs';
import * as B from './forest-b.mjs';
import * as F from '../forest-box/core.mjs';
import {gameCoreForRuleset,newGame,encodeSave,decodeSave,validateState} from './state.mjs';
import {rulesetForDatabase,DB_NAME,ECONOMY_DB_NAME,openGameStore} from './store.mjs';
import {requestFor} from './adapters.mjs';
const core=gameCoreForRuleset(ECONOMY_RULESET),profileId='game-12345678-1234-1234-1234-123456789abc';
const fresh=()=>core.newGame({profileId,draw:()=>9999});
let seq=0;
const cmd=(s,c,id='b-'+(++seq))=>core.applyCommand(s,requestFor(s,c,id),{draw:()=>0});
const box=(s,action,boxId)=>cmd(s,{type:'box',action,boxId});
test('approved B numbers and all 10000 independent integer tickets',()=>{
 assert.deepEqual([ECONOMY_B.coins,ECONOMY_B.tokens,ECONOMY_B.boxCost,ECONOMY_B.clawCost],[50,10,10,1]);
 assert.deepEqual(ECONOMY_B.daily,{coins:20,tokens:4});assert.deepEqual(ECONOMY_B.reserve,{coins:10,tokens:2});
 assert.deepEqual(ECONOMY_B.minigame,{coins:10,tokens:2});assert.deepEqual(ECONOMY_B.completion,{coins:20,tokens:4});
 assert.deepEqual(Object.values(ECONOMY_B.sale),[2,3,5,8]);assert.deepEqual(Object.values(ECONOMY_B.exchange),[3,5,8,15]);
 assert.deepEqual(ECONOMY_B.xp,{discovery:10,completion:30,levels:[0,20,40,70,100]});
 const counts=Object.fromEntries(B.TABLE.map(r=>[r.id,0]));
 for(let i=0;i<10000;i++)counts[B.selectTicket(i)]++;
 assert.deepEqual(counts,ECONOMY_B.weights);
 assert.deepEqual(B.TABLE.map(r=>r.weight),[2200,2200,2200,1800,1100,500]);
 assert.deepEqual(F.TABLE.map(r=>r.weight),[2000,2000,2000,2500,1000,500]);
 assert.ok(Object.isFrozen(ECONOMY_B.weights));assert.throws(()=>rulesFor('unknown'),/RULESET_MISMATCH/);
 assert.equal(B.CATALOG_VERSION,F.CATALOG_VERSION);
 for(const r of B.TABLE)assert.equal(B.assetByCatalogId(r.id),F.assetByCatalogId(r.id));
});
test('B shelf commitment, hidden secret, exact one-time debit/reveal and restock',()=>{
 let s=fresh(),v=core.playerView(s);
 assert.equal(v.ruleset,ECONOMY_RULESET);assert.equal(v.oddsVersion,ECONOMY_B.oddsVersion);
 assert.equal(v.wallet.coins,50);assert.equal(v.wallet.tokens,10);
 assert.ok(!JSON.stringify(v).includes('forest-moon-deer'));
 const id=v.box.shelf[0].boxId,req=requestFor(v,{type:'box',action:'acquire',boxId:id},'purchase');
 s=core.applyCommand(s,req);assert.equal(s.wallet.coins,40);assert.equal(core.applyCommand(s,req),s);
 s=box(s,'acquire',id);assert.equal(s.wallet.coins,40);
 s=core.decodeSave(core.encodeSave(s));s=box(s,'skip',id);s=box(s,'reveal',id);
 assert.equal(s.inventory.length,1);assert.equal(s.inventory[0].catalogId,'forest-moon-deer');
 s=box(s,'leave',id);assert.equal(s.box.boxes.at(-1).itemId,'forest-fox');
 assert.equal(s.wallet.coins,40);assert.equal(s.discovered.length,1);
});
test('five purchases, insufficient funds, no fixture credit or future reward commands',()=>{
 let s=fresh();
 for(let i=0;i<5;i++){const id=core.playerView(s).box.shelf[0].boxId;s=box(s,'acquire',id);s=box(s,'skip',id);s=box(s,'leave',id)}
 assert.equal(s.wallet.coins,0);assert.equal(s.inventory.length,5);
 const before=core.encodeSave(s),id=core.playerView(s).box.shelf[0].boxId;
 assert.throws(()=>box(s,'acquire',id),/INSUFFICIENT_FUNDS/);
 for(const type of ['fixture-credit','daily','reserve','minigame','sell','exchange','complete'])assert.throws(()=>cmd(s,{type}),/INVALID_COMMAND/);
 assert.equal(core.encodeSave(s),before);
});
test('claw price, normal loss, technical refund and physical receipt use B wallet',()=>{
 let s=fresh(),stock=[{bodyId:'owl-1',catalogId:'forest-owl',assetId:'owl',assetVersion:2}];
 const start=g=>{s=cmd(s,{type:'start',generation:g,stock});return s.attempts.at(-1)};
 const settle=(a,mode)=>{s=cmd(s,{type:'settle',attemptId:a.id,generation:a.generation,mode,confirmed:false})};
 let a=start('rig1');assert.equal(s.wallet.tokens,9);settle(a,'finished');assert.equal(s.wallet.tokens,9);
 a=start('rig2');settle(a,'interrupted');settle(a,'interrupted');assert.equal(s.wallet.tokens,9);
 a=start('rig3');s=cmd(s,{type:'capture',attemptId:a.id,generation:a.generation,prizes:stock});settle(a,'interrupted');
 assert.equal(s.wallet.tokens,8);assert.equal(s.inventory.length,1);assert.equal(s.attempts.at(-1).status,'interrupted');
 assert.deepEqual(core.decodeSave(core.encodeSave(s)),s);
});
test('strict namespace and version isolation; legacy save remains exact',async()=>{
 const old=newGame({profileId,draw:()=>9999}),oldJSON=encodeSave(old),s=fresh(),json=core.encodeSave(s);
 assert.equal(old.ruleset,FIXTURE_RULESET);assert.equal(old.wallet.coins,FIXTURE.coins);
 assert.deepEqual(decodeSave(oldJSON),old);assert.equal(encodeSave(decodeSave(oldJSON)),oldJSON);
 assert.throws(()=>core.decodeSave(oldJSON),/RULESET_MISMATCH/);assert.throws(()=>decodeSave(json),/INVALID_STATE/);
 for(const mutate of [x=>x.oddsVersion='fixture',x=>delete x.oddsVersion,x=>x.wallet.coins++,x=>x.rewardClaims.push('i1-fixture-credit')]){
  const n=structuredClone(s);mutate(n);assert.throws(()=>core.validateState(n));
 }
 assert.throws(()=>validateState(s),/INVALID_STATE/);
 assert.equal(rulesetForDatabase(DB_NAME),FIXTURE_RULESET);assert.equal(rulesetForDatabase(ECONOMY_DB_NAME),ECONOMY_RULESET);
 assert.equal(rulesetForDatabase('gachabox-game-i3-test-node'),ECONOMY_RULESET);
 await assert.rejects(openGameStore({databaseName:'gachabox-forest-box-lab-v1'}),/UNSAFE_DB_NAME/);
 assert.equal(gameCoreForRuleset(FIXTURE_RULESET).newGame,newGame);
});
