import {createRoomAdapter} from '../game-core/adapters.mjs';
import * as legacy from '../game-core/room.mjs';
import {albumView as labAlbum} from '../room/core/album.mjs';
import {canonicalYaw} from '../room/core/placement.mjs';
import {seriesRegistry} from '../game-series/registry.mjs';
import {IS_SERIES} from './active-rules.mjs';
import {getSession,updateWallet,isLeaving} from './lifecycle.mjs';
const logic=IS_SERIES?legacy.createRoomLogic(seriesRegistry):legacy;
const state=(layout,owned)=>({profileId:owned.source.sessionId,revision:owned.source.revision,inventory:owned.items,layout});
let latest=null;
export function albumView(owned,layout){
 if(owned.source===null)return labAlbum(owned,layout);
 if(IS_SERIES){
  if(!latest||latest.profileId!==owned.source.sessionId||latest.revision!==owned.source.revision)throw Error('STALE_ALBUM');
  return latest.room.album;
 }
 return logic.roomView(state(layout,owned)).album;
}
function verdict(layout,owned,type,pose){
 try{const p={...pose,yaw:canonicalYaw(pose.yaw)};logic.roomTransition(state(layout,owned),{type,...p});return {valid:true,pose:p};}
 catch(e){return {valid:false,reason:String(e?.message??e)}}
}
export const placementVerdict=(l,o,p)=>verdict(l,o,'place',p);
export const furnitureVerdict=(l,o,p)=>verdict(l,o,'furniture',p);
export const decorVerdict=(l,o,p)=>verdict(l,o,'decor',p);
export async function openRoomStore(){
 const session=await getSession();
 const show=v=>{latest=v;if(!isLeaving())updateWallet(v);return v};
 return createRoomAdapter({getView:async()=>show(await session.getView()),dispatch:async r=>show(await session.dispatch(r)),close:()=>{}});
}
