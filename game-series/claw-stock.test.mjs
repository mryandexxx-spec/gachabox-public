import test from 'node:test';
import assert from 'node:assert/strict';
import {createSeriesRegistry} from './registry.mjs';
import {PACKED_PROFILES,FIELD,profileFor,eligiblePrizes,layoutFor} from './claw-stock.mjs';
import {createSeriesGameCore,gameCoreForRuleset,upgradeToSeriesSave} from '../game-core/state.mjs';
import {ACTIVITIES_RULESET} from '../game-core/economy.mjs';
import {extraDefinitions,extraGeometry,presentation} from '../game-c7-input/content-pack.mjs';
import {PROFILE,forestDraw} from './fixture.mjs';
const R=createSeriesRegistry(extraDefinitions,{geometry:extraGeometry,presentation}),G=createSeriesGameCore(R),V4=gameCoreForRuleset(ACTIVITIES_RULESET);
let serial=0;
function cmd(s,c,core=G,draw=()=>0){return core.applyCommand(s,{id:'c7-'+(++serial),profileId:s.profileId,expectedRevision:s.revision,command:c},{today:'2026-12-12',draw})}
function buy(s,slot,core=G){const boxId=core.playerView(s).box.shelf[slot].boxId;for(const action of ['acquire','skip','leave'])s=cmd(s,{type:'box',action,boxId},core);return s}
const grant=(id,bodyId='p')=>{const a=R.type(id).asset;return {bodyId,catalogId:id,assetId:a.assetId,assetVersion:a.assetVersion}};
const unlocks=s=>{for(const r of G.playerView(s).series)if(!r.unlocked)s=cmd(s,{type:'series-unlock',seriesId:r.seriesId});return s};
function start(s,stock){return cmd(s,{type:'start',generation:'rig-c7-'+serial,stock})}
function capture(s,prizes){const a=s.attempts.at(-1);return cmd(s,{type:'capture',attemptId:a.id,generation:a.generation,prizes})}
function settle(s){const a=s.attempts.at(-1);return cmd(s,{type:'settle',attemptId:a.id,generation:a.generation,mode:'finished',confirmed:false})}
test('all 25 exact base profiles, 43 physical bodies, no locked or undiscovered secret in initial stock',()=>{
 const s=G.newGame({profileId:PROFILE,draw:forestDraw()}),ids=eligiblePrizes(R,s.unlocks,s.discovered);
 assert.equal(Object.keys(PACKED_PROFILES).length,25);assert.equal(ids.length,5);assert.ok(!ids.includes('forest-moon-deer'));
 for(const id of Object.keys(PACKED_PROFILES))assert.ok(profileFor(id,R),id);
 for(const seed of [1,11,220,329]){const rows=layoutFor(ids,seed);assert.equal(rows.length,FIELD.total);assert.equal(rows.filter(x=>x.catalogId).length,FIELD.minimumPrizes);assert.equal(rows.filter(x=>!x.catalogId).length,13);assert.ok(ids.every(id=>rows.some(x=>x.catalogId===id)));assert.deepEqual(rows,layoutFor(ids,seed));}
 assert.throws(()=>start(s,[grant(extraDefinitions[0].items[0].id)]),/PRIZE_NOT_AVAILABLE/);
 assert.throws(()=>start(s,[grant('forest-moon-deer')]),/PRIZE_NOT_AVAILABLE/);
 assert.throws(()=>start(s,[{bodyId:'filler',catalogId:'filler',assetId:'filler',assetVersion:1}]));
 assert.equal(s.wallet.tokens,10);
});
test('level unlock, physical-source receipts for all series, duplicate protection, v5 roundtrip',()=>{
 let old=V4.newGame({profileId:PROFILE,draw:forestDraw()});for(let i=0;i<4;i++)old=buy(old,i,V4);
 old=cmd(old,{type:'start',generation:'old-rig',stock:[grant('forest-owl')]},V4);let a=old.attempts.at(-1);old=cmd(old,{type:'capture',attemptId:a.id,generation:a.generation,prizes:a.stock},V4);old=cmd(old,{type:'settle',attemptId:a.id,generation:a.generation,mode:'finished',confirmed:false},V4);
 const raw=V4.encodeSave(old);let s=G.decodeSave(upgradeToSeriesSave(raw,G));assert.equal(V4.encodeSave(old),raw);assert.equal(s.progress.level,3);assert.equal(s.attempts.length,1);
 s=unlocks(s);const ids=eligiblePrizes(R,s.unlocks,s.discovered);assert.equal(ids.length,24);assert.equal(layoutFor(ids,3).filter(x=>x.catalogId).length,FIELD.minimumPrizes);
 const stock=extraDefinitions.map((def,i)=>grant(def.items[0].id,'new-'+i)),before=s.wallet.tokens;
 s=start(s,stock);s=capture(s,stock);const inv=s.inventory.length;s=capture(s,stock);assert.equal(s.inventory.length,inv);s=settle(s);assert.equal(s.wallet.tokens,before-1);assert.ok(stock.every(p=>s.inventory.some(i=>i.catalogId===p.catalogId&&i.provenance.kind==='claw')));assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);
 const bad=structuredClone(s),first=bad.attempts[0];first.stock.push(stock[0]);const startReceipt=bad.receipts.find(r=>JSON.parse(r.fingerprint).type==='start');const c=JSON.parse(startReceipt.fingerprint);c.stock=first.stock;const canonical=o=>Array.isArray(o)?'['+o.map(canonical).join(',')+']':o&&typeof o==='object'?'{'+Object.keys(o).sort().map(k=>JSON.stringify(k)+':'+canonical(o[k])).join(',')+'}':JSON.stringify(o);startReceipt.fingerprint=canonical(c);assert.throws(()=>G.validateState(bad),/PRIZE_SERIES_LOCKED/);
 // A secret becomes a normal physical prize only after first legitimate discovery.
 s=cmd(s,{type:'daily-gift'});s=buy(s,5);assert.ok(s.discovered.includes('forest-moon-deer'));assert.equal(eligiblePrizes(R,s.unlocks,s.discovered).length,25);s=start(s,[grant('forest-moon-deer')]);s=settle(s);assert.deepEqual(G.decodeSave(G.encodeSave(s)),s);
});
