import test from 'node:test';
import assert from 'node:assert/strict';
import * as R2 from '../../room-r2/core/placement.mjs';
import {GLADE,DECOR,readLayout,roomProjection,validateLayout,transition,locationOf,worldPose,placementVerdict,decorVerdict,encodeLayout,decodeLayout} from '../core/placement.mjs';
const types=R2.GEOMETRY.items.map(x=>x.catalogId),source={sessionId:'forest-r3-test',seriesId:R2.GEOMETRY.seriesId,catalogVersion:R2.GEOMETRY.catalogVersion,revision:20};
const owned=(n=6)=>({source,items:Array.from({length:n},(_,i)=>({instanceId:'toy:'+source.sessionId+':'+(i+1),catalogId:types[i%types.length],catalogVersion:source.catalogVersion}))});
const id=(o,i=0)=>o.items[i].instanceId;
const place=(instanceId,supportId,x=0,z=0,yaw=0)=>({type:'place',instanceId,supportId,x,z,yaw});
const empty={source:null,items:[]};
test('validated non-destructive R2 snapshot preserves every room field and first binding',()=>{
 const o=owned();let r=R2.initialLayout(o);r=R2.transition(r,o,place(id(o),'gallery-shelf-2'));r=R2.transition(r,o,{type:'style',key:'walls',value:'rose'});
 const before=structuredClone(r),l=readLayout(undefined,o,r);assert.deepEqual(roomProjection(l),before);assert.deepEqual(r,before);assert.equal(l.decor.length,DECOR.length);
 let e=readLayout(undefined,empty);e=transition(e,empty,{type:'glade-style',key:'light',value:'twilight'});const b=readLayout(e,o);assert.equal(b.revision,e.revision+1);assert.deepEqual(b.decor,e.decor);assert.deepEqual(b.gladeStyle,e.gladeStyle);assert.equal(b.placements.length,0);
 assert.throws(()=>readLayout(l,empty),/SOURCE_MISSING/);assert.throws(()=>readLayout(l,{source:{...source,revision:1},items:o.items}),/SOURCE_ROLLBACK/);
});
test('all six exact toy bounds fit central glade at 24 yaws; invalid placement rejected',()=>{
 const o=owned();const l=readLayout(undefined,o);let n=0;for(const i of o.items)for(let k=0;k<24;k++){const p=place(i.instanceId,GLADE.id,0,.1,k*Math.PI/12);assert.equal(placementVerdict(l,o,p).valid,true,JSON.stringify(p));n++;}
 assert.equal(n,144);assert.equal(placementVerdict(l,o,place(id(o),GLADE.id,.89,0)).reason,'OUTSIDE_GLADE');
 assert.equal(placementVerdict(l,o,place('invented',GLADE.id)).reason,'UNOWNED_INSTANCE');
});
test('atomic transfer room to glade to room to storage; no duplicate, invalid move leaves original intact',()=>{
 const o=owned();let l=readLayout(undefined,o);l=transition(l,o,place(id(o),'gallery-shelf-1'));const before=structuredClone(l);
 assert.throws(()=>transition(l,o,place(id(o),GLADE.id,99,0)),/INVALID_POSE/);assert.deepEqual(l,before);
 l=transition(l,o,place(id(o),GLADE.id,0,.1));assert.equal(locationOf(l,id(o)),'glade');assert.equal(l.placements.length,1);assert.equal(roomProjection(l).placements.length,0);assert.equal(worldPose(l,l.placements[0]).y,GLADE.y);assert.equal(l.revision,before.revision+1);
 l=transition(l,o,place(id(o),'gallery-shelf-2'));assert.equal(locationOf(l,id(o)),'room');assert.equal(l.placements.length,1);
 l=transition(l,o,{type:'store',instanceId:id(o)});assert.equal(locationOf(l,id(o)),'storage');
 const bad={...before,placements:[...before.placements,{instanceId:id(o),supportId:GLADE.id,x:0,z:.1,yaw:0}]};assert.throws(()=>validateLayout(bad,o),/DUPLICATE_PLACEMENT/);
});
test('decor and toys share conservative collision and boundary checks; rotate and rollback',()=>{
 const o=owned();let l=readLayout(undefined,o);l=transition(l,o,place(id(o),GLADE.id,0,.1));const before=structuredClone(l);
 assert.equal(placementVerdict(l,o,place(id(o,1),GLADE.id,0,.1)).reason,'OVERLAP');
 assert.equal(decorVerdict(l,o,{id:'log',x:0,z:.1,yaw:0}).reason,'DECOR_TOY_OVERLAP');
 assert.equal(decorVerdict(l,o,{id:'log',x:.53,z:-.43,yaw:0}).reason,'DECOR_OVERLAP');
 assert.equal(decorVerdict(l,o,{id:'log',x:1,z:0,yaw:0}).reason,'OUTSIDE_GLADE');assert.deepEqual(l,before);
 l=transition(l,o,{type:'decor',id:'log',x:-.60,z:.42,yaw:Math.PI/2});assert.equal(l.decor[0].yaw,Math.PI/2);assert.deepEqual(l.placements,before.placements);
});
test('auto placement never moves existing or other-scene toys; overflow stays storage; duplicate types independent',()=>{
 const o=owned(64);let l=readLayout(undefined,o);l=transition(l,o,place(id(o),'gallery-shelf-1'));l=transition(l,o,place(id(o,1),GLADE.id,0,.1));
 const before=structuredClone(l.placements);l=transition(l,o,{type:'auto',target:'glade'});assert.deepEqual(l.placements.slice(0,2),before);const glade=structuredClone(l.placements.filter(p=>p.supportId===GLADE.id));assert.ok(glade.length>1);l=transition(l,o,{type:'auto',target:'room'});assert.deepEqual(l.placements.filter(p=>p.supportId===GLADE.id),glade);assert.equal(new Set(l.placements.map(p=>p.instanceId)).size,l.placements.length);assert.ok(l.placements.length<o.items.length);assert.ok(o.items.some(i=>locationOf(l,i.instanceId)==='storage'));assert.deepEqual(validateLayout(l,o),l);console.log('R3_AUTO '+JSON.stringify({room:roomProjection(l).placements.length,glade:glade.length,storage:o.items.length-l.placements.length}));
});
test('styles and backup roundtrip preserve composition; reject corrupt or wrong source',()=>{
 const o=owned();let l=readLayout(undefined,o);l=transition(l,o,place(id(o),GLADE.id,0,.1));const prev=structuredClone(l.placements);l=transition(l,o,{type:'glade-style',key:'background',value:'night'});assert.deepEqual(l.placements,prev);assert.deepEqual(decodeLayout(encodeLayout(l,o),o),l);
 assert.throws(()=>decodeLayout('{"schema":3}',o),/INVALID_LAYOUT/);assert.throws(()=>transition(l,o,{type:'glade-style',key:'light',value:'random'}),/INVALID_GLADE_STYLE/);
 const other={source:{...source,sessionId:'forest-other'},items:[]};assert.throws(()=>decodeLayout(encodeLayout(l,o),other),/SOURCE_CHANGED/);
});
