import * as T from 'three';
import {seriesRegistry} from '../game-series/registry.mjs';
export const assetForSeries=id=>seriesRegistry.type(id).asset;
export async function verifiedModelBytes(record,{signal}={}){
 const response=await fetch('./assets/'+record.file,{signal});if(!response.ok)throw Error('MODEL_FETCH');
 const bytes=await response.arrayBuffer();
 const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(bytes.byteLength!==record.bytes||digest!==record.sha256)throw Error('MODEL_INTEGRITY');
 return bytes;
}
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
