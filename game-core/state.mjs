import * as ForestFixture from '../forest-box/core.mjs';
import * as ForestB from './forest-b.mjs';
import {FIXTURE_RULESET,ECONOMY_RULESET,COLLECTION_RULESET,INCOME_RULESET,ACTIVITIES_RULESET,SERIES_RULESET,CLAW_BOX_RULESET,FIXTURE,rulesFor} from './economy.mjs';
import * as legacyCollector from './collection.mjs';
import {seriesRegistry} from '../game-series/registry.mjs';
import {profileFor,eligiblePrizes} from '../game-series/claw-stock.mjs';
export {FIXTURE};
import * as legacyRoom from './room.mjs';
import {claimGift,incomeCredits,incomeView,localDate} from './income.mjs';
import {activityCommand,activityCredits,activityView} from './activities.mjs';
export const SCHEMA=1, RULESET=FIXTURE_RULESET, MAX_SAVE_BYTES=4*1024*1024, MAX_RECORDS=5000;
// One implementation, two immutable versioned rulesets; default exports
// deliberately keep the admitted fixture API and its exact save contract.
function createCore(RULESET,registry=seriesRegistry){
 const cartons=RULESET===CLAW_BOX_RULESET,multi=RULESET===SERIES_RULESET||cartons;
 const {initialRoom,validateRoom,roomTransition,roomView}=multi?legacyRoom.createRoomLogic(registry):legacyRoom;
 const {collectorFacts,updateCollector,disposeCopies,replayCollection,collectionPlayerView}=multi?legacyCollector.createCollectionLogic(registry):legacyCollector;
 const rules=rulesFor(RULESET),playing=RULESET===ACTIVITIES_RULESET||multi,earning=RULESET===INCOME_RULESET||playing,collecting=RULESET===COLLECTION_RULESET||earning,economic=RULESET===ECONOMY_RULESET||collecting,F=economic?ForestB:ForestFixture;
 const SCHEMA=cartons?6:multi?5:playing?4:earning?3:collecting?2:1,saveVersion=SCHEMA;
const fail=code=>{throw Error(code)},ok=(v,c)=>{if(!v)fail(c)};
const keys=(o,k)=>o!==null&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
const int=v=>Number.isSafeInteger(v)&&v>=0;
const arr=v=>Array.isArray(v)&&v.length<=MAX_RECORDS;
const name=v=>typeof v==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(v);
const profile=v=>typeof v==='string'&&/^game-[a-f0-9-]{36}$/.test(v);
const clone=structuredClone;
const canonical=o=>{
 if(Array.isArray(o))return '['+o.map(canonical).join(',')+']';
 if(o!==null&&typeof o==='object')return '{'+Object.keys(o).sort().map(k=>JSON.stringify(k)+':'+canonical(o[k])).join(',')+'}';
 const v=JSON.stringify(o);ok(typeof v==='string'&&!(typeof o==='number'&&!Number.isFinite(o)),'INVALID_VALUE');return v;
};
const eq=(a,b)=>canonical(a)===canonical(b);
const size=s=>new TextEncoder().encode(s).length;
const itemId=(s,n)=>'item:'+s.profileId+':'+n;
const attemptId=(s,n)=>'try:'+s.profileId+':'+n;
const active=s=>s.attempts.find(a=>a.status==='pending');
const asset=id=>multi?registry.type(id).asset:F.assetByCatalogId(id);
const seriesOf=id=>multi?registry.type(id).seriesId:F.SERIES_ID;
const versionOf=id=>multi?registry.type(id).catalogVersion:F.CATALOG_VERSION;
const allSessions=s=>multi?{[F.SERIES_ID]:{catalogVersion:F.CATALOG_VERSION,oddsVersion:rules.oddsVersion,session:s.box},...s.extraSeries}:null;
const boxSets=s=>multi?Object.entries(allSessions(s)).map(([id,rec])=>({id,session:rec.session,core:registry.get(id).core,cost:registry.get(id).definition.boxCost})):[{id:F.SERIES_ID,session:s.box,core:F,cost:rules.boxCost}];
// R3 remains the exact Forest geometry validator until C6C adds multi-series placement.
const roomState=s=>s;
function validateUnlocks(s){
 ok(s.extraSeries&&typeof s.extraSeries==='object'&&!Array.isArray(s.extraSeries)&&!Object.hasOwn(s.extraSeries,F.SERIES_ID)&&arr(s.seriesUnlocks)&&arr(s.unlocks),'SERIES_UNLOCKS');
 registry.validateSessions(allSessions(s),s.profileId);
 ok(boxSets(s).reduce((n,x)=>n+x.session.boxes.length,0)<=MAX_RECORDS,'STATE_LIMIT');
 const ids=new Set(),series=new Set(),order=[],byId=new Map(s.receipts.map(x=>[x.id,x]));
 let last=0;
 for(const e of s.seriesUnlocks){
  ok(keys(e,['id','seriesId','before'])&&name(e.id)&&!ids.has(e.id)&&e.seriesId!==F.SERIES_ID&&!series.has(e.seriesId)&&int(e.before)&&e.before>=last&&e.before<=s.history.length&&Object.hasOwn(s.extraSeries,e.seriesId),'SERIES_UNLOCK');
  const def=registry.get(e.seriesId).definition,level=registry.facts(s.history.slice(0,e.before)).progress.level;
  ok(level>=def.unlockLevel&&byId.get(e.id)?.fingerprint===canonical({type:'series-unlock',seriesId:e.seriesId}),'SERIES_UNLOCK_RECEIPT');
  ok(!s.history.slice(0,e.before).some(i=>seriesOf(i.catalogId)===e.seriesId),'SERIES_GRANT_BEFORE_UNLOCK');
  ids.add(e.id);series.add(e.seriesId);order.push(e.id);last=e.before;
 }
 ok(eq(s.unlocks,[F.SERIES_ID,...series])&&eq(Object.keys(s.extraSeries).sort(),[...series].sort()),'SERIES_UNLOCKS');
 ok(eq(s.receipts.filter(r=>JSON.parse(r.fingerprint).type==='series-unlock').map(r=>r.id),order),'SERIES_UNLOCK_RECEIPT_ORDER');
}
const isCarton=p=>p?.kind==='box';
function validatePrize(p){
 if(cartons&&isCarton(p)){
  ok(keys(p,['bodyId','kind','seriesId','catalogVersion'])&&name(p.bodyId)&&typeof p.seriesId==='string','INVALID_CARTON');
  ok(registry.get(p.seriesId).definition.catalogVersion===p.catalogVersion,'CARTON_BINDING');return p;
 }
 ok(keys(p,['bodyId','catalogId','assetId','assetVersion'])&&name(p.bodyId),'INVALID_PRIZE');
 const a=asset(p.catalogId);
 ok((multi?!!profileFor(p.catalogId,registry):seriesOf(p.catalogId)===F.SERIES_ID&&['owl','mushroom-postman'].includes(a.assetId))&&p.assetId===a.assetId&&p.assetVersion===a.assetVersion,'PRIZE_BINDING');
 return p;
}
function validateStock(stock){
 ok(arr(stock)&&stock.length<=64,'INVALID_STOCK');const ids=new Set();
 for(const p of stock){validatePrize(p);ok(!ids.has(p.bodyId),'DUPLICATE_BODY');ids.add(p.bodyId)}
}
// Start receipts establish which permanent unlocks and discoveries preceded stock.
function validateClawHistory(s){
 const unlocked=new Set([F.SERIES_ID]),firstBox=new Map(),firstCapture=new Map(),exchange=new Map(),starts=[];
 for(const [n,r] of s.receipts.entries()){
  const c=JSON.parse(r.fingerprint);
  if(c.type==='series-unlock')unlocked.add(c.seriesId);
  if(c.type==='box'&&['skip','reveal'].includes(c.action)&&!firstBox.has(c.boxId))firstBox.set(c.boxId,n);
  if(c.type==='capture')for(const p of c.prizes??[]){const k=c.attemptId+':'+p.bodyId;if(!firstCapture.has(k))firstCapture.set(k,n)}
  if(c.type==='exchange')exchange.set(r.id,n);
  if(c.type==='start')starts.push({n,command:c,unlocked:new Set(unlocked)});
 }
 ok(starts.length===s.attempts.length,'CLAW_START_HISTORY');
 const first=new Map();
 for(const i of s.history){const p=i.provenance,at=p.kind==='box'?firstBox.get(p.boxId):p.kind==='claw'?firstCapture.get(p.attemptId+':'+p.bodyId):exchange.get(p.eventId);
  if(at!==undefined)first.set(i.catalogId,Math.min(first.get(i.catalogId)??Infinity,at))}
 for(const [i,a] of s.attempts.entries()){
  const start=starts[i];ok(start.command.generation===a.generation&&eq(start.command.stock,a.stock),'CLAW_START_HISTORY');
  for(const p of a.stock){const seriesId=isCarton(p)?p.seriesId:seriesOf(p.catalogId);
   ok(start.unlocked.has(seriesId),'PRIZE_SERIES_LOCKED');
   if(!isCarton(p)&&registry.get(seriesId).itemById(p.catalogId).rarity==='secret')ok((first.get(p.catalogId)??Infinity)<start.n,'PRIZE_SECRET_HIDDEN');
  }
 }
}
function provenanceKey(p){return p.kind==='box'?'box:'+p.boxId:p.kind==='exchange'?'exchange:'+p.eventId:'claw:'+p.attemptId+':'+p.bodyId}
function expectedSources(s){
 const map=new Map();
 for(const x of boxSets(s))for(const b of x.core.publicView(x.session).collection)map.set('box:'+b.sourceBoxId,b.catalogId);
 for(const a of s.attempts)for(const p of a.captures)if(!isCarton(p))map.set('claw:'+a.id+':'+p.bodyId,p.catalogId);
 return map;
}
// The existing box stages and hidden commitments remain authoritative.
function earnedFacts(s){
 const first=new Map(),paid=new Set(),revealed=new Set(),done=new Set();
 for(const [index,r] of s.receipts.entries()){
  const c=JSON.parse(r.fingerprint);
  if(c.type==='capture')for(const p of c.prizes??[]){const key=c.attemptId+':'+p.bodyId;if(!first.has(key))first.set(key,{id:r.id,index,generation:c.generation,prize:p})}
  if(c.type==='box'){
   if(c.action==='acquire')paid.add(c.boxId);
   if(c.action==='skip'||c.action==='reveal')revealed.add(c.boxId);
   if(c.action==='leave'&&revealed.has(c.boxId))done.add(c.boxId);
  }
 }
 return {first,paid,done};
}
function earnedBoxStage(s,e){
 const x=boxSets(s).find(x=>x.id===e.seriesId);
 ok(x,'EARNED_BOX_SERIES');
 const b=x.session.boxes.find(b=>x.core.boxId(x.session,b.serial)===e.boxId);
 ok(b&&b.serial>6&&b.stage!=='shelf','EARNED_BOX_IDENTITY');
 return {stage:b.stage,active:x.session.active===b.serial};
}
function validateEarnedBoxes(s){
 ok(arr(s.earnedBoxes),'EARNED_BOX_LEDGER');
 const captures=s.attempts.flatMap(a=>a.captures.filter(isCarton).map(p=>({a,p})));
 ok(captures.length===s.earnedBoxes.length,'EARNED_BOX_CONSERVATION');
 const f=earnedFacts(s),ids=new Set();let order=-1;
 for(const [i,e] of s.earnedBoxes.entries()){
  const {a,p}=captures[i],receipt=f.first.get(a.id+':'+p.bodyId);
  ok(keys(e,['attemptId','bodyId','seriesId','boxId','receiptId'])&&e.attemptId===a.id&&e.bodyId===p.bodyId&&e.seriesId===p.seriesId&&typeof e.boxId==='string'&&!ids.has(e.boxId),'EARNED_BOX_BINDING');
  ok(receipt&&receipt.id===e.receiptId&&receipt.generation===a.generation&&eq(receipt.prize,p)&&receipt.index>=order,'EARNED_BOX_RECEIPT');
  ok(!f.paid.has(e.boxId),'EARNED_BOX_PAID_CONFLICT');
  const stage=earnedBoxStage(s,e);ok(!f.done.has(e.boxId)||stage.stage==='revealed','EARNED_BOX_STAGE');
  ids.add(e.boxId);order=receipt.index;
 }
 return ids;
}
function earnedView(s){
 const f=earnedFacts(s);
 return s.earnedBoxes.map(e=>({...clone(e),...earnedBoxStage(s,e),complete:f.done.has(e.boxId)}));
}
function awardCarton(s,a,p,draw,id){
 const series=registry.get(p.seriesId),extra=p.seriesId!==F.SERIES_ID,rec=extra?s.extraSeries[p.seriesId]:null;
 const {session,boxId}=series.core.awardSealed(extra?rec.session:s.box,draw);
 if(extra)s.extraSeries[p.seriesId]={...rec,session};else s.box=session;
 s.earnedBoxes.push({attemptId:a.id,bodyId:p.bodyId,seriesId:p.seriesId,boxId,receiptId:id});
}
function validateState(s){
 ok(keys(s,['schema','ruleset','profileId','revision','wallet','box','inventory','layout','attempts','rewardClaims','unlocks','progress','discovered','receipts',...(economic?['oddsVersion']:[]),...(collecting?['history','disposals']:[]),...(earning?['incomeEvents']:[]),...(playing?['rounds']:[]),...(multi?['extraSeries','seriesUnlocks','displayTheme']:[]),...(cartons?['earnedBoxes']:[])])&&s.schema===SCHEMA&&s.ruleset===RULESET&&profile(s.profileId)&&int(s.revision),'INVALID_STATE');
 if(economic)ok(s.oddsVersion===rules.oddsVersion,'ODDS_VERSION');
 ok(keys(s.wallet,['coins','tokens'])&&int(s.wallet.coins)&&int(s.wallet.tokens),'INVALID_WALLET');
 ok(arr(s.inventory)&&arr(s.attempts)&&arr(s.receipts)&&arr(s.discovered)&&arr(s.rewardClaims),'STATE_LIMIT');
 ok(s.receipts.length<=s.revision,'INVALID_REVISION');
 F.validateSession(s.box);ok(s.box.sessionId==='forest-'+s.profileId&&s.box.boxes.length<=MAX_RECORDS,'BOX_PROFILE');
 if(!multi)ok(eq(s.unlocks,[F.SERIES_ID]),'INVALID_UNLOCKS');
 else {ok(s.extraSeries&&typeof s.extraSeries==='object'&&!Array.isArray(s.extraSeries)&&!Object.hasOwn(s.extraSeries,F.SERIES_ID)&&arr(s.seriesUnlocks),'SERIES_UNLOCKS');registry.validateSessions(allSessions(s),s.profileId)}
 if(earning)ok(arr(s.incomeEvents),'STATE_LIMIT');
 if(playing)ok(arr(s.rounds),'STATE_LIMIT');
 if(collecting){ok(arr(s.history)&&arr(s.disposals),'STATE_LIMIT')}
 else{ok(eq(s.progress,{level:1,xp:0}),'INVALID_FIXTURE_PROGRESS');ok(economic?s.rewardClaims.length===0:s.rewardClaims.length<=1&&s.rewardClaims.every(x=>x==='i1-fixture-credit'),'INVALID_CLAIMS')}
 let pending=0,spent=0;const captured=new Set();
 for(const [n,a] of s.attempts.entries()){
  ok(keys(a,['id','generation','stock','captures','status'])&&a.id===attemptId(s,n+1)&&name(a.generation)&&['pending','finished','abandoned','refunded','interrupted'].includes(a.status),'INVALID_ATTEMPT');
  validateStock(a.stock);validateStock(a.captures);
  if(a.status==='pending'){pending++;ok(n===s.attempts.length-1,'PENDING_ORDER')}
  if(a.status==='refunded')ok(!a.captures.length,'REFUND_WITH_PRIZE');else spent++;
  if(a.status==='interrupted')ok(a.captures.length>0,'INVALID_INTERRUPTION');
  for(const p of a.stock)ok(!captured.has(a.generation+':'+p.bodyId),'STOCK_ALREADY_CAPTURED');
  for(const p of a.captures){ok(a.stock.some(x=>eq(x,p)),'CAPTURE_NOT_IN_STOCK');const k=a.generation+':'+p.bodyId;ok(!captured.has(k),'BODY_ALREADY_CAPTURED');captured.add(k)}
 }
 ok(pending<=1,'MULTIPLE_PENDING');
 if(cartons)ok(arr(s.earnedBoxes),'EARNED_BOX_LEDGER');
 const earnedIds=new Set(cartons?s.earnedBoxes.map(e=>e?.boxId):[]);
 const acquisitionCost=boxSets(s).reduce((sum,x)=>sum+x.session.boxes.filter(b=>b.stage!=='shelf'&&(!cartons||!earnedIds.has(x.core.boxId(x.session,b.serial)))).length*x.cost,0);ok(int(acquisitionCost),'WALLET_CONSERVATION');
 const sources=expectedSources(s),seen=new Set(),discovered=new Set(),history=collecting?s.history:s.inventory;
 let originals=0;
 for(const [n,i] of history.entries()){
  ok(keys(i,['instanceId','catalogId','catalogVersion','assetId','assetVersion','provenance'])&&i.instanceId===itemId(s,n+1)&&i.catalogVersion===versionOf(i.catalogId),'INVALID_INSTANCE');
  const a=asset(i.catalogId),p=i.provenance;
  ok(i.assetId===a.assetId&&i.assetVersion===a.assetVersion,'ASSET_BINDING');
  ok(p&&(p.kind==='box'?keys(p,['kind','boxId']):p.kind==='claw'?keys(p,['kind','attemptId','bodyId']):collecting&&p.kind==='exchange'&&keys(p,['kind','eventId'])&&name(p.eventId)),'INVALID_PROVENANCE');
  const k=provenanceKey(p);ok(!seen.has(k),'INVENTORY_PROVENANCE');seen.add(k);
  if(p.kind!=='exchange'){ok(sources.get(k)===i.catalogId,'INVENTORY_PROVENANCE');originals++}
  discovered.add(i.catalogId);
 }
 ok(sources.size===originals,'INVENTORY_CONSERVATION');
 ok(eq(s.discovered,[...discovered]),'INVALID_DISCOVERY');
 const ids=new Set();
 for(const r of s.receipts){ok(keys(r,['id','fingerprint'])&&name(r.id)&&!ids.has(r.id)&&typeof r.fingerprint==='string'&&r.fingerprint.length<=16384,'INVALID_RECEIPT');ids.add(r.id);let c;try{c=JSON.parse(r.fingerprint)}catch{fail('INVALID_RECEIPT')}ok(c&&typeof c.type==='string'&&canonical(c)===r.fingerprint,'INVALID_RECEIPT')}
 if(cartons)validateEarnedBoxes(s);
 if(multi){validateUnlocks(s);validateClawHistory(s);ok(s.displayTheme==='standard'||s.unlocks.includes(s.displayTheme)&&!!registry.displayFor(s.displayTheme),'DISPLAY_THEME')}
 let creditCoins=0,creditTokens=0;
 if(collecting){
  const f=collectorFacts(history);
  ok(eq(s.progress,f.progress)&&eq(s.rewardClaims,f.rewardClaims),'INVALID_COLLECTOR_PROGRESS');
  creditCoins=replayCollection(s,eq,canonical)+f.rewardClaims.length*rules.completion.coins;
  creditTokens=f.rewardClaims.length*rules.completion.tokens;
 }else if(!economic){creditCoins=s.rewardClaims.length*rules.rewardCoins;creditTokens=s.rewardClaims.length*rules.rewardTokens}
 if(earning){const income=incomeCredits(s,eq,canonical);creditCoins+=income.coins;creditTokens+=income.tokens}
 if(playing){const credits=activityCredits(s);creditCoins+=credits.coins;creditTokens+=credits.tokens}
 ok(s.wallet.coins===rules.coins+creditCoins-acquisitionCost&&s.wallet.tokens===rules.tokens+creditTokens-spent*rules.clawCost,'WALLET_CONSERVATION');
 validateRoom(roomState(s));
 return s;
}
function newGame({profileId='game-'+globalThis.crypto.randomUUID(),draw}={}){
 ok(profile(profileId),'INVALID_PROFILE');
 const s={schema:SCHEMA,ruleset:RULESET,profileId,revision:0,wallet:{coins:rules.coins,tokens:rules.tokens},box:F.newSession(draw,()=> 'forest-'+profileId),inventory:[],layout:null,attempts:[],rewardClaims:[],unlocks:[F.SERIES_ID],progress:{level:1,xp:0},discovered:[],receipts:[]};
 if(economic)s.oddsVersion=rules.oddsVersion;
 if(collecting){s.history=[];s.disposals=[]}
 if(earning)s.incomeEvents=[];
 if(playing)s.rounds=[];
 if(multi){s.extraSeries={};s.seriesUnlocks=[];s.displayTheme='standard'}
 if(cartons)s.earnedBoxes=[];
 s.layout=initialRoom(roomState(s));return validateState(s);
}
function grant(s,catalogId,provenance){
 const a=asset(catalogId),i={instanceId:itemId(s,(collecting?s.history.length:s.inventory.length)+1),catalogId,catalogVersion:versionOf(catalogId),assetId:a.assetId,assetVersion:a.assetVersion,provenance};s.inventory.push(i);if(collecting)s.history.push(clone(i));
 if(!s.discovered.includes(catalogId))s.discovered.push(catalogId);
}
function debit(s,currency,amount){ok(s.wallet[currency]>=amount,'INSUFFICIENT_FUNDS');s.wallet[currency]-=amount}
function boxCommand(s,c,draw){
 ok(keys(c,['type','action','boxId'])||multi&&keys(c,['type','action','boxId','seriesId'])&&typeof c.seriesId==='string','INVALID_COMMAND');
 const id=c.seriesId??F.SERIES_ID;
 const extra=id!==F.SERIES_ID;ok(!extra||multi&&Object.hasOwn(s.extraSeries,id),'SERIES_LOCKED');
 if(cartons){const entries=earnedView(s),entry=entries.find(e=>e.boxId===c.boxId);
  if(entry){ok(entry.seriesId===id&&c.action!=='acquire','EARNED_BOX_NOT_PURCHASE');if(!entry.complete&&c.action!=='leave')ok(entries.find(e=>!e.complete)?.boxId===entry.boxId,'EARNED_BOX_QUEUE')}
 }
 const rec=extra?s.extraSeries[id]:null,core=extra?registry.get(id).core:F,session=extra?rec.session:s.box;
 if(collecting&&c.action==='resume'&&s.history.some(i=>i.provenance.kind==='box'&&i.provenance.boxId===c.boxId))ok(s.inventory.some(i=>i.provenance.kind==='box'&&i.provenance.boxId===c.boxId),'UNOWNED_INSTANCE');
 const next=core.transition(session,{type:c.action,boxId:c.boxId},draw);
 if(next===session)return;
 if(c.action==='acquire')debit(s,'coins',extra?registry.get(id).definition.boxCost:rules.boxCost);
 if(extra)s.extraSeries[id]={...rec,session:next};else s.box=next;
 const existing=new Set((collecting?s.history:s.inventory).filter(i=>i.provenance.kind==='box').map(i=>i.provenance.boxId));
 for(const b of core.publicView(next).collection)if(!existing.has(b.sourceBoxId))grant(s,b.catalogId,{kind:'box',boxId:b.sourceBoxId});
}
function findAttempt(s,c){const a=s.attempts.find(a=>a.id===c.attemptId);ok(a&&a.generation===c.generation,'ATTEMPT_IDENTITY');return a}
function transition(s,c,draw,id,today){
 switch(c.type){
 case 'box':boxCommand(s,c,draw);break;
 case 'series-unlock':{
  ok(multi&&keys(c,['type','seriesId'])&&typeof c.seriesId==='string','INVALID_COMMAND');
  ok(!s.unlocks.includes(c.seriesId),'SERIES_ALREADY_OPEN');
  const next=registry.openSeries(allSessions(s),s.profileId,c.seriesId,s.progress.level,draw);
  s.extraSeries[c.seriesId]=next[c.seriesId];s.unlocks.push(c.seriesId);s.seriesUnlocks.push({id,seriesId:c.seriesId,before:s.history.length});break;
 }
 case 'start':{
  ok(keys(c,['type','generation','stock'])&&name(c.generation),'INVALID_COMMAND');validateStock(c.stock);ok(!active(s),'ATTEMPT_ACTIVE');
  if(multi){const allowed=new Set(eligiblePrizes(registry,s.unlocks,s.discovered));ok(c.stock.every(p=>isCarton(p)?cartons&&s.unlocks.includes(p.seriesId):allowed.has(p.catalogId)),'PRIZE_NOT_AVAILABLE')}
  debit(s,'tokens',rules.clawCost);
  s.attempts.push({id:attemptId(s,s.attempts.length+1),generation:c.generation,stock:clone(c.stock),captures:[],status:'pending'});break;
 }
 case 'capture':{
  ok(keys(c,['type','attemptId','generation','prizes']),'INVALID_COMMAND');validateStock(c.prizes);ok(c.prizes.length>0,'EMPTY_CAPTURE');
  const a=findAttempt(s,c);
  for(const p of c.prizes){
   const old=a.captures.find(x=>x.bodyId===p.bodyId);
   if(old){ok(eq(old,p),'CAPTURE_CONFLICT');continue}
   ok(a.status==='pending'&&a.stock.some(x=>eq(x,p)),'CAPTURE_NOT_ELIGIBLE');
   a.captures.push(clone(p));if(isCarton(p))awardCarton(s,a,p,draw,id);else grant(s,p.catalogId,{kind:'claw',attemptId:a.id,bodyId:p.bodyId});
  }break;
 }
 case 'settle':{
  ok(keys(c,['type','attemptId','generation','mode','confirmed'])&&['finished','interrupted','abandoned','failed-start'].includes(c.mode)&&typeof c.confirmed==='boolean','INVALID_COMMAND');
  const a=findAttempt(s,c);
  const target=c.mode==='finished'?'finished':c.mode==='abandoned'?'abandoned':a.captures.length?'interrupted':'refunded';
  ok(c.mode!=='abandoned'||c.confirmed,'CONFIRM_ABANDON');ok(c.mode!=='failed-start'||!a.captures.length,'FAILED_START_HAS_CAPTURE');
  if(a.status!=='pending'){ok(a.status===target,'ATTEMPT_TERMINAL');break}
  a.status=target;if(target==='refunded')s.wallet.tokens+=rules.clawCost;break;
 }
 case 'room':{
  ok(keys(c,['type','layoutRevision','command'])&&c.layoutRevision===s.layout.revision,'STALE_LAYOUT');
  if(multi&&c.command?.type==='display-theme'){
   ok(keys(c.command,['type','seriesId'])&&(c.command.seriesId==='standard'||s.unlocks.includes(c.command.seriesId)&&!!registry.displayFor(c.command.seriesId)),'DISPLAY_THEME');
   s.displayTheme=c.command.seriesId;
  }else s.layout=roomTransition(roomState(s),c.command);break;
 }
 case 'sell':case 'exchange':{
  ok(collecting,'INVALID_COMMAND');disposeCopies(s,c,id,grant);break;
 }
 case 'daily-gift':case 'reserve-gift':{
  ok(earning,'INVALID_COMMAND');claimGift(s,c,id,today??localDate());break;
 }
 case 'activity-start':case 'activity-flip':case 'activity-hint':case 'activity-sort':case 'activity-cancel':{
  ok(playing,'INVALID_COMMAND');activityCommand(s,c,id);break;
 }
 case 'fixture-credit':
  ok(!economic&&keys(c,['type']),'INVALID_COMMAND');if(!s.rewardClaims.length){s.rewardClaims.push('i1-fixture-credit');s.wallet.coins+=rules.rewardCoins;s.wallet.tokens+=rules.rewardTokens}break;
 default:fail('INVALID_COMMAND');
 }
}
function applyCommand(s,request,{draw,today}={}){
 validateState(s);
 ok(keys(request,['profileId','expectedRevision','id','command'])&&request.profileId===s.profileId&&int(request.expectedRevision)&&name(request.id)&&request.command&&typeof request.command.type==='string','INVALID_REQUEST');
 const fingerprint=canonical(request.command);ok(fingerprint.length<=16384,'COMMAND_LIMIT');
 const old=s.receipts.find(r=>r.id===request.id);
 if(old){ok(old.fingerprint===fingerprint,'REQUEST_CONFLICT');return s}
 ok(request.expectedRevision===s.revision,'STALE_REVISION');
 const next=clone(s);transition(next,request.command,draw,request.id,today);
 if(collecting)updateCollector(next);
 next.revision++;ok(int(next.revision),'REVISION_EXHAUSTED');
 next.receipts.push({id:request.id,fingerprint});
 encodeSave(next);return next;
}
function playerView(s,{today}={}){
 validateState(s);
 const box=F.publicView(s.box);
 const byBox=new Map(s.inventory.filter(i=>i.provenance.kind==='box').map(i=>[i.provenance.boxId,i.instanceId]));
 const toy=t=>({...t,instanceId:byBox.get(t.sourceBoxId)});
 const projectBox=(v,odds)=>({...v,...(odds?{odds}:{}),collection:(collecting?v.collection.filter(t=>byBox.has(t.sourceBoxId)):v.collection).map(toy),active:v.active?.toy?{...v.active,toy:toy(v.active.toy)}:v.active});
 return {schema:SCHEMA,ruleset:RULESET,...(economic?{oddsVersion:rules.oddsVersion}:{}),profileId:s.profileId,revision:s.revision,wallet:clone(s.wallet),
 box:projectBox(box,collecting?F.publicOdds(new Set(s.discovered)):null),inventory:clone(s.inventory),
 ...(multi?{series:registry.playerView(allSessions(s),s.profileId,s.history).map(v=>v.unlocked?{...v,box:projectBox(v.box)}:v)}:{}),
 room:roomView(roomState(s)),unlocks:clone(s.unlocks),progress:clone(s.progress),discovered:clone(s.discovered),
 pending:active(s)?clone(active(s)):null,...(cartons?{earnedBoxes:earnedView(s),earnedQueue:earnedView(s).filter(e=>!e.complete)}:{}),...(collecting?{collector:collectionPlayerView(s)}:{}),...(earning?{income:incomeView(s,today??localDate())}:{}),...(playing?{activities:activityView(s)}:{})};
}
function encodeSave(s){validateState(s);const v=JSON.stringify({format:'gachabox-save',version:saveVersion,state:s});ok(size(v)<=MAX_SAVE_BYTES,'SAVE_LIMIT');return v}
function decodeSave(v){
 ok(typeof v==='string'&&v.length<=MAX_SAVE_BYTES&&size(v)<=MAX_SAVE_BYTES,'INVALID_SAVE_SIZE');
 let envelope;try{envelope=JSON.parse(v)}catch{fail('INVALID_SAVE_JSON')}
 ok(keys(envelope,['format','version','state'])&&envelope.format==='gachabox-save'&&envelope.version===saveVersion,'UNSUPPORTED_SAVE');
 if(economic&&envelope.state?.ruleset!==RULESET)fail('RULESET_MISMATCH');
 return validateState(envelope.state);
}

 return Object.freeze({newGame,validateState,applyCommand,playerView,encodeSave,decodeSave});
}
const fixtureCore=createCore(FIXTURE_RULESET),economyCore=createCore(ECONOMY_RULESET),collectionCore=createCore(COLLECTION_RULESET),incomeCore=createCore(INCOME_RULESET),activitiesCore=createCore(ACTIVITIES_RULESET),seriesCore=createCore(SERIES_RULESET),clawBoxCore=createCore(CLAW_BOX_RULESET);
export function createSeriesGameCore(registry=seriesRegistry){return createCore(SERIES_RULESET,registry)}
export function createClawBoxGameCore(registry=seriesRegistry){return createCore(CLAW_BOX_RULESET,registry)}
export const {newGame,validateState,applyCommand,playerView,encodeSave,decodeSave}=fixtureCore;
export function gameCoreForRuleset(ruleset){
 if(ruleset===FIXTURE_RULESET)return fixtureCore;
 if(ruleset===ECONOMY_RULESET)return economyCore;
 if(ruleset===COLLECTION_RULESET)return collectionCore;
 if(ruleset===INCOME_RULESET)return incomeCore;
 if(ruleset===ACTIVITIES_RULESET)return activitiesCore;
 if(ruleset===SERIES_RULESET)return seriesCore;
 if(ruleset===CLAW_BOX_RULESET)return clawBoxCore;
 throw Error('RULESET_MISMATCH');
}

 // Explicit conversion of a validated B-v1 backup. No source DB access, no
 // migration of I2/lab data, no draw and no modification of caller's bytes.
