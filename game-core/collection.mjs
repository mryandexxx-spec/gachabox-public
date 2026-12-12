// I4: deterministic ownership accounting, never a second RNG or a third currency.
import {ECONOMY_B as B} from './economy.mjs';
import {TABLE,itemById,boxId} from './forest-b.mjs';
const ok=(v,c)=>{if(!v)throw Error(c)};
const keys=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
const unique=a=>new Set(a).size===a.length;
const completeKey='forest-secrets-completed-v1';
export function collectorFacts(history){
 const discovered=[...new Set(history.map(i=>i.catalogId))];
 const complete=TABLE.every(r=>discovered.includes(r.id));
 const xp=discovered.length*B.xp.discovery+(complete?B.xp.completion:0);
 const level=B.xp.levels.filter(n=>xp>=n).length;
 return {discovered,progress:{level,xp},rewardClaims:complete?[completeKey]:[],
  achievements:[...(discovered.length?['first-discovery']:[]),...(discovered.length>=2?['two-types']:[]),...(discovered.length>=4?['four-types']:[]),...(complete?[completeKey]:[])],
  eligibility:{extraDecor:level>=2,nextSeries:level>=3,nextMachine:level>=3},
  certificate:complete,completionDecorEntitlement:complete};
}
export function updateCollector(s){
 const f=collectorFacts(s.history);
 if(f.certificate&&!s.rewardClaims.includes(completeKey)){s.wallet.coins+=B.completion.coins;s.wallet.tokens+=B.completion.tokens}
 s.discovered=f.discovered;s.progress=f.progress;s.rewardClaims=f.rewardClaims;
}
function target(slot){ok(Number.isSafeInteger(slot)&&slot>=0&&slot<TABLE.length,'INVALID_TARGET');return TABLE[slot]}
function activeBoxSource(s){
 const n=s.box.active;
 return n!==null&&s.box.boxes[n-1]?.stage==='revealed'?boxId(s.box,n):null;
}
const isActive=(i,source)=>source!==null&&i.provenance.kind==='box'&&i.provenance.boxId===source;
function choose(live,ids){
 ok(Array.isArray(ids)&&ids.length>0&&ids.length<=15&&ids.every(x=>typeof x==='string')&&unique(ids),'INVALID_COPIES');
 const selected=ids.map(id=>{const i=live.get(id);ok(i,'UNOWNED_INSTANCE');return i});
 const totals=new Map(),spent=new Map();
 for(const i of live.values())totals.set(i.catalogId,(totals.get(i.catalogId)||0)+1);
 for(const i of selected)spent.set(i.catalogId,(spent.get(i.catalogId)||0)+1);
 for(const [id,n] of spent)ok(totals.get(id)-n>=1,'LAST_COPY_PROTECTED');
 return selected;
}
function checkCommand(c){
 if(c.type==='sell')ok(keys(c,['type','instanceId','confirmed'])&&typeof c.instanceId==='string'&&c.confirmed===true,'CONFIRM_DISPOSAL');
 else ok(c.type==='exchange'&&keys(c,['type','instanceIds','targetSlot','confirmed'])&&c.confirmed===true,'CONFIRM_DISPOSAL');
 const row=c.type==='exchange'?target(c.targetSlot):null;
 const ids=c.type==='sell'?[c.instanceId]:c.instanceIds;
 if(row)ok(Array.isArray(ids)&&ids.length===B.exchange[row.rarity],'EXCHANGE_COST');
 return {ids,row};
}
export function disposeCopies(s,c,id,grant){
 const {ids,row}=checkCommand(c),live=new Map(s.inventory.map(i=>[i.instanceId,i])),selected=choose(live,ids);
 const placed=new Set(s.layout.placements.map(p=>p.instanceId)),source=activeBoxSource(s);
 for(const i of selected){ok(!placed.has(i.instanceId),'COPY_PLACED');ok(!isActive(i,source),'BOX_VIEW_ACTIVE')}
 const e={id,before:s.history.length,command:structuredClone(c)};
 s.disposals.push(e);
 const spent=new Set(ids);s.inventory=s.inventory.filter(i=>!spent.has(i.instanceId));
 if(row)grant(s,row.id,{kind:'exchange',eventId:id});
 else s.wallet.coins+=B.sale[itemById(selected[0].catalogId).rarity];
}
// Validate a complete replay of the immutable grant order and the explicit
// disposal events. The base core separately verifies physical/box sources,
// instance identities, asset bindings, receipts and the final wallet.
export function replayCollection(s,eq,canonical){
 const h=s.history,live=new Map();let cursor=0,sales=0;
 const receiptMap=new Map(s.receipts.map(r=>[r.id,r]));
 const dispositionIds=new Set(),receiptOrder=[];
 const addOriginals=until=>{
  ok(Number.isSafeInteger(until)&&until>=cursor&&until<=h.length,'DISPOSAL_ORDER');
  while(cursor<until){const i=h[cursor++];ok(i.provenance.kind!=='exchange','ORPHAN_EXCHANGE');live.set(i.instanceId,i)}
 };
 for(const e of s.disposals){
  ok(keys(e,['id','before','command'])&&typeof e.id==='string'&&!dispositionIds.has(e.id),'INVALID_DISPOSAL');
  dispositionIds.add(e.id);receiptOrder.push(e.id);
  const c=e.command;ok(c&&['sell','exchange'].includes(c.type),'INVALID_DISPOSAL');
  const {ids,row}=checkCommand(c),receipt=receiptMap.get(e.id);
  ok(receipt&&receipt.fingerprint===canonical(c),'DISPOSAL_RECEIPT');
  addOriginals(e.before);
  const selected=choose(live,ids);
  for(const id of ids)live.delete(id);
  if(row){
   const output=h[cursor++];ok(output&&output.catalogId===row.id&&output.provenance.kind==='exchange'&&output.provenance.eventId===e.id,'EXCHANGE_OUTPUT');
   live.set(output.instanceId,output);
  }else sales+=B.sale[itemById(selected[0].catalogId).rarity];
 }
 addOriginals(h.length);
 const actualOrder=s.receipts.filter(r=>{const c=JSON.parse(r.fingerprint);return c?.type==='sell'||c?.type==='exchange'}).map(r=>r.id);
 ok(eq(actualOrder,receiptOrder),'DISPOSAL_RECEIPT_ORDER');
 ok(eq([...live.values()],s.inventory),'OWNED_HISTORY_MISMATCH');
 const source=activeBoxSource(s);
 if(source!==null)ok(s.inventory.some(i=>isActive(i,source)),'ACTIVE_BOX_UNOWNED');
 return sales;
}
export function collectionPlayerView(s){
 const f=collectorFacts(s.history),placed=new Set(s.layout.placements.map(p=>p.instanceId)),source=activeBoxSource(s),counts=new Map();
 for(const i of s.inventory)counts.set(i.catalogId,(counts.get(i.catalogId)||0)+1);
 const copies=s.inventory.map(i=>{
  const reason=placed.has(i.instanceId)?'COPY_PLACED':isActive(i,source)?'BOX_VIEW_ACTIVE':counts.get(i.catalogId)<=1?'LAST_COPY_PROTECTED':null;
  return {instanceId:i.instanceId,catalogId:i.catalogId,salePrice:B.sale[itemById(i.catalogId).rarity],eligible:reason===null,reason};
 });
 const targetOptions=TABLE.map((r,slot)=>({slot,name:r.rarity==='secret'&&!f.discovered.includes(r.id)?'Секретная фигурка':r.name,rarity:r.rarity,cost:B.exchange[r.rarity]}));
 // No target catalog/asset ID for an undiscovered secret. Never expose raw
 // grant history, hidden box outcomes or consumed source records.
 const eligibleByType=new Map();
 for(const c of copies)if(c.eligible)eligibleByType.set(c.catalogId,(eligibleByType.get(c.catalogId)||0)+1);
 let available=0;for(const [id,n] of eligibleByType)available+=Math.min(n,counts.get(id)-1);
 return {achievements:f.achievements,eligibility:f.eligibility,certificate:f.certificate,
 completionDecorEntitlement:f.completionDecorEntitlement,copies,targetOptions,available};
}
