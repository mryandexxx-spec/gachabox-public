// Shared production foundation for versioned series. Only compiled, separately
// admitted definitions enter this registry. Never construct it from a save or ZIP.
// The existing game store remains the sole authority for coins, grants and receipts.
import {compileTable,selectTicket,randomTicket,WEIGHT_TOTAL} from '../blind-box/core/catalog.mjs';
import {createSessionCore} from '../blind-box/core/session.mjs';
import * as Forest from '../game-core/forest-b.mjs';
import {ECONOMY_B as B} from '../game-core/economy.mjs';
import {SERIES} from '../toy-series/catalog.mjs';
import {extraDefinitions,extraGeometry as compiledGeometry} from './content.mjs';

const ok=(v,c)=>{if(!v)throw Error(c)};
const keys=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
const id=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9-]{0,20}$/.test(x);
const itemId=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(x);
const version=x=>Number.isSafeInteger(x)&&x>=1&&x<=9999;
const pos=x=>Number.isSafeInteger(x)&&x>0;
const text=x=>typeof x==='string'&&x.trim().length>0&&x.length<=200;
const digest=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const profile=x=>typeof x==='string'&&/^game-[a-f0-9-]{36}$/.test(x);
const path=x=>typeof x==='string'&&x.length<=180&&x.split('/').every(p=>/^[a-zA-Z0-9_-][a-zA-Z0-9._-]*$/.test(p)&&p!=='.'&&p!=='..');
const freeze=o=>{if(o&&typeof o==='object'&&!Object.isFrozen(o)){for(const v of Object.values(o))freeze(v);Object.freeze(o)}return o};
const clone=structuredClone;
const FOREST=Forest.SERIES_ID;
function asset(raw){
 ok(keys(raw,['assetId','assetVersion','file','sha256','bytes','triangles'])&&itemId(raw.assetId)&&version(raw.assetVersion)&&path(raw.file)&&raw.file.endsWith('.glb')&&digest(raw.sha256)&&pos(raw.bytes)&&pos(raw.triangles),'SERIES_ASSET');
 return freeze(clone(raw));
}
const forestDefinition=freeze({seriesId:FOREST,catalogVersion:Forest.CATALOG_VERSION,oddsVersion:B.oddsVersion,name:SERIES.name,boxCost:B.boxCost,unlockLevel:1,
 items:Forest.TABLE.map(({id,name,rarity,weight})=>{const a=Forest.assetByCatalogId(id);return {id,name,rarity,weight,asset:{assetId:a.assetId,assetVersion:a.assetVersion,file:a.file,sha256:a.sha256,bytes:a.bytes,triangles:a.triangles}}})});
