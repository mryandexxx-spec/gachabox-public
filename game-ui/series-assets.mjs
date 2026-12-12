import * as T from 'three';
import {seriesRegistry} from '../game-series/registry.mjs';
import {createAssetCache} from '../cache-lab/asset-cache.mjs';
import {createIndexedAssetStore} from '../cache-lab/indexed-store.mjs';
export const assetForSeries=(id,detail=false)=>seriesRegistry.modelFor(id,detail);
export const displayForSeries=id=>seriesRegistry.displayFor(id);
let cache;
export async function verifiedModelBytes(record,{signal}={}){
 cache??=createAssetCache({assetBase:new URL('./assets/',document.baseURI).href,storage:createIndexedAssetStore({databaseName:'gachabox-c6-assets-v1'}),memoryLimit:12*1024*1024,diskLimit:48*1024*1024});
 return (await cache.get(record,{signal})).bytes;
}
export async function verifiedImage(record){
 const r=await fetch('./assets/'+record.file);if(!r.ok)throw Error('ART_FETCH');const bytes=await r.arrayBuffer();
 const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(bytes.byteLength!==record.bytes||hash!==record.sha256)throw Error('ART_INTEGRITY');
 const url=URL.createObjectURL(new Blob([bytes],{type:'image/png'}));
 try{const img=new Image();img.src=url;await img.decode();const texture=new T.Texture(img);texture.colorSpace=T.SRGBColorSpace;texture.needsUpdate=true;texture.anisotropy=2;return texture}
 finally{URL.revokeObjectURL(url)}
}
export async function loadPackageArt(view){
 const d=displayForSeries(view.seriesId);
 if(!d?.carton)return {carton:makeSeriesPackageArt(view.seriesName),bag:null};
 const results=await Promise.allSettled([...d.carton,...(d.bag??[])].map(verifiedImage));
 if(results.some(x=>x.status!=='fulfilled')){for(const x of results)if(x.status==='fulfilled')x.value.dispose();throw Error('PACKAGE_ART')}
 const all=results.map(x=>x.value);return {carton:all.slice(0,6),bag:all.length>6?all.slice(6):null};
}
export function disposePackageArt(art){for(const x of [...(art?.carton??[]),...(art?.bag??[])])x.dispose()}

// Neutral series art fallback for rights-cleared integration fixtures only.
// C6D will bind separately admitted exact series packaging art.
export function makeSeriesPackageArt(name){
 return Array.from({length:6},(_,i)=>{
  const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');
  x.fillStyle=i===4?'#f7f4ee':i===2?'#bfd7ea':'#dceaf4';x.fillRect(0,0,512,512);
  x.strokeStyle='#9bb4c9';x.lineWidth=5;x.strokeRect(20,20,472,472);x.strokeRect(32,32,448,448);
  x.fillStyle='#52748f';x.textAlign='center';x.font='25px sans-serif';x.fillText('GACHABOX',256,160);
  x.font='600 35px sans-serif';x.fillText(name,256,255,424);
  x.font='24px sans-serif';x.fillText('СЮРПРИЗ',256,358);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=2;return t;
 });
}
