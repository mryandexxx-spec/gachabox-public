// All profiles bind exact published base geometry; legacy lab remains unchanged.
import original from '../forest-claw/profiles.json' with {type:'json'};
import generated from '../forest-claw/packed-profiles.json' with {type:'json'};
const freeze=o=>{if(o&&typeof o==='object'&&!Object.isFrozen(o)){for(const v of Object.values(o))freeze(v);Object.freeze(o)}return o};
export const PACKED_PROFILES=freeze({...generated,...Object.fromEntries(Object.entries(original).map(([assetId,p])=>[p.catalogId,{...p,assetId,file:'models/'+assetId+'/v'+p.assetVersion+'.glb'}]))});
export const FIELD=Object.freeze({total:33,minimumPrizes:20,divider:.68,maxPrizes:25,lowY:.64});
export function profileFor(catalogId,registry){
 const p=Object.hasOwn(PACKED_PROFILES,catalogId)?PACKED_PROFILES[catalogId]:null;
 if(!p)return null;
 const {asset}=registry.type(catalogId);
 return p.assetId===asset.assetId&&p.assetVersion===asset.assetVersion&&p.sha256===asset.sha256&&p.file===asset.file?p:null;
}
export function eligiblePrizes(registry,unlocks,discovered){
 const seen=new Set(discovered),ids=[];
 for(const seriesId of unlocks)for(const row of registry.get(seriesId).table){
  if(row.rarity==='secret'&&!seen.has(row.id))continue;
  if(profileFor(row.id,registry))ids.push(row.id);
 }
 return ids;
}
function shuffled(values,random){const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function layoutFor(ids,seed=1){
 if(!Array.isArray(ids)||!ids.length||ids.length>FIELD.maxPrizes||new Set(ids).size!==ids.length||!ids.every(id=>Object.hasOwn(PACKED_PROFILES,id)))throw Error('PACKED_STOCK');
 let n=seed>>>0;const random=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296};
 const deck=shuffled(ids,random),prizes=[...deck];
 while(prizes.length<Math.max(FIELD.minimumPrizes,ids.length))prizes.push(deck[prizes.length%deck.length]);
 const values=shuffled([...prizes,...Array(FIELD.total-prizes.length).fill(null)],random);
 const floor=[];for(let row=0;row<5;row++)for(let col=0;col<5;col++)floor.push({x:-.43+col*.47,z:-.99+row*.495,layer:0});
 const top=[[1,1],[2,1],[3,1],[1,2],[3,2],[1,3],[2,3],[3,3]].map(([col,row])=>({x:-.43+col*.47,z:-.99+row*.495,layer:1}));
 return [...floor,...top].map((p,i)=>({...p,catalogId:values[i],id:'packed-'+(i+1),yaw:(random()-.5)*.24,radius:.18+random()*.025,color:['#bfd7ea','#e5d7ed','#f0dfc8','#a8ccca','#f0c9d1'][i%5]}));
}
