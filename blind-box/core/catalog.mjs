// Lab fixture, not final balance or qualified asset catalog.
export const SERIES_ID='little-friends', CATALOG_VERSION=1, WEIGHT_TOTAL=10000;
const rarities=['common','rare','ultra','secret'];
const raw=[
 {id:'bear',name:'Мишка',rarity:'common',weight:3000},
 {id:'puppy',name:'Щенок',rarity:'common',weight:3000},
 {id:'duckling',name:'Утёнок',rarity:'rare',weight:2500},
 {id:'dino',name:'Динозаврик',rarity:'ultra',weight:1000},
 {id:'ginger-cat',name:'Рыжий котёнок',rarity:'secret',weight:500}
];
export function compileTable(rows){
 if(!Array.isArray(rows)||!rows.length)throw Error('INVALID_ODDS');
 let sum=0;const ids=new Set();
 const table=rows.map(r=>{
  if(!r||typeof r.id!=='string'||!/^[a-z0-9-]+$/.test(r.id)||ids.has(r.id)||
     typeof r.name!=='string'||!r.name.trim()||!rarities.includes(r.rarity)||
     !Number.isSafeInteger(r.weight)||r.weight<=0||r.weight>WEIGHT_TOTAL)throw Error('INVALID_ODDS');
  ids.add(r.id);sum+=r.weight;
  return Object.freeze({id:r.id,name:r.name,rarity:r.rarity,weight:r.weight,end:sum});
 });
 if(sum!==WEIGHT_TOTAL)throw Error('INVALID_ODDS_TOTAL');
 return Object.freeze(table);
}
export const TABLE=compileTable(raw);
export function itemById(id){const r=TABLE.find(x=>x.id===id);if(!r)throw Error('UNKNOWN_CATALOG_ITEM');return r;}
export function selectTicket(ticket,table=TABLE){
 if(!Number.isInteger(ticket)||ticket<0||ticket>=WEIGHT_TOTAL)throw Error('INVALID_TICKET');
 const row=table.find(x=>ticket<x.end);if(!row)throw Error('INVALID_ODDS');return row.id;
}
const UINT32=4294967296;
function systemUint32(){return globalThis.crypto.getRandomValues(new Uint32Array(1))[0];}
// Rejection sampling avoids modulo bias; no history, collection or payout inputs.
export function randomTicket(nextUint32=systemUint32){
 const ceiling=UINT32-UINT32%WEIGHT_TOTAL;
 for(;;){
  const n=nextUint32();if(!Number.isInteger(n)||n<0||n>=UINT32)throw Error('INVALID_ENTROPY');
  if(n<ceiling)return n%WEIGHT_TOTAL;
 }
}
export function publicOdds(discovered=new Set()){
 return {seriesId:SERIES_ID,catalogVersion:CATALOG_VERSION,fixture:true,total:WEIGHT_TOTAL,
  items:TABLE.map(r=>r.rarity==='secret'&&!discovered.has(r.id)?
    {name:'Секретная фигурка',rarity:r.rarity,weight:r.weight}:
    {id:r.id,name:r.name,rarity:r.rarity,weight:r.weight})};
}
