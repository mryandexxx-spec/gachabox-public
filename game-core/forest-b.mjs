// Same accepted asset catalog and integer rejection-sampled RNG/session
// factory. Odds identity is distinct from the existing geometry/asset version.
import {compileTable,selectTicket as selectFrom,randomTicket,WEIGHT_TOTAL} from '../blind-box/core/catalog.mjs';
import {createSessionCore} from '../blind-box/core/session.mjs';
import {ROSTER} from '../toy-series/catalog.mjs';
import {ECONOMY_B} from './economy.mjs';
export {assetByCatalogId,SERIES_ID,CATALOG_VERSION} from '../forest-box/core.mjs';
import {SERIES_ID,CATALOG_VERSION} from '../forest-box/core.mjs';
export const TABLE=compileTable(ROSTER.map(r=>({id:r.typeId,name:r.name,rarity:r.rarity,weight:ECONOMY_B.weights[r.typeId]})));
if(Object.keys(ECONOMY_B.weights).length!==TABLE.length)throw Error('ODDS_BINDING');
export function itemById(id){const r=TABLE.find(x=>x.id===id);if(!r)throw Error('UNKNOWN_CATALOG_ITEM');return r}
export function selectTicket(ticket){return selectFrom(ticket,TABLE)}
export function publicOdds(discovered=new Set()){
 return {seriesId:SERIES_ID,catalogVersion:CATALOG_VERSION,oddsVersion:ECONOMY_B.oddsVersion,fixture:true,balanceApproved:true,total:WEIGHT_TOTAL,
 items:TABLE.map(r=>r.rarity==='secret'&&!discovered.has(r.id)?{name:'Секретная фигурка',rarity:r.rarity,weight:r.weight}:{id:r.id,name:r.name,rarity:r.rarity,weight:r.weight})};
}
export const core=createSessionCore({SERIES_ID,CATALOG_VERSION,itemById,selectTicket,randomTicket,publicOdds,sessionPrefix:'forest-'});
export const {boxId,newSession,validateSession,transition,publicView,encodeSession,decodeSession}=core;
