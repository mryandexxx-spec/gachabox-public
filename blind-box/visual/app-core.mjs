import {dragProgress,completed,phaseCommand} from './gesture.mjs';
export function startBoxLab({openStore,createScene,seriesLabel='PETIT TREASURES',buildPrefix='B2'}){
const $=id=>document.getElementById(id),canvas=$('view');
const rarity={common:'Обычная',rare:'Редкая',ultra:'Ультраредкая',secret:'Секретная'};
let store,view,scene,selected=null,busy=false,pointer=null,touch2=null,sound=true,ctx=null,uiError='',zoom=1,refreshEpoch=0;
function play(kind){
 if(!sound)return;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume().catch(()=>{});
 const dur=kind==='reveal'?.16:.085,b=ctx.createBuffer(1,Math.floor(ctx.sampleRate*dur),ctx.sampleRate),a=b.getChannelData(0);
 for(let i=0;i<a.length;i++){const t=i/a.length;a[i]=(Math.random()*2-1)*Math.pow(1-t,2)*.14;}
 const s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter();s.buffer=b;f.type='lowpass';f.frequency.value=kind==='bag'?4300:1900;g.gain.value=.35;s.connect(f).connect(g).connect(ctx.destination);s.start();
 if(kind==='reveal'){for(const [i,hz] of [523.25,659.25,783.99].entries()){const o=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime+i*.065;o.type='sine';o.frequency.value=hz;v.gain.setValueAtTime(.055,t);v.gain.exponentialRampToValueAtTime(.001,t+.28);o.connect(v).connect(ctx.destination);o.start(t);o.stop(t+.29);}}
 }catch{}
}
const active=()=>view?.active;
function currentMode(){return active()?.stage??(selected?'inspect':'shelf');}
function releaseCanvas(id){if(id!=null&&canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);}
function clearGesture(){
 const ids=[pointer?.id,touch2?.id],was=pointer?.mode??currentMode();pointer=null;touch2=null;
 for(const id of ids)releaseCanvas(id);
 if(Object.hasOwn(phaseCommand,was))scene?.setProgress(0);
 $('fill').style.width='0%';
}
function selectSlot(i){if(document.hidden||busy||active()||!view?.shelf[i])return;selected=view.shelf[i];zoom=1;sync();}
function status(){if(view&&scene)syncPanel();}
// Physical pointer activation belongs to the press that started it, not to
// a later compatibility click. Keyboard/assistive click remains independent.
const controls=new WeakMap();
function control(button,text,action,hidden=false){
 let c=controls.get(button);
 if(!c){
  c={action:null,press:null,suppressPointerClick:false};controls.set(button,c);
  c.cancel=()=>{
   const p=c.press;c.press=null;
   if(p){c.suppressPointerClick=true;if(button.hasPointerCapture(p.id))button.releasePointerCapture(p.id);}
  };
  button.addEventListener('pointerdown',e=>{
   if(document.hidden||busy||button.disabled||button.hidden||e.button!==0||c.press)return;
   if(e.pointerType==='touch'||e.pointerType==='pen')e.preventDefault();
   c.suppressPointerClick=false;
   c.press={id:e.pointerId,x:e.clientX,y:e.clientY,action:c.action};
   button.setPointerCapture(e.pointerId);
  });
  button.addEventListener('pointerup',e=>{
   if(c.press?.id!==e.pointerId)return;
   const p=c.press;c.cancel();e.preventDefault();
   const r=button.getBoundingClientRect();
   if(!document.hidden&&!busy&&!button.disabled&&!button.hidden&&p.action===c.action&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<=18&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)c.action?.();
  });
  for(const name of ['pointercancel','lostpointercapture'])button.addEventListener(name,e=>{if(c.press?.id===e.pointerId)c.cancel();});
  button.addEventListener('click',e=>{
   if(document.hidden||busy||button.disabled||button.hidden)return;
   if(c.suppressPointerClick&&(e.detail>0||['touch','pen','mouse'].includes(e.pointerType))){e.preventDefault();return;}
   c.action?.();
  });
 }
 // A press that outlives a state change must never execute the next phase.
 const key=currentMode()+'|'+(active()?.boxId??selected?.boxId??'')+'|'+text;
 if(c.key!==key){c.cancel();c.key=key;c.action=action;}
 if(hidden||busy)c.cancel();
 button.hidden=hidden;button.textContent=text;button.disabled=busy;
}
function clearInput(){
 clearGesture();
 for(const button of document.querySelectorAll('button'))controls.get(button)?.cancel();
}
async function refreshVisible(){
 const epoch=++refreshEpoch;
 if(document.hidden||busy)return;
 try{const latest=await store.getView();if(epoch===refreshEpoch&&!document.hidden&&!busy){view=latest;sync();}}catch{}
}
function syncPanel(){
 if(!view||!scene)return;const mode=currentMode(),a=active(),vis=scene.inspect();
 $('count').textContent=view.collection.length;$('phase').textContent=({shelf:'Бутик',inspect:'Выбор',sealed:'Картон', 'carton-open':'Пакетик','bag-open':'Сюрприз',revealed:'Коллекция'})[mode];
 $('step').textContent=({shelf:'ВИТРИНА',inspect:'01 • ОСМОТР',sealed:'02 • КАРТОН','carton-open':'03 • ПАКЕТИК','bag-open':'04 • ИЗВЛЕЧЕНИЕ',revealed:'05 • ЗНАКОМСТВО'})[mode];
 $('title').textContent=({shelf:'Выбери свою коробочку',inspect:'Что внутри?',sealed:'Открой коробочку','carton-open':'Разорви пакетик','bag-open':'Достань малыша',revealed:a?.toy?.name})[mode];
 $('hint').textContent=({shelf:'Коснись коробочки на полке или выбери её номер.',inspect:'Покрути коробочку пальцем. В лаборатории покупка бесплатна.',sealed:'Потяни вверх, чтобы раскрыть картон.','carton-open':'Проведи пальцем в сторону, чтобы разорвать пакет.','bag-open':'Потяни вверх, чтобы достать фигурку.',revealed:vis.loading?'Достаём фигурку…':vis.error?'Игрушка уже сохранена. Можно повторить загрузку модели.':(rarity[a?.toy?.rarity]??'')+' • Вращай пальцем, приближай двумя пальцами.'})[mode];
 $('slots').hidden=mode!=='shelf';$('slots').replaceChildren();if(mode==='shelf')view.shelf.forEach((b,i)=>{const el=document.createElement('button');el.textContent=String(i+1);el.dataset.slot=String(i);el.setAttribute('aria-label','Коробочка '+(i+1));el.disabled=!b||busy;el.onclick=()=>selectSlot(i);$('slots').append(el);});
 control($('back'),mode==='revealed'?'На полку':mode==='inspect'?'На полку':'Позже',()=>{if(active())act('leave');else{selected=null;sync();}},mode==='shelf');
 control($('primary'),({inspect:'Взять коробочку',sealed:'Открыть картон','carton-open':'Разорвать пакет','bag-open':'Достать',revealed:'На полку'})[mode]??'',()=>act(mode==='inspect'?'acquire':mode==='revealed'?'leave':phaseCommand[mode]),mode==='shelf');
 control($('skip'),'Быстро',()=>act('skip'),!Object.hasOwn(phaseCommand,mode));
 control($('retry'),'Повторить загрузку',()=>scene.retry(a.toy.catalogId),!(mode==='revealed'&&vis.error));
 $('meter').hidden=!Object.hasOwn(phaseCommand,mode);
 $('error').hidden=!uiError;$('error').textContent=uiError;
 $('scene-label').textContent=mode==='revealed'?(rarity[a.toy.rarity]??seriesLabel):seriesLabel;
 $('odds').disabled=busy;$('owned').disabled=busy;
}
function sync(){if(!view||!scene)return;if(active())selected=null;else if(selected&&!view.shelf.some(b=>b?.boxId===selected.boxId))selected=null;
 const mode=currentMode(),id=active()?.boxId??selected?.boxId??'';
 scene.setMode(mode,view.shelf,id,active()?.stage==='revealed'?active().toy.catalogId:null);syncPanel();}
