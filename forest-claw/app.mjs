import {ForestRig,initPhysics,DT} from './physics.mjs';
import {createForestView} from './view.mjs';
import {createSound} from '../src/lab/sound.mjs';
import {bindJoystick} from '../src/lab/joystick.mjs';
const $=id=>document.getElementById(id);
const names={owl:'Совёнок','mushroom-postman':'Почтальон'};
const phaseNames={idle:'Готов',descend:'Опускаем',grip:'Захват',ascend:'Подъём',travel:'К приёмнику',release:'Отпускаем',settle:'Падение',return:'Возвращаем'};
const keys=new Set();let stick;
const AIM_KEY='gachabox.forest-claw.aim';
let aimEnabled=false;
try{aimEnabled=localStorage.getItem(AIM_KEY)==='1';}catch{}
function syncAim(){const b=$('aim-toggle');b.setAttribute('aria-pressed',String(aimEnabled));b.textContent=aimEnabled?'Прицел: вкл':'Прицел: выкл';$('aim-help').hidden=!aimEnabled;}
const sound=createSound();let rig,view,fixture='mixed',last=0,acc=0,frameCount=0,frameTime=0,shown='',previousWins=0,stopped=false,lastRender=0;
function clear(){stick?.clear();keys.clear();last=0;acc=0;frameCount=0;frameTime=0;sound.moving(false);}
function axes(){const [x,z]=stick?.axes()??[0,0];return [x+(keys.has('right')?1:0)-(keys.has('left')?1:0),z+(keys.has('down')?1:0)-(keys.has('up')?1:0)];}
function hud(){const d=rig.diagnostics(),key=[d.phase,d.attempts,d.wins,d.lastWin].join('|');if(shown===key)return;shown=key;$('phase').textContent=phaseNames[d.phase];$('tries').textContent=d.attempts;$('wins').textContent=d.wins;$('result').textContent=d.phase==='idle'&&d.attempts?(d.lastWin?'Ура! '+(names[d.captured.at(-1)?.assetId]??'+'+d.lastWin):'Без приза'):'Физический стенд';$('drop').disabled=d.phase!=='idle';stick?.setEnabled(d.phase==='idle');document.getElementById('lab').classList.toggle('win',d.wins>0&&d.lastWin>0&&d.phase==='idle');if(d.wins>previousWins)sound.win();previousWins=d.wins;}
function reset(f){clear();rig?.dispose();fixture=f;rig=new ForestRig(f);shown='';previousWins=0;for(const b of document.querySelectorAll('[data-fixture]'))b.setAttribute('aria-pressed',String(b.dataset.fixture===f));hud();}
function fail(e){console.error(e);document.body.dataset.ready='error';$('phase').textContent='Ошибка запуска';$('note').textContent=String(e?.message??e);$('drop').disabled=true;}
function frame(now){
 if(stopped)return;
 if(document.hidden){clear();requestAnimationFrame(frame);return;}
 const realDelta=last?(now-last)/1000:0,delta=Math.min(realDelta,.1);last=now;acc+=delta;frameTime+=realDelta;
 try{const [x,z]=axes();while(acc>=DT){rig.tick(x,z);acc-=DT;}sound.moving(x!==0||z!==0||['descend','ascend','travel','return'].includes(rig.phase));if(now-lastRender>=1000/30-1){view.render(rig.snapshot(),rig.phase,aimEnabled);lastRender=now;if(realDelta>0)frameCount++;}hud();if(frameTime>=1){$('fps').textContent=Math.round(frameCount/frameTime)+' FPS';frameCount=0;frameTime=0;}requestAnimationFrame(frame);}catch(e){fail(e);}
}
async function boot(){
 try{
  if(!document.createElement('canvas').getContext('webgl2'))throw Error('WebGL 2 недоступен');
  await initPhysics();
  view=await createForestView($('view'));reset(fixture);
  stick=bindJoystick($('joystick'),()=>sound.unlock());
  syncAim();$('aim-toggle').addEventListener('click',()=>{aimEnabled=!aimEnabled;try{localStorage.setItem(AIM_KEY,aimEnabled?'1':'0');}catch{}syncAim();});
  const keyMap={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
  window.addEventListener('keydown',e=>{if(keyMap[e.key]){e.preventDefault();keys.add(keyMap[e.key]);}});
  window.addEventListener('keyup',e=>{if(keyMap[e.key])keys.delete(keyMap[e.key]);});
  window.addEventListener('blur',clear);document.addEventListener('visibilitychange',clear);
  document.addEventListener('contextmenu',e=>e.preventDefault());
  $('drop').addEventListener('click',()=>{sound.unlock();sound.click();stick.clear();keys.clear();rig.drop();hud();});
  $('angle').addEventListener('click',()=>{const top=$('angle').getAttribute('aria-pressed')!=='true';$('angle').setAttribute('aria-pressed',String(top));$('angle').textContent=top?'Спереди':'Сверху';$('angle').setAttribute('aria-label',top?'Ракурс спереди':'Ракурс сверху');view.setAngle(top);});
  $('sound').addEventListener('click',()=>{const next=$('sound').getAttribute('aria-pressed')!=='true';$('sound').setAttribute('aria-pressed',String(next));sound.setEnabled(next);});
  fetch('./build-meta.json',{cache:'no-store'}).then(r=>r.json()).then(m=>{$('build').textContent='T3.2 · '+m.head.slice(0,7);}).catch(()=>{});
  for(const b of document.querySelectorAll('[data-fixture]'))b.addEventListener('click',()=>reset(b.dataset.fixture));
  const observer=new ResizeObserver(()=>view.resize());observer.observe($('view'));
  window.addEventListener('pagehide',e=>{clear();if(e.persisted)return;stopped=true;observer.disconnect();rig?.dispose();view?.dispose();});
  // Read-only instrumentation, no fixture mutation or award override.
  window.labState=()=>({...rig.diagnostics(),visual:view.inspect(),resources:view.resources(),aimEnabled,aimVisible:view.aimVisible()});
  view.render(rig.snapshot(),rig.phase,aimEnabled);document.body.dataset.ready='true';requestAnimationFrame(frame);
 }catch(e){fail(e);}
}
boot();
