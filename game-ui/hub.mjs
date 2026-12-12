import {acquireLease} from '../game-runtime/session.mjs';
import {openGameStore} from '../game-core/store.mjs';
import {ACTIVE_DB as DB_NAME,ACTIVE_CORE,IS_ECONOMY,IS_COLLECTION,IS_ACTIVITIES,IS_SERIES} from './active-rules.mjs';
import {requestFor} from '../game-core/adapters.mjs';
import {MAX_SAVE_BYTES,upgradeI3Save,upgradeToActivitiesSave,upgradeToSeriesSave} from '../game-core/state.mjs';
import {ECONOMY_RULESET,COLLECTION_RULESET,INCOME_RULESET,ACTIVITIES_RULESET} from '../game-core/economy.mjs';
import {localDate} from '../game-core/income.mjs';
import {createActivitiesPanel} from './activities-panel.mjs';
import {createCollectorPanel} from './collector-panel.mjs';
const {decodeSave,encodeSave}=ACTIVE_CORE;
import {registerScene,updateWallet,ready,failure,notice,isLeaving} from './lifecycle.mjs';
const $=id=>document.getElementById(id);
let lease,store,v=null,raw=null,broken=false,busy=false,closed=false,task=Promise.resolve(),bootTask,dateWatch=null;
const collector=IS_COLLECTION?createCollectorPanel((command,message)=>run(async()=>{if(!v)throw Error('NO_PROFILE');v=await store.dispatch(requestFor(v,command));notice(message);collector.message(message)})):null;
const activities=IS_ACTIVITIES?createActivitiesPanel({
 perform:command=>run(async()=>{
  if(!v)throw Error('NO_PROFILE');
  const before=v.activities.last?.id;v=await store.dispatch(requestFor(v,command));
  const last=v.activities.last;
  if(last?.status==='completed'&&last.id!==before){notice('Раунд завершён: +10 монет и +2 жетона.');activities.message('Награда сохранена.')}
  else if(command.type==='daily-gift')notice('Ежедневный подарок получен.');
  else if(command.type==='reserve-gift')notice('Резерв получен.');
 }),
 createProfile:()=>run(async()=>{if(raw!==null)throw Error('RESTORE_REQUIRES_EMPTY_DB');v=await store.getView();notice('Добро пожаловать!')})
}):null;
function download(json,file){
 const url=URL.createObjectURL(new Blob([json],{type:'application/json'})),a=document.createElement('a');
 a.href=url;a.download=file;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
}
function ui(){
 if(closed)return;
 updateWallet(v);
 $('hub-status').textContent=broken?'Сохранение повреждено. Оно не удалено.':v?'Твой коллекционный мир':'Начни с чистого листа';
 $('hub-description').textContent=broken?'Можно сохранить повреждённую копию и восстановить проверенный файл.':v?'Выбирай любую локацию. Игрушки, монетки и обстановка сохраняются вместе.':'Открой автомат, магазин или комнату — будет создан новый профиль. Если есть резервная копия этой версии, импортируй её до начала игры.';
 $('gift').disabled=IS_ECONOMY||busy||!v||broken;
 $('gift').hidden=IS_ECONOMY||!v||broken;
 $('save-export').disabled=busy||!v||broken;
 $('save-import').disabled=busy||!store;
 $('save-recovery').disabled=busy||!store;
 $('save-raw').hidden=!broken;$('save-raw').disabled=busy;
 collector?.render(v,busy,broken);
 activities?.render(v,busy,broken);
 if(IS_COLLECTION)$('i3-import-info').hidden=raw!==null;
}
async function refresh(){
 raw=await store.exportRaw();v=null;broken=false;
 if(raw!==null){
  try{
   v=await store.getView();
   if(v.pending){
    const a=v.pending;
    v=await store.dispatch(requestFor(v,{type:'settle',attemptId:a.id,generation:a.generation,mode:'interrupted',confirmed:false}));
    raw=await store.exportRaw();
   }
  }catch{broken=true;v=null}
 }
 ui();
}
function run(fn){
 if(busy||closed||!store)return Promise.resolve(false);
 busy=true;ui();notice('');
 task=(async()=>{try{await fn();if(!closed)await refresh();return !closed}catch(e){if(!closed){const message=({GIFT_ALREADY_CLAIMED:'Сегодня этот подарок уже получен.',RESERVE_NOT_NEEDED:'Сейчас резерва не требуется.',WRONG_BIN:'Попробуй другую ячейку с таким же знаком.',ROUND_ACTIVE:'Сначала продолжи или закрой текущий раунд.',ROUND_NOT_ACTIVE:'Этот раунд уже закрыт.',UPGRADE_REQUIRES_EMPTY:'Копию прежней версии можно перенести только до начала новой игры.',ATTEMPT_ACTIVE:'Сначала заверши попытку в предыдущей версии.',LAST_COPY_PROTECTED:'Последний экземпляр нельзя отдать.',COPY_PLACED:'Сначала убери игрушку в хранение.',BOX_VIEW_ACTIVE:'Сначала вернись к полке коробочек.',EXCHANGE_COST:'Выбрано неверное количество экземпляров.',RESTORE_CONFLICT:'Этот файл относится к другому профилю или версия изменилась.',RECOVERY_PROFILE:'Копия относится к другому профилю.',RULESET_MISMATCH:'Это сохранение другой версии игры. Оригинальная версия не изменена.',UNSUPPORTED_SAVE:'Версия сохранения не поддерживается.',INVALID_SAVE_JSON:'Файл не является сохранением.'})[e?.message]||'Действие не выполнено: '+String(e?.message??e);notice(message);collector?.message(message);activities?.message(message)}return false}
 finally{busy=false;ui()}})();return task;
}
registerScene({
 canLeave:()=>!busy,
 stop:async()=>{closed=true;if(dateWatch!==null)clearInterval(dateWatch);window.removeEventListener('focus',refreshDate);document.removeEventListener('visibilitychange',refreshDate);await bootTask?.catch(()=>{});await task.catch(()=>{});store?.close();await lease?.release()}
});
function refreshDate(){if(IS_ACTIVITIES&&!busy&&!closed&&v&&!document.hidden&&v.income.date!==localDate())void run(async()=>{})}
async function boot(){
 try{
  lease=await acquireLease(DB_NAME);
  if(isLeaving()){await lease.release();return}
  store=await openGameStore({databaseName:DB_NAME});
  if(isLeaving()){store.close();await lease.release();return}
  await refresh();
  $('gift').addEventListener('click',()=>run(async()=>{
   if(IS_ECONOMY||!v)return;const before=v.wallet;v=await store.dispatch(requestFor(v,{type:'fixture-credit'}));
   notice(before.coins===v.wallet.coins&&before.tokens===v.wallet.tokens?'Пробный подарок уже получен.':'Пробный подарок получен.');
  }));
  $('save-export').addEventListener('click',()=>run(async()=>{download(await store.exportSave(),IS_SERIES?'gachabox-series-b-save.json':IS_ACTIVITIES?'gachabox-activities-b-save.json':IS_COLLECTION?'gachabox-collection-b-save.json':IS_ECONOMY?'gachabox-economy-b-save.json':'gachabox-i2-save.json');notice('Файл передан браузеру для сохранения.')}))
  $('save-raw').addEventListener('click',()=>run(async()=>{download(await store.exportRaw(),'gachabox-damaged-raw.json');notice('Повреждённая копия сохранена отдельно.')}))
  $('save-recovery').addEventListener('click',()=>run(async()=>{
   const value=await store.exportRecovery();if(value===null){notice('Предыдущей резервной копии пока нет.');return}
   let out=value,file='gachabox-recovery-raw.json';
   try{out=encodeSave(JSON.parse(value));file='gachabox-recovery-save.json'}catch{}
   download(out,file);notice('Предыдущая копия передана браузеру.');
  }));
  $('save-import').addEventListener('click',()=>$('save-file').click());
  $('save-file').addEventListener('change',()=>{
   const f=$('save-file').files?.[0];$('save-file').value='';if(!f)return;
   run(async()=>{
    if(f.size>MAX_SAVE_BYTES)throw Error('INVALID_SAVE_SIZE');
    let json=await f.text();
    if(IS_COLLECTION){
     let envelope;try{envelope=JSON.parse(json)}catch{throw Error('INVALID_SAVE_JSON')}
     if(IS_SERIES&&envelope?.format==='gachabox-save'&&[[1,ECONOMY_RULESET],[2,COLLECTION_RULESET],[3,INCOME_RULESET],[4,ACTIVITIES_RULESET]].some(([version,ruleset])=>envelope.version===version&&envelope.state?.ruleset===ruleset)){
      if(raw!==null)throw Error('UPGRADE_REQUIRES_EMPTY');
      const upgraded=upgradeToSeriesSave(json);
      if(!confirm('Перенести копию прогресса в новую версию с несколькими сериями? Исходное сохранение останется неизменным.'))return;
      await store.restoreEmpty(upgraded);notice('Копия прогресса перенесена.');return;
     }
     if(!IS_SERIES&&IS_ACTIVITIES&&envelope?.format==='gachabox-save'&&[[1,ECONOMY_RULESET],[2,COLLECTION_RULESET],[3,INCOME_RULESET]].some(([version,ruleset])=>envelope.version===version&&envelope.state?.ruleset===ruleset)){
      if(raw!==null)throw Error('UPGRADE_REQUIRES_EMPTY');
      const upgraded=upgradeToActivitiesSave(json);
      if(!confirm('Создать копию прежнего прогресса в новой версии? Исходное сохранение останется неизменным.'))return;
      await store.restoreEmpty(upgraded);notice('Копия прогресса перенесена.');return;
     }
     if(!IS_ACTIVITIES&&envelope?.format==='gachabox-save'&&envelope.version===1&&envelope.state?.ruleset===ECONOMY_RULESET){
      if(raw!==null)throw Error('UPGRADE_REQUIRES_EMPTY');
      const upgraded=upgradeI3Save(json);
      if(!confirm('Создать копию прогресса I3 в новой версии? Исходное сохранение останется неизменным.'))return;
      await store.restoreEmpty(upgraded);notice('Копия I3 перенесена. Опыт рассчитан по коллекции.');return;
     }
    }
    const incoming=decodeSave(json);
    if(raw===null){await store.restoreEmpty(json);notice('Сохранение импортировано.');return}
    if(!confirm('Восстановить эту резервную копию? Текущее состояние будет сохранено отдельно.'))return;
    if(broken)await store.restoreCorrupt(json,{confirmed:true,expectedRaw:raw});
    else{
     if(incoming.profileId!==v.profileId)throw Error('RESTORE_CONFLICT');
     await store.replace(json,{confirmed:true,profileId:v.profileId,expectedRevision:v.revision});
    }
    notice('Сохранение восстановлено.');
   });
  });
  if(IS_ACTIVITIES){window.addEventListener('focus',refreshDate);document.addEventListener('visibilitychange',refreshDate);dateWatch=setInterval(refreshDate,30000)}
  ready();
 }catch(e){if(!isLeaving())failure(e)}
}
bootTask=boot();
