import test from 'node:test';
import assert from 'node:assert/strict';
import {newSession,transition as openTransition,publicView,boxId} from '../../forest-box/core.mjs';
import {GEOMETRY,initialLayout,validateLayout,validateOwnership,transition,placementVerdict,footprint,overlaps,encodeLayout,decodeLayout,readLayout} from './placement.mjs';
import {albumView} from './album.mjs';
const types=GEOMETRY.items.map(x=>x.catalogId);
const ownership=(n=6)=>({source:{sessionId:'forest-room-test',seriesId:'forest-secrets',catalogVersion:1,revision:n*4},items:Array.from({length:n},(_,i)=>({instanceId:'toy:forest-room-test:'+(i+1),catalogId:types[i%types.length],catalogVersion:1}))});
const pose=(owned,i,x=0,z=0,yaw=0,supportId='gallery-shelf-1')=>({type:'place',instanceId:owned.items[i].instanceId,supportId,x,z,yaw});
test('real revealed session projection; no hidden records or undiscovered secret design',()=>{
 const tickets=[0,2000,4000,6000,8500,9500];let cursor=0,s=newSession(()=>tickets[cursor++],()=> 'forest-room-test');
 const empty={source:{sessionId:s.sessionId,seriesId:s.seriesId,catalogVersion:s.catalogVersion,revision:s.revision},items:[]};
 const masked=albumView(empty,initialLayout(empty));assert.equal(masked.unique,0);assert.ok(!JSON.stringify(masked).includes('moon-deer'));
 const id=boxId(s,1);s=openTransition(s,{type:'acquire',boxId:id});s=openTransition(s,{type:'skip',boxId:id});
 const v=publicView(s),o={source:{sessionId:s.sessionId,seriesId:s.seriesId,catalogVersion:s.catalogVersion,revision:s.revision},items:v.collection.map(x=>({instanceId:x.instanceId,catalogId:x.catalogId,catalogVersion:x.catalogVersion}))};
 assert.equal(o.items.length,1);assert.equal(albumView(o,initialLayout(o)).unique,1);assert.ok(!JSON.stringify(albumView(o,null)).includes('moon-deer'));
});
test('all six exact types, every support and 24 yaw samples',()=>{
 const o=ownership(),l=initialLayout(o);let n=0;for(let i=0;i<6;i++)for(const s of GEOMETRY.supports)for(const [x,z] of GEOMETRY.autoAnchors)for(let j=0;j<24;j++){assert.equal(placementVerdict(l,o,pose(o,i,x,z,j*Math.PI/12,s.id)).valid,true);n++;}assert.equal(n,1296);
});
test('unowned, invalid, overlapping and out-of-bounds moves fail without mutation',()=>{
 const o=ownership(),l=transition(initialLayout(o),o,pose(o,0)),before=JSON.stringify(l);
 for(const p of [pose(o,1),pose(o,1,.71),pose(o,1,0,.25),pose(o,1,NaN),pose(o,1,0,0,Infinity),{...pose(o,1),instanceId:'ghost'},{...pose(o,1),supportId:'missing'}])assert.throws(()=>transition(l,o,p));
 assert.equal(JSON.stringify(l),before);
 const moved=transition(l,o,pose(o,0,.1,.02,.4));assert.equal(moved.placements.length,1);assert.equal(moved.revision,l.revision+1);assert.equal(transition(moved,o,pose(o,0,.1,.02,.4)),moved);
});
test('explicit auto fills nine proven anchors, preserves existing, duplicates independent, overflow safe',()=>{
 const o=ownership(42),first=transition(initialLayout(o),o,pose(o,0,-.48)),next=transition(first,o,{type:'auto'});
 assert.ok(next.placements.length>=9&&next.placements.length<42);assert.deepEqual(next.placements[0],first.placements[0]);assert.equal(new Set(next.placements.map(x=>x.instanceId)).size,next.placements.length);
 assert.equal(transition(next,o,{type:'auto'}),next);const removed=transition(next,o,{type:'store',instanceId:o.items[0].instanceId});assert.equal(removed.placements.length,next.placements.length-1);assert.equal(o.items.length,42);
 const a=albumView(o,next);assert.equal(a.totalCopies,42);assert.equal(a.unique,6);assert.equal(a.displayed,next.placements.length);
 console.log('ROOM_AUTO '+JSON.stringify({displayed:next.placements.length,storage:o.items.length-next.placements.length}));
});
test('SAT separation and yaw preserve geometry; independent shelf heights',()=>{
 const o=ownership(),p=pose(o,0),a=footprint(types[0],p),b=footprint(types[1],{...p,x:.48,yaw:.7}),c=footprint(types[1],{...p,x:.02,yaw:.7});assert.equal(overlaps(a,b),false);assert.equal(overlaps(a,c),true);
 let l=transition(initialLayout(o),o,p);l=transition(l,o,pose(o,1,0,0,0,'gallery-shelf-2'));assert.equal(l.placements.length,2);
});
test('validated source identity, revision and export/restore fail closed',()=>{
 const o=ownership(),l=transition(initialLayout(o),o,pose(o,0));assert.deepEqual(decodeLayout(encodeLayout(l,o),o),l);
 const corrupt=structuredClone(l);corrupt.placements.push(corrupt.placements[0]);assert.throws(()=>validateLayout(corrupt,o),/DUPLICATE/);
 assert.throws(()=>readLayout(l,{source:null,items:[]}),/SOURCE_MISSING/);
 assert.throws(()=>readLayout(l,{...o,source:{...o.source,sessionId:'forest-other'},items:[]}),/SOURCE_CHANGED/);
 assert.throws(()=>readLayout(l,{...o,source:{...o.source,revision:0}}),/SOURCE_ROLLBACK/);
 assert.throws(()=>readLayout(l,{...o,items:o.items.slice(1)}),/UNOWNED/);
 assert.throws(()=>decodeLayout('{',o),/INVALID_LAYOUT_JSON/);
 const bad=structuredClone(o);bad.items.push(bad.items[0]);assert.throws(()=>validateOwnership(bad));
 assert.equal(initialLayout({source:null,items:[]}),null);
 const grew=ownership(9);assert.equal(readLayout(l,grew),l);
});
