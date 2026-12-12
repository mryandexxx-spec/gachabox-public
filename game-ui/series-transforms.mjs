// Extend the exact integrated scenes, leaving previous builds' transforms intact.
import assert from 'node:assert/strict';
const once=(s,a,b)=>{assert.equal(s.split(a).length,2,'C6 boundary: '+a.slice(0,100));return s.replace(a,b)};
export function seriesBoxApp(s){
 s="import {loadPackageArt,disposePackageArt} from '../game-ui/series-assets.mjs';\n"+s;
 s=once(s,"function createForestScene(canvas,status){","function createForestScene(canvas,status,view,packArt){\n if(view?.seriesId!=='forest-secrets'){try{return createBoxScene(canvas,status,{loadModel:loadForestToy,cartonArt:packArt.carton,bagArt:packArt.bag,forestLight:true})}catch(e){disposePackageArt(packArt);throw e}}");
 return s;
}
export function seriesBoxLoader(s){
 s=once(s,"import {assetByCatalogId} from './core.mjs';","import {assetForSeries as assetByCatalogId,verifiedModelBytes} from '../game-ui/series-assets.mjs';");
 s=once(s,"const record=assetByCatalogId(id),","const record=assetByCatalogId(id,true),");
 return once(s,"await new GLTFLoader().loadAsync(new URL('assets/'+record.file,document.baseURI).href)","await new GLTFLoader().parseAsync(await verifiedModelBytes(record),'')");
}
export function seriesBoxCore(s,{boxCost}){
 s="import {loadPackageArt,disposePackageArt} from '../../game-ui/series-assets.mjs';\n"+s;
 s=once(s,"scene=createScene(canvas,status);","const art=view.seriesId==='forest-secrets'?null:await loadPackageArt(view);if(isLeaving()){disposePackageArt(art);return}scene=createScene(canvas,status,view,art);");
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
  const art=next.seriesId==='forest-secrets'?null:await loadPackageArt(next);
  if(closed){disposePackageArt(art);return}
  const old=scene;scene=null;old.dispose();view=next;selected=null;zoom=1;
  scene=createScene(canvas,status,view,art);sync();
 }catch(e){if(!closed){uiError=e?.message==='SERIES_LOCKED'?'Серия ещё закрыта.':'Не удалось открыть серию.';if(!scene){$('error').hidden=false;$('error').textContent=uiError;failure(e)}else {view=await store.chooseSeries(view.seriesId).catch(()=>view);sync()}}}
 finally{busy=false;if(!closed&&scene)syncPanel()}
}
function showSheet(kind){`);
 s=once(s,"$('odds').onclick=()=>showSheet('odds');","$('series-select').onchange=e=>void switchSeries(e.target.value);$('odds').onclick=()=>showSheet('odds');");
 return s;
}
export function seriesBoxScene(s){
 s=once(s,'function makeBag(){','function makeBag(art){');
 s=once(s,' function tear(p){lipL.position',' if(art){const face=(map)=>new T.Mesh(new T.PlaneGeometry(.61,.72),new T.MeshStandardMaterial({map,roughness:.48}));place(root,face(art[0]),0,.41,.202);const back=place(root,face(art[1]),0,.41,-.202);back.rotation.y=Math.PI;}\n function tear(p){lipL.position');
 s=once(s,'cartonArt=null,forestLight=false','cartonArt=null,bagArt=null,forestLight=false');
 s=once(s,'new Set(cartonArt??[])','new Set([...(cartonArt??[]),...(bagArt??[])])');
 return once(s,'bag=makeBag();','bag=makeBag(bagArt);');
}
export function seriesRoomApp(s){
 s=once(s,"rarity={common:","rarity={decor:'Украшение',common:");
 s=once(s,"furnitureDraft,furnitureVerdict:furnitureCheck()}","furnitureDraft,furnitureVerdict:furnitureCheck(),displayTheme:state.displayTheme??'standard'}");
 s=once(s,"function syncStyle(){","function syncTheme(){const select=$('display-theme'),options=state.displayThemes??[];if(!select)return;$('display-theme-choice').hidden=zone!=='room'||options.length<2;const sig=JSON.stringify(options);if(select.dataset.signature!==sig){select.replaceChildren(...options.map(x=>{const o=el('option',null,x.name);o.value=x.id;return o}));select.dataset.signature=sig}select.value=state.displayTheme??'standard';select.disabled=busy||stale;}\nfunction syncStyle(){syncTheme();");
 s=once(s,"function install(){","function install(){const theme=$('display-theme');if(theme)theme.onchange=()=>void mutate({type:'display-theme',seriesId:theme.value});");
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
 s="import {verifiedModelBytes,assetForSeries,displayForSeries} from '../../game-ui/series-assets.mjs';\n"+s;
 s=once(s,"const response=await fetch('./assets/'+a.file,{signal:controller.signal});if(!response.ok)throw Error('MODEL_FETCH');const bytes=await response.arrayBuffer();","const bytes=await verifiedModelBytes(assetForSeries(catalogId),{signal:controller.signal});");
 s=once(s,"function sync({owned,layout,draft=null,verdict=null,inspection=null,furnitureDraft=null,furnitureVerdict=null}){",`let cabinetTheme='standard',cabinetRecord=null,cabinetModel=null,cabinetError=null;
 const standardCabinet=[...art.cabinet.children];
 function showCabinet(theme){
  if(theme===cabinetTheme&&!cabinetError)return;
  cabinetTheme=theme;cabinetError=null;cabinetRecord?.abort();cabinetRecord=null;
  if(cabinetModel){disposeOwned(cabinetModel);cabinetModel.removeFromParent();cabinetModel=null}
  standardCabinet.forEach(x=>x.visible=true);
  const rec=displayForSeries(theme)?.cabinet;if(!rec||theme==='standard')return;
  const controller=new AbortController();cabinetRecord=controller;
  (async()=>{let m;pending++;try{
   const bytes=await verifiedModelBytes(rec,{signal:controller.signal});
   m=(await new GLTFLoader().parseAsync(bytes,'')).scene;
   if(disposed||cabinetRecord!==controller){disposeOwned(m);return}
   m.updateMatrixWorld(true);const b=new T.Box3().setFromObject(m,true);
   if(b.min.toArray().some((x,i)=>Math.abs(x-rec.bounds[0][i])>1e-5)||b.max.toArray().some((x,i)=>Math.abs(x-rec.bounds[1][i])>1e-5)){disposeOwned(m);throw Error('CABINET_BOUNDS')}
   cabinetModel=m;standardCabinet.forEach(x=>x.visible=false);art.cabinet.add(m);
  }catch(e){if(!disposed&&cabinetRecord===controller&&!controller.signal.aborted)cabinetError=String(e?.message??e)}
  finally{pending--;if(!disposed){invalidate();onChange()}}})();
 }
 function sync({owned,layout,draft=null,verdict=null,inspection=null,furnitureDraft=null,furnitureVerdict=null,displayTheme='standard'}){
  showCabinet(displayTheme);`);
 s=once(s,"errors:errors.size,templates:","errors:errors.size+(cabinetError?1:0),cabinetTheme,cabinetReady:!!cabinetModel||cabinetTheme==='standard',templates:");
 s=once(s,"retry(){errors.clear();","retry(){errors.clear();if(cabinetError){const theme=cabinetTheme;cabinetTheme='standard';showCabinet(theme)}");
 s=once(s,"dispose(){if(disposed)return;disposed=true;","dispose(){if(disposed)return;disposed=true;cabinetRecord?.abort();");
 // During single-item inspection, request mobile detail instead of base. Dispose old
 // roots before releasing templates; the whole preview uses the same geometry pivot.
 s=once(s,"function updateRoot(id,spec){\n  const t=templates.get(spec.catalogId);","const templateKey=spec=>spec.catalogId+(spec.inspect&&assetForSeries(spec.catalogId,true).sha256!==assetForSeries(spec.catalogId).sha256?'|detail':'');\n function updateRoot(id,spec){\n  const key=templateKey(spec),t=templates.get(key);");
 s=once(s,"r&&r.catalogId!==spec.catalogId","r&&r.key!==key");
 s=once(s,"catalogId:spec.catalogId});","catalogId:spec.catalogId,key});");
 s=once(s,"function ensureTemplate(catalogId){","function ensureTemplate(key){const [catalogId,kind]=key.split('|'),record=assetForSeries(catalogId,kind==='detail');");
 s=once(s,"templates.has(catalogId)||errors.has(catalogId)","templates.has(key)||errors.has(key)");
 s=s.replaceAll("templates.set(catalogId,rec)","templates.set(key,rec)").replaceAll("templates.get(catalogId)!==rec","templates.get(key)!==rec").replaceAll("templates.get(catalogId)===rec","templates.get(key)===rec").replaceAll("templates.delete(catalogId);errors.set(catalogId","templates.delete(key);errors.set(key");
 s=once(s,"verifiedModelBytes(assetForSeries(catalogId),{signal:controller.signal})","verifiedModelBytes(record,{signal:controller.signal})");
 s=once(s,"box.min.toArray().some((x,i)=>Math.abs(x-a.sourceBounds[0][i])>1e-5)||box.max.toArray().some((x,i)=>Math.abs(x-a.sourceBounds[1][i])>1e-5)","box.min.toArray().some((x,i)=>Math.abs(x-(record.bounds??a.sourceBounds)[0][i])>1e-5)||box.max.toArray().some((x,i)=>Math.abs(x-(record.bounds??a.sourceBounds)[1][i])>1e-5)");
 s=once(s,"if(spec.catalogId===catalogId)updateRoot(id,spec);","if(templateKey(spec)===key)updateRoot(id,spec);");
 s=once(s,"const needed=new Set([...desired.values()].map(s=>s.catalogId));","const needed=new Set([...desired.values()].map(templateKey));");
 s=once(s,"if(!desired.has(id))removeRoot(id);","if(!desired.has(id)||roots.get(id).key!==templateKey(desired.get(id)))removeRoot(id);");
 s=once(s,"new Set([...desired.values()].map(s=>s.catalogId))","new Set([...desired.values()].map(templateKey))");
 return s;
}