export function createSeriesRegistry(extra=[],{geometry=[]}={}){
 ok(Array.isArray(extra)&&extra.length<=32,'SERIES_DEFINITIONS');
 const series=new Map(),types=new Map(),oddsVersions=new Set();
 for(const raw of [forestDefinition,...extra]){
  ok(keys(raw,['seriesId','catalogVersion','oddsVersion','name','boxCost','unlockLevel','items'])&&id(raw.seriesId)&&version(raw.catalogVersion)&&text(raw.name)&&itemId(raw.oddsVersion)&&pos(raw.boxCost)&&pos(raw.unlockLevel)&&raw.unlockLevel<=B.xp.levels.length&&Array.isArray(raw.items)&&raw.items.length>0&&raw.items.length<=100,'SERIES_DEFINITION');
  ok(!series.has(raw.seriesId)&&!oddsVersions.has(raw.oddsVersion),'DUPLICATE_SERIES');
  const definition=freeze({...clone(raw),items:raw.items.map(row=>{
   ok(keys(row,['id','name','rarity','weight','asset'])&&itemId(row.id)&&(raw.seriesId===FOREST||row.id.startsWith(raw.seriesId+'-'))&&!types.has(row.id),'SERIES_ITEM_ID');
   const a=asset(row.asset);types.set(row.id,{seriesId:raw.seriesId,catalogVersion:raw.catalogVersion,asset:a});
   return {...row,asset:a};
  })});
  const table=compileTable(definition.items);
  const items=new Map(definition.items.map(x=>[x.id,x]));
  function itemById(key){const i=items.get(key);ok(i,'UNKNOWN_SERIES_ITEM');return i}
  function publicOdds(discovered=new Set()){
   if(definition.seriesId===FOREST)return Forest.publicOdds(discovered);
   return {seriesId:definition.seriesId,catalogVersion:definition.catalogVersion,oddsVersion:definition.oddsVersion,total:WEIGHT_TOTAL,
    items:table.map(row=>row.rarity==='secret'&&!discovered.has(row.id)?{name:'Секретная фигурка',rarity:row.rarity,weight:row.weight}:{id:row.id,name:row.name,rarity:row.rarity,weight:row.weight})};
  }
  const sessionPrefix=raw.seriesId===FOREST?'forest-':'series-'+raw.seriesId+'-'+raw.catalogVersion+'-';
  // Keep the accepted Forest core itself, including its legacy save/session format.
  const core=raw.seriesId===FOREST?Forest.core:createSessionCore({SERIES_ID:definition.seriesId,CATALOG_VERSION:definition.catalogVersion,itemById,selectTicket:t=>selectTicket(t,table),randomTicket,publicOdds,sessionPrefix});
  series.set(raw.seriesId,freeze({definition,table,core,itemById,publicOdds,sessionPrefix,completionKey:raw.seriesId+'-completed-v'+raw.catalogVersion}));
  oddsVersions.add(raw.oddsVersion);
 }
 const geo=new Map();
 ok(Array.isArray(geometry)&&geometry.length<=3200,'SERIES_GEOMETRY');
 const vec=x=>Array.isArray(x)&&x.length===3&&x.every(Number.isFinite);
 for(const g of geometry){
  const t=types.get(g?.catalogId);ok(t&&t.seriesId!==FOREST&&!geo.has(g.catalogId)&&g.catalogVersion===t.catalogVersion,'SERIES_GEOMETRY');
  ok(keys(g,['catalogId','catalogVersion','assetId','assetVersion','sha256','file','sourceBounds','sourcePivot','sourceHeight','height','halfExtentsXZ','heightReserve','preview'])&&g.assetId===t.asset.assetId&&g.assetVersion===t.asset.assetVersion&&g.sha256===t.asset.sha256&&g.file===t.asset.file&&path(g.preview)&&/\.png$/i.test(g.preview),'SERIES_GEOMETRY_BINDING');
  ok(Array.isArray(g.sourceBounds)&&g.sourceBounds.length===2&&g.sourceBounds.every(vec)&&g.sourceBounds[0].every((x,i)=>x<g.sourceBounds[1][i])&&vec(g.sourcePivot)&&Number.isFinite(g.sourceHeight)&&g.sourceHeight>0&&Number.isFinite(g.height)&&g.height>0&&g.height<=.78&&Number.isFinite(g.heightReserve)&&g.heightReserve>=1&&Array.isArray(g.halfExtentsXZ)&&g.halfExtentsXZ.length===2&&g.halfExtentsXZ.every(x=>Number.isFinite(x)&&x>0),'SERIES_GEOMETRY');
  const [lo,hi]=g.sourceBounds,p=g.sourcePivot,h=g.sourceHeight;
  ok(Math.abs(p[1]-lo[1])<=1e-5&&g.heightReserve*h>=hi[1]-lo[1]-1e-6&&g.halfExtentsXZ[0]*h>=Math.max(Math.abs(lo[0]-p[0]),Math.abs(hi[0]-p[0]))-1e-6&&g.halfExtentsXZ[1]*h>=Math.max(Math.abs(lo[2]-p[2]),Math.abs(hi[2]-p[2]))-1e-6,'SERIES_GEOMETRY_ENVELOPE');
  geo.set(g.catalogId,freeze(clone(g)));
 }
 function get(seriesId){const s=series.get(seriesId);ok(s,'UNKNOWN_SERIES');return s}
 const extraGeometry=()=>Object.freeze([...geo.values()]);
 const geometryFor=id=>geo.get(id)??null;
 function type(catalogId){const t=types.get(catalogId);ok(t,'UNKNOWN_SERIES_ITEM');return freeze({...t,catalogId})}
 function sessionId(s,profileId){ok(profile(profileId),'SERIES_PROFILE');const value=s.sessionPrefix+profileId;ok(value.length<=80,'SERIES_SESSION_ID');return value}
 function wrap(s,session){return {catalogVersion:s.definition.catalogVersion,oddsVersion:s.definition.oddsVersion,session}}
 // Only the authoritative state reducer may select unlocked series. This pure
 // adapter never unlocks a series based on an untrusted file or player request.
 function validateSessions(sessions,profileId){
  ok(profile(profileId)&&sessions&&typeof sessions==='object'&&!Array.isArray(sessions)&&Object.hasOwn(sessions,FOREST),'SERIES_SESSIONS');
  for(const [key,record] of Object.entries(sessions)){
   const s=get(key);ok(keys(record,['catalogVersion','oddsVersion','session'])&&record.catalogVersion===s.definition.catalogVersion&&record.oddsVersion===s.definition.oddsVersion,'SERIES_VERSION');
   s.core.validateSession(record.session);ok(record.session.sessionId===sessionId(s,profileId),'SERIES_SESSION_PROFILE');
  }
  return sessions;
 }
 function adoptForest(session,profileId){
  const s=get(FOREST);return validateSessions({[FOREST]:wrap(s,clone(session))},profileId);
 }
 function openSeries(sessions,profileId,seriesId,level,draw=randomTicket){
  validateSessions(sessions,profileId);const s=get(seriesId);
  if(Object.hasOwn(sessions,seriesId))return sessions; // Unlocked series never close again.
  ok(Number.isSafeInteger(level)&&level>=s.definition.unlockLevel&&level<=B.xp.levels.length,'SERIES_LOCKED');
  const session=s.core.newSession(draw,()=>sessionId(s,profileId));
  return validateSessions({...sessions,[seriesId]:wrap(s,session)},profileId);
 }
 function transition(sessions,profileId,seriesId,command,draw=randomTicket){
  validateSessions(sessions,profileId);const s=get(seriesId),record=Object.hasOwn(sessions,seriesId)?sessions[seriesId]:null;ok(record,'SERIES_LOCKED');
  const next=s.core.transition(record.session,command,draw);
  return next===record.session?sessions:validateSessions({...sessions,[seriesId]:wrap(s,next)},profileId);
 }
 function discoveries(history){
  ok(Array.isArray(history),'SERIES_HISTORY');const seen=new Set(),instances=new Set();
  for(const row of history){
   ok(row&&typeof row.instanceId==='string'&&!instances.has(row.instanceId),'SERIES_HISTORY_ID');instances.add(row.instanceId);
   const t=type(row.catalogId);ok(row.catalogVersion===t.catalogVersion&&row.assetId===t.asset.assetId&&row.assetVersion===t.asset.assetVersion,'SERIES_GRANT_BINDING');
   // Older Forest grants do not store seriesId. Any supplied ID must match.
   ok(row.seriesId===undefined||row.seriesId===t.seriesId,'SERIES_GRANT_BINDING');
   seen.add(row.catalogId);
  }
  return seen;
 }
 function facts(history){
  const seen=discoveries(history),completed=[];
  const summaries=[...series.values()].map(s=>{
   const d=s.definition,n=d.items.filter(i=>seen.has(i.id)).length,complete=n===d.items.length;
   if(complete)completed.push(s.completionKey);
   return {seriesId:d.seriesId,unique:n,total:d.items.length,complete};
  });
  const xp=seen.size*B.xp.discovery+completed.length*B.xp.completion;
  return {discovered:[...seen],series:summaries,completionKeys:completed,progress:{xp,level:B.xp.levels.filter(n=>xp>=n).length}};
 }
 function playerView(sessions,profileId,history){
  validateSessions(sessions,profileId);const seen=discoveries(history);
  return [...series.values()].map(s=>{
   const d=s.definition,unlocked=Object.hasOwn(sessions,d.seriesId);
   const result={seriesId:d.seriesId,name:d.name,unlocked,unlockLevel:d.unlockLevel};
   if(unlocked){
    const v=s.core.publicView(sessions[d.seriesId].session);
    // Preserve independent hidden commitments; never return raw session data.
    result.boxCost=d.boxCost;result.box={...v,odds:s.publicOdds(seen)};
   }
   return result;
  });
 }
 function discoveredAsset(catalogId,history){const seen=discoveries(history);ok(seen.has(catalogId),'UNDISCOVERED_ASSET');return type(catalogId)}
 function checkExchange(targetCatalogId,copies){
  ok(Array.isArray(copies)&&copies.length>0,'SERIES_EXCHANGE');const t=type(targetCatalogId);const seen=new Set();
  for(const i of copies){ok(i&&typeof i.instanceId==='string'&&!seen.has(i.instanceId),'SERIES_EXCHANGE');seen.add(i.instanceId);ok(type(i.catalogId).seriesId===t.seriesId,'CROSS_SERIES_EXCHANGE')}
  return true; // Existing reducer still verifies ownership, last copy and cost.
 }
 return Object.freeze({get,type,extraGeometry,geometryFor,validateSessions,adoptForest,openSeries,transition,facts,playerView,discoveredAsset,checkExchange});
}
// Default production definitions contain only the existing Forest catalog.
// Later content releases explicitly supply admitted, balanced definitions.
export const seriesRegistry=createSeriesRegistry(extraDefinitions,{geometry:compiledGeometry});
