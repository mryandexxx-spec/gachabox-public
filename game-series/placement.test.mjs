import test from 'node:test';
import assert from 'node:assert/strict';
import {createSeriesRegistry,seriesRegistry} from './registry.mjs';
import {extraDefinitions,extraGeometry} from './ui-fixture-definitions.mjs';
import {createSeriesGameCore,gameCoreForRuleset,upgradeToSeriesSave} from '../game-core/state.mjs';
import {ACTIVITIES_RULESET} from '../game-core/economy.mjs';
import {PROFILE,forestDraw} from './fixture.mjs';
const reg=createSeriesRegistry(extraDefinitions,{geometry:extraGeometry}),G=createSeriesGameCore(reg),V4=gameCoreForRuleset(ACTIVITIES_RULESET);
let serial=0;
function command(s,c,core=G,draw=()=>0){return core.applyCommand(s,{id:'place-'+(++serial),profileId:s.profileId,expectedRevision:s.revision,command:c},{today:'2026-12-12',draw})}
function buy(s,slot,id='forest-secrets',core=G){
 const v=core.playerView(s),box=id==='forest-secrets'?v.box:v.series.find(x=>x.seriesId===id).box,boxId=box.shelf[slot].boxId;
 for(const action of ['acquire','skip','leave'])s=command(s,{type:'box',action,boxId,...(id==='forest-secrets'?{}:{seriesId:id})},core);
 return s;
}
function seed(){
 let s=V4.newGame({profileId:PROFILE,draw:forestDraw()});for(let i=0;i<4;i++)s=buy(s,i,'forest-secrets',V4);
 s=command(s,{type:'daily-gift'},V4);
 s=command(s,{type:'room',layoutRevision:s.layout.revision,command:{type:'place',instanceId:s.inventory[0].instanceId,supportId:'gallery-shelf-1',x:0,z:0,yaw:0}},V4);
 return G.decodeSave(upgradeToSeriesSave(V4.encodeSave(s),G));
}
const move=(s,command0)=>command(s,{type:'room',layoutRevision:s.layout.revision,command:command0});
test('mixed placement reuses actual Forest support geometry and validates cross-series collisions',()=>{
 let s=seed();const first=structuredClone(s.layout.placements[0]);
 s=command(s,{type:'series-unlock',seriesId:'demo-blue'},G,()=>9999);
 assert.ok(!JSON.stringify(G.playerView(s)).includes('demo-blue-hidden'));
 s=buy(s,0,'demo-blue');const id=s.inventory.at(-1).instanceId;
 assert.equal(s.inventory.at(-1).catalogId,'demo-blue-hidden');
 assert.throws(()=>move(s,{type:'place',instanceId:id,supportId:first.supportId,x:first.x,z:first.z,yaw:0}),/OVERLAP/);
 assert.throws(()=>move(s,{type:'place',instanceId:id,supportId:'gallery-shelf-2',x:2,z:0,yaw:0}),/OUTSIDE_SUPPORT/);
 s=move(s,{type:'place',instanceId:id,supportId:'gallery-shelf-2',x:0,z:0,yaw:Math.PI/2});
 assert.deepEqual(s.layout.placements[0],first);assert.equal(s.layout.placements[1].instanceId,id);
 const v=G.playerView(s);assert.ok(v.room.owned.items.some(x=>x.instanceId===id&&x.catalogVersion===2));
 assert.equal(v.room.album.series.length,2);const card=v.room.album.series[1].cards.find(x=>x.discovered);
 assert.equal(card.preview,'previews/demo-blue/hidden.png');assert.deepEqual(card.copies,[{instanceId:id,placed:true,placeable:true}]);
 const tampered=structuredClone(s);tampered.layout.placements[1].x=4;assert.throws(()=>G.validateState(tampered),/OUTSIDE_SUPPORT/);
 assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);
 s=move(s,{type:'store',instanceId:id});assert.equal(s.layout.placements.length,1);assert.deepEqual(s.layout.placements[0],first);
});
test('admitted geometry must match exact model version/hash and conservatively bound its volume',()=>{
 for(const patch of [{sha256:'f'.repeat(64)},{catalogVersion:1},{halfExtentsXZ:[.0001,.0001]},{preview:'../outside.png'},{sourcePivot:[0,999,0]}]){
  const g=structuredClone(extraGeometry);Object.assign(g[0],patch);assert.throws(()=>createSeriesRegistry(extraDefinitions,{geometry:g}),/SERIES_GEOMETRY/);
 }
 assert.equal(seriesRegistry.extraGeometry().length,0);
});
