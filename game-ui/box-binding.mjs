import {createBoxAdapter,requestFor} from '../game-core/adapters.mjs';
import {getSession,updateWallet,isLeaving} from './lifecycle.mjs';
import {IS_SERIES} from './active-rules.mjs';
export async function openIntegratedBoxStore(){
 const session=await getSession();
 const show=v=>{if(!isLeaving())updateWallet(v);return v};
 const port={getView:async()=>show(await session.getView()),dispatch:async r=>show(await session.dispatch(r)),close:()=>{}};
 if(!IS_SERIES)return createBoxAdapter(port);
 let selected=null;
 const list=v=>v.series.map(({seriesId,name,unlocked,unlockLevel,boxCost})=>({seriesId,name,unlocked,unlockLevel,eligible:v.progress.level>=unlockLevel,boxCost}));
 function project(v){
  if(selected===null)selected=(v.series.find(x=>x.unlocked&&x.box.active)||v.series.find(x=>x.unlocked)).seriesId;
  const s=v.series.find(x=>x.seriesId===selected&&x.unlocked);if(!s)throw Error('SERIES_LOCKED');
  return {...s.box,seriesId:s.seriesId,seriesName:s.name,boxCost:s.boxCost,seriesOptions:list(v)};
 }
 const action=async(action,boxId)=>{
  const v=await port.getView();project(v);
  return project(await port.dispatch(requestFor(v,{type:'box',seriesId:selected,action,boxId})));
 };
 return Object.freeze({getView:async()=>project(await port.getView()),chooseSeries:async id=>{
  let v=await port.getView();const prior=project(v);
  if(prior.active)throw Error('ACTIVE_BOX');
  const target=v.series.find(x=>x.seriesId===id);if(!target||!target.unlocked&&v.progress.level<target.unlockLevel)throw Error('SERIES_LOCKED');
  if(!target.unlocked)v=await port.dispatch(requestFor(v,{type:'series-unlock',seriesId:id}));
  selected=id;return project(v);
 },acquire:id=>action('acquire',id),resume:id=>action('resume',id),carton:id=>action('carton',id),bag:id=>action('bag',id),reveal:id=>action('reveal',id),skip:id=>action('skip',id),leave:id=>action('leave',id),close:()=>{}});
}
