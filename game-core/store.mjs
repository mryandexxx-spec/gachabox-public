import {gameCoreForRuleset,createSeriesGameCore} from './state.mjs';
import {FIXTURE_RULESET,ECONOMY_RULESET,COLLECTION_RULESET,INCOME_RULESET,ACTIVITIES_RULESET,SERIES_RULESET} from './economy.mjs';
// Fixture namespace is deliberately not the eventual release namespace.
export const DB_NAME='gachabox-game-i1-fixture-v1';
export const ECONOMY_DB_NAME='gachabox-game-economy-b-v1';
export const COLLECTION_DB_NAME='gachabox-game-economy-b-collection-v2';
export const INCOME_DB_NAME='gachabox-game-economy-b-income-v3';
export const ACTIVITIES_DB_NAME='gachabox-game-economy-b-activities-v4';
export const SERIES_DB_NAME='gachabox-game-economy-b-series-v5';
export const REVIEW_DB_NAME='gachabox-game-c6d-private-review-v5';
const seriesTestName=name=>typeof name==='string'&&/^gachabox-game-c6b-test-[a-zA-Z0-9-]{1,100}$/.test(name);
export function rulesetForDatabase(name){
 if(name===DB_NAME||typeof name==='string'&&/^gachabox-game-i1-test-[a-zA-Z0-9-]{1,100}$/.test(name))return FIXTURE_RULESET;
 if(name===ECONOMY_DB_NAME||typeof name==='string'&&/^gachabox-game-i3-test-[a-zA-Z0-9-]{1,100}$/.test(name))return ECONOMY_RULESET;
 if(name===COLLECTION_DB_NAME||typeof name==='string'&&/^gachabox-game-i4-test-[a-zA-Z0-9-]{1,100}$/.test(name))return COLLECTION_RULESET;
 if(name===INCOME_DB_NAME||typeof name==='string'&&/^gachabox-game-i5-test-[a-zA-Z0-9-]{1,100}$/.test(name))return INCOME_RULESET;
 if(name===ACTIVITIES_DB_NAME||typeof name==='string'&&/^gachabox-game-i5bc-test-[a-zA-Z0-9-]{1,100}$/.test(name))return ACTIVITIES_RULESET;
 if(name===SERIES_DB_NAME||name===REVIEW_DB_NAME||seriesTestName(name))return SERIES_RULESET;
 throw Error('UNSAFE_DB_NAME');
}
const STORE='game',KEY='active',RECOVERY='recovery';
function open(name){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open(name,1);let blocked=false;
  req.onupgradeneeded=()=>req.result.createObjectStore(STORE);
  req.onerror=()=>reject(req.error||Error('DB_OPEN'));
  req.onblocked=()=>{blocked=true;reject(Error('DB_BLOCKED'))};
  req.onsuccess=()=>{const db=req.result;if(blocked){db.close();return}db.onversionchange=()=>db.close();resolve(db)};
 });
}
function atomic(db,mode,fn,key=KEY){
 return new Promise((resolve,reject)=>{
  let tx,output,problem;
  try{tx=db.transaction(STORE,mode)}catch(e){reject(e);return}
  tx.oncomplete=()=>resolve(output);tx.onabort=()=>reject(problem||tx.error||Error('DB_ABORTED'));tx.onerror=()=>{};
  const store=tx.objectStore(STORE),req=store.get(key);
  req.onsuccess=()=>{try{const result=fn(req.result);output=result.value;
   if(Object.hasOwn(result,'recovery'))store.put(result.recovery,RECOVERY);
   if(Object.hasOwn(result,'state')&&result.state!==req.result)store.put(result.state,KEY);
  }catch(e){problem=e;tx.abort()}};
 });
}
export async function openGameStore({databaseName=DB_NAME,fixtureOptions={}}={}){
 // No production path accepts arbitrary lab DB names, even through diagnostics.
 return openWithCore(databaseName,fixtureOptions,gameCoreForRuleset(rulesetForDatabase(databaseName)));
}
// Tests use isolated names and compiled neutral definitions; never production DB.
export async function openSeriesTestStore({databaseName,registry,fixtureOptions={}}){
 if(!seriesTestName(databaseName))throw Error('UNSAFE_DB_NAME');
 return openWithCore(databaseName,fixtureOptions,createSeriesGameCore(registry));
}
async function openWithCore(databaseName,fixtureOptions,core){
 const {newGame,validateState,applyCommand,playerView,encodeSave,decodeSave}=core;
 const db=await open(databaseName);let closed=false;
 const run=(mode,fn,key)=>closed?Promise.reject(Error('DB_CLOSED')):atomic(db,mode,fn,key);
 const ensure=raw=>raw===undefined?newGame(fixtureOptions):validateState(raw);
 const current=raw=>{if(raw===undefined)throw Error('NO_PROFILE');return validateState(raw)};
 return Object.freeze({
  getView:()=>run('readwrite',raw=>{const s=ensure(raw);return {state:s,value:playerView(s)}}),
  dispatch:request=>run('readwrite',raw=>{const s=current(raw),next=applyCommand(s,request,{draw:fixtureOptions.draw});return {state:next,value:playerView(next)}}),
  exportSave:()=>run('readonly',raw=>({value:encodeSave(current(raw))})),
  exportRaw:()=>run('readonly',raw=>({value:raw===undefined?null:JSON.stringify(raw)})),
  exportRecovery:()=>run('readonly',raw=>({value:raw===undefined?null:JSON.stringify(raw)}),RECOVERY),
  restoreEmpty:json=>run('readwrite',raw=>{
   const incoming=decodeSave(json);if(raw!==undefined){const old=current(raw);if(encodeSave(old)!==encodeSave(incoming))throw Error('RESTORE_REQUIRES_EMPTY_DB');return {value:playerView(old)}}
   return {state:incoming,value:playerView(incoming)};
  }),
  replace:(json,{confirmed=false,profileId,expectedRevision}={})=>run('readwrite',raw=>{
   const old=current(raw),incoming=decodeSave(json);
   if(!confirmed)throw Error('CONFIRM_RESTORE');
   if(old.profileId!==profileId||incoming.profileId!==profileId||old.revision!==expectedRevision)throw Error('RESTORE_CONFLICT');
   if(old.attempts.some(a=>a.status==='pending'))throw Error('ATTEMPT_ACTIVE');
   const next={...incoming,revision:Math.max(old.revision,incoming.revision)+1};
   validateState(next);encodeSave(next);
   return {state:next,recovery:old,value:playerView(next)};
  }),
  restoreCorrupt:(json,{confirmed=false,expectedRaw}={})=>run('readwrite',raw=>{
   if(raw===undefined||!confirmed||typeof expectedRaw!=='string'||JSON.stringify(raw)!==expectedRaw)throw Error('RECOVERY_CONFLICT');
   let valid=true;try{validateState(raw)}catch{valid=false}
   if(valid)throw Error('USE_NORMAL_RESTORE');
   const incoming=decodeSave(json);if(raw?.profileId!==incoming.profileId)throw Error('RECOVERY_PROFILE');
   const rev=Number.isSafeInteger(raw.revision)&&raw.revision>=0?raw.revision:0;
   const next={...incoming,revision:Math.max(rev,incoming.revision)+1};validateState(next);encodeSave(next);
   return {state:next,recovery:raw,value:playerView(next)};
  }),
  close:()=>{if(!closed){closed=true;db.close()}}
 });
}
