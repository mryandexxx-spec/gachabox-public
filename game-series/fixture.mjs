// Neutral test definitions only. Never imported by production runtime.
import {createSeriesRegistry} from './registry.mjs';
export const PROFILE='game-12345678-1234-1234-1234-123456789abc';
const mock=(id,boxCost)=>({seriesId:id,catalogVersion:2,oddsVersion:id+'-odds-v1',name:'Neutral '+id,boxCost,unlockLevel:3,items:[
 {id:id+'-plain',name:'Plain',rarity:'common',weight:9000,asset:{assetId:id+'-plain',assetVersion:1,file:'models/'+id+'/plain.glb',sha256:'a'.repeat(64),bytes:120,triangles:12}},
 {id:id+'-hidden',name:'Hidden '+id,rarity:'secret',weight:1000,asset:{assetId:id+'-hidden',assetVersion:2,file:'models/'+id+'/hidden.glb',sha256:'b'.repeat(64),bytes:240,triangles:24}}
]});
export const registry=createSeriesRegistry([mock('demo-blue',10),mock('demo-gold',12)]);
export const forestDraw=()=>{let n=0;return ()=>[0,2200,4400,6600,8400,9500][n++%6]} ;
