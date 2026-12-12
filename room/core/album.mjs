import {ROSTER} from '../../toy-series/catalog.mjs';
import {validateOwnership,itemGeometry} from './placement.mjs';
// Only discovered items may carry an asset identity, image path or detail text
// into the UI projection. A catalog of public files is not a security boundary.
export function albumView(owned,layout){
 validateOwnership(owned);const placed=new Set((layout?.placements||[]).map(x=>x.instanceId));
 const cards=ROSTER.map((r,index)=>{
  const copies=owned.items.filter(x=>x.catalogId===r.typeId).map(x=>({instanceId:x.instanceId,placed:placed.has(x.instanceId)}));
  if(!copies.length)return {key:'locked-'+index,discovered:false,rarity:r.rarity,name:r.rarity==='secret'?'Секретная фигурка':'Не открыто',copies:[]};
  const g=itemGeometry(r.typeId);
  return {key:r.typeId,discovered:true,catalogId:r.typeId,name:r.name,rarity:r.rarity,material:r.material,description:r.description,assetId:g.assetId,assetVersion:g.assetVersion,copies};
 });
 return {cards,unique:cards.filter(c=>c.discovered).length,totalTypes:cards.length,totalCopies:owned.items.length,displayed:placed.size};
}
