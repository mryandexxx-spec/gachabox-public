import {createBurgerPanel} from './burger-panel.mjs';
// I5: light, accessible DOM games. All game state/rewards are authoritative.
const $=id=>document.getElementById(id);
const motifs=[['●','Круг'],['◆','Ромб'],['★','Звезда'],['♥','Сердце'],['☾','Месяц'],['✿','Цветок']];
const title=k=>k==='pairs'?'Найди пару':'Разложи по местам';
function el(tag,cls,value){const e=document.createElement(tag);if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e}
export function createActivitiesPanel({perform,createProfile}){
 let v=null,locked=true,busy=false,selected=null,roundKey=null;
 const dialog=$('activity-dialog'),grid=$('activity-grid'),bins=$('activity-bins');
 const burger=createBurgerPanel();
 const active=()=>v?.activities.active??null;
 const message=t=>{$('activity-message').textContent=t};
 function send(type,extra={}){
  const r=active();if(locked||!r)return Promise.resolve(false);
  return perform({type,roundId:r.id,...extra});
 }
 async function start(kind){
  if(locked||active())return;
  message('');
  if(await perform({type:'activity-start',kind})){
   if(!dialog.open)dialog.showModal();
  }
 }
 function updateSelection(){
  for(const b of grid.querySelectorAll('button[data-cell]'))b.setAttribute('aria-pressed',String(Number(b.dataset.cell)===selected));
  for(const b of bins.querySelectorAll('button'))b.disabled=locked||selected===null;
 }
 function renderRound(){
  const r=active(),last=v?.activities.last;
  if(r?.id!==roundKey){selected=null;roundKey=r?.id??null}
  $('activity-title').textContent=r?title(r.kind):last?.status==='completed'?'Раунд завершён':'Игровая полка';
  $('activity-progress').textContent=r?(r.kind==='pairs'?'Найдено пар: ':'Разложено: ')+r.done+' / '+r.total:'';
  $('activity-guide').textContent=r?.kind==='pairs'?'Открывай по две карточки. Если они разные, следующий ход закроет их. Подсказка бесплатна.':r?.kind==='sort'?'Выбери предмет, затем ячейку с таким же знаком. Ошибаться можно.':'';
  $('activity-hint').hidden=r?.kind!=='pairs';$('activity-hint').disabled=locked;
  $('activity-hint').setAttribute('aria-pressed',String(!!r?.hint));$('activity-hint').textContent=r?.hint?'Закрыть подсказку':'Показать карточки';
  $('activity-cancel').hidden=!r;$('activity-cancel').disabled=locked;
  $('activity-close').disabled=busy;
  $('activity-finish').hidden=!!r||last?.status!=='completed';
  $('activity-again').hidden=!!r||last?.status!=='completed';$('activity-again').disabled=locked;
  $('activity-finish-text').textContent=last?.status==='completed'?'+10 монет · +2 жетона':'';
  grid.hidden=!r;grid.replaceChildren();bins.hidden=r?.kind!=='sort';bins.replaceChildren();
  if(!r)return;
  if(selected!==null&&!r.cells.some(c=>c.index===selected&&c.state==='available'))selected=null;
  for(const c of r.cells){
   const b=el('button','activity-cell '+c.state);b.type='button';b.dataset.cell=String(c.index);
   const visible=c.symbol!==null;const m=visible?motifs[c.symbol]:null;
   if(visible)b.dataset.symbol=String(c.symbol);
   b.setAttribute('aria-label',(m?m[1]:'Закрытая карточка')+' '+(c.index+1)+(c.state==='matched'?' · пара найдена':c.state==='sorted'?' · на месте':''));
   b.append(el('span','activity-glyph',m?m[0]:'✧'));
   if(c.state==='matched'||c.state==='sorted')b.append(el('span','activity-done','✓'));
   b.disabled=locked||c.state==='matched'||c.state==='sorted';
   b.addEventListener('click',()=>{
    if(locked||active()?.id!==r.id)return;
    message('');
    if(r.kind==='pairs')void send('activity-flip',{index:c.index});
    else{selected=selected===c.index?null:c.index;updateSelection()}
   });
   grid.append(b);
  }
  if(r.kind==='sort')for(let i=0;i<3;i++){
   const b=el('button','activity-bin');b.type='button';b.dataset.bin=String(i);
   b.append(el('span','activity-glyph',motifs[i][0]),el('span','',motifs[i][1]));
   b.addEventListener('click',async()=>{
    if(locked||selected===null||active()?.id!==r.id)return;
    const index=selected;message('');
    if(await send('activity-sort',{index,bin:i})){selected=null;updateSelection()}
   });bins.append(b);
  }
  updateSelection();
 }
 function giftStatus(id,status,amount){
  const b=$(id),note=$(id+'-status');
  b.disabled=locked||!status?.available;
  b.textContent=amount;
  note.textContent=!v?'Начни игру':status?.claimed?'Сегодня получено':status?.available?'Доступно':status?.eligible?'Недоступно сейчас':'Пока достаточно';
 }
 function render(view,isBusy,broken){
  v=view;busy=isBusy;locked=busy||broken||!v||!!v.pending;
  $('income-create').hidden=!!v||broken;$('income-create').disabled=busy||broken;
  giftStatus('income-daily',v?.income.daily,'+20 монет · +4 жетона');
  giftStatus('income-coins',v?.income.reserve.coins,'+10 монет');
  giftStatus('income-tokens',v?.income.reserve.tokens,'+2 жетона');
  const r=active(),completed=v?.activities.completed;
  burger.bind(v?.profileId,locked||!!r);
  $('activity-start-pairs').disabled=locked||!!r;$('activity-start-sort').disabled=locked||!!r;
  $('activity-resume').hidden=!r;$('activity-resume').disabled=locked;
  $('activity-resume').textContent=r?'Продолжить: '+title(r.kind)+' ('+r.done+'/'+r.total+')':'Продолжить';
  $('activity-total').textContent=completed?'Раундов в парах и сортировке: '+(completed.pairs+completed.sort):'Три бесплатные игры';
  const tasks=[['Забрать ежедневный подарок',!!v?.income.daily.claimed],['Сыграть в пары или сортировку',!!completed&&(completed.pairs+completed.sort>0)],['Поставить игрушку на полку',!!v?.room.layout.placements.length]];
  $('income-guide').replaceChildren(...tasks.map(([t,done])=>el('li',done?'done':'',(done?'✓ ':'◇ ')+t)));
  renderRound();
 }
 $('income-create').addEventListener('click',()=>{if(!busy&&!v)void createProfile()});
 $('income-daily').addEventListener('click',()=>{if(!locked)void perform({type:'daily-gift'})});
 for(const currency of ['coins','tokens'])$('income-'+currency).addEventListener('click',()=>{if(!locked)void perform({type:'reserve-gift',currency})});
 $('activity-start-pairs').addEventListener('click',()=>void start('pairs'));
 $('activity-start-sort').addEventListener('click',()=>void start('sort'));
 $('activity-resume').addEventListener('click',()=>{if(!locked&&active()&&!dialog.open){message('');dialog.showModal()}});
 $('activity-close').addEventListener('click',()=>{if(!busy)dialog.close()});
 dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault()});
 $('activity-hint').addEventListener('click',()=>{const r=active();if(r?.kind==='pairs')void send('activity-hint',{enabled:!r.hint})});
 $('activity-cancel').addEventListener('click',async()=>{
  if(locked||!active()||!confirm('Закончить этот раунд без награды? Можно сразу начать новый.'))return;
  if(await send('activity-cancel',{confirmed:true})){message('Раунд отменён. Ничего не списано.');dialog.close()}
 });
 $('activity-again').addEventListener('click',()=>{if(v?.activities.last?.status==='completed')void start(v.activities.last.kind)});
 return Object.freeze({render,message});
}
