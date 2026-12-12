import test from 'node:test';
import assert from 'node:assert/strict';
import {ACTIVITIES_RULESET,COLLECTION_RULESET,INCOME_RULESET,ECONOMY_RULESET,FIXTURE_RULESET} from './economy.mjs';
import {gameCoreForRuleset,upgradeToActivitiesSave} from './state.mjs';
import {requestFor} from './adapters.mjs';
import {rulesetForDatabase,ACTIVITIES_DB_NAME,INCOME_DB_NAME} from './store.mjs';
const G=gameCoreForRuleset(ACTIVITIES_RULESET),C=gameCoreForRuleset(COLLECTION_RULESET),I=gameCoreForRuleset(INCOME_RULESET),E=gameCoreForRuleset(ECONOMY_RULESET);
const profileId='game-12345678-1234-1234-1234-123456789abc',today='2026-12-12';
let seq=0;
const fresh=(core=G)=>core.newGame({profileId,draw:()=>0});
const cmd=(s,c,core=G,id='op-'+(++seq))=>core.applyCommand(s,requestFor(s,c,id),{draw:()=>{throw Error('BOX_RNG_USED')},today});
const view=s=>G.playerView(s,{today});
const start=(s,kind)=>cmd(s,{type:'activity-start',kind});
const action=(s,type,extra={})=>({type,roundId:s.rounds.at(-1).id,...extra});
function sortAll(s){
 const board=s.rounds.at(-1).board;
 for(let index=0;index<12;index++)s=cmd(s,action(s,'activity-sort',{index,bin:board[index]}));
 return s;
}
function emptyWallet(s,core=C){
 for(let i=0;i<5;i++){
  const boxId=core.playerView(s).box.shelf[0].boxId;
  for(const a of ['acquire','skip','leave'])s=core.applyCommand(s,requestFor(s,{type:'box',action:a,boxId},'seed-'+(++seq)),{draw:()=>0});
 }
 for(let i=0;i<10;i++){
  const generation='rig-'+(++seq);s=cmd(s,{type:'start',generation,stock:[]},core);
  s=cmd(s,{type:'settle',generation,attemptId:s.attempts.at(-1).id,mode:'finished',confirmed:false},core);
 }
 return s;
}
test('pairs: hidden projection, reversible hint, unlimited wrong turns, exact final credit',()=>{
 let s=start(fresh(),'pairs'),before=JSON.stringify(s.box),board=s.rounds[0].board,roundId=s.rounds[0].id;
 assert.deepEqual(view(s).activities.active.cells.map(x=>x.symbol),Array(12).fill(null));
 assert.throws(()=>start(s,'sort'),/ROUND_ACTIVE/);
 s=cmd(s,action(s,'activity-hint',{enabled:true}));assert.deepEqual(view(s).activities.active.cells.map(x=>x.symbol),board);
 s=cmd(s,action(s,'activity-hint',{enabled:false}));
 const a=0,b=board.findIndex(v=>v!==board[0]);
 s=cmd(s,action(s,'activity-flip',{index:a}));s=cmd(s,action(s,'activity-flip',{index:b}));
 assert.equal(view(s).activities.active.done,0);assert.deepEqual(s.wallet,{coins:50,tokens:10});
 assert.equal(view(s).activities.active.cells.filter(x=>x.state==='open').length,2);
 s=cmd(s,action(s,'activity-flip',{index:a}));s=cmd(s,action(s,'activity-flip',{index:a}));
 for(let symbol=0;symbol<6;symbol++){
  const indices=board.map((v,i)=>v===symbol?i:-1).filter(i=>i>=0);
  s=cmd(s,action(s,'activity-flip',{index:indices[0]}));
  const req=requestFor(s,action(s,'activity-flip',{index:indices[1]}),'match-'+symbol);
  const next=G.applyCommand(s,req,{today});assert.equal(G.applyCommand(next,req,{today}),next);s=next;
 }
 assert.deepEqual(s.wallet,{coins:60,tokens:12});assert.equal(view(s).activities.active,null);
 assert.equal(view(s).activities.last.id,roundId);assert.equal(view(s).activities.completed.pairs,1);
 assert.equal(JSON.stringify(s.box),before);assert.throws(()=>cmd(s,{type:'activity-flip',roundId,index:0}),/ROUND_NOT_ACTIVE/);
 assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);
});
test('sort: solvable from zero balance, wrong bin and cancellation do not pay, repeatable',()=>{
 const old=emptyWallet(fresh(C)),raw=C.encodeSave(old);let s=G.decodeSave(upgradeToActivitiesSave(raw));
 assert.deepEqual(s.wallet,{coins:0,tokens:0});s=start(s,'sort');
 const board=s.rounds[0].board;
 assert.deepEqual(view(s).activities.active.cells.map(x=>x.symbol),board);
 assert.throws(()=>cmd(s,action(s,'activity-sort',{index:0,bin:(board[0]+1)%3})),/WRONG_BIN/);
 assert.throws(()=>cmd(s,action(s,'activity-cancel',{confirmed:false})),/CONFIRM_CANCEL/);
 s=cmd(s,action(s,'activity-sort',{index:0,bin:board[0]}));s=G.decodeSave(G.encodeSave(s));
 assert.equal(view(s).activities.active.done,1);
 s=cmd(s,action(s,'activity-cancel',{confirmed:true}));assert.deepEqual(s.wallet,{coins:0,tokens:0});assert.equal(view(s).activities.last.status,'cancelled');
 for(let i=0;i<3;i++){s=start(s,'sort');s=sortAll(s);assert.deepEqual(s.wallet,{coins:(i+1)*10,tokens:(i+1)*2})}
 assert.equal(view(s).activities.completed.sort,3);assert.equal(C.encodeSave(old),raw);
});
test('malformed moves and fake completion rejected; prior rulesets do not accept activities',()=>{
 let s=fresh();
 for(const c of [{type:'activity-start',kind:'x'},{type:'activity-start',kind:'sort',board:[]},{type:'activity-complete'},{type:'task-reward'}])assert.throws(()=>cmd(s,c),/INVALID_COMMAND/);
 s=start(s,'sort');const id=s.rounds[0].id;
 for(const c of [{type:'activity-sort',roundId:'old',index:0,bin:0},{type:'activity-sort',roundId:id,index:12,bin:0},{type:'activity-hint',roundId:id,enabled:true}])assert.throws(()=>cmd(s,c),/ROUND_NOT_ACTIVE|INVALID_COMMAND/);
 s=cmd(s,action(s,'activity-sort',{index:0,bin:s.rounds[0].board[0]}));
 assert.throws(()=>cmd(s,action(s,'activity-sort',{index:0,bin:s.rounds[0].board[0]})),/ITEM_SORTED/);
 for(const core of [I,C,E,gameCoreForRuleset(FIXTURE_RULESET)])assert.throws(()=>cmd(fresh(core),{type:'activity-start',kind:'sort'},core),/INVALID_COMMAND/);
});
test('save replay rejects tampered board, missing receipts, orphan round and wallet',()=>{
 const s=sortAll(start(fresh(),'sort'));
 for(const mutate of [n=>n.rounds[0].board[0]=9,n=>n.rounds[0].id='changed',n=>n.rounds[0].startId='other',n=>n.rounds.push(structuredClone(n.rounds[0])),n=>n.rounds.pop(),n=>n.receipts.pop(),n=>n.receipts.reverse(),n=>n.wallet.coins++,n=>n.wallet.tokens--]){
  const n=structuredClone(s);mutate(n);assert.throws(()=>G.validateState(n));
 }
});
test('versioned explicit copy from B-v1/v2/v3 and gift/round conservation',()=>{
 for(const core of [E,C,I]){
  let s=fresh(core);if(core===I)s=cmd(s,{type:'daily-gift'},I);
  const raw=core.encodeSave(s),up=upgradeToActivitiesSave(raw),n=G.decodeSave(up);
  assert.equal(n.profileId,s.profileId);assert.deepEqual(n.box,s.box);assert.deepEqual(n.wallet,s.wallet);assert.deepEqual(n.layout,s.layout);assert.deepEqual(n.inventory,s.inventory);
  assert.equal(n.schema,4);assert.deepEqual(n.rounds,[]);assert.equal(core.encodeSave(s),raw);assert.throws(()=>core.decodeSave(up),/UNSUPPORTED_SAVE/);
 }
 let s=cmd(fresh(),{type:'daily-gift'});s=sortAll(start(s,'sort'));assert.deepEqual(s.wallet,{coins:80,tokens:16});assert.equal(view(s).income.daily.claimed,true);
 assert.throws(()=>cmd(s,{type:'daily-gift'}),/GIFT_ALREADY_CLAIMED/);
 const pending=cmd(fresh(C),{type:'start',generation:'pending',stock:[]},C);assert.throws(()=>upgradeToActivitiesSave(C.encodeSave(pending)),/ATTEMPT_ACTIVE/);
 assert.throws(()=>upgradeToActivitiesSave(gameCoreForRuleset(FIXTURE_RULESET).encodeSave(fresh(gameCoreForRuleset(FIXTURE_RULESET)))),/UNSUPPORTED_SAVE/);
 assert.equal(rulesetForDatabase(ACTIVITIES_DB_NAME),ACTIVITIES_RULESET);assert.equal(rulesetForDatabase(INCOME_DB_NAME),INCOME_RULESET);
});
