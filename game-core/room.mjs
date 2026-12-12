// R3's geometry contract historically required box-shaped IDs. The mapping below
// exists only at the geometry boundary; neither persistent nor public game IDs
// are aliases. No lab file or storage namespace is modified.
import * as LegacyR3 from '../room-r3/core/placement.mjs';
import {createMixedPlacement} from '../game-series/placement.mjs';
import {GEOMETRY} from '../room/core/placement.mjs';
import {albumView as labAlbum} from '../room/core/album.mjs';
import {SERIES_ID,CATALOG_VERSION} from '../forest-box/core.mjs';
const clone=structuredClone;
export function createRoomLogic(registry=null){
const R3=registry?createMixedPlacement(registry).third:LegacyR3;
const isForest=id=>GEOMETRY.items.some(x=>x.catalogId===id);
const canPlace=id=>isForest(id)||!!registry?.geometryFor(id);
const roomInventory=s=>registry&&Array.isArray(s.rewardClaims)?[...s.inventory,...registry.completionDecor(s.rewardClaims,s.profileId)]:s.inventory;
function bridge(s){
 const source={sessionId:'forest-geometry-'+s.profileId,seriesId:SERIES_ID,catalogVersion:CATALOG_VERSION,revision:s.revision};
 const ids=new Map(),reverse=new Map();
 const items=roomInventory(s).filter(i=>!registry||canPlace(i.catalogId)).map((i,n)=>{
  const alias='toy:'+source.sessionId+':'+(n+1);
  ids.set(i.instanceId,alias);reverse.set(alias,i.instanceId);
  return {instanceId:alias,catalogId:i.catalogId,catalogVersion:i.catalogVersion};
 });
 const map=(m,id)=>{if(!m.has(id))throw Error('UNOWNED_INSTANCE');return m.get(id)};
 const identity={sessionId:s.profileId,seriesId:SERIES_ID,catalogVersion:CATALOG_VERSION};
 const internal={sessionId:source.sessionId,seriesId:SERIES_ID,catalogVersion:CATALOG_VERSION};
 const project=l=>{
  if(!l||!l.source||Object.keys(l.source).length!==3||Object.entries(identity).some(([k,v])=>l.source[k]!==v))throw Error('SOURCE_CHANGED');
  return {...clone(l),source:internal,placements:l.placements.map(p=>({...p,instanceId:map(ids,p.instanceId)}))};
 };
 const unproject=l=>({...clone(l),source:identity,placements:l.placements.map(p=>({...p,instanceId:map(reverse,p.instanceId)}))});
 return {owned:{source,items},project,unproject,ids,reverse,map,identity};
}
function initialRoom(s){const b=bridge(s);return b.unproject(R3.readLayout(undefined,b.owned))}
function validateRoom(s){const b=bridge(s);R3.validateLayout(b.project(s.layout),b.owned);return s.layout}
function roomTransition(s,command){
 const b=bridge(s),l=b.project(s.layout);
 const c=Object.hasOwn(command,'instanceId')?{...command,instanceId:b.map(b.ids,command.instanceId)}:command;
 const next=R3.transition(l,b.owned,c);
 return next===l?s.layout:b.unproject(next);
}
function roomView(s){
 const b=bridge(s);
 const owned={source:{...b.identity,revision:s.revision},items:b.owned.items.map(i=>({...i,instanceId:b.map(b.reverse,i.instanceId)}))};
 // Keep exact Forest album art and labels; do not pass other series to the legacy validator.
 const forestOnly={...s,inventory:s.inventory.filter(i=>isForest(i.catalogId)),layout:{...s.layout,placements:s.layout.placements.filter(p=>s.inventory.some(i=>i.instanceId===p.instanceId&&isForest(i.catalogId)))}};
 const f=bridge({...forestOnly,rewardClaims:[]}),old=labAlbum(f.owned,f.project(forestOnly.layout));
 const forest={...old,cards:old.cards.map(c=>({...c,copies:c.copies.map(i=>({...i,instanceId:f.map(f.reverse,i.instanceId)}))}))};
 if(!registry)return {layout:clone(s.layout),owned,album:forest};
 const placed=new Set(s.layout.placements.map(p=>p.instanceId));
 const series=[{seriesId:SERIES_ID,name:registry.get(SERIES_ID).definition.name,...forest}];
 for(const seriesId of s.unlocks.filter(x=>x!==SERIES_ID)){
  const def=registry.get(seriesId).definition,cards=def.items.map((row,index)=>{
   const copies=s.inventory.filter(x=>x.catalogId===row.id).map(x=>({instanceId:x.instanceId,placed:placed.has(x.instanceId),placeable:canPlace(row.id)}));
   if(!copies.length)return {key:seriesId+'-locked-'+index,discovered:false,rarity:row.rarity,name:row.rarity==='secret'?'Секретная фигурка':'Не открыто',copies:[]};
   const g=registry.geometryFor(row.id);
   return {key:row.id,discovered:true,catalogId:row.id,name:row.name,rarity:row.rarity,material:'',description:'',assetId:row.asset.assetId,assetVersion:row.asset.assetVersion,preview:g?.preview??null,copies};
  });
  series.push({seriesId,name:def.name,cards,unique:cards.filter(c=>c.discovered).length,totalTypes:cards.length,totalCopies:cards.reduce((n,c)=>n+c.copies.length,0),displayed:cards.reduce((n,c)=>n+c.copies.filter(x=>x.placed).length,0)});
 }
 const rewards=registry.completionDecor(s.rewardClaims??[],s.profileId).map(i=>{
  const g=registry.geometryFor(i.catalogId),d=registry.displayFor(i.catalogId.slice('reward-'.length));
  return {key:i.catalogId,discovered:true,catalogId:i.catalogId,name:d.rewardName,rarity:'decor',material:'',description:'Награда за завершение коллекции',assetId:g.assetId,assetVersion:g.assetVersion,preview:g.preview,copies:[{instanceId:i.instanceId,placed:placed.has(i.instanceId),placeable:true}]};
 });
 const album={cards:[...series.flatMap(x=>x.cards),...rewards],unique:series.reduce((n,x)=>n+x.unique,0),totalTypes:series.reduce((n,x)=>n+x.totalTypes,0),totalCopies:s.inventory.length,displayed:placed.size,series:[...series,...(rewards.length?[{seriesId:'rewards',name:'Награды',cards:rewards,unique:rewards.length,totalTypes:rewards.length,totalCopies:rewards.length,displayed:rewards.filter(x=>x.copies[0].placed).length}]:[])]};
 return {layout:clone(s.layout),owned,album,displayTheme:s.displayTheme,displayThemes:registry.displayChoices(s.unlocks)};
}
return Object.freeze({initialRoom,validateRoom,roomTransition,roomView});
}
export const {initialRoom,validateRoom,roomTransition,roomView}=createRoomLogic();
