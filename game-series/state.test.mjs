import test from 'node:test';
import assert from 'node:assert/strict';
import {registry,PROFILE,forestDraw} from './fixture.mjs';
import {createSeriesGameCore,gameCoreForRuleset,upgradeToSeriesSave} from '../game-core/state.mjs';
import {SERIES_RULESET,ACTIVITIES_RULESET} from '../game-core/economy.mjs';
import {SERIES_DB_NAME,rulesetForDatabase} from '../game-core/store.mjs';
const G=createSeriesGameCore(registry),V4=gameCoreForRuleset(ACTIVITIES_RULESET),today='2026-12-12';
let n=0;
const fresh=(g=G)=>g.newGame({profileId:PROFILE,draw:forestDraw()});
const req=(s,c,id='test-'+(++n))=>({profileId:s.profileId,expectedRevision:s.revision,id,command:c});
const cmd=(s,c,g=G,draw=()=>0)=>g.applyCommand(s,req(s,c),{today,draw});
const buy=(s,slot=0,seriesId='forest-secrets',g=G,leave=true)=>{
 const box=seriesId==='forest-secrets'?g.playerView(s).box:g.playerView(s).series.find(x=>x.seriesId===seriesId).box;
 const boxId=box.shelf[slot].boxId;
 for(const action of ['acquire','skip',...(leave?['leave']:[])])s=cmd(s,{type:'box',action,boxId,...(seriesId==='forest-secrets'?{}:{seriesId})},g);
 return s;
};
const level3=(g=G)=>{let s=fresh(g);for(let i=0;i<4;i++)s=buy(s,i,'forest-secrets',g);return s};
const unlock=(s,id='demo-blue')=>cmd(s,{type:'series-unlock',seriesId:id},G,()=>9999);
test('explicit v4 copy keeps every existing commitment, receipt, reward, layout and activity',()=>{
 let old=level3(V4);old=cmd(old,{type:'daily-gift'},V4);old=cmd(old,{type:'activity-start',kind:'sort'},V4);
 old=cmd(old,{type:'room',layoutRevision:old.layout.revision,command:{type:'place',instanceId:old.inventory[0].instanceId,supportId:'gallery-shelf-1',x:0,z:0,yaw:0}},V4);
 const raw=V4.encodeSave(old),s=G.decodeSave(upgradeToSeriesSave(raw,G));
 for(const k of Object.keys(old).filter(k=>!['revision','schema','ruleset'].includes(k)))assert.deepEqual(s[k],old[k],k);
 assert.equal(s.schema,5);assert.equal(s.revision,old.revision+1);assert.deepEqual(s.extraSeries,{});assert.deepEqual(s.seriesUnlocks,[]);
 assert.equal(V4.encodeSave(old),raw);assert.throws(()=>V4.decodeSave(G.encodeSave(s)),/UNSUPPORTED_SAVE/);
 assert.equal(rulesetForDatabase(SERIES_DB_NAME),SERIES_RULESET);
});
test('unlock is earned and permanent; independent stock, common wallet, once-only receipts',()=>{
 assert.throws(()=>unlock(fresh()),/SERIES_LOCKED/);
 let s=level3();assert.equal(s.progress.level,3);assert.equal(s.wallet.coins,10);
 const before=JSON.stringify(s.box),request=req(s,{type:'series-unlock',seriesId:'demo-blue'},'once-unlock');let draws=0;
 s=G.applyCommand(s,request,{draw:()=>{draws++;return 9999}});assert.equal(draws,6);assert.equal(G.applyCommand(s,request),s);
 assert.equal(JSON.stringify(s.box),before);assert.throws(()=>unlock(s),/SERIES_ALREADY_OPEN/);
 let v=G.playerView(s);assert.ok(!JSON.stringify(v).includes('demo-blue-hidden'));assert.deepEqual(v.series.find(x=>x.seriesId==='demo-gold'),{seriesId:'demo-gold',name:'Neutral demo-gold',unlocked:false,unlockLevel:3});
 const id=v.series.find(x=>x.seriesId==='demo-blue').box.shelf[0].boxId;
 assert.throws(()=>cmd(s,{type:'box',action:'acquire',seriesId:'demo-gold',boxId:id}),/SERIES_LOCKED/);
 assert.throws(()=>cmd(s,{type:'box',action:'acquire',boxId:id}),/UNKNOWN_BOX/);
 s=buy(s,0,'demo-blue');assert.equal(s.wallet.coins,0);assert.equal(s.inventory.at(-1).catalogId,'demo-blue-hidden');assert.equal(s.inventory.at(-1).catalogVersion,2);
 assert.equal(JSON.stringify(s.box),before);assert.throws(()=>buy(s,0,'demo-blue'),/INSUFFICIENT_FUNDS/);
 assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);
});
test('separate completions, same-series disposal, one shared history and once-only reward',()=>{
 let s=level3();s=cmd(s,{type:'daily-gift'});s=unlock(s);s=buy(s,0,'demo-blue'); // restock plain
 s=buy(s,0,'demo-blue');assert.ok(s.rewardClaims.includes('demo-blue-completed-v2'));assert.equal(s.wallet.coins,30);assert.equal(s.wallet.tokens,18);
 const ids=s.inventory.map(i=>i.instanceId);assert.throws(()=>cmd(s,{type:'sell',instanceId:ids.at(-1),confirmed:true}),/LAST_COPY_PROTECTED/);
 s=buy(s,0,'demo-blue');const x=s.inventory.at(-1).instanceId;assert.throws(()=>cmd(s,{type:'exchange',seriesId:'forest-secrets',targetSlot:0,instanceIds:[x,x,x],confirmed:true}),/INVALID_COPIES|CROSS_SERIES_EXCHANGE/);
 s=cmd(s,{type:'sell',instanceId:x,confirmed:true});assert.equal(s.wallet.coins,22);assert.equal(s.rewardClaims.length,1);assert.equal(s.progress.xp,90);
 assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);
 // No non-Forest geometry is claimed in this revision.
 assert.throws(()=>cmd(s,{type:'room',layoutRevision:s.layout.revision,command:{type:'place',instanceId:ids.at(-1),supportId:'gallery-shelf-1',x:0,z:0,yaw:0}}),/UNOWNED_INSTANCE/);
});
test('save validation rejects tampered series, unlock, identity, wallet and provenance',()=>{
 let s=unlock(level3());s=buy(s,0,'demo-blue');
 for(const mutate of [n=>n.extraSeries['demo-blue'].oddsVersion='other',n=>n.seriesUnlocks[0].before=0,n=>n.seriesUnlocks=[],n=>n.unlocks.pop(),n=>n.wallet.coins++,n=>n.history.at(-1).catalogVersion=1,n=>n.history.at(-1).provenance.boxId='wrong',n=>n.extraSeries['demo-blue'].session.sessionId='series-demo-blue-2-game-00000000-0000-4000-8000-000000000001']){
  const x=structuredClone(s);mutate(x);assert.throws(()=>G.validateState(x));
 }
 const publicCore=gameCoreForRuleset(SERIES_RULESET);assert.throws(()=>publicCore.decodeSave(G.encodeSave(s)),/UNKNOWN_SERIES/);
});
test('legacy physical capture and free activities still use the same ledger',()=>{
 let s=level3();const stock=[{bodyId:'b1',catalogId:'forest-owl',assetId:'owl',assetVersion:2}];
 s=cmd(s,{type:'start',generation:'rig',stock});const attemptId=s.attempts.at(-1).id;
 s=cmd(s,{type:'capture',generation:'rig',attemptId,prizes:stock});s=cmd(s,{type:'settle',generation:'rig',attemptId,mode:'finished',confirmed:false});
 assert.equal(s.wallet.tokens,9);s=cmd(s,{type:'activity-start',kind:'sort'});const round=s.rounds.at(-1);
 for(let index=0;index<12;index++)s=cmd(s,{type:'activity-sort',roundId:round.id,index,bin:round.board[index]});
 assert.deepEqual(s.wallet,{coins:20,tokens:11});assert.equal(G.playerView(s).activities.completed.sort,1);
 assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);
});

