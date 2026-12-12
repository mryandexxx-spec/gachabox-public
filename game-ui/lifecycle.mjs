import {openGameSession} from '../game-runtime/session.mjs';
import {ACTIVE_DB} from './active-rules.mjs';
let sessionTask=null,hooks={},leaving=false,navBusy=false,enabled=false,stopTask=null;
const $=id=>document.getElementById(id);
export const isLeaving=()=>leaving;
export function updateWallet(v){
 const wallet=v?.wallet;
 $('game-coins').textContent=wallet?String(wallet.coins):'—';
 $('game-tokens').textContent=wallet?String(wallet.tokens):'—';
 $('game-count').textContent=v?String(v.inventory?.length??v.inventoryCount??0):'—';
}
export function notice(s=''){const e=$('game-notice');e.textContent=s;e.hidden=!s}
export function registerScene(value){if(leaving)throw Error('GAME_LEAVING');hooks=value}
export function getSession(){
 if(leaving)return Promise.reject(Error('GAME_LEAVING'));
 if(!sessionTask)sessionTask=openGameSession({databaseName:ACTIVE_DB}).then(async s=>{
  if(leaving){await s.close();throw Error('GAME_LEAVING')}
  return s;
 });
 return sessionTask;
}
export async function fullView(){const v=await (await getSession()).getView();if(!leaving)updateWallet(v);return v}
function navState(){
 for(const b of document.querySelectorAll('[data-game-route]'))b.disabled=!enabled||navBusy||leaving||b.hasAttribute('aria-current');
}
export function enableNavigation(){enabled=true;navState()}
export function ready(){document.body.dataset.ready='true';enableNavigation()}
export function failure(e){document.body.dataset.ready='error';notice(e?.message==='GAME_ALREADY_OPEN'?'Игра уже открыта. Закрой другое окно GachaBox и повтори вход.':e?.message==='GAME_LOCK_UNAVAILABLE'?'Браузер не поддерживает безопасную игровую сессию. Сохранение не изменено.':'Не удалось открыть игру. В «Бутике» доступны сохранения.');enableNavigation()}
async function shutdown(){
 if(stopTask)return stopTask;
 leaving=true;navState();
 stopTask=(async()=>{
  // The scene stops input and rendering before the first asynchronous release.
  try{await hooks.stop?.()}finally{
   if(sessionTask){const s=await sessionTask.catch(()=>null);await s?.close()}
  }
 })();
 return stopTask;
}
const routes=new Set(['index.html','claw.html','boxes.html','room.html']);
export async function goTo(route){
 if(!routes.has(route)||!enabled||navBusy||leaving)return false;
 navBusy=true;navState();notice('');
 try{
  if(hooks.canLeave&&!await hooks.canLeave()){notice('Сначала дождись завершения текущего действия.');return false}
  await shutdown();
  location.replace(new URL(route,document.baseURI).href);return true;
 }catch(e){notice('Не удалось перейти. Открой игру заново.');return false}
 finally{navBusy=false;navState()}
}
// Pointer activation belongs to the press; compatibility clicks cannot open
// a different scene after a dialog or panel retargeted the release.
for(const b of document.querySelectorAll('[data-game-route]')){
 let press=null;
 const cancel=()=>{const p=press;press=null;if(p&&b.hasPointerCapture(p.id))b.releasePointerCapture(p.id)};
 b.addEventListener('pointerdown',e=>{
  if(b.disabled||press||e.button!==0)return;
  if(e.pointerType==='touch'||e.pointerType==='pen')e.preventDefault();
  press={id:e.pointerId,x:e.clientX,y:e.clientY};b.setPointerCapture(e.pointerId);
 });
 b.addEventListener('pointerup',e=>{
  if(press?.id!==e.pointerId)return;const p=press;cancel();e.preventDefault();const r=b.getBoundingClientRect();
  if(!b.disabled&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<=18&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)void goTo(b.dataset.gameRoute);
 });
 for(const type of ['pointercancel','lostpointercapture'])b.addEventListener(type,e=>{if(press?.id===e.pointerId)cancel()});
 b.addEventListener('click',e=>{e.preventDefault();if(!b.disabled&&e.detail===0&&!e.pointerType)void goTo(b.dataset.gameRoute)});
}
navState();
window.addEventListener('pagehide',()=>{void shutdown().catch(()=>{})});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
