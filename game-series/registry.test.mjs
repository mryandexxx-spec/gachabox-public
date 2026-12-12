import test from 'node:test';
import assert from 'node:assert/strict';
import {createSeriesRegistry,seriesRegistry} from './registry.mjs';
import * as F from '../game-core/forest-b.mjs';
import {selectTicket} from '../blind-box/core/catalog.mjs';
const p='game-00000000-0000-4000-8000-000000000001',other='game-00000000-0000-4000-8000-000000000002',forest=F.SERIES_ID;
const mock=(sid,n=1)=>({seriesId:sid,catalogVersion:n,oddsVersion:sid+'-odds-v'+n,name:'Neutral '+sid,boxCost:10,unlockLevel:3,items:[
 {id:sid+'-plain',name:'Plain',rarity:'common',weight:9000,asset:{assetId:sid+'-plain',assetVersion:1,file:'models/'+sid+'/plain.glb',sha256:'a'.repeat(64),bytes:120,triangles:12}},
 {id:sid+'-hidden',name:'Hidden '+sid,rarity:'secret',weight:1000,asset:{assetId:sid+'-hidden',assetVersion:2,file:'models/'+sid+'/hidden.glb',sha256:'b'.repeat(64),bytes:240,triangles:24}}
]});
const reg=()=>createSeriesRegistry([mock('demo-blue'),mock('demo-gold')]);
const stock=(r=seriesRegistry)=>r.adoptForest(F.newSession(()=>9999,()=> 'forest-'+p),p);
const grant=(r,id,n)=>{const a=r.type(id);return {instanceId:'test-'+n,catalogId:id,catalogVersion:a.catalogVersion,assetId:a.asset.assetId,assetVersion:a.asset.assetVersion}};
test('Forest exact table, core and old session/box identities preserved',()=>{
 const r=seriesRegistry,s=stock(r),orig=s[forest].session;
 assert.equal(r.get(forest).core,F.core);assert.deepEqual(r.get(forest).table,F.TABLE);assert.deepEqual(r.get(forest).publicOdds(),F.publicOdds());
 for(let i=0;i<10000;i++)assert.equal(selectTicket(i,r.get(forest).table),F.selectTicket(i));
 const boxId=F.publicView(orig).shelf[0].boxId,c={type:'acquire',boxId};const n=r.transition(s,p,forest,c);
 assert.equal(F.encodeSession(n[forest].session),F.encodeSession(F.transition(orig,c)));
 assert.equal(r.transition(n,p,forest,c),n);assert.equal(r.get(forest).completionKey,'forest-secrets-completed-v1');
 assert.throws(()=>r.validateSessions(s,other),/SERIES_SESSION_PROFILE/);
});
test('independent shelves and immutable outcome/odds binding, no draws on unlock retry',()=>{
 const r=reg(),s=stock(r);let count=0;const draw=()=>{count++;return 9999};
 assert.throws(()=>r.openSeries(s,p,'demo-blue',2,draw),/SERIES_LOCKED/);assert.equal(count,0);
 const b=r.openSeries(s,p,'demo-blue',3,draw),g=r.openSeries(b,p,'demo-gold',3,draw);assert.equal(count,12);assert.equal(r.openSeries(g,p,'demo-blue',3,draw),g);assert.equal(r.openSeries(g,p,'demo-blue',1,draw),g);assert.equal(count,12);
 const bx=r.playerView(g,p,[]).find(x=>x.seriesId==='demo-blue').box.shelf[0].boxId;
 assert.throws(()=>r.transition(g,p,'demo-gold',{type:'acquire',boxId:bx},draw),/UNKNOWN_BOX/);
 let x=r.transition(g,p,'demo-blue',{type:'acquire',boxId:bx},draw);
 for(const type of ['carton','bag','reveal'])x=r.transition(x,p,'demo-blue',{type,boxId:bx},draw);
 assert.equal(count,12);assert.equal(x[forest],g[forest]);assert.equal(x['demo-gold'],g['demo-gold']);
 assert.equal(r.playerView(x,p,[]).find(a=>a.seriesId==='demo-blue').box.active.toy.catalogId,'demo-blue-hidden');
 x=r.transition(x,p,'demo-blue',{type:'leave',boxId:bx},draw);assert.equal(count,13);assert.equal(r.transition(x,p,'demo-blue',{type:'leave',boxId:bx},draw),x);
 const tampered=structuredClone(x);tampered['demo-blue'].oddsVersion='wrong';assert.throws(()=>r.validateSessions(tampered,p),/SERIES_VERSION/);
});
test('locked series and unrevealed outcomes have no item identity or asset in player view',()=>{
 const r=reg(),s=stock(r),b=r.openSeries(s,p,'demo-blue',3,()=>9999),views=r.playerView(b,p,[]);
 const locked=views.find(x=>x.seriesId==='demo-gold');assert.deepEqual(Object.keys(locked).sort(),['name','seriesId','unlockLevel','unlocked']);
 const active=views.find(x=>x.seriesId==='demo-blue').box,raw=JSON.stringify(active);
 assert.ok(!raw.includes('demo-blue-hidden')&&!raw.includes('Hidden demo-blue')&&!raw.includes('itemId')&&!raw.includes('sha256')&&!raw.includes('hidden.glb'));
 assert.equal(active.odds.items[1].weight,1000);assert.throws(()=>r.discoveredAsset('demo-blue-hidden',[]),/UNDISCOVERED_ASSET/);
 const owned=[grant(r,'demo-blue-hidden',1)];assert.equal(r.discoveredAsset('demo-blue-hidden',owned).asset.assetVersion,2);
});
test('completion and XP isolated per series; no duplicate discovery or duplicate completion',()=>{
 const r=reg(),forestIds=F.TABLE.map(x=>x.id),h=forestIds.map((id,i)=>grant(r,id,i));
 const a=r.facts(h);assert.deepEqual(a.completionKeys,['forest-secrets-completed-v1']);assert.equal(a.progress.xp,90);
 const b=[...h,grant(r,'demo-blue-plain',7),grant(r,'demo-blue-hidden',8),grant(r,'demo-blue-plain',9)];
 assert.deepEqual(r.facts(b).completionKeys,['forest-secrets-completed-v1','demo-blue-completed-v1']);assert.equal(r.facts(b).progress.xp,140);
 assert.throws(()=>r.facts([...b,b[0]]),/SERIES_HISTORY_ID/);
 const wrong={...b[6],instanceId:'unique',assetVersion:99};assert.throws(()=>r.facts([...h,wrong]),/SERIES_GRANT_BINDING/);
 assert.throws(()=>r.checkExchange('demo-gold-plain',[b[6]]),/CROSS_SERIES_EXCHANGE/);assert.equal(r.checkExchange('demo-blue-hidden',[b[6]]),true);
});
test('invalid definitions fail closed; source mutation cannot change compiled odds',()=>{
 const a=mock('demo-blue');const r=createSeriesRegistry([a]);a.items[0].weight=1;assert.equal(r.get('demo-blue').table[0].weight,9000);
 assert.throws(()=>createSeriesRegistry([mock('demo-blue'),mock('demo-blue')]),/DUPLICATE_SERIES/);
 const bad=mock('demo-blue');bad.items[1].weight=999;assert.throws(()=>createSeriesRegistry([bad]),/INVALID_ODDS_TOTAL/);
 const bad2=mock('demo-blue');bad2.items[1].asset.file='../secret.glb';assert.throws(()=>createSeriesRegistry([bad2]),/SERIES_ASSET/);
 const bad3=mock('demo-blue');bad3.items[1].id='forest-fox';assert.throws(()=>createSeriesRegistry([bad3]),/SERIES_ITEM_ID/);
 const bad4=mock('demo-blue');bad4.items[1].id=bad4.items[0].id;assert.throws(()=>createSeriesRegistry([bad4]),/SERIES_ITEM_ID/);
});
