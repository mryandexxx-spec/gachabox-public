import * as ForestFixture from '../forest-box/core.mjs';
import * as ForestB from './forest-b.mjs';
import {FIXTURE_RULESET,ECONOMY_RULESET,FIXTURE,rulesFor} from './economy.mjs';
export {FIXTURE};
import {initialRoom,validateRoom,roomTransition,roomView} from './room.mjs';
export const SCHEMA=1, RULESET=FIXTURE_RULESET, MAX_SAVE_BYTES=4*1024*1024, MAX_RECORDS=5000;
// One implementation, two immutable versioned rulesets; default exports
// deliberately keep the admitted fixture API and its exact save contract.
function createCore(RULESET){
 const rules=rulesFor(RULESET),economic=RULESET===ECONOMY_RULESET,F=economic?ForestB:ForestFixture;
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
const asset=id=>F.assetByCatalogId(id);
function validatePrize(p){
 ok(keys(p,['bodyId','catalogId','assetId','assetVersion'])&&name(p.bodyId),'INVALID_PRIZE');
 const a=asset(p.catalogId);
 ok(['owl','mushroom-postman'].includes(a.assetId)&&p.assetId===a.assetId&&p.assetVersion===a.assetVersion,'PRIZE_BINDING');
 return p;
}
function validateStock(stock){
 ok(arr(stock)&&stock.length<=64,'INVALID_STOCK');const ids=new Set();
 for(const p of stock){validatePrize(p);ok(!ids.has(p.bodyId),'DUPLICATE_BODY');ids.add(p.bodyId)}
}
function provenanceKey(p){return p.kind==='box'?'box:'+p.boxId:'claw:'+p.attemptId+':'+p.bodyId}
function expectedSources(s){
 const map=new Map();
 for(const b of F.publicView(s.box).collection)map.set('box:'+b.sourceBoxId,b.catalogId);
 for(const a of s.attempts)for(const p of a.captures)map.set('claw:'+a.id+':'+p.bodyId,p.catalogId);
 return map;
}
function validateState(s){
 ok(keys(s,['schema','ruleset','profileId','revision','wallet','box','inventory','layout','attempts','rewardClaims','unlocks','progress','discovered','receipts',...(economic?['oddsVersion']:[])])&&s.schema===SCHEMA&&s.ruleset===RULESET&&profile(s.profileId)&&int(s.revision),'INVALID_STATE');
 if(economic)ok(s.oddsVersion===rules.oddsVersion,'ODDS_VERSION');
 ok(keys(s.wallet,['coins','tokens'])&&int(s.wallet.coins)&&int(s.wallet.tokens),'INVALID_WALLET');
 ok(arr(s.inventory)&&arr(s.attempts)&&arr(s.receipts)&&arr(s.discovered)&&arr(s.rewardClaims),'STATE_LIMIT');
 ok(s.receipts.length<=s.revision,'INVALID_REVISION');
 F.validateSession(s.box);ok(s.box.sessionId==='forest-'+s.profileId&&s.box.boxes.length<=MAX_RECORDS,'BOX_PROFILE');
 ok(eq(s.unlocks,[F.SERIES_ID])&&eq(s.progress,{level:1,xp:0}),'INVALID_FIXTURE_PROGRESS');
 ok(economic?s.rewardClaims.length===0:s.rewardClaims.length<=1&&s.rewardClaims.every(x=>x==='i1-fixture-credit'),'INVALID_CLAIMS');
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
 const acquired=s.box.boxes.filter(b=>b.stage!=='shelf').length;
 const credit=s.rewardClaims.length,creditCoins=economic?0:rules.rewardCoins,creditTokens=economic?0:rules.rewardTokens;
 ok(s.wallet.coins===rules.coins+credit*creditCoins-acquired*rules.boxCost&&s.wallet.tokens===rules.tokens+credit*creditTokens-spent*rules.clawCost,'WALLET_CONSERVATION');
 const sources=expectedSources(s),seen=new Set(),discovered=new Set();
 ok(sources.size===s.inventory.length,'INVENTORY_CONSERVATION');
 for(const [n,i] of s.inventory.entries()){
  ok(keys(i,['instanceId','catalogId','catalogVersion','assetId','assetVersion','provenance'])&&i.instanceId===itemId(s,n+1)&&i.catalogVersion===F.CATALOG_VERSION,'INVALID_INSTANCE');
  const a=asset(i.catalogId),p=i.provenance;
  ok(i.assetId===a.assetId&&i.assetVersion===a.assetVersion,'ASSET_BINDING');
  ok(p&&(p.kind==='box'?keys(p,['kind','boxId']):p.kind==='claw'&&keys(p,['kind','attemptId','bodyId'])),'INVALID_PROVENANCE');
  const k=provenanceKey(p);ok(!seen.has(k)&&sources.get(k)===i.catalogId,'INVENTORY_PROVENANCE');seen.add(k);discovered.add(i.catalogId);
 }
 ok(eq(s.discovered,[...discovered]),'INVALID_DISCOVERY');
 validateRoom(s);
 const ids=new Set();
 for(const r of s.receipts){ok(keys(r,['id','fingerprint'])&&name(r.id)&&!ids.has(r.id)&&typeof r.fingerprint==='string'&&r.fingerprint.length<=16384,'INVALID_RECEIPT');ids.add(r.id);let c;try{c=JSON.parse(r.fingerprint)}catch{fail('INVALID_RECEIPT')}ok(c&&typeof c.type==='string'&&canonical(c)===r.fingerprint,'INVALID_RECEIPT')}
 return s;
}
function newGame({profileId='game-'+globalThis.crypto.randomUUID(),draw}={}){
 ok(profile(profileId),'INVALID_PROFILE');
 const s={schema:SCHEMA,ruleset:RULESET,profileId,revision:0,wallet:{coins:rules.coins,tokens:rules.tokens},box:F.newSession(draw,()=> 'forest-'+profileId),inventory:[],layout:null,attempts:[],rewardClaims:[],unlocks:[F.SERIES_ID],progress:{level:1,xp:0},discovered:[],receipts:[]};
 if(economic)s.oddsVersion=rules.oddsVersion;
 s.layout=initialRoom(s);return validateState(s);
}
function grant(s,catalogId,provenance){
 const a=asset(catalogId);s.inventory.push({instanceId:itemId(s,s.inventory.length+1),catalogId,catalogVersion:F.CATALOG_VERSION,assetId:a.assetId,assetVersion:a.assetVersion,provenance});
 if(!s.discovered.includes(catalogId))s.discovered.push(catalogId);
}
function debit(s,currency,amount){ok(s.wallet[currency]>=amount,'INSUFFICIENT_FUNDS');s.wallet[currency]-=amount}
function boxCommand(s,c,draw){
 ok(keys(c,['type','action','boxId']),'INVALID_COMMAND');
 const next=F.transition(s.box,{type:c.action,boxId:c.boxId},draw);
 if(next===s.box)return;
 if(c.action==='acquire')debit(s,'coins',rules.boxCost);
 s.box=next;
 const existing=new Set(s.inventory.filter(i=>i.provenance.kind==='box').map(i=>i.provenance.boxId));
 for(const b of F.publicView(next).collection)if(!existing.has(b.sourceBoxId))grant(s,b.catalogId,{kind:'box',boxId:b.sourceBoxId});
}
function findAttempt(s,c){const a=s.attempts.find(a=>a.id===c.attemptId);ok(a&&a.generation===c.generation,'ATTEMPT_IDENTITY');return a}
function transition(s,c,draw){
 switch(c.type){
 case 'box':boxCommand(s,c,draw);break;
 case 'start':{
  ok(keys(c,['type','generation','stock'])&&name(c.generation),'INVALID_COMMAND');validateStock(c.stock);ok(!active(s),'ATTEMPT_ACTIVE');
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
   a.captures.push(clone(p));grant(s,p.catalogId,{kind:'claw',attemptId:a.id,bodyId:p.bodyId});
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
  s.layout=roomTransition(s,c.command);break;
 }
 case 'fixture-credit':
  ok(!economic&&keys(c,['type']),'INVALID_COMMAND');if(!s.rewardClaims.length){s.rewardClaims.push('i1-fixture-credit');s.wallet.coins+=rules.rewardCoins;s.wallet.tokens+=rules.rewardTokens}break;
 default:fail('INVALID_COMMAND');
 }
}
function applyCommand(s,request,{draw}={}){
 validateState(s);
 ok(keys(request,['profileId','expectedRevision','id','command'])&&request.profileId===s.profileId&&int(request.expectedRevision)&&name(request.id)&&request.command&&typeof request.command.type==='string','INVALID_REQUEST');
 const fingerprint=canonical(request.command);ok(fingerprint.length<=16384,'COMMAND_LIMIT');
 const old=s.receipts.find(r=>r.id===request.id);
 if(old){ok(old.fingerprint===fingerprint,'REQUEST_CONFLICT');return s}
 ok(request.expectedRevision===s.revision,'STALE_REVISION');
 const next=clone(s);transition(next,request.command,draw);
 next.revision++;ok(int(next.revision),'REVISION_EXHAUSTED');
 next.receipts.push({id:request.id,fingerprint});
 encodeSave(next);return next;
}
function playerView(s){
 validateState(s);
 const box=F.publicView(s.box);
 const byBox=new Map(s.inventory.filter(i=>i.provenance.kind==='box').map(i=>[i.provenance.boxId,i.instanceId]));
 const toy=t=>({...t,instanceId:byBox.get(t.sourceBoxId)});
 return {schema:SCHEMA,ruleset:RULESET,...(economic?{oddsVersion:rules.oddsVersion}:{}),profileId:s.profileId,revision:s.revision,wallet:clone(s.wallet),
 box:{...box,collection:box.collection.map(toy),active:box.active?.toy?{...box.active,toy:toy(box.active.toy)}:box.active},inventory:clone(s.inventory),
 room:roomView(s),unlocks:clone(s.unlocks),progress:clone(s.progress),discovered:clone(s.discovered),
 pending:active(s)?clone(active(s)):null};
}
function encodeSave(s){validateState(s);const v=JSON.stringify({format:'gachabox-save',version:1,state:s});ok(size(v)<=MAX_SAVE_BYTES,'SAVE_LIMIT');return v}
function decodeSave(v){
 ok(typeof v==='string'&&v.length<=MAX_SAVE_BYTES&&size(v)<=MAX_SAVE_BYTES,'INVALID_SAVE_SIZE');
 let envelope;try{envelope=JSON.parse(v)}catch{fail('INVALID_SAVE_JSON')}
 ok(keys(envelope,['format','version','state'])&&envelope.format==='gachabox-save'&&envelope.version===1,'UNSUPPORTED_SAVE');
 if(economic&&envelope.state?.ruleset!==RULESET)fail('RULESET_MISMATCH');
 return validateState(envelope.state);
}

 return Object.freeze({newGame,validateState,applyCommand,playerView,encodeSave,decodeSave});
}
const fixtureCore=createCore(FIXTURE_RULESET),economyCore=createCore(ECONOMY_RULESET);
export const {newGame,validateState,applyCommand,playerView,encodeSave,decodeSave}=fixtureCore;
export function gameCoreForRuleset(ruleset){
 if(ruleset===FIXTURE_RULESET)return fixtureCore;
 if(ruleset===ECONOMY_RULESET)return economyCore;
 throw Error('RULESET_MISMATCH');
}
