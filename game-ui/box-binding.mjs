import {createBoxAdapter} from '../game-core/adapters.mjs';
import {getSession,updateWallet,isLeaving} from './lifecycle.mjs';
export async function openIntegratedBoxStore(){
 const session=await getSession();
 const show=v=>{if(!isLeaving())updateWallet(v);return v};
 return createBoxAdapter({
  getView:async()=>show(await session.getView()),
  dispatch:async r=>show(await session.dispatch(r)),
  close:()=>{} // scene lifecycle owns the lease
 });
}
