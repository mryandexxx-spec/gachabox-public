// I5A: device-local calendar claims, separate from attempts/losses.
// Offline clock is not an anti-cheat authority.
import {ECONOMY_B as B} from './economy.mjs';
const ok=(v,c)=>{if(!v)throw Error(c)};
const keys=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
export function validDate(day){
 if(typeof day!=='string'||!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(day))return false;
 const d=new Date(day+'T00:00:00.000Z');
 return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===day;
}
export function localDate(now=new Date()){
 const day=String(now.getFullYear())+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
 ok(validDate(day),'INVALID_LOCAL_DATE');return day;
}
const amounts=Object.freeze({
 daily:B.daily,
 coins:Object.freeze({coins:B.reserve.coins,tokens:0}),
 tokens:Object.freeze({coins:0,tokens:B.reserve.tokens})
});
function kindOf(c){
 if(c?.type==='daily-gift'){ok(keys(c,['type']),'INVALID_COMMAND');return 'daily'}
 if(c?.type==='reserve-gift'){ok(keys(c,['type','currency'])&&['coins','tokens'].includes(c.currency),'INVALID_COMMAND');return c.currency}
 throw Error('INVALID_COMMAND');
}
const giftType=c=>c?.type==='daily-gift'||c?.type==='reserve-gift';
const already=(s,date,kind)=>s.incomeEvents.some(e=>e.date===date&&e.kind===kind);
const needs=(s,kind)=>kind==='daily'||(kind==='coins'?s.wallet.coins<B.boxCost:s.wallet.tokens<B.clawCost);
export function claimGift(s,command,id,date){
 const kind=kindOf(command);ok(validDate(date),'INVALID_LOCAL_DATE');
 ok(!s.attempts.some(a=>a.status==='pending'),'ATTEMPT_ACTIVE');
 ok(!already(s,date,kind),'GIFT_ALREADY_CLAIMED');
 ok(needs(s,kind),'RESERVE_NOT_NEEDED');
 const a=amounts[kind];
 s.incomeEvents.push({id,date,kind});s.wallet.coins+=a.coins;s.wallet.tokens+=a.tokens;
}
// Verify each stored grant's exact command receipt and unique kind/date;
// amounts are derived from immutable rules, never from imported amount fields.
// Runtime checks reserve eligibility before writing. Like the rest of the
// offline save, historical dates/claims are not cryptographically attested.
export function incomeCredits(s,eq,canonical){
 const byId=new Map(s.receipts.map(r=>[r.id,r])),ids=new Set(),dates=new Set(),order=[];
 let coins=0,tokens=0;
 for(const e of s.incomeEvents){
  ok(keys(e,['id','date','kind'])&&typeof e.id==='string'&&validDate(e.date)&&Object.hasOwn(amounts,e.kind),'INVALID_INCOME_EVENT');
  const key=e.date+':'+e.kind;ok(!ids.has(e.id)&&!dates.has(key),'DUPLICATE_INCOME_EVENT');
  ids.add(e.id);dates.add(key);order.push(e.id);
  const c=e.kind==='daily'?{type:'daily-gift'}:{type:'reserve-gift',currency:e.kind};
  ok(byId.get(e.id)?.fingerprint===canonical(c),'INCOME_RECEIPT');
  coins+=amounts[e.kind].coins;tokens+=amounts[e.kind].tokens;
 }
 const actual=s.receipts.filter(r=>giftType(JSON.parse(r.fingerprint))).map(r=>r.id);
 ok(eq(actual,order),'INCOME_RECEIPT_ORDER');
 return {coins,tokens};
}
export function incomeView(s,date=localDate()){
 ok(validDate(date),'INVALID_LOCAL_DATE');
 const pending=s.attempts.some(a=>a.status==='pending');
 const status=kind=>{
  const claimed=already(s,date,kind),eligible=needs(s,kind);
  return {...amounts[kind],claimed,eligible,available:!pending&&!claimed&&eligible};
 };
 return {date,daily:status('daily'),reserve:{coins:status('coins'),tokens:status('tokens')}};
}
