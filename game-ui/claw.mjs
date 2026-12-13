import {ForestRig,initPhysics,DT} from '../forest-claw/physics.mjs';
import {createForestView} from '../forest-claw/view.mjs';
import {createSound} from '../src/lab/sound.mjs';
import {bindJoystick} from '../src/lab/joystick.mjs';
import {createClawController} from '../game-runtime/claw.mjs';
import {ACTIVE_RULES,IS_SERIES} from './active-rules.mjs';
import {seriesRegistry} from '../game-series/registry.mjs';
import {PACKED_PROFILES,eligiblePrizes} from '../game-series/claw-stock.mjs';
import {createPackedRig} from '../forest-claw/packed.mjs';
import {verifiedModelBytes} from './series-assets.mjs';
import {createWinPopup} from './claw-win.mjs';
import {getSession,updateWallet,registerScene,ready,failure,notice,isLeaving} from './lifecycle.mjs';
const $=id=>document.getElementById(id);
const phases={idle:'Готов',descend:'Опускаем',grip:'Захват',ascend:'Подъём',travel:'К приёмнику',release:'Отпускаем',settle:'Падение',return:'Возвращаем'};
const keys=new Set(),keyMap={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
let session,rig,claw,view,stick,observer,frameId=0,stopped=false,refilling=false,last=0,acc=0,lastDraw=0,aim=false,winCount=0,drawnFrames=0,fpsTime=0,popup=null,fieldSignature='';
const sound=createSound();
const AIM='gachabox.game.i2.aim';
try{aim=localStorage.getItem(AIM)==='1'}catch{}
function clear(){stick?.clear();keys.clear();last=0;acc=0;sound.moving(false)}
function aimUI(){const b=$('aim-toggle');b.setAttribute('aria-pressed',String(aim));b.textContent=aim?'Прицел: вкл':'Прицел: выкл';$('aim-help').hidden=!aim}
function axes(){const [x,z]=stick?.axes()??[0,0];return [x+Number(keys.has('right'))-Number(keys.has('left')),z+Number(keys.has('down'))-Number(keys.has('up'))]}
function hud(){
 if(stopped||!claw)return;
 const s=claw.status,d=rig.diagnostics();if(popup?.show(s.lastResult))clear();const idle=!popup?.open&&!s.active&&!s.busy&&d.phase==='idle'&&!refilling&&!s.fault;
 updateWallet(s);
 $('phase').textContent=s.fault?'Сохранение недоступно':s.busy?'Сохраняем…':phases[d.phase]||d.phase;
 $('tries').textContent=String(d.attempts);
 $('wins').textContent=IS_SERIES?String(d.remaining)+' / '+String(d.total):String(d.remaining);
 const result=s.lastResult;
 $('result').textContent=s.fault?'Открой игру заново':result?.mode==='finished'?(IS_SERIES&&result.total?'Поймано: '+result.total+' (игрушек: '+result.prizes+', пустышек: '+result.fillers+')':result.prizes?'Поймано: '+result.prizes:'Без приза'):s.earned?'Приз сохранён':d.remaining?'Выбери игрушку':'Автомат пуст';
 $('drop').disabled=!idle||!view||s.wallet.tokens<ACTIVE_RULES.clawCost||!d.remaining;
 $('refill').hidden=!IS_SERIES&&d.remaining>0;
 $('refill').disabled=!idle||(!IS_SERIES&&d.remaining>0);
 stick?.setEnabled(idle);
 $('lab').classList.toggle('win',!!result?.prizes);
 if(s.inventoryCount>winCount)sound.win();winCount=s.inventoryCount;
}
async function newRig(){
 if(stopped||isLeaving())return;
 let nextRig,nextView,signature=fieldSignature;
 if(IS_SERIES){
  let profile=await session.getView();
  // Use the ordinary durable unlock command; not a separate claw-only unlock.
  for(const row of profile.series)if(!row.unlocked&&profile.progress.level>=row.unlockLevel){profile=await session.command({type:'series-unlock',seriesId:row.seriesId})}
  const ids=eligiblePrizes(seriesRegistry,profile.unlocks,profile.discovered),map=Object.fromEntries(ids.map(id=>[id,PACKED_PROFILES[id]]));signature=ids.join('|');
  nextRig=createPackedRig(ids,crypto.getRandomValues(new Uint32Array(1))[0]);
  try{if(!view||signature!==fieldSignature){
   // Dispose old WebGL context before creating replacement to bound GPU use.
   view?.dispose();view=null;
   nextView=await createForestView($('view'),{profiles:map,packed:true,loadBytes:p=>verifiedModelBytes(seriesRegistry.type(p.catalogId).asset)});
  }}catch(e){nextRig.dispose();throw e}
 }else nextRig=new ForestRig('mixed');
 const old=claw;if(old)await old.dispose();
 if(stopped||isLeaving()){nextRig.dispose();nextView?.dispose();return}
 rig=nextRig;if(nextView)view=nextView;fieldSignature=signature;view.setAngle($('angle').getAttribute('aria-pressed')==='true');
 claw=await createClawController(session,rig);
 if(stopped||isLeaving()){await claw.dispose({interrupted:true});return}
 winCount=claw.status.inventoryCount;
 view.render(rig.snapshot(),rig.phase,aim);hud();
}
function frame(now){
 if(stopped)return;
 if(document.hidden){clear();frameId=requestAnimationFrame(frame);return}
 const delta=last?Math.min((now-last)/1000,.1):0;last=now;
 if(!refilling&&claw&&view&&!popup?.open){
  acc+=delta;fpsTime+=delta;const [x,z]=axes();
  while(acc>=DT){if(!claw.tick(x,z)){acc=0;break}acc-=DT}
  const s=claw.status;
  sound.moving(!s.busy&&!s.fault&&(x!==0||z!==0||['descend','ascend','travel','return'].includes(rig.phase)));
  if(!s.busy&&now-lastDraw>=1000/30-1){view.render(rig.snapshot(),rig.phase,aim);lastDraw=now;drawnFrames++}
  hud();
  if(fpsTime>=1){$('fps').textContent=Math.round(drawnFrames/fpsTime)+' FPS';fpsTime=0;drawnFrames=0}
 }
 frameId=requestAnimationFrame(frame);
}
async function refreshField(){
 if(refilling||stopped||popup?.open||claw?.status.active||claw?.status.busy)return;
 clear();refilling=true;hud();try{await newRig()}catch(e){notice('Не удалось пополнить автомат. Открой локацию заново.');if(!view)failure(e)}finally{refilling=false;hud()}
}
async function afterWin(){
 clear();hud();if(!IS_SERIES||stopped||isLeaving())return;
 try{const p=await session.getView();if(p.series.some(row=>!row.unlocked&&p.progress.level>=row.unlockLevel)||eligiblePrizes(seriesRegistry,p.unlocks,p.discovered).join('|')!==fieldSignature)await refreshField()}catch(e){notice('Новые серии появятся при следующем пополнении.')}
}
async function canLeave(){
 if(popup?.open)return false;
 if(refilling||!claw)return !refilling;
 const s=claw.status;
 if(s.busy)return false;
 if(s.active&&!s.fault){
  if(!confirm('Прервать попытку? Жетон не возвращается; пойманные игрушки останутся.'))return false;
  await claw.abandon(true);
 }
 return true;
}
async function stop(){
 stopped=true;clear();cancelAnimationFrame(frameId);observer?.disconnect();
 if(claw)await claw.dispose({interrupted:true});else rig?.dispose();
 view?.dispose();popup?.dispose();sound.setEnabled(false);
}
registerScene({canLeave,stop});
async function boot(){
 try{
  session=await getSession();if(isLeaving())return;
  const initial=await session.getView();updateWallet(initial);
  await initPhysics();if(isLeaving())return;
  if(IS_SERIES)popup=createWinPopup(()=>void afterWin());else {view=await createForestView($('view'));if(isLeaving()){view.dispose();return}}
  await newRig();if(isLeaving())return;
  stick=bindJoystick($('joystick'),()=>sound.unlock());aimUI();
  $('aim-toggle').addEventListener('click',()=>{aim=!aim;try{localStorage.setItem(AIM,aim?'1':'0')}catch{}aimUI()});
  $('angle').addEventListener('click',()=>{const top=$('angle').getAttribute('aria-pressed')!=='true';$('angle').setAttribute('aria-pressed',String(top));$('angle').textContent=top?'Спереди':'Сверху';view?.setAngle(top)});
  $('sound').addEventListener('click',()=>{const on=$('sound').getAttribute('aria-pressed')!=='true';$('sound').setAttribute('aria-pressed',String(on));sound.setEnabled(on)});
  window.addEventListener('keydown',e=>{if(keyMap[e.key]&&!stopped&&!popup?.open){e.preventDefault();keys.add(keyMap[e.key])}});
  window.addEventListener('keyup',e=>{if(keyMap[e.key])keys.delete(keyMap[e.key])});
  window.addEventListener('blur',clear);
  document.addEventListener('visibilitychange',()=>{clear();claw?.setPaused(document.hidden)});
  document.addEventListener('contextmenu',e=>e.preventDefault());
  $('drop').addEventListener('click',async()=>{
   if($('drop').disabled||stopped)return;
   sound.unlock();sound.click();clear();notice('');
   try{const task=claw.start();hud();await task}catch(e){notice(e.message==='INSUFFICIENT_FUNDS'?'Не хватает жетонов.':'Не удалось начать попытку.')}
   hud();
  });
  $('refill').addEventListener('click',async()=>{
   if($('refill').disabled||stopped)return;
   await refreshField();
  });
  const canvas=$('view');
  observer=new ResizeObserver(()=>{
   // Do not clear the packed scene's already rendered framebuffer on the
   // observer's initial redundant notification. Real size changes still resize.
   if(IS_SERIES){
    const dpr=Math.min(window.devicePixelRatio||1,1.5);
    if(canvas.width===Math.floor(Math.max(1,canvas.clientWidth)*dpr)&&canvas.height===Math.floor(Math.max(1,canvas.clientHeight)*dpr))return;
   }
   view?.resize();
  });observer.observe(canvas);
  window.gameClawState=()=>({physics:rig.diagnostics(),runtime:claw.status,resources:view?.resources(),visual:view?.inspect(),popup:!!popup?.open});
  hud();ready();frameId=requestAnimationFrame(frame);
 }catch(e){if(!isLeaving()){failure(e);$('phase').textContent='Ошибка запуска';$('note').textContent=String(e?.message??e)}}
}
void boot();
