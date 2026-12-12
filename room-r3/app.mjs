import {openRoomStore} from './core/store.mjs';
import {GEOMETRY,FURNITURE,STYLES,GLADE,DECOR,GLADE_STYLES,locationOf,placementVerdict,furnitureVerdict,decorVerdict,itemGeometry,canonicalYaw,supportGeometry} from './core/room-adapter.mjs';
// R3 extends the admitted R2 editor and BLUE input correction.
import {albumView} from '../room/core/album.mjs';
import {createGalleryView} from './visual/view.mjs';
const $=id=>document.getElementById(id),canvas=$('canvas'),rarity={common:'Обычная',rare:'Редкая',ultra:'Ультраредкая',secret:'Секретная'};
const empty={layout:null,owned:{source:null,items:[]}};
let store,view,state=empty,mode='browse',draft=null,furnitureDraft=null,inspection=null,snap=false,busy=false,error='',epoch=0,closed=false,pointer=null,drag=null,stale=false,zone='room';
const overviewFocus=()=>zone==='glade'?'glade':'overview';
const editorFocus=()=>zone==='glade'?'glade':'cabinet';
const floorFocus=()=>zone==='glade'?'glade-top':'floor';
const zoneSupports=()=>zone==='glade'?[supportGeometry(GLADE.id)]:GEOMETRY.supports;
const locationLabel=id=>state.layout?({room:'На полке',glade:'В диораме',storage:'В хранении'}[locationOf(state.layout,id)]):'В хранении';
const fmt={FLOOR_BOUNDARY:'Мебель выходит за границы комнаты',FURNITURE_OVERLAP:'Здесь уже стоит мебель',INVALID_FURNITURE:'Недопустимое положение мебели',OUTSIDE_GLADE:'Предмет выходит за край поляны',DECOR_OVERLAP:'Здесь уже стоит миниатюра',DECOR_TOY_OVERLAP:'Игрушка и миниатюра пересекаются',INVALID_DECOR:'Недопустимое положение миниатюры',INVALID_GLADE_STYLE:'Неизвестный вариант оформления',PHOTO_NOT_READY:'Дождись загрузки фигурок и завершения перехода',PHOTO_FAILED:'Не удалось сохранить снимок',INVALID_STYLE:'Неизвестный вариант оформления',OVERLAP:'Здесь уже стоит игрушка',OUTSIDE_SUPPORT:'Игрушка выходит за край полки',UNOWNED_INSTANCE:'Экземпляр больше не доступен',SOURCE_MISSING:'Коллекция недоступна. Расстановка сохранена.',SOURCE_CHANGED:'Источник коллекции изменился. Расстановка сохранена для восстановления.',SOURCE_ROLLBACK:'Версия коллекции старее сохранённой расстановки.',STALE_LAYOUT:'Расстановка изменена в другой вкладке. Обновлено.',OWNERSHIP_INVALID:'Коллекция повреждена или несовместима.',RESTORE_REQUIRES_EMPTY_DB:'Импорт не заменяет существующую расстановку.'};
const message=e=>fmt[e?.message||e]||'Не удалось выполнить действие. Повтори попытку.';
const nameOf=id=>albumView(state.owned,state.layout).cards.find(c=>c.copies.some(x=>x.instanceId===id))?.name||'Игрушка';
const verdict=()=>draft&&state.layout?placementVerdict(state.layout,state.owned,draft):null;
const furnitureCheck=()=>furnitureDraft&&state.layout?(zone==='glade'?decorVerdict:furnitureVerdict)(state.layout,state.owned,furnitureDraft):null;
const committed=id=>state.layout?.placements.find(p=>p.instanceId===id);
const el=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text!==undefined)a.textContent=text;return a;};
function status(){if(!view)return;const s=view.stats();$('retry').hidden=s.errors===0||stale;$('status').textContent=stale?'Расстановка недоступна':s.errors?'Модель не загрузилась; игрушка сохранена':s.pending?'Загружаем фигурки…':(draft||furnitureDraft)?'Позиция не сохранена':mode==='inspect'?'Поворачивай и приближай':state.owned.items.length?'':zone==='glade'?'':'Галерея ждёт первые игрушки';if(mode==='photo')setDisabled('photo-save',busy||stale||!!s.pending||!!s.errors||!!s.settling);}
function syncScene(){if(view){view.sync({owned:state.owned,layout:state.layout,draft,verdict:verdict(),inspection,furnitureDraft,furnitureVerdict:furnitureCheck()});status();}}
function setDisabled(id,disabled){$(id).disabled=!!disabled;}
function syncEditor(){
 const selected=draft?.instanceId||'',select=$('instance'),signature=JSON.stringify([state.owned.source?.sessionId,state.owned.source?.revision,state.layout?.revision,state.owned.items.length,zone]);
 if($('support').dataset.zone!==zone){$('support').replaceChildren();for(const s of zoneSupports()){const o=el('option',null,s.name);o.value=s.id;$('support').append(o);}$('support').dataset.zone=zone;}
 if(select.dataset.signature!==signature){select.replaceChildren(el('option',null,'Выбрать игрушку'));select.options[0].value='';for(const c of albumView(state.owned,state.layout).cards)for(const [i,t] of c.copies.entries()){const o=el('option',null,c.name+' · '+(i+1)+' · '+locationLabel(t.instanceId));o.value=t.instanceId;select.append(o);}select.dataset.signature=signature;}
 select.value=selected;$('pose-tools').hidden=!draft;$('editor-hint').hidden=!!draft;
 setDisabled('instance',busy||stale||!state.owned.items.length);setDisabled('auto',busy||stale||!!draft||!state.owned.items.length);
 setDisabled('editor-done',busy);if(draft){const v=verdict();$('support').value=draft.supportId;const s=supportGeometry(draft.supportId);$('pos-x').min=String(-s.width/2);$('pos-x').max=String(s.width/2);$('pos-z').min=String(-s.depth/2);$('pos-z').max=String(s.depth/2);$('pos-x').value=String(draft.x);$('pos-z').value=String(draft.z);$('snap').setAttribute('aria-pressed',String(snap));$('verdict').dataset.valid=String(!!v?.valid);$('verdict').textContent=v?.valid?'Можно поставить':message(v?.reason);
  for(const id of ['support','pos-x','pos-z','rotate','snap','cancel'])setDisabled(id,busy||stale);
  setDisabled('confirm',busy||stale||!v?.valid);setDisabled('store-toy',busy||stale||!committed(draft.instanceId));
 }
}
function syncFurniture(){
 const select=$('furniture-select');if(select.dataset.zone!==zone){select.replaceChildren(el('option',null,'Выбрать предмет'));select.options[0].value='';for(const f of zone==='glade'?DECOR:FURNITURE){const o=el('option',null,f.name);o.value=f.id;select.append(o);}select.dataset.zone=zone;}
 $('furniture-title').textContent=zone==='glade'?'Миниатюры':'Перестановка мебели';$('floor-x').min=String(zone==='glade'?-GLADE.width/2:-1.7);$('floor-x').max=String(zone==='glade'?GLADE.width/2:1.76);$('floor-z').min=String(zone==='glade'?-GLADE.depth/2:-1.36);$('floor-z').max=String(zone==='glade'?GLADE.depth/2:1.46);
 $('furniture-select').value=furnitureDraft?.id||'';$('furniture-tools').hidden=!furnitureDraft;
 setDisabled('furniture-select',busy||stale||!state.layout);setDisabled('furniture-done',busy);
 if(!furnitureDraft)return;
 $('floor-x').value=String(furnitureDraft.x);$('floor-z').value=String(furnitureDraft.z);
 const v=furnitureCheck();$('furniture-verdict').dataset.valid=String(!!v?.valid);$('furniture-verdict').textContent=v?.valid?'Можно поставить':message(v?.reason);
 const n=zone==='glade'?0:state.layout.placements.filter(p=>supportGeometry(p.supportId).parentId===furnitureDraft.id).length;
 $('contents-count').textContent=zone==='glade'?'Свободная расстановка':n?'Игрушек на мебели: '+n+' · перемещаются вместе':'Свободно';
 $('furniture-snap').setAttribute('aria-pressed',String(snap));
 for(const id of ['floor-x','floor-z','furniture-rotate','furniture-snap','furniture-cancel'])setDisabled(id,busy||stale);
 setDisabled('furniture-confirm',busy||stale||!v?.valid);
}
function syncStyle(){$('room-styles').hidden=zone!=='room';$('glade-styles').hidden=zone!=='glade';for(const key of Object.keys(STYLES)){$('style-'+key).value=state.layout?.style[key]||'';setDisabled('style-'+key,busy||stale||!state.layout);}for(const key of Object.keys(GLADE_STYLES)){$('glade-'+key).value=state.layout?.gladeStyle[key]||'';setDisabled('glade-'+key,busy||stale||!state.layout);}}
function sync(){
 const a=albumView(state.owned,state.layout);
 $('unique').textContent=a.unique+'/'+a.totalTypes;$('copies').textContent='Игрушки: '+a.totalCopies;const inGlade=(state.layout?.placements||[]).filter(p=>p.supportId===GLADE.id).length;$('placed-count').textContent='На полках: '+(a.displayed-inGlade)+' · В лесу: '+inGlade;
 $('hint').textContent=stale?'Сохранённая расстановка защищена. Открой сохранения для восстановления.':zone==='glade'?'Создай свой лесной уголок из игрушек и миниатюр.':a.totalCopies?'Коснись игрушки для осмотра или витрины для приближения.':'Открой коробочки, чтобы наполнить галерею.';
 $('browse').hidden=mode!=='browse';$('editor').hidden=mode!=='arrange';$('inspect').hidden=mode!=='inspect';$('furniture-editor').hidden=mode!=='furniture';$('photo-panel').hidden=mode!=='photo';$('home').setAttribute('aria-pressed',String(zone==='room'));$('glade').setAttribute('aria-pressed',String(zone==='glade'));$('furniture').textContent=zone==='glade'?'Миниатюры':'Мебель';
 $('focus').hidden=mode==='inspect'||mode==='furniture'||mode==='photo';$('focus').textContent=zone==='glade'?(view?.stats().focus==='glade-top'?'Общий вид':'Сверху'):(view?.stats().focus==='overview'?'К витрине':'Вся комната');
 $('scene-label').textContent=mode==='inspect'?'Осмотр':mode==='photo'?'Фоторежим':mode==='arrange'?'Обустройство':mode==='furniture'?(zone==='glade'?'Миниатюры':'Мебель'):(zone==='glade'?'Лесной уголок':'Галерея 01');
 $('error').hidden=!error;$('error').textContent=error;
 setDisabled('arrange',busy||stale||!state.layout||!state.owned.items.length);setDisabled('furniture',busy||stale||!state.layout);setDisabled('style',busy||stale||!state.layout);setDisabled('album',busy||stale);setDisabled('browse-album',busy||stale);setDisabled('photo',busy||stale||!state.layout);setDisabled('photo-style',busy||stale||!state.layout);setDisabled('home',busy);setDisabled('glade',busy);
 if(mode==='arrange')syncEditor();if(mode==='furniture')syncFurniture();syncStyle();if(mode==='inspect'){const c=a.cards.find(c=>c.copies.some(t=>t.instanceId===inspection));$('inspect-name').textContent=c?.name||'';$('inspect-meta').textContent=(rarity[c?.rarity]||'')+' · '+(c?.material||'');$('inspect-description').textContent=c?.description||'';}
 syncScene();
}
function cancelDrag(){const id=drag?.id;drag=null;pointer=null;if(id!==undefined&&canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);view?.lock(false);}
function clearDraft(){cancelDrag();draft=null;furnitureDraft=null;}
function showBrowse(){if(busy)return;clearDraft();inspection=null;mode='browse';view?.setFocus(overviewFocus());sync();}
function switchZone(next){if(busy)return;clearDraft();inspection=null;mode='browse';zone=next;view?.setZone(next);view?.setFocus(overviewFocus(),null,true);sync();}
function showPhoto(){if(busy||stale||!state.layout)return;clearDraft();inspection=null;mode='photo';$('photo-status').textContent='Поворачивай и приближай сцену. В кадре только 3D-мир.';view.setFocus(overviewFocus(),null,true);sync();}
function showArrange(){if(busy||stale||!state.layout||!state.owned.items.length)return;clearDraft();inspection=null;mode='arrange';view.setFocus(editorFocus());sync();}
function showFurniture(){if(busy||stale||!state.layout)return;clearDraft();inspection=null;mode='furniture';view.setFocus(floorFocus());sync();}
function startFurniture(id){if(busy||stale||!state.layout)return;const p=(zone==='glade'?state.layout.decor:state.layout.furniture).find(x=>x.id===id);if(!p)return;clearDraft();inspection=null;mode='furniture';furnitureDraft={...p};view.setFocus(floorFocus());sync();}
function updateFurniture(p){if(!furnitureDraft||busy)return;furnitureDraft={...furnitureDraft,...p};syncFurniture();syncScene();}
function startDraft(id){
 if(busy||stale||!state.layout||!state.owned.items.some(x=>x.instanceId===id))return;
 clearDraft();inspection=null;mode='arrange';const old=committed(id),same=old&&((old.supportId===GLADE.id)===(zone==='glade'));
 draft=same?{...old}:{instanceId:id,supportId:zoneSupports()[0].id,x:0,z:zone==='glade'?.1:0,yaw:old?.yaw??0};
 if(!same){outer:for(const s of zoneSupports())for(const [x,z] of zone==='glade'?[[0,.1],[-.52,-.12],[.52,-.12],[-.52,.34],[0,.34],[.52,.34]]:s.parentId==='cabinet'?GEOMETRY.autoAnchors:[[0,0]]){const p={...draft,supportId:s.id,x,z};if(placementVerdict(state.layout,state.owned,p).valid){draft=p;break outer;}}}
 view.setFocus('shelf',draft.supportId);sync();
}
function updateDraft(p,focus=false){
 if(!draft||busy)return;draft={...draft,...p};if(focus)view.setFocus('shelf',draft.supportId);syncEditor();syncScene();
}
function inspect(id){if(busy||stale||!state.owned.items.some(x=>x.instanceId===id))return;clearDraft();mode='inspect';inspection=id;view.setFocus('inspect');sync();}
function quarantine(e){stale=true;error=message(e);clearDraft();inspection=null;mode='browse';state=empty;view?.setFocus(overviewFocus(),null,true);sync();}
async function refresh(){
 if(busy||closed||document.hidden)return;const ticket=++epoch;
 try{const next=await store.getState();if(closed||busy||ticket!==epoch)return;
  const changed=next.layout?.revision!==state.layout?.revision||next.owned.source?.sessionId!==state.owned.source?.sessionId;
  state=next;stale=false;error='';if(changed&&(draft||furnitureDraft))clearDraft();if(inspection&&!state.owned.items.some(x=>x.instanceId===inspection)){inspection=null;mode='browse';view.setFocus(overviewFocus());}
  sync();}catch(e){if(!closed&&!busy&&ticket===epoch)quarantine(e);}
}
async function mutate(command){
 if(busy||stale||!state.layout)return;const previous=state.layout;busy=true;epoch++;error='';sync();
 try{const next=await store.commit(command,previous.revision,previous.source?.sessionId??null);if(closed)return;state=next;clearDraft();if(command.type==='auto')view.setFocus(editorFocus());}
 catch(e){if(closed)return;error=message(e);clearDraft();try{state=await store.getState();stale=false;}catch(problem){quarantine(problem);}}
 finally{if(!closed){busy=false;sync();}}
}
// Reuse the admitted B2 physical press/release pattern. A touch following
// a canvas drag may have no compatibility click; pointerup owns activation.
// The press's state identity prevents delayed activation after a draft/mode change.
const presses=new WeakMap();
// Exact BLUE-01 cross-element compatibility-click guard.
let consumedButtonGesture=false;
document.addEventListener('pointerdown',()=>{consumedButtonGesture=false;},true);
document.addEventListener('click',e=>{if(!consumedButtonGesture)return;const physical=e.detail>0||['touch','pen','mouse'].includes(e.pointerType)||e.sourceCapabilities?.firesTouchEvents;if(!physical)return;consumedButtonGesture=false;e.preventDefault();e.stopImmediatePropagation();},true);
const actionIdentity=()=>JSON.stringify([zone,mode,inspection,draft,furnitureDraft,state.layout?.revision,state.owned.source?.sessionId,state.owned.source?.revision,stale,$('album-sheet').open,$('backup-sheet').open,$('style-sheet').open]);
function bindAction(button,action){
 const c={press:null,suppressPointerClick:false};presses.set(button,c);button.onclick=null;
 const enabled=()=>!document.hidden&&!busy&&!button.disabled&&!button.hidden&&button.isConnected&&button.getClientRects().length>0;
 c.cancel=()=>{const p=c.press;c.press=null;if(p){c.suppressPointerClick=true;if(button.hasPointerCapture(p.id))button.releasePointerCapture(p.id);}};
 button.addEventListener('pointerdown',e=>{
  if(e.button!==0||c.press)return;
  c.suppressPointerClick=true;
  if(!enabled())return;
  if(e.pointerType==='touch'||e.pointerType==='pen')e.preventDefault();
  c.press={id:e.pointerId,x:e.clientX,y:e.clientY,key:actionIdentity()};
  button.setPointerCapture(e.pointerId);
 });
 button.addEventListener('pointerup',e=>{
  if(c.press?.id!==e.pointerId)return;const p=c.press;c.cancel();e.preventDefault();
  const r=button.getBoundingClientRect();
  if(enabled()&&p.key===actionIdentity()&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<=18&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){consumedButtonGesture=true;action();}
 });
 for(const type of ['pointercancel','lostpointercapture'])button.addEventListener(type,e=>{if(c.press?.id===e.pointerId)c.cancel();});
 button.addEventListener('click',e=>{
  if(!enabled())return;
  // All bound buttons activate physical input on pointerup. Suppress the
  // compatibility click even if a panel replacement retargeted it here.
  if(e.detail>0||['touch','pen','mouse'].includes(e.pointerType)){e.preventDefault();return;}
  action();
 });
}
function clearPresses(){for(const b of document.querySelectorAll('button'))presses.get(b)?.cancel();}
function renderAlbum(){
 const a=albumView(state.owned,state.layout),root=$('cards');root.replaceChildren();$('album-summary').textContent=a.unique+' из '+a.totalTypes+' видов · '+a.totalCopies+' экземпляров';
 for(const c of a.cards){
  const card=el('article','toy-card'+(c.discovered?'':' locked'));card.dataset.discovered=String(c.discovered);
  if(!c.discovered){card.append(el('div','lock','✧'),el('strong',null,c.name),el('small',null,rarity[c.rarity]));}
  else{
   const img=el('img');img.alt=c.name;img.loading='lazy';img.src='./assets/previews/'+c.assetId+'-v'+c.assetVersion+'-r2.png';card.append(img,el('strong',null,c.name),el('small',null,rarity[c.rarity]+' · '+c.copies.length+' экз.'));
   for(const [i,t] of c.copies.entries()){
    const row=el('div','copy-row');row.append(el('span',null,'№'+(i+1)+' · '+locationLabel(t.instanceId)));
    const actions=el('div','copy-actions'),place=el('button',null,t.placed?'Переместить':'Разместить'),see=el('button',null,'Осмотр');
    place.dataset.place=t.instanceId;see.dataset.inspect=t.instanceId;bindAction(place,()=>{$('album-sheet').close();startDraft(t.instanceId);});bindAction(see,()=>{$('album-sheet').close();inspect(t.instanceId);});actions.append(place,see);row.append(actions);card.append(row);
   }
  }root.append(card);
 }
}
function showAlbum(){if(busy||stale)return;renderAlbum();$('album-sheet').showModal();}
function downloadBlob(blob,file){const url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download=file;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);}
function download(json,file){downloadBlob(new Blob([json],{type:'application/json'}),file);}
function savePhoto(){try{const uri=view.capturePNG(),bytes=Uint8Array.from(atob(uri.slice('data:image/png;base64,'.length)),c=>c.charCodeAt(0));downloadBlob(new Blob([bytes],{type:'image/png'}),'gachabox-'+zone+'-'+Date.now()+'.png');$('photo-status').textContent='PNG передан браузеру для сохранения.';}catch(e){$('photo-status').textContent=message(e);}}
function install(){
 $('home').onclick=()=>switchZone('room');$('glade').onclick=()=>switchZone('glade');$('arrange').onclick=showArrange;
 $('photo').onclick=showPhoto;$('photo-back').onclick=showBrowse;$('photo-save').onclick=savePhoto;$('photo-frame').onclick=()=>{const f=view.stats().focus,next=zone==='glade'?(f==='glade-top'?'glade':'glade-top'):(f==='overview'?'cabinet':'overview');view.setFocus(next,null,true);sync();};$('photo-style').onclick=()=>{if(!busy&&!stale&&state.layout){syncStyle();$('style-sheet').showModal();}};$('album').onclick=$('browse-album').onclick=showAlbum;$('album-close').onclick=()=>$('album-sheet').close();$('editor-done').onclick=showBrowse;$('inspect-back').onclick=showBrowse;
 $('focus').onclick=()=>{if(busy)return;const f=view.stats().focus,next=zone==='glade'?(f==='glade-top'?'glade':'glade-top'):(f==='overview'?'cabinet':'overview');view.setFocus(next);sync();};
 $('instance').onchange=()=>{const id=$('instance').value;if(id)startDraft(id);else{clearDraft();sync();}};
 $('support').onchange=()=>updateDraft({supportId:$('support').value},true);
 $('pos-x').oninput=()=>updateDraft({x:Number($('pos-x').value)});$('pos-z').oninput=()=>updateDraft({z:Number($('pos-z').value)});
 $('rotate').onclick=()=>{if(draft)updateDraft({yaw:canonicalYaw(draft.yaw+Math.PI/12)});};$('snap').onclick=()=>{snap=!snap;if(draft){const p=snap?{x:Math.round(draft.x/.05)*.05,z:Math.round(draft.z/.05)*.05}:{};updateDraft(p);}};
 $('confirm').onclick=()=>{if(draft&&verdict()?.valid)mutate({type:'place',...draft});};$('cancel').onclick=()=>{clearDraft();sync();};$('store-toy').onclick=()=>{if(draft&&committed(draft.instanceId))mutate({type:'store',instanceId:draft.instanceId});};$('auto').onclick=()=>{if(!draft)mutate({type:'auto',target:zone});};
 $('retry').onclick=()=>view.retry();
 $('furniture').onclick=showFurniture;$('furniture-done').onclick=showBrowse;
 $('furniture-select').onchange=()=>{const id=$('furniture-select').value;if(id)startFurniture(id);else{clearDraft();sync();}};
 $('floor-x').oninput=()=>updateFurniture({x:Number($('floor-x').value)});$('floor-z').oninput=()=>updateFurniture({z:Number($('floor-z').value)});
 $('furniture-rotate').onclick=()=>{if(furnitureDraft)updateFurniture({yaw:canonicalYaw(furnitureDraft.yaw+Math.PI/12)});};
 $('furniture-snap').onclick=()=>{snap=!snap;if(furnitureDraft)updateFurniture(snap?{x:Math.round(furnitureDraft.x/.05)*.05,z:Math.round(furnitureDraft.z/.05)*.05}:{});};
 $('furniture-confirm').onclick=()=>{if(furnitureCheck()?.valid)mutate({type:zone==='glade'?'decor':'furniture',...furnitureDraft});};
 $('furniture-cancel').onclick=()=>{clearDraft();sync();};
 $('style').onclick=()=>{if(!busy&&!stale&&state.layout){syncStyle();$('style-sheet').showModal();}};
 $('style-close').onclick=()=>$('style-sheet').close();
 for(const key of Object.keys(STYLES))$('style-'+key).onchange=()=>{const value=$('style-'+key).value;if(!busy&&!stale&&state.layout)mutate({type:'style',key,value});};
 for(const key of Object.keys(GLADE_STYLES))$('glade-'+key).onchange=()=>{const value=$('glade-'+key).value;if(!busy&&!stale&&state.layout)mutate({type:'glade-style',key,value});};
 // In arrange mode, a selected draft owns the pointer before OrbitControls
 // receives it. Project the pointer onto the exact chosen support plane.
 function moveDraft(e){const p=drag?.kind==='furniture'?view.projectFloor(e.clientX,e.clientY):draft?view.projectSupport(e.clientX,e.clientY,draft.supportId):null;if(!p||![p.x,p.z].every(Number.isFinite))return;const quant=v=>snap?Math.round(v/.05)*.05:Math.round(v*1000)/1000,q={x:Math.max(-2,Math.min(2,quant(p.x))),z:Math.max(-2,Math.min(2,quant(p.z)))};if(drag?.kind==='furniture')updateFurniture(q);else updateDraft(q);}
 canvas.addEventListener('pointerdown',e=>{
  if(busy||stale||document.hidden||e.button!==0||$('album-sheet').open||$('backup-sheet').open||$('style-sheet').open)return;
  if((mode==='arrange'&&draft)||(mode==='furniture'&&furnitureDraft)){e.preventDefault();e.stopImmediatePropagation();if(drag)return;drag={id:e.pointerId,kind:mode==='furniture'?'furniture':'toy',previous:{...(mode==='furniture'?furnitureDraft:draft)}};view.lock(true);canvas.setPointerCapture(e.pointerId);moveDraft(e);return;}
  if(!pointer)pointer={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};else pointer.moved=true;
 },{capture:true});
 canvas.addEventListener('pointermove',e=>{if(drag?.id===e.pointerId&&(draft||furnitureDraft)){e.preventDefault();e.stopImmediatePropagation();moveDraft(e);}else if(pointer?.id===e.pointerId&&Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)>7)pointer.moved=true;},{capture:true});
 canvas.addEventListener('pointerup',e=>{
  if(drag?.id===e.pointerId){e.preventDefault();e.stopImmediatePropagation();if(draft||furnitureDraft)moveDraft(e);cancelDrag();return;}
  if(pointer?.id!==e.pointerId)return;const p=pointer;pointer=null;if(p.moved||Math.hypot(e.clientX-p.x,e.clientY-p.y)>7||busy||stale||mode==='inspect'||mode==='photo')return;
  if(mode==='furniture'){const id=view.pickFurniture(e.clientX,e.clientY);if(id)startFurniture(id);return;}const id=view.pick(e.clientX,e.clientY);if(id){if(mode==='arrange')startDraft(id);else inspect(id);}else if(mode==='browse'&&view.pickCabinet(e.clientX,e.clientY)){view.setFocus('cabinet');sync();}
 });
 for(const type of ['pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(drag?.id===e.pointerId){const old=drag.previous,kind=drag.kind;cancelDrag();if(kind==='furniture'&&furnitureDraft)updateFurniture(old);else if(draft)updateDraft(old);}if(pointer?.id===e.pointerId)pointer=null;});
 document.addEventListener('contextmenu',e=>e.preventDefault());
 const suspend=()=>{epoch++;clearPresses();if(draft||furnitureDraft){clearDraft();sync();}else cancelDrag();};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();else refresh();});window.addEventListener('blur',suspend);window.addEventListener('focus',refresh);
 window.addEventListener('pagehide',e=>{suspend();if(e.persisted)return;closed=true;view?.dispose();store?.close();});window.addEventListener('pageshow',e=>{if(e.persisted)refresh();});
 $('backup').onclick=()=>{$('backup-status').textContent='';$('backup-sheet').showModal();};$('backup-close').onclick=()=>$('backup-sheet').close();
 $('export-layout').onclick=async()=>{try{download(await store.exportLayout(),'gachabox-gallery-r3-layout.json');$('backup-status').textContent='Расстановка экспортирована.';}catch(e){$('backup-status').textContent=message(e);}};
 $('recover-layout').onclick=async()=>{try{const json=await store.exportRecovery();if(json===null)throw Error('NO_LAYOUT');download(json,'gachabox-gallery-recovery.json');$('backup-status').textContent='Копия сохранённой расстановки.';}catch(e){$('backup-status').textContent=message(e);}};
 $('import-layout').onclick=()=>$('import-file').click();$('import-file').onchange=async()=>{const f=$('import-file').files?.[0];if(!f||busy)return;busy=true;epoch++;try{if(f.size>100000)throw Error('INVALID_LAYOUT_JSON');state=await store.restoreEmpty(await f.text());stale=false;error='';clearDraft();inspection=null;mode='browse';view.setFocus(overviewFocus());sync();$('backup-status').textContent='Расстановка восстановлена.';}catch(e){$('backup-status').textContent=message(e);}finally{busy=false;$('import-file').value='';sync();}};
 for(const b of document.querySelectorAll('button')){const action=b.onclick;if(typeof action==='function')bindAction(b,()=>action.call(b));}
}
async function boot(){
 try{store=await openRoomStore();view=createGalleryView(canvas,status);install();try{state=await store.getState();}catch(e){quarantine(e);}sync();document.body.dataset.ready='true';
  // Read-only diagnostic projection: no raw hidden box state or mutation API.
  window.galleryState=()=>({zone,mode,busy,stale,draft:draft?{...draft}:null,verdict:verdict(),furnitureDraft:furnitureDraft?{...furnitureDraft}:null,furnitureVerdict:furnitureCheck(),owned:structuredClone(state.owned),layout:structuredClone(state.layout),album:albumView(state.owned,state.layout),visual:view.stats(),supports:view.measureSupports(),furnitureBounds:view.measureFurniture(),gladeBounds:view.measureGlade()});
  window.galleryScreenPoint=pose=>view.screenPoint(pose);
 }catch(e){$('status').textContent='Не удалось открыть галерею';$('error').hidden=false;$('error').textContent=message(e);document.body.dataset.ready='error';}
}
boot();
