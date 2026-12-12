// Independent trial catalog and save namespace. Reuse accepted exact integer RNG and session core.
import {compileTable,selectTicket as selectFrom,randomTicket,WEIGHT_TOTAL} from '../blind-box/core/catalog.mjs';
import {createSessionCore} from '../blind-box/core/session.mjs';
import {createBlindBoxStore} from '../blind-box/core/store.mjs';
import {SERIES,ROSTER,LOCK,versionOf} from '../toy-series/catalog.mjs';
export const SERIES_ID=SERIES.id,CATALOG_VERSION=1,DB_NAME='gachabox-forest-box-lab-v1';
// Test-only allocation, not release balance: preserve prior lab class totals.
export const FIXTURE_WEIGHTS=Object.freeze({common:2000,rare:2500,ultra:1000,secret:500});
export const TABLE=compileTable(ROSTER.map(r=>({id:r.typeId,name:r.name,rarity:r.rarity,weight:FIXTURE_WEIGHTS[r.rarity]})));
const assets=new Map(ROSTER.map(r=>[r.typeId,Object.freeze({catalogId:r.typeId,assetId:r.id,assetVersion:versionOf(r.id),file:'models/'+r.id+'/v'+versionOf(r.id)+'.glb',...LOCK[r.id]})]));
export function assetByCatalogId(id){const a=assets.get(id);if(!a)throw Error('UNKNOWN_CATALOG_ASSET');return a;}
export function itemById(id){const r=TABLE.find(x=>x.id===id);if(!r)throw Error('UNKNOWN_CATALOG_ITEM');return r;}
export function selectTicket(ticket){return selectFrom(ticket,TABLE);}
export function publicOdds(discovered=new Set()){return {seriesId:SERIES_ID,catalogVersion:CATALOG_VERSION,fixture:true,total:WEIGHT_TOTAL,items:TABLE.map(r=>r.rarity==='secret'&&!discovered.has(r.id)?{name:'Секретная фигурка',rarity:r.rarity,weight:r.weight}:{id:r.id,name:r.name,rarity:r.rarity,weight:r.weight})};}
export const core=createSessionCore({SERIES_ID,CATALOG_VERSION,itemById,selectTicket,randomTicket,publicOdds,sessionPrefix:'forest-'});
export const {boxId,newSession,validateSession,transition,publicView,encodeSession,decodeSession}=core;
export const openForestBoxStore=createBlindBoxStore(core,DB_NAME);
