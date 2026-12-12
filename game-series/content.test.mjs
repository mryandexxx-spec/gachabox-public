import test from 'node:test';
import assert from 'node:assert/strict';
import {createSeriesRegistry} from './registry.mjs';
import {createSeriesGameCore,gameCoreForRuleset,upgradeToSeriesSave} from '../game-core/state.mjs';
import {ACTIVITIES_RULESET} from '../game-core/economy.mjs';
import {PROFILE,forestDraw} from './fixture.mjs';
const cabinet={file:'display/forest/cabinet.glb',bytes:351160,sha256:'819fab435b6693d33bbb736a97d04c9a62f43165810a1d4b3bb2572739bb5360',triangles:19116,bounds:[[-.82,0,-.36],[.82,2.04,.36]]};
const reward={file:'display/forest/reward.glb',bytes:36748,sha256:'f5c792b35c46f2a6a61b4f22cf5203019d65d78fcda65841fe8eda571264ebc6',triangles:1800,bounds:[[-.115,0,-.115],[.115,.364,.115]]};
const presentation=[{seriesId:'forest-secrets',name:'Лесная галерея',rewardName:'Лунный фонарь',cabinet,reward,certificate:{file:'display/forest/certificate.svg',bytes:2891,sha256:'ee2f5c3e2892140ed33a3661871eb5d645601471d8dc1d2aebeb697b22cf50d4'},rewardPreview:{file:'display/forest/reward.png',bytes:112282,sha256:'b0bda2ca69d2283c04f3bd56e538070dcc5319cae874539eee44f82d79bcba67'},carton:null,bag:null,details:{}}];
const R=createSeriesRegistry([],{presentation}),G=createSeriesGameCore(R),V4=gameCoreForRuleset(ACTIVITIES_RULESET);
let serial=0;
function command(s,c,core=G,draw=()=>0){
 return core.applyCommand(s,{id:'art-'+(++serial),profileId:s.profileId,expectedRevision:s.revision,command:c},{today:'2026-12-12',draw})
}
function buy(s,slot,core=G){
 const boxId=core.playerView(s).box.shelf[slot].boxId;
 for(const action of ['acquire','skip','leave'])s=command(s,{type:'box',action,boxId},core);return s
}
const room=(s,command0)=>command(s,{type:'room',layoutRevision:s.layout.revision,command:command0});
test('cabinet selection is cosmetic; no reward until authoritative completion',()=>{
 let s=G.newGame({profileId:PROFILE,draw:forestDraw()});const old=structuredClone(s.layout);
 assert.equal(G.playerView(s).room.displayTheme,'standard');assert.ok(G.playerView(s).room.displayThemes.some(x=>x.id==='forest-secrets'));
 assert.equal(G.playerView(s).room.album.cards.filter(x=>x.rarity==='decor').length,0);
 const fake='decor:'+PROFILE+':forest-secrets';
 assert.throws(()=>room(s,{type:'place',instanceId:fake,supportId:'gallery-shelf-1',x:0,z:0,yaw:0}),/UNOWNED_INSTANCE/);
 s=room(s,{type:'display-theme',seriesId:'forest-secrets'});assert.deepEqual(s.layout,old);assert.equal(s.displayTheme,'forest-secrets');assert.deepEqual(s.wallet,{coins:50,tokens:10});
 assert.throws(()=>room(s,{type:'display-theme',seriesId:'unavailable'}),/DISPLAY_THEME/);
});
test('one derived movable reward for prior completion, no second grant or payout',()=>{
 let s=V4.newGame({profileId:PROFILE,draw:forestDraw()});s=command(s,{type:'daily-gift'},V4);
 for(let i=0;i<6;i++)s=buy(s,i,V4);
 const raw=V4.encodeSave(s),wallet=structuredClone(s.wallet),inventory=structuredClone(s.inventory),claims=structuredClone(s.rewardClaims);
 s=G.decodeSave(upgradeToSeriesSave(raw,G));assert.deepEqual(s.wallet,wallet);assert.deepEqual(s.inventory,inventory);assert.deepEqual(s.rewardClaims,claims);
 const view=G.playerView(s),cards=view.room.album.cards.filter(x=>x.rarity==='decor');assert.equal(cards.length,1);const id=cards[0].copies[0].instanceId;
 assert.equal(id,'decor:'+PROFILE+':forest-secrets');assert.equal(view.inventory.length,6);assert.equal(view.room.album.totalTypes,6);assert.equal(view.room.album.totalCopies,6);
 s=room(s,{type:'place',instanceId:id,supportId:'gallery-shelf-1',x:0,z:0,yaw:0});
 assert.throws(()=>room(s,{type:'place',instanceId:s.inventory[0].instanceId,supportId:'gallery-shelf-1',x:0,z:0,yaw:0}),/OVERLAP/);
 assert.throws(()=>command(s,{type:'sell',instanceId:id,confirmed:true}),/UNOWNED_INSTANCE/);
 assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);assert.deepEqual(s.wallet,wallet);assert.deepEqual(s.inventory,inventory);
 assert.equal(G.playerView(s).room.album.cards.filter(x=>x.rarity==='decor').length,1);
});
test('manifest envelope and paths rejected before runtime',()=>{
 for(const patch of [{cabinet:{...cabinet,bounds:[[-1,0,-.36],[.82,2.04,.36]]}},{reward:{...reward,file:'../bad.glb'}},{seriesId:'unavailable'}]){
  assert.throws(()=>createSeriesRegistry([],{presentation:[{...presentation[0],...patch}]}),/CABINET_ENVELOPE|CONTENT_FILE|CONTENT_PRESENTATION/);
 }
});