async function act(type,id=active()?.boxId??selected?.boxId){
 if(document.hidden||busy||!id||!type)return;refreshEpoch++;busy=true;uiError='';
 try{play(type==='skip'?'reveal':type);syncPanel();view=await store[type](id);if(type==='leave'||type==='acquire'||type==='resume'){selected=null;zoom=1;}clearGesture();sync();}
 catch(e){console.warn('BOX_ACTION_FAILED',type,String(e?.message??e));uiError='Не удалось сохранить действие. Попробуй ещё раз.';try{view=await store.getView();}catch{}clearGesture();sync();}
 finally{busy=false;syncPanel();}
}
function showSheet(kind){
 if(!view||busy)return;clearGesture();const root=$('sheet-body');root.replaceChildren();$('sheet-title').textContent=kind==='odds'?'Шансы серии':'Мои игрушки';
 function row(name,detail,action){const d=document.createElement('div');d.className='item-row';const l=document.createElement('div');l.textContent=name;d.append(l);if(detail){const s=document.createElement('small');s.textContent=detail;d.append(s);}if(action){const b=document.createElement('button');b.textContent='Осмотреть';b.onclick=()=>{$('sheet').close();act('resume',action);};b.disabled=!!active()&&active().boxId!==action;d.append(b);}root.append(d);}
 if(kind==='odds'){for(const r of view.odds.items)row(r.name,(r.weight/100)+'% · '+rarity[r.rarity]);}
 else{for(const r of view.unopened)row('Закрытая коробочка','Открыть позже',r.boxId);for(const r of view.collection)row(r.name,rarity[r.rarity],r.sourceBoxId);if(!root.children.length)row('Пока пусто','Выбери коробочку на полке');}
 $('sheet').showModal();
}
async function boot(){
 try{
  store=await openStore();view=await store.getView();scene=createScene(canvas,status);sync();
  canvas.addEventListener('pointerdown',e=>{
   if(document.hidden||busy||$('sheet').open||e.button!==0)return;e.preventDefault();
   if(pointer!==null){if(currentMode()==='revealed'&&touch2===null&&e.pointerId!==pointer.id){pointer.pinch=true;touch2={id:e.pointerId,x:e.clientX,y:e.clientY,dist:Math.hypot(e.clientX-pointer.lx,e.clientY-pointer.ly),base:zoom};canvas.setPointerCapture(e.pointerId);}return;}
   pointer={id:e.pointerId,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,mode:currentMode(),p:0,pinch:false};canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove',e=>{
   if(document.hidden||!pointer||busy)return;
   if(touch2){if(e.pointerId===touch2.id){touch2.x=e.clientX;touch2.y=e.clientY;}else if(e.pointerId===pointer.id){pointer.lx=e.clientX;pointer.ly=e.clientY;}else return;
    pointer.pinch=true;if(touch2.dist>5){zoom=Math.max(.8,Math.min(1.5,touch2.base*Math.hypot(touch2.x-pointer.lx,touch2.y-pointer.ly)/touch2.dist));scene.setZoom(zoom);}return;}
   if(e.pointerId!==pointer.id||pointer.pinch)return;
   const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y,r=canvas.getBoundingClientRect();
   if(Object.hasOwn(phaseCommand,pointer.mode)){pointer.p=dragProgress(pointer.mode,dx,dy,r.width,r.height);scene.setProgress(pointer.p);$('fill').style.width=pointer.p*100+'%';}
   else if(pointer.mode==='inspect'||pointer.mode==='revealed')scene.rotate(e.clientX-pointer.lx);
   pointer.lx=e.clientX;pointer.ly=e.clientY;
  });
  canvas.addEventListener('pointerup',e=>{
   if(document.hidden){clearInput();return;}
   if(touch2&&e.pointerId===touch2.id){const id=touch2.id;touch2=null;releaseCanvas(id);return;}
   if(!pointer||e.pointerId!==pointer.id)return;const p=pointer,other=touch2?.id;pointer=null;touch2=null;
   releaseCanvas(p.id);releaseCanvas(other);
   if(p.pinch){clearGesture();return;}
   if(p.mode==='shelf'&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<15){const i=scene.pick(e.clientX,e.clientY);if(i!==null)selectSlot(i);}
   else{const type=completed(p.mode,p.p);if(type)act(type);else clearGesture();}
  });
  for(const type of ['pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(e.pointerId===pointer?.id||e.pointerId===touch2?.id)clearGesture();});
  canvas.addEventListener('wheel',e=>{if(!document.hidden&&currentMode()==='revealed'){e.preventDefault();zoom=Math.max(.8,Math.min(1.5,zoom-e.deltaY*.001));scene.setZoom(zoom);}},{passive:false});
  window.addEventListener('blur',clearInput);document.addEventListener('visibilitychange',()=>{refreshEpoch++;clearInput();if(!document.hidden)refreshVisible();});
  document.addEventListener('contextmenu',e=>e.preventDefault());
  $('sound').onclick=()=>{sound=!sound;$('sound').setAttribute('aria-pressed',String(sound));};
  $('odds').onclick=()=>showSheet('odds');$('owned').onclick=()=>showSheet('owned');$('sheet-close').onclick=()=>$('sheet').close();
  fetch('./build-meta.json',{cache:'no-store'}).then(r=>r.json()).then(m=>$('build').textContent=buildPrefix+' · '+m.head.slice(0,7)).catch(()=>{});
  window.boxLabState=()=>({mode:currentMode(),view,selected:selected?.boxId??null,busy,visual:scene.inspect(),slots:scene.slotPoints()});
  document.body.dataset.ready='true';
 }catch(e){$('phase').textContent='Ошибка запуска';$('hint').textContent='Не удалось открыть локальное хранилище или 3D-сцену.';$('error').hidden=false;$('error').textContent=String(e?.message??e);document.body.dataset.ready='error';}
}
return boot();
}