test('two actual extra sessions use their own price; cross-series exchange rejected with distinct valid copies',()=>{
 let s=level3();s=cmd(s,{type:'daily-gift'});s=unlock(s,'demo-blue');s=unlock(s,'demo-gold');
 s=buy(s,0,'demo-blue');s=buy(s,0,'demo-gold');assert.equal(s.wallet.coins,8);
 const stock=Array.from({length:4},(_,i)=>({bodyId:'extra-owl-'+i,catalogId:'forest-owl',assetId:'owl',assetVersion:2}));
 s=cmd(s,{type:'start',generation:'rig-cross',stock});const attemptId=s.attempts.at(-1).id;
 s=cmd(s,{type:'capture',generation:'rig-cross',attemptId,prizes:stock});s=cmd(s,{type:'settle',generation:'rig-cross',attemptId,mode:'finished',confirmed:false});
 const copies=s.inventory.filter(x=>x.catalogId==='forest-owl').slice(-3).map(x=>x.instanceId);
 const old=G.encodeSave(s);assert.throws(()=>cmd(s,{type:'exchange',seriesId:'demo-blue',targetSlot:0,instanceIds:copies,confirmed:true}),/CROSS_SERIES_EXCHANGE/);
 assert.equal(G.encodeSave(s),old);
 s=cmd(s,{type:'exchange',seriesId:'forest-secrets',targetSlot:0,instanceIds:copies,confirmed:true});
 assert.equal(s.inventory.at(-1).catalogId,'forest-fox');assert.equal(s.wallet.coins,8);
 assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);
});
