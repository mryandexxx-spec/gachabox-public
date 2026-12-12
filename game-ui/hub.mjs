import {acquireLease} from '../game-runtime/session.mjs';
import {openGameStore} from '../game-core/store.mjs';
import {ACTIVE_DB as DB_NAME,ACTIVE_CORE,IS_ECONOMY} from './active-rules.mjs';
import {requestFor} from '../game-core/adapters.mjs';
import {MAX_SAVE_BYTES} from '../game-core/state.mjs';
const {decodeSave,encodeSave}=ACTIVE_CORE;
import {registerScene,updateWallet,ready,failure,notice,isLeaving} from './lifecycle.mjs';
const $=id=>document.getElementById(id);
let lease,store,v=null,raw=null,broken=false,busy=false,closed=false,task=Promise.resolve(),bootTask;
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
 if(busy||closed||!store)return;
 busy=true;ui();notice('');
 task=(async()=>{try{await fn();if(!closed)await refresh()}catch(e){if(!closed)notice(({RESTORE_CONFLICT:'Этот файл относится к другому профилю или версия изменилась.',RECOVERY_PROFILE:'Копия относится к другому профилю.',RULESET_MISMATCH:'Это сохранение другой версии игры. Оригинальная версия не изменена.',UNSUPPORTED_SAVE:'Версия сохранения не поддерживается.',INVALID_SAVE_JSON:'Файл не является сохранением.'})[e?.message]||'Действие не выполнено: '+String(e?.message??e))}
 finally{busy=false;ui()}})();
}
registerScene({
 canLeave:()=>!busy,
 stop:async()=>{closed=true;await bootTask?.catch(()=>{});await task.catch(()=>{});store?.close();await lease?.release()}
});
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
  $('save-export').addEventListener('click',()=>run(async()=>{download(await store.exportSave(),IS_ECONOMY?'gachabox-economy-b-save.json':'gachabox-i2-save.json');notice('Файл передан браузеру для сохранения.')}))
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
    const json=await f.text(),incoming=decodeSave(json);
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
  ready();
 }catch(e){if(!isLeaving())failure(e)}
}
bootTask=boot();
