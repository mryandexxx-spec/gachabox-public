import test from 'node:test';
import assert from 'node:assert/strict';
import {INCOME_RULESET,COLLECTION_RULESET,ECONOMY_RULESET} from './economy.mjs';
import {gameCoreForRuleset,upgradeI4Save} from './state.mjs';
import {requestFor} from './adapters.mjs';
import {validDate,localDate} from './income.mjs';
import {rulesetForDatabase,INCOME_DB_NAME,COLLECTION_DB_NAME} from './store.mjs';
const G=gameCoreForRuleset(INCOME_RULESET),C=gameCoreForRuleset(COLLECTION_RULESET),E=gameCoreForRuleset(ECONOMY_RULESET);
const profileId='game-12345678-1234-1234-1234-123456789abc',today='2026-12-12';
let seq=0;
const fresh=(core=G)=>core.newGame({profileId,draw:()=>0});
const cmd=(s,c,date=today,core=G,id='op-'+(++seq))=>core.applyCommand(s,requestFor(s,c,id),{draw:()=>0,today:date});
function spendCoins(s,n,core=G){
 for(let i=0;i<n;i++){const boxId=core.playerView(s).box.shelf[0].boxId;for(const action of ['acquire','skip','leave'])s=cmd(s,{type:'box',action,boxId},today,core)}
 return s;
}
function lose(s,n,core=G){
 for(let i=0;i<n;i++){const generation='rig-'+(++seq);s=cmd(s,{type:'start',generation,stock:[]},today,core);s=cmd(s,{type:'settle',generation,attemptId:s.attempts.at(-1).id,mode:'finished',confirmed:false},today,core)}
 return s;
}
const daily={type:'daily-gift'},coins={type:'reserve-gift',currency:'coins'},tokens={type:'reserve-gift',currency:'tokens'};
test('local civil date and calendar validation, leap dates and no UTC date conversion',()=>{
 for(const d of ['2026-12-12','2024-02-29','2026-03-29','2026-10-25'])assert.ok(validDate(d));
 for(const d of ['2026-02-29','2026-13-01','2026-04-31','2026-1-01','0000-01-01',null])assert.equal(validDate(d),false);
 assert.equal(localDate(new Date(2026,11,12,23,59,59)),'2026-12-12');
 assert.equal(localDate(new Date(2026,11,13,0,0,0)),'2026-12-13');
 assert.throws(()=>localDate(new Date(NaN)),/INVALID_LOCAL_DATE/);
});
test('daily grant exact once per local date, idempotent retry, rollback and skipped days',()=>{
 let s=fresh();const req=requestFor(s,daily,'gift-one');
 s=G.applyCommand(s,req,{today});assert.deepEqual(s.wallet,{coins:70,tokens:14});
 assert.equal(G.applyCommand(s,req,{today:'2026-12-13'}),s);
 assert.throws(()=>cmd(s,daily),/GIFT_ALREADY_CLAIMED/);
 s=cmd(s,daily,'2026-12-18');assert.deepEqual(s.wallet,{coins:90,tokens:18});
 assert.throws(()=>cmd(s,daily,today),/GIFT_ALREADY_CLAIMED/);
 s=cmd(s,daily,'2026-12-11');assert.deepEqual(s.wallet,{coins:110,tokens:22});
 assert.equal(s.incomeEvents.length,3);assert.equal(G.playerView(s,{today}).income.daily.claimed,true);
 assert.equal(G.playerView(s,{today:'2026-12-19'}).income.daily.available,true);
 assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);
});
test('independent low-balance reserve, no loss counter or automatic compensation',()=>{
 let s=fresh();
 assert.throws(()=>cmd(s,coins),/RESERVE_NOT_NEEDED/);
 assert.throws(()=>cmd(s,tokens),/RESERVE_NOT_NEEDED/);
 s=spendCoins(s,5);assert.deepEqual(s.wallet,{coins:0,tokens:10});
 assert.equal(s.incomeEvents.length,0);assert.equal(G.playerView(s,{today}).income.reserve.coins.available,true);
 s=cmd(s,coins);assert.deepEqual(s.wallet,{coins:10,tokens:10});
 s=spendCoins(s,1);assert.throws(()=>cmd(s,coins),/GIFT_ALREADY_CLAIMED/);
 s=lose(s,10);assert.deepEqual(s.wallet,{coins:0,tokens:0});assert.equal(s.incomeEvents.length,1);
 s=cmd(s,tokens);assert.deepEqual(s.wallet,{coins:0,tokens:2});
 s=lose(s,2);assert.throws(()=>cmd(s,tokens),/GIFT_ALREADY_CLAIMED/);
 s=cmd(s,coins,'2026-12-13');s=cmd(s,tokens,'2026-12-13');assert.deepEqual(s.wallet,{coins:10,tokens:2});
 assert.equal(s.incomeEvents.length,4);assert.equal(G.playerView(s,{today:'2026-12-13'}).income.daily.available,true);
});
test('reserve eligibility is balance-only, can be claimed before any claw loss; pending attempt gate',()=>{
 let s=fresh();
 s=spendCoins(s,5);s=cmd(s,coins);assert.equal(s.attempts.length,0);assert.equal(s.wallet.coins,10);
 s=cmd(s,{type:'start',generation:'pending',stock:[]});
 assert.throws(()=>cmd(s,daily),/ATTEMPT_ACTIVE/);assert.equal(G.playerView(s,{today}).income.daily.available,false);
 s=cmd(s,{type:'settle',generation:'pending',attemptId:s.attempts[0].id,mode:'interrupted',confirmed:false});
 assert.equal(s.wallet.tokens,10);s=cmd(s,daily);assert.deepEqual(s.wallet,{coins:30,tokens:14});
});
test('strict request shape, no date injection or unapproved grants, old cores unchanged',()=>{
 const s=fresh();
 for(const c of [{...daily,date:'2026-12-20'},{...coins,amount:100},{type:'reserve-gift',currency:'xp'},{type:'fixture-credit'},{type:'minigame-complete'},{type:'task-reward'}])assert.throws(()=>cmd(s,c),/INVALID_COMMAND/);
 assert.throws(()=>cmd(s,daily,'bad'),/INVALID_LOCAL_DATE/);
 for(const core of [C,E])assert.throws(()=>cmd(fresh(core),daily,today,core),/INVALID_COMMAND/);
});
test('income event/receipt/date/wallet tampering fails closed',()=>{
 const s=cmd(cmd(fresh(),daily),daily,'2026-12-13');
 for(const mutate of [n=>n.incomeEvents[0].date='2026-02-30',n=>n.incomeEvents[1].date=today,n=>n.incomeEvents[0].kind='coins',n=>n.incomeEvents[0].amount=100,n=>n.incomeEvents.reverse(),n=>n.incomeEvents.pop(),n=>n.wallet.coins++,n=>n.receipts.pop(),n=>n.incomeEvents[0].id='other']){
  const n=structuredClone(s);mutate(n);assert.throws(()=>G.validateState(n));
 }
});
test('explicit I4 upgrade preserves existing state including sale, layout, paid unopened outcome',()=>{
 let old=spendCoins(fresh(C),2,C);const sold=old.inventory[1].instanceId;
 old=cmd(old,{type:'sell',instanceId:sold,confirmed:true},today,C);
 old=cmd(old,{type:'room',layoutRevision:old.layout.revision,command:{type:'auto',target:'room'}},today,C);
 const boxId=C.playerView(old).box.shelf[1].boxId;old=cmd(old,{type:'box',action:'acquire',boxId},today,C);
 const raw=C.encodeSave(old),up=upgradeI4Save(raw),s=G.decodeSave(up);
 for(const k of Object.keys(old).filter(k=>!['schema','ruleset','revision'].includes(k)))assert.deepEqual(s[k],old[k]);
 assert.equal(s.schema,3);assert.equal(s.ruleset,INCOME_RULESET);assert.equal(s.revision,old.revision+1);assert.deepEqual(s.incomeEvents,[]);
 assert.equal(C.encodeSave(old),raw);assert.equal(upgradeI4Save(raw),up);
 assert.throws(()=>G.decodeSave(raw),/UNSUPPORTED_SAVE/);assert.throws(()=>C.decodeSave(up),/UNSUPPORTED_SAVE/);
 assert.throws(()=>upgradeI4Save(E.encodeSave(fresh(E))),/UNSUPPORTED_SAVE/);
 const pending=cmd(old,{type:'start',generation:'pending',stock:[]},today,C);assert.throws(()=>upgradeI4Save(C.encodeSave(pending)),/ATTEMPT_ACTIVE/);
 assert.equal(rulesetForDatabase(INCOME_DB_NAME),INCOME_RULESET);assert.equal(rulesetForDatabase(COLLECTION_DB_NAME),COLLECTION_RULESET);
});