export function upgradeI3Save(json){
 const old=economyCore.decodeSave(json);
 if(old.attempts.some(a=>a.status==='pending'))throw Error('ATTEMPT_ACTIVE');
 const next={...structuredClone(old),schema:2,ruleset:COLLECTION_RULESET,revision:old.revision+1,history:structuredClone(old.inventory),disposals:[]};
 if(!Number.isSafeInteger(next.revision))throw Error('REVISION_EXHAUSTED');
 legacyCollector.updateCollector(next);
 return collectionCore.encodeSave(next);
}

 // Explicit copy only; the prior profile and all existing grants are intact.
export function upgradeI4Save(json){
 const old=collectionCore.decodeSave(json);
 if(old.attempts.some(a=>a.status==='pending'))throw Error('ATTEMPT_ACTIVE');
 const next={...structuredClone(old),schema:3,ruleset:INCOME_RULESET,revision:old.revision+1,incomeEvents:[]};
 if(!Number.isSafeInteger(next.revision))throw Error('REVISION_EXHAUSTED');
 return incomeCore.encodeSave(next);
}

 // Explicit copy from a compatible B backup only, before beginning v4.
export function upgradeToActivitiesSave(json){
 if(typeof json!=='string'||json.length>MAX_SAVE_BYTES||new TextEncoder().encode(json).length>MAX_SAVE_BYTES)failUpgrade('INVALID_SAVE_SIZE');
 let envelope;try{envelope=JSON.parse(json)}catch{failUpgrade('INVALID_SAVE_JSON')}
 const oldRules=envelope?.state?.ruleset;
 if(oldRules===ECONOMY_RULESET)json=upgradeI3Save(json);
 if(oldRules===ECONOMY_RULESET||oldRules===COLLECTION_RULESET)json=upgradeI4Save(json);
 const old=incomeCore.decodeSave(json);
 if(old.attempts.some(a=>a.status==='pending'))throw Error('ATTEMPT_ACTIVE');
 const next={...structuredClone(old),schema:4,ruleset:ACTIVITIES_RULESET,revision:old.revision+1,rounds:[]};
 if(!Number.isSafeInteger(next.revision))throw Error('REVISION_EXHAUSTED');
 return activitiesCore.encodeSave(next);
}
function failUpgrade(code){throw Error(code)}

