import test from 'node:test';
import assert from 'node:assert/strict';
import * as legacy from '../blind-box/core/session.mjs';
import {DB_NAME as OLD_DB} from '../blind-box/core/store.mjs';
import {TABLE,DB_NAME,assetByCatalogId,newSession,publicView,transition,boxId,encodeSession,decodeSession,selectTicket,publicOdds} from './core.mjs';
const tickets=[0,2000,4000,6000,8500,9500];
const make=()=>{let i=0;return newSession(()=>tickets[i++],()=> 'forest-test-session');};
const cmd=(s,type,n,draw=()=>0)=>transition(s,{type,boxId:boxId(s,n)},draw);
test('fixture exact 10k integer tickets and no history-dependent weights',()=>{
 const counts=new Map();for(let i=0;i<10000;i++){const id=selectTicket(i);counts.set(id,(counts.get(id)||0)+1);}
 assert.deepEqual(TABLE.map(x=>[x.id,counts.get(x.id)]),TABLE.map(x=>[x.id,x.weight]));assert.equal(TABLE.length,6);assert.equal(publicOdds().fixture,true);
 assert.equal(publicOdds().items.at(-1).id,undefined);assert.equal(publicOdds().items.at(-1).name,'Секретная фигурка');
});
test('exact art versions and stable catalog ids are independent from saves',()=>{
 assert.deepEqual(TABLE.map(x=>[x.id,assetByCatalogId(x.id).assetVersion]),[['forest-fox',1],['forest-owl',2],['forest-mushroom-postman',2],['forest-firefly',1],['forest-acorn-turtle',2],['forest-moon-deer',2]]);
 assert.throws(()=>assetByCatalogId('bear'),/UNKNOWN_CATALOG_ASSET/);assert.notEqual(DB_NAME,OLD_DB);
 const s=make();assert.ok(s.boxes.every(b=>!Object.hasOwn(b,'assetVersion')));assert.ok(publicView(s).shelf.every(b=>!Object.hasOwn(b,'toy')&&!Object.hasOwn(b,'itemId')));
 assert.throws(()=>legacy.decodeSession(encodeSession(s)),/INVALID_SAVE/);assert.throws(()=>decodeSession(legacy.encodeSession(legacy.newSession(()=>0,()=> 'test-session'))),/INVALID_SAVE/);
 assert.throws(()=>newSession(()=>0,()=> 'test-session'),/INVALID_SESSION_ID/);
});
test('six precommitted outcomes survive reload, interrupt, retry, restock, no reveal RNG',()=>{
 let s=make(),draws=0;const originals=s.boxes.map(b=>b.itemId);
 for(let n=1;n<=6;n++){s=cmd(s,'acquire',n,()=>{throw Error('draw on acquisition')});s=cmd(s,'carton',n,()=>{throw Error('draw on carton')});s=decodeSession(encodeSession(s));
  if(n%2===0){s=cmd(s,'leave',n,()=>{draws++;return 0});s=cmd(s,'resume',n);}
  s=cmd(s,'bag',n,()=>{throw Error('draw on bag')});s=cmd(s,'reveal',n,()=>{throw Error('draw on reveal')});assert.equal(cmd(s,'skip',n),s);
  s=cmd(s,'leave',n,()=>{draws++;return 0});s=decodeSession(encodeSession(s));
 }
 const v=publicView(s);assert.equal(draws,6);assert.deepEqual(v.collection.map(x=>x.catalogId),originals);assert.equal(new Set(v.collection.map(x=>x.instanceId)).size,6);assert.equal(v.odds.items.at(-1).id,'forest-moon-deer');assert.ok(v.shelf.every(Boolean));
});
test('reveal and skip equivalent, asset identity cannot rewrite owned instance',()=>{
 const s=cmd(make(),'acquire',1),full=cmd(cmd(cmd(s,'carton',1),'bag',1),'reveal',1),fast=cmd(s,'skip',1);
 assert.deepEqual(publicView(full).collection,publicView(fast).collection);
 const saved=encodeSession(fast);assert.equal(encodeSession(decodeSession(saved)),saved);
 const invalid=JSON.parse(saved);invalid.boxes[0].itemId='bear';assert.throws(()=>decodeSession(JSON.stringify(invalid)),/UNKNOWN_CATALOG_ITEM/);
});
