import {GEOMETRY} from '../room/core/placement.mjs';
import {assetByCatalogId} from '../forest-box/core.mjs';
const rows=[
 {seriesId:'demo-blue',name:'Пробная синяя серия',boxCost:10,unlockLevel:3,items:[['plain','Лесной друг','common',9000,'forest-owl'],['hidden','Тайный друг','secret',1000,'forest-fox']]},
 {seriesId:'demo-gold',name:'Пробная золотая серия',boxCost:12,unlockLevel:3,items:[['plain','Маленький друг','common',9000,'forest-firefly'],['hidden','Тайная миниатюра','secret',1000,'forest-acorn-turtle']]}
];
const geos=[];
export const extraDefinitions=rows.map(s=>({...s,catalogVersion:2,oddsVersion:s.seriesId+'-odds-v1',items:s.items.map(([local,name,rarity,weight,source])=>{
 const src=assetByCatalogId(source),catalogId=s.seriesId+'-'+local,asset={assetId:src.assetId,assetVersion:src.assetVersion,file:'models/'+s.seriesId+'/'+local+'.glb',sha256:src.sha256,bytes:src.bytes,triangles:src.triangles};
 const g=GEOMETRY.items.find(x=>x.catalogId===source);
 geos.push({catalogId,catalogVersion:2,assetId:asset.assetId,assetVersion:asset.assetVersion,sha256:asset.sha256,file:asset.file,sourceBounds:g.sourceBounds,sourcePivot:g.sourcePivot,sourceHeight:g.sourceHeight,height:g.height,halfExtentsXZ:g.halfExtentsXZ,heightReserve:g.heightReserve,preview:'previews/'+s.seriesId+'/'+local+'.png'});
 return {id:catalogId,name,rarity,weight,asset};
})}));
export const extraGeometry=geos;
export const fixtureSources=rows.flatMap(s=>s.items.map(([local,name,rarity,weight,source])=>({source:assetByCatalogId(source),catalogId:s.seriesId+'-'+local})));