// Explicit, lossless compatible backup copy. No new draws, grants or source DB writes.
export function upgradeToSeriesSave(json,core=seriesCore){
 if(typeof json!=='string'||new TextEncoder().encode(json).length>MAX_SAVE_BYTES)throw Error('INVALID_SAVE_SIZE');
 let envelope;try{envelope=JSON.parse(json)}catch{throw Error('INVALID_SAVE_JSON')}
 const old=activitiesCore.decodeSave(envelope?.version===4?json:upgradeToActivitiesSave(json));
 if(old.attempts.some(a=>a.status==='pending'))throw Error('ATTEMPT_ACTIVE');
 const next={...structuredClone(old),schema:5,ruleset:SERIES_RULESET,revision:old.revision+1,extraSeries:{},seriesUnlocks:[],displayTheme:'standard'};
 if(!Number.isSafeInteger(next.revision))throw Error('REVISION_EXHAUSTED');
 return core.encodeSave(next);
}

// Lossless v5 -> v6 migration; no draws, grants, or profile changes.
export function upgradeToClawBoxSave(json,registry=seriesRegistry){
 const old=createSeriesGameCore(registry).decodeSave(json),core=createClawBoxGameCore(registry);
 const next={...structuredClone(old),schema:6,ruleset:CLAW_BOX_RULESET,revision:old.revision+1,earnedBoxes:[]};
 if(!Number.isSafeInteger(next.revision))throw Error('REVISION_EXHAUSTED');
 return core.encodeSave(next);
}
