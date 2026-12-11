import {ClawRig,initPhysics,DT} from './rig.mjs';
const $=id=>document.getElementById(id);
const engine=new URLSearchParams(location.search).get('engine')==='babylon'?'babylon':'three';
const phaseNames={idle:'Готов',descend:'Опускаем',grip:'Захват',ascend:'Подъём',travel:'К приёмнику',release:'Отпускаем',settle:'Падение',return:'Возвращаем'};
const active=new Map(),keys=new Set();
let rig,view,fixture='center',last=0,acc=0,frameCount=0,frameTime=0;
function clear(){active.clear();keys.clear();last=0;acc=0;}
function axes(){const d=new Set([...active.values(),...keys]);return [(d.has('right')?1:0)-(d.has('left')?1:0),(d.has('down')?1:0)-(d.has('up')?1:0)];}
function hud(){const d=rig.diagnostics();$('phase').textContent=phaseNames[d.phase];$('tries').textContent=d.attempts;$('wins').textContent=d.wins;$('result').textContent=d.phase==='idle'&&d.attempts?(d.lastWin?'Ура! +'+d.lastWin:'Без приза'):'Физический стенд';$('drop').disabled=d.phase!=='idle';}
function reset(f){clear();rig?.dispose();fixture=f;rig=new ClawRig(f);for(const b of document.querySelectorAll('[data-fixture]'))b.setAttribute('aria-pressed',String(b.dataset.fixture===f));hud();}
function fail(e){console.error(e);document.body.dataset.ready='error';$('phase').textContent='Ошибка запуска';$('note').textContent=String(e?.message??e);$('drop').disabled=true;}
function frame(now){
 if(document.hidden){clear();requestAnimationFrame(frame);return;}
 const delta=last?Math.min((now-last)/1000,.1):0;last=now;acc+=delta;frameTime+=delta;frameCount++;
 try{const [x,z]=axes();while(acc>=DT){rig.tick(x,z);acc-=DT;}view.render(rig.snapshot());hud();if(frameTime>=1){$('fps').textContent=Math.round(frameCount/frameTime)+' FPS';frameCount=0;frameTime=0;}requestAnimationFrame(frame);}catch(e){fail(e);}
}
async function boot(){
 try{
  $(engine).setAttribute('aria-current','page');
  if(!document.createElement('canvas').getContext('webgl2'))throw Error('WebGL 2 недоступен');
  await initPhysics();
  const adapter=await (engine==='babylon'?import('./babylon.mjs'):import('./three.mjs'));
  view=adapter.createView($('view'));reset(fixture);
  for(const b of document.querySelectorAll('[data-dir]')){
   b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);active.set(e.pointerId,b.dataset.dir);});
   for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,e=>active.delete(e.pointerId));
  }
  const keyMap={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
  window.addEventListener('keydown',e=>{if(keyMap[e.key]){e.preventDefault();keys.add(keyMap[e.key]);}});
  window.addEventListener('keyup',e=>{if(keyMap[e.key])keys.delete(keyMap[e.key]);});
  window.addEventListener('blur',clear);document.addEventListener('visibilitychange',clear);
  document.addEventListener('contextmenu',e=>e.preventDefault());
  $('drop').addEventListener('click',()=>{active.clear();keys.clear();rig.drop();hud();});
  for(const b of document.querySelectorAll('[data-fixture]'))b.addEventListener('click',()=>reset(b.dataset.fixture));
  new ResizeObserver(()=>view.resize()).observe($('view'));
  // Read-only instrumentation, no fixture mutation or award override.
  window.labState=()=>rig.diagnostics();
  view.render(rig.snapshot());document.body.dataset.ready='true';requestAnimationFrame(frame);
 }catch(e){fail(e);}
}
boot();
