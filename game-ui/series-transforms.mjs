// Extend the exact integrated scenes, leaving previous builds' transforms intact.
import assert from 'node:assert/strict';
const once=(s,a,b)=>{assert.equal(s.split(a).length,2,'C6 boundary: '+a.slice(0,100));return s.replace(a,b)};
export function seriesBoxApp(s){
 s="import {makeSeriesPackageArt} from '../game-ui/series-assets.mjs';\n"+s;
 s=once(s,"function createForestScene(canvas,status){","function createForestScene(canvas,status,view){\n if(view?.seriesId!=='forest-secrets'){const art=makeSeriesPackageArt(view.seriesName);try{return createBoxScene(canvas,status,{loadModel:loadForestToy,cartonArt:art,forestLight:true})}catch(e){art.forEach(t=>t.dispose());throw e}}");
 return s;
}
export function seriesBoxLoader(s){
 s=once(s,"import {assetByCatalogId} from './core.mjs';","import {assetForSeries as assetByCatalogId,verifiedModelBytes} from '../game-ui/series-assets.mjs';");
 return once(s,"await new GLTFLoader().loadAsync(new URL('assets/'+record.file,document.baseURI).href)","await new GLTFLoader().parseAsync(await verifiedModelBytes(record),'')");
}
export function seriesBoxCore(s,{boxCost}){
 s=once(s,"scene=createScene(canvas,status);","scene=createScene(canvas,status,view);");
 s=once(s,"Цена: "+boxCost+" монет.","Цена: '+view.boxCost+' монет.");
 s=once(s,"inspect:'Купить · "+boxCost+" монет'","inspect:'Купить · '+view.boxCost+' монет'");
 s=once(s,"(rarity[a.toy.rarity]??seriesLabel):seriesLabel","(rarity[a.toy.rarity]??view.seriesName):view.seriesName");
 s=once(s,"$('odds').disabled=busy;$('owned').disabled=busy;","$('odds').disabled=busy;$('owned').disabled=busy;syncSeries(mode);");
 s=once(s,"function showSheet(kind){",`function syncSeries(mode){
 const select=$('series-select'),options=view.seriesOptions??[],sig=JSON.stringify(options);
 $('series-choice').hidden=options.length<2;
 if(select.dataset.signature!==sig){select.replaceChildren(...options.map(row=>{
  const option=document.createElement('option');option.value=row.seriesId;
  option.textContent=row.name+(row.unlocked?'':row.eligible?' · открыть':' · уровень '+row.unlockLevel);
  option.disabled=!row.unlocked&&!row.eligible;return option
 }));select.dataset.signature=sig}
 select.value=view.seriesId;select.disabled=busy||mode!=='shelf'||$('sheet').open;
 document.querySelector('header h1').textContent=view.seriesName;
}
async function switchSeries(id){
 if(closed||busy||currentMode()!=='shelf'||$('sheet').open||id===view.seriesId){syncPanel();return}
 refreshEpoch++;busy=true;uiError='';clearInput();syncPanel();
 try{
  const next=await store.chooseSeries(id);if(closed)return;
  const old=scene;scene=null;old.dispose();view=next;selected=null;zoom=1;
  scene=createScene(canvas,status,view);sync();
 }catch(e){if(!closed){uiError=e?.message==='SERIES_LOCKED'?'Серия ещё закрыта.':'Не удалось открыть серию.';if(!scene){$('error').hidden=false;$('error').textContent=uiError;failure(e)}else sync()}}
 finally{busy=false;if(!closed&&scene)syncPanel()}
}
function showSheet(kind){`);
 s=once(s,"$('odds').onclick=()=>showSheet('odds');","$('series-select').onchange=e=>void switchSeries(e.target.value);$('odds').onclick=()=>showSheet('odds');");
 return s;
}
export function seriesRoomApp(s){
 s=once(s,"from './core/room-adapter.mjs'","from '../game-ui/series-room-adapter.mjs'");
 s=once(s,"const o=el('option',null,c.name+' · '+(i+1)+' · '+locationLabel(t.instanceId));","if(t.placeable===false)continue;const o=el('option',null,c.name+' · '+(i+1)+' · '+locationLabel(t.instanceId));");
 s=once(s,"function renderAlbum(){\n const a=albumView(state.owned,state.layout),root=$('cards');",`let selectedAlbum='all';
function renderAlbum(){
 const all=albumView(state.owned,state.layout),select=$('album-series'),series=all.series??[];
 $('album-series-choice').hidden=series.length<2;
 const options=[{seriesId:'all',name:'Все коллекции'},...series],sig=JSON.stringify(options.map(x=>[x.seriesId,x.name]));
 if(select.dataset.signature!==sig){select.replaceChildren(...options.map(x=>{const o=el('option',null,x.name);o.value=x.seriesId;return o}));select.dataset.signature=sig}
 if(!options.some(x=>x.seriesId===selectedAlbum))selectedAlbum='all';
 select.value=selectedAlbum;select.onchange=()=>{selectedAlbum=select.value;renderAlbum()};
 const a=series.find(x=>x.seriesId===selectedAlbum)??all,root=$('cards');`);
 s=once(s,"img.src='./assets/previews/'+c.assetId+'-v'+c.assetVersion+'-r2.png';card.append(img,","if(c.preview!==null)img.src='./assets/'+(c.preview??'previews/'+c.assetId+'-v'+c.assetVersion+'-r2.png');if(c.preview!==null)card.append(img);card.append(");
 s=once(s,"place.dataset.place=t.instanceId;see.dataset.inspect=t.instanceId;","place.disabled=see.disabled=t.placeable===false;place.dataset.place=t.instanceId;see.dataset.inspect=t.instanceId;");
 return s;
}
export function seriesRoomView(s){
 s=once(s,"from '../core/room-adapter.mjs'","from '../../game-ui/series-room-adapter.mjs'");
 s="import {verifiedModelBytes,assetForSeries} from '../../game-ui/series-assets.mjs';\n"+s;
 return once(s,"const response=await fetch('./assets/'+a.file,{signal:controller.signal});if(!response.ok)throw Error('MODEL_FETCH');const bytes=await response.arrayBuffer();","const bytes=await verifiedModelBytes(assetForSeries(catalogId),{signal:controller.signal});");
}
