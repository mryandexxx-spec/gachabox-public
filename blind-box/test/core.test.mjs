import test from 'node:test';
import assert from 'node:assert/strict';
import {TABLE,compileTable,selectTicket,randomTicket,WEIGHT_TOTAL} from '../core/catalog.mjs';
import {newSession,transition,validateSession,publicView,encodeSession,decodeSession,boxId,SLOT_COUNT} from '../core/session.mjs';
const make=(tickets=[0,3000,6000,8500,9500,9999])=>newSession((()=>{let i=0;return ()=>tickets[i++%tickets.length]})(),()=> 'test-session');
const cmd=(s,type,n=1,draw=()=>{throw Error('UNEXPECTED_RANDOM_DRAW');})=>transition(s,{type,boxId:boxId(s,n)},draw);
const copy=s=>structuredClone(s);
test('integer weights: every ticket maps to its published exact count, all boundaries',()=>{
 const counts={};for(let t=0;t<WEIGHT_TOTAL;t++){const id=selectTicket(t);counts[id]=(counts[id]||0)+1;}
 assert.deepEqual(counts,Object.fromEntries(TABLE.map(r=>[r.id,r.weight])));
 for(const [t,id] of [[0,'bear'],[2999,'bear'],[3000,'puppy'],[5999,'puppy'],[6000,'duckling'],[8499,'duckling'],[8500,'dino'],[9499,'dino'],[9500,'ginger-cat'],[9999,'ginger-cat']])assert.equal(selectTicket(t),id);
 for(const n of [-1,10000,1.3,NaN])assert.throws(()=>selectTicket(n),/INVALID_TICKET/);
});
test('reject invalid tables and duplicate IDs',()=>{
 for(const bad of [[],null,[{...TABLE[0],weight:0}],TABLE.map((r,i)=>i===0?{...r,weight:3001}:r),TABLE.map((r,i)=>i===1?{...r,id:TABLE[0].id}:r),TABLE.map((r,i)=>i===0?{...r,rarity:'fake'}:r),TABLE.map((r,i)=>i===0?{...r,weight:1.5}:r)])assert.throws(()=>compileTable(bad));
});
test('unbiased rejection sampling discards the tail instead of taking modulo',()=>{
 let values=[4294967295,4294960000,4294959999],calls=0;
 assert.equal(randomTicket(()=>{calls++;return values.shift();}),9999);assert.equal(calls,3);
 assert.throws(()=>randomTicket(()=>-1),/INVALID_ENTROPY/);
 for(let i=0;i<100;i++){const t=randomTicket();assert.ok(Number.isInteger(t)&&t>=0&&t<WEIGHT_TOTAL);}
});
test('six independent commitments are made before selection, duplicates permitted',()=>{
 let calls=0;const s=newSession(()=>{calls++;return 9500;},()=> 'test-session');
 assert.equal(calls,SLOT_COUNT);assert.equal(new Set(s.boxes.map(b=>b.itemId)).size,1);
 assert.ok(s.boxes.every(b=>b.itemId==='ginger-cat'));
 assert.equal(new Set(publicView(s).shelf.map(b=>b.boxId)).size,6);
});
test('projection conceals unopened outcomes, rarity and secret identity',()=>{
 let s=make();s=cmd(s,'acquire',5);s=cmd(s,'carton',5);s=cmd(s,'bag',5);
 const v=publicView(s);assert.equal(v.active.stage,'bag-open');
 for(const b of [...v.shelf.filter(Boolean),...v.unopened,v.active])assert.deepEqual(Object.keys(b).sort(),['boxId','catalogVersion','seriesId','slot','stage'].sort());
 assert.ok(!JSON.stringify(v).includes('ginger-cat'));assert.ok(!JSON.stringify(v).includes('Рыжий котёнок'));
 assert.equal(v.odds.items.at(-1).weight,500);
});
test('purchase, gestures, reveal and retry do not draw again; immutable source and exactly one instance',()=>{
 const initial=make(),box=initial.boxes[4],original=encodeSession(initial);
 let s=cmd(initial,'acquire',5);assert.equal(s.slots[4],null);assert.equal(s.active,5);
 assert.equal(cmd(s,'acquire',5),s);
 assert.throws(()=>cmd(s,'acquire',1),/ACTIVE_BOX/);
 assert.throws(()=>cmd(s,'reveal',5),/INVALID_PHASE/);
 s=cmd(s,'carton',5);assert.equal(cmd(s,'carton',5),s);
 s=decodeSession(encodeSession(s));s=cmd(s,'bag',5);s=cmd(s,'reveal',5);
 assert.equal(cmd(s,'reveal',5),s);assert.equal(cmd(s,'skip',5),s);
 const v=publicView(s);assert.equal(v.collection.length,1);assert.equal(v.collection[0].catalogId,box.itemId);
 assert.equal(v.collection[0].sourceBoxId,boxId(s,5));assert.equal(v.active.toy.instanceId,v.collection[0].instanceId);
 assert.ok(v.odds.items.at(-1).id==='ginger-cat');assert.equal(encodeSession(initial),original);
});
test('fast and full rituals produce identical prize identity and no extra draws',()=>{
 const s=cmd(make(),'acquire',3);
 const full=cmd(cmd(cmd(s,'carton',3),'bag',3),'reveal',3),fast=cmd(s,'skip',3);
 assert.deepEqual(publicView(full).collection,publicView(fast).collection);
});
test('leave mid-ritual restocks exactly one slot; preserve unopened item across reload/resume',()=>{
 let s=cmd(make(),'acquire',2);s=cmd(s,'carton',2);
 const before=copy(s);let draws=0;s=cmd(s,'leave',2,()=>{draws++;return 8500;});
 assert.equal(draws,1);assert.equal(s.slots[1],7);assert.equal(s.active,null);
 assert.deepEqual(s.slots.filter((n,i)=>i!==1),before.slots.filter((n,i)=>i!==1));
 assert.equal(s.boxes[1].itemId,before.boxes[1].itemId);assert.equal(s.boxes[1].stage,'carton-open');
 assert.equal(cmd(s,'leave',2),s);s=decodeSession(encodeSession(s));s=cmd(s,'resume',2);
 s=cmd(s,'bag',2);s=cmd(s,'reveal',2);s=cmd(s,'leave',2);
 assert.equal(s.boxes.length,7);assert.equal(publicView(s).collection[0].catalogId,'puppy');
});
test('multiple owned unopened boxes and duplicates retain independent IDs',()=>{
 let s=newSession(()=>0,()=> 'test-session');
 s=cmd(s,'acquire',1);s=cmd(s,'leave',1,()=>0);s=cmd(s,'acquire',2);
 assert.equal(publicView(s).unopened.length,2);
 s=cmd(s,'skip',2);s=cmd(s,'leave',2,()=>0);s=cmd(s,'resume',1);s=cmd(s,'skip',1);s=cmd(s,'leave',1);
 const items=publicView(s).collection;assert.equal(items.length,2);
 assert.equal(new Set(items.map(x=>x.catalogId)).size,1);assert.equal(new Set(items.map(x=>x.instanceId)).size,2);
 assert.equal(cmd(s,'acquire',1),s);assert.equal(cmd(s,'reveal',2),s);
});
test('failed draw or invalid command cannot mutate committed state',()=>{
 const s=cmd(make(),'acquire',1),before=encodeSession(s);
 assert.throws(()=>cmd(s,'leave',1,()=>10000),/INVALID_TICKET/);assert.equal(encodeSession(s),before);
 assert.throws(()=>transition(s,{type:'skip',boxId:'box:other:1'}),/UNKNOWN_BOX/);
 assert.throws(()=>transition(s,{type:'skip',boxId:boxId(s,3)}),/BOX_NOT_ACQUIRED/);
});
test('invalid/corrupt/imported states fail closed, never reset',()=>{
 const good=make();
 for(const mutate of [s=>s.schema++,s=>s.catalogVersion++,s=>s.slots[0]=s.slots[1],s=>s.slots[0]=null,s=>s.boxes[0].itemId='missing',s=>s.boxes[0].serial=2,s=>s.boxes[0].stage='revealed',s=>s.active=1,s=>s.boxes[0].extra=1,s=>s.revision=-1]){
  const s=copy(good);mutate(s);assert.throws(()=>decodeSession(JSON.stringify(s)));
 }
 assert.throws(()=>decodeSession('{'),/INVALID_SAVE_JSON/);
 assert.deepEqual(decodeSession(encodeSession(good)),good);
});
test('100 cycles: draws only for new boxes and conservation of all revealed instances',()=>{
 let s=make(),draws=0;
 for(let i=0;i<100;i++){const n=s.slots[i%6];s=cmd(s,'acquire',n);s=cmd(s,'skip',n);s=cmd(s,'leave',n,()=>{draws++;return i*97%10000;});s=decodeSession(encodeSession(s));}
 assert.equal(draws,100);assert.equal(s.boxes.length,106);
 const v=publicView(validateSession(s));assert.equal(v.collection.length,100);assert.equal(v.shelf.filter(Boolean).length,6);
 assert.equal(new Set(v.collection.map(t=>t.instanceId)).size,100);assert.equal(v.unopened.length,0);
});
