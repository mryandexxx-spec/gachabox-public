// I5B: original finite round logic. No imported game code, timer, paid entry,
// or RNG shared with the box shelf. A reward is derived only from valid moves.
import {ECONOMY_B as B} from './economy.mjs';
const ok=(v,c)=>{if(!v)throw Error(c)};
const keys=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
const kinds=['pairs','sort'];
const kindsOfCommands=['activity-start','activity-flip','activity-hint','activity-sort','activity-cancel'];
const indexOk=(n,max)=>Number.isInteger(n)&&n>=0&&n<max;
const roundId=(s,n)=>'round:'+s.profileId+':'+n;
const reward=B.minigame;
function randomIndex(n){
 const limit=Math.floor(0x100000000/n)*n,word=new Uint32Array(1);
 do{globalThis.crypto.getRandomValues(word)}while(word[0]>=limit);
 return word[0]%n;
}
function makeBoard(kind){
 const a=kind==='pairs'?Array.from({length:12},(_,i)=>i%6):Array.from({length:12},(_,i)=>i%3);
 for(let i=a.length-1;i>0;i--){const j=randomIndex(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
function validateRound(s,r,n,startId,kind){
 ok(keys(r,['id','startId','kind','board'])&&r.id===roundId(s,n)&&r.startId===startId&&r.kind===kind,'ROUND_BINDING');
 const max=kind==='pairs'?6:3,each=12/max;
 ok(Array.isArray(r.board)&&r.board.length===12&&r.board.every(x=>indexOk(x,max)),'ROUND_BOARD');
 for(let i=0;i<max;i++)ok(r.board.filter(x=>x===i).length===each,'ROUND_BOARD');
}
function startKind(c){ok(keys(c,['type','kind'])&&kinds.includes(c.kind),'INVALID_COMMAND');return c.kind}
function fresh(r){return {round:r,done:new Set(),open:[],hint:false,moves:0}}
function step(a,c){
 ok(a&&c.roundId===a.round.id,'ROUND_NOT_ACTIVE');
 if(c.type==='activity-cancel'){
  ok(keys(c,['type','roundId','confirmed'])&&c.confirmed===true,'CONFIRM_CANCEL');return 'cancelled';
 }
 const {kind,board}=a.round;
 if(c.type==='activity-hint'){
  ok(kind==='pairs'&&keys(c,['type','roundId','enabled'])&&typeof c.enabled==='boolean','INVALID_COMMAND');
  a.hint=c.enabled;return null;
 }
 if(c.type==='activity-flip'){
  ok(kind==='pairs'&&keys(c,['type','roundId','index'])&&indexOk(c.index,12),'INVALID_COMMAND');
  const i=c.index;ok(!a.done.has(i),'CARD_MATCHED');
  if(a.open.length===2)a.open=[];
  if(a.open[0]===i){a.open=[];return null}
  a.open.push(i);
  if(a.open.length===2){
   a.moves++;
   const [x,y]=a.open;
   if(board[x]===board[y]){a.done.add(x);a.done.add(y);a.open=[]}
  }
 }else if(c.type==='activity-sort'){
  ok(kind==='sort'&&keys(c,['type','roundId','index','bin'])&&indexOk(c.index,12)&&indexOk(c.bin,3),'INVALID_COMMAND');
  ok(!a.done.has(c.index),'ITEM_SORTED');ok(board[c.index]===c.bin,'WRONG_BIN');
  a.done.add(c.index);a.moves++;
 }else throw Error('INVALID_COMMAND');
 return a.done.size===12?'completed':null;
}
// Boards are immutable. Receipt order replays moves, so an imported wallet
// cannot claim a round reward merely by setting a terminal flag.
export function replayActivities(s){
 let active=null,last=null,cursor=0;
 const completed={pairs:0,sort:0};
 for(const r of s.receipts){
  const c=JSON.parse(r.fingerprint);
  if(!c.type.startsWith('activity-'))continue;
  ok(kindsOfCommands.includes(c.type),'INVALID_ACTIVITY_RECEIPT');
  if(c.type==='activity-start'){
   const kind=startKind(c);ok(active===null,'ROUND_ACTIVE');
   const round=s.rounds[cursor++];validateRound(s,round,cursor,r.id,kind);
   active=fresh(round);continue;
  }
  const status=step(active,c);
  if(status){
   const {id,kind}=active.round;
   if(status==='completed')completed[kind]++;
   last={id,kind,status};active=null;
  }
 }
 ok(cursor===s.rounds.length,'ORPHAN_ROUND');
 return {active,last,completed};
}
export function activityCredits(s){
 const {completed}=replayActivities(s),n=completed.pairs+completed.sort;
 return {coins:n*reward.coins,tokens:n*reward.tokens};
}
export function activityCommand(s,c,id){
 ok(!s.attempts.some(a=>a.status==='pending'),'ATTEMPT_ACTIVE');
 const {active}=replayActivities(s);
 if(c.type==='activity-start'){
  const kind=startKind(c);ok(active===null,'ROUND_ACTIVE');
  s.rounds.push({id:roundId(s,s.rounds.length+1),startId:id,kind,board:makeBoard(kind)});return;
 }
 if(step(active,c)==='completed'){s.wallet.coins+=reward.coins;s.wallet.tokens+=reward.tokens}
}
export function activityView(s){
 const {active,last,completed}=replayActivities(s);
 const result={completed,last:last?{...last,reward:last.status==='completed'?{...reward}:null}:null,active:null};
 if(active){
  const {round:{id,kind,board},done,open,hint,moves}=active;
  result.active={id,kind,hint,moves,done:kind==='pairs'?done.size/2:done.size,total:kind==='pairs'?6:12,
   cells:board.map((symbol,index)=>{
    const state=done.has(index)?(kind==='pairs'?'matched':'sorted'):kind==='sort'?'available':open.includes(index)?'open':hint?'hint':'hidden';
    return {index,state,symbol:state==='hidden'?null:symbol};
   })};
 }
 return result;
}
