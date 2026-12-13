import * as legacyCatalog from './catalog.mjs';
export const SLOT_COUNT=6, SCHEMA_VERSION=1;
// One state machine, isolated series identity and immutable catalog supplied by the caller.
export function createSessionCore({SERIES_ID,CATALOG_VERSION,itemById,selectTicket,randomTicket,publicOdds,sessionPrefix=''}){
const phases=['shelf','sealed','carton-open','bag-open','revealed'];
const fail=code=>{throw Error(code);};
const ownKeys=(o,keys)=>o!==null&&typeof o==='object'&&!Array.isArray(o)&&
 Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const sessionIdOk=s=>typeof s==='string'&&/^[a-zA-Z0-9-]{8,80}$/.test(s)&&s.startsWith(sessionPrefix);
const int=(v,lo,hi)=>Number.isSafeInteger(v)&&v>=lo&&v<=hi;
const copy=s=>structuredClone(s);
const boxId=(s,n)=>'box:'+s.sessionId+':'+n;
const toyId=(s,n)=>'toy:'+s.sessionId+':'+n;
function generate(s,slot,draw){
 const serial=s.boxes.length+1;
 if(!Number.isSafeInteger(serial))fail('SERIAL_EXHAUSTED');
 const itemId=selectTicket(draw());
 s.boxes.push({serial,slot,itemId,stage:'shelf'});
 s.slots[slot]=serial;
}
function newSession(draw=randomTicket,id=()=>sessionPrefix+globalThis.crypto.randomUUID()){
 const s={schema:SCHEMA_VERSION,seriesId:SERIES_ID,catalogVersion:CATALOG_VERSION,
  sessionId:id(),revision:0,slots:Array(SLOT_COUNT).fill(null),boxes:[],active:null};
 if(!sessionIdOk(s.sessionId))fail('INVALID_SESSION_ID');
 for(let i=0;i<SLOT_COUNT;i++)generate(s,i,draw);
 return validateSession(s);
}
function validateSession(s){
 if(!ownKeys(s,['schema','seriesId','catalogVersion','sessionId','revision','slots','boxes','active'])||
    s.schema!==SCHEMA_VERSION||s.seriesId!==SERIES_ID||s.catalogVersion!==CATALOG_VERSION||
    !sessionIdOk(s.sessionId)||!int(s.revision,0,Number.MAX_SAFE_INTEGER)||
    !Array.isArray(s.slots)||s.slots.length!==SLOT_COUNT||
    !Array.isArray(s.boxes)||s.boxes.length<SLOT_COUNT)fail('INVALID_SAVE');
 const used=new Set();let vacancies=0;
 for(let i=0;i<s.boxes.length;i++){
  const b=s.boxes[i];if(!ownKeys(b,['serial','slot','itemId','stage'])||b.serial!==i+1||
    !int(b.slot,0,SLOT_COUNT-1)||!phases.includes(b.stage))fail('INVALID_BOX');
  itemById(b.itemId);
 }
 for(let i=0;i<SLOT_COUNT;i++){
  const n=s.slots[i];
  if(n===null){vacancies++;continue;}
  if(!int(n,1,s.boxes.length)||used.has(n))fail('INVALID_SLOT');
  const b=s.boxes[n-1];if(b.stage!=='shelf'||b.slot!==i)fail('INVALID_SLOT');
  used.add(n);
 }
 for(const b of s.boxes)if((b.stage==='shelf')!==used.has(b.serial))fail('ORPHAN_SHELF_BOX');
 if(s.active!==null&&(!int(s.active,1,s.boxes.length)||s.boxes[s.active-1].stage==='shelf'))fail('INVALID_ACTIVE');
 if(vacancies>1||(vacancies===1&&(s.active===null||s.slots[s.boxes[s.active-1].slot]!==null)))fail('INVALID_VACANCY');
 return s;
}
function serialFor(s,id){
 if(typeof id!=='string')fail('UNKNOWN_BOX');
 const prefix='box:'+s.sessionId+':';
 if(!id.startsWith(prefix))fail('UNKNOWN_BOX');
 const n=Number(id.slice(prefix.length));
 if(!int(n,1,s.boxes.length)||id!==boxId(s,n))fail('UNKNOWN_BOX');
 return n;
}
// Authority-only acquisition of a physically won carton, without consuming a shelf slot.
function awardSealed(s,draw=randomTicket){
 validateSession(s);const next=copy(s),serial=next.boxes.length+1;
 if(!Number.isSafeInteger(serial)||!Number.isSafeInteger(s.revision+1))fail('SERIAL_EXHAUSTED');
 next.boxes.push({serial,slot:0,itemId:selectTicket(draw()),stage:'sealed'});next.revision++;
 return {session:validateSession(next),boxId:boxId(next,serial)};
}
// All transitions return a new validated state, or the exact old state for an idempotent retry.
// Only initial stock and vacant-slot restock call draw().
function transition(s,command,draw=randomTicket){
 validateSession(s);
 if(!command||typeof command.type!=='string')fail('INVALID_COMMAND');
 const n=serialFor(s,command.boxId),b=s.boxes[n-1],stage=phases.indexOf(b.stage);
 let next;
 const edit=()=>next??=copy(s);
 const active=()=>{if(s.active!==n)fail('BOX_NOT_ACTIVE');};
 switch(command.type){
  case 'acquire':
   if(stage!==0)return s;
   if(s.active!==null)fail('ACTIVE_BOX');
   edit().boxes[n-1].stage='sealed';next.slots[b.slot]=null;next.active=n;
   break;
  case 'resume':
   if(stage===0)fail('BOX_NOT_ACQUIRED');
   if(s.active===n)return s;
   if(s.active!==null)fail('ACTIVE_BOX');
   edit().active=n;break;
  case 'carton':
  case 'bag':
  case 'reveal':
  case 'skip': {
   if(stage===0)fail('BOX_NOT_ACQUIRED');
   const target={carton:2,bag:3,reveal:4,skip:4}[command.type];
   if(stage>=target)return s;
   active();
   if(command.type!=='skip'&&stage!==target-1)fail('INVALID_PHASE');
   edit().boxes[n-1].stage=phases[target];break;
  }
  case 'leave':
   if(stage===0)fail('BOX_NOT_ACQUIRED');
   if(s.active!==n)return s;
   edit().active=null;
   // Completing/leaving the inspection returns to a full shelf; an interrupted box remains owned.
   if(next.slots[b.slot]===null)generate(next,b.slot,draw);
   break;
  default: fail('INVALID_COMMAND');
 }
 if(!Number.isSafeInteger(s.revision+1))fail('REVISION_EXHAUSTED');
 next.revision=s.revision+1;
 return validateSession(next);
}
function owned(s,b){
 const item=itemById(b.itemId);
 return {instanceId:toyId(s,b.serial),sourceBoxId:boxId(s,b.serial),catalogId:item.id,
  catalogVersion:s.catalogVersion,seriesId:s.seriesId,name:item.name,rarity:item.rarity};
}
function visibleBox(s,b){
 const v={boxId:boxId(s,b.serial),slot:b.slot,stage:b.stage,seriesId:s.seriesId,catalogVersion:s.catalogVersion};
 if(b.stage==='revealed')v.toy=owned(s,b);
 return v;
}
// Deliberate UI projection: no unrevealed outcome, asset name, rarity or secret id.
function publicView(s){
 validateSession(s);
 const collection=s.boxes.filter(b=>b.stage==='revealed').map(b=>owned(s,b));
 return {schema:s.schema,sessionId:s.sessionId,revision:s.revision,
  shelf:s.slots.map(n=>n===null?null:visibleBox(s,s.boxes[n-1])),
  unopened:s.boxes.filter(b=>b.stage!=='shelf'&&b.stage!=='revealed').map(b=>visibleBox(s,b)),
  active:s.active===null?null:visibleBox(s,s.boxes[s.active-1]),
  collection,odds:publicOdds(new Set(collection.map(t=>t.catalogId)))};
}
function encodeSession(s){return JSON.stringify(validateSession(s));}
function decodeSession(json){
 if(typeof json!=='string')fail('INVALID_SAVE');
 let s;try{s=JSON.parse(json);}catch{fail('INVALID_SAVE_JSON');}
 return validateSession(s);
}

 return Object.freeze({boxId,newSession,validateSession,transition,publicView,encodeSession,decodeSession,awardSealed});
}
export const {boxId,newSession,validateSession,transition,publicView,encodeSession,decodeSession}=createSessionCore(legacyCatalog);
