import {seriesRegistry} from '../game-series/registry.mjs';
const displayForSeries=id=>seriesRegistry.displayFor(id);
import {ACTIVE_RULES} from './active-rules.mjs';
const $=id=>document.getElementById(id);
const rarity={common:'Обычная',rare:'Редкая',ultra:'Ультраредкая',secret:'Секретная'};
const reasons={COPY_PLACED:'Сначала убери в хранение',BOX_VIEW_ACTIVE:'Сначала вернись к полке коробочек',LAST_COPY_PROTECTED:'Последняя копия защищена'};
const achievements={'first-discovery':'Первая игрушка','two-types':'Два разных вида','four-types':'Четыре разных вида','forest-secrets-completed-v1':'Лесные секреты собраны'};
function el(tag,cls,value){const e=document.createElement(tag);if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e}
export function createCollectorPanel(dispatch){
 const dialog=$('collector-dialog'),list=$('collector-copy-list'),target=$('collector-target');
 let v=null,locked=true,selected=new Set();
 const message=t=>{$('collector-action-status').textContent=t};
 const countByType=()=>{const counts=new Map();for(const i of v?.inventory??[])counts.set(i.catalogId,(counts.get(i.catalogId)||0)+1);return counts};
 function selectedByType(){const counts=new Map();for(const c of v?.collector.copies??[])if(selected.has(c.instanceId))counts.set(c.catalogId,(counts.get(c.catalogId)||0)+1);return counts}
 function targets(){
  const c=v?.collector;if(!c)return [];
  return c.seriesTargets?c.seriesTargets.flatMap(group=>group.targetOptions.map(o=>({...o,seriesId:group.seriesId,value:group.seriesId+':'+o.slot,seriesName:v.series.find(s=>s.seriesId===group.seriesId)?.name??group.seriesId}))):c.targetOptions.map(o=>({...o,value:String(o.slot)}));
 }
 function selectedTarget(){return targets().find(o=>o.value===target.value)}
 function selectionUI(){
  const o=selectedTarget(),n=selected.size,counts=countByType(),chosen=selectedByType(),copies=new Map((v?.collector.copies??[]).map(c=>[c.instanceId,c]));
  $('collector-selection').textContent=o?'Выбрано '+n+' из '+o.cost+' дополнительных экземпляров':'Выбери желаемую игрушку';
  $('collector-exchange').disabled=locked||!o||n!==o.cost||!!o.seriesId&&[...selected].some(id=>copies.get(id)?.seriesId!==o.seriesId);
  for(const input of list.querySelectorAll('input[type=checkbox]')){
   const c=copies.get(input.value),used=chosen.get(c?.catalogId)||0;
   input.checked=selected.has(input.value);
   input.disabled=locked||!c?.eligible||!!o?.seriesId&&c.seriesId!==o.seriesId||(!input.checked&&(!o||n>=o.cost||used>=counts.get(c.catalogId)-1));
  }
 }
 function render(view,busy,broken){
  v=view;locked=busy||broken||!view?.collector;
  const c=v?.collector;
  $('collector-open').disabled=locked;$('collector-close').disabled=busy;
  if(!c){
   $('collector-level').textContent='—';$('collector-xp').textContent='Открой игру, чтобы начать коллекцию.';
   $('collector-progress').value=0;$('collector-achievements').replaceChildren();$('collector-eligibility').textContent='';
   $('collector-certificate').hidden=true;$('collector-duplicates').textContent='';return;
  }
  $('collector-level').textContent=String(v.progress.level);
  const levels=ACTIVE_RULES.xp.levels,xp=v.progress.xp,level=v.progress.level,next=levels[level];
  $('collector-xp').textContent=xp+' XP'+(next!==undefined?' · следующий уровень '+next+' XP':'');
  $('collector-progress').max=next===undefined?1:next-levels[level-1];$('collector-progress').value=next===undefined?1:xp-levels[level-1];
  $('collector-achievements').replaceChildren(...Object.entries(achievements).map(([id,title])=>{
   const done=c.achievements.includes(id),row=el('span','collector-milestone'+(done?' earned':''),(done?'✓ ':'◇ ')+title);row.dataset.earned=String(done);return row
  }));
  $('collector-eligibility').textContent=c.eligibility.nextSeries?'Уровень для следующей серии и автомата достигнут. Новый контент ещё готовится.':c.eligibility.extraDecor?'Уровень для дополнительного декора достигнут. Новый декор ещё готовится.':'Уровень 2 — дополнительный декор; уровень 3 — следующая серия и автомат.';
  if(c.series){
   for(const s of c.series.filter(s=>s.complete&&s.seriesId!=='forest-secrets'))$('collector-achievements').append(el('span','collector-milestone earned','✓ '+(v.series.find(x=>x.seriesId===s.seriesId)?.name??'Серия')+' · собрана'));
   if(v.series.length>1)$('collector-eligibility').textContent='Открывай новые серии в магазине. Уже открытые коллекции остаются доступны.';
  }
  const certificate=$('collector-certificate');certificate.hidden=!c.certificate;
  if(c.series){
   const completed=c.series.filter(s=>s.complete),decorated=completed.filter(s=>displayForSeries(s.seriesId));
   if(decorated.length){
    certificate.hidden=false;certificate.replaceChildren(el('div','eyebrow','СЕРТИФИКАТЫ КОЛЛЕКЦИОНЕРА'));
    for(const s of decorated){
     const d=displayForSeries(s.seriesId),card=el('div','collection-certificate'),img=el('img');img.alt='Сертификат '+s.seriesId;img.loading='lazy';img.src='./assets/'+d.certificate.file;img.style.width='100%';
     card.append(img,el('strong','',v.series.find(x=>x.seriesId===s.seriesId)?.name+' · собрана'),el('p','','Украшение «'+d.rewardName+'» доступно в альбоме.'));certificate.append(card);
    }
   }
  }
  $('collector-duplicates').textContent='Доступно для обмена: '+c.available+' · собрано '+v.discovered.length+' из '+v.room.album.totalTypes+' видов';
  const available=new Set(c.copies.filter(i=>i.eligible).map(i=>i.instanceId));
  selected=new Set([...selected].filter(id=>available.has(id)));
  const previous=target.value,options=targets();target.replaceChildren(...options.map(o=>{const option=el('option','',(o.seriesName?o.seriesName+' · ':'')+o.name+' · '+o.cost+' экз.');option.value=o.value;return option}));
  if(options.some(o=>o.value===previous))target.value=previous;
  const series=selectedTarget()?.seriesId;if(series)selected=new Set([...selected].filter(id=>c.copies.some(x=>x.instanceId===id&&x.seriesId===series)));
  target.disabled=locked;
  const names=new Map(v.room.album.cards.filter(x=>x.discovered).map(x=>[x.catalogId,x]));
  list.replaceChildren(...c.copies.map(copy=>{
   const card=names.get(copy.catalogId),row=el('div','collector-copy');row.dataset.copyId=copy.instanceId;
   const check=document.createElement('input');check.type='checkbox';check.value=copy.instanceId;check.setAttribute('aria-label','Выбрать '+(card?.name??'игрушку')+' '+copy.instanceId.split(':').at(-1));
   const label=el('label','collector-copy-name');label.append(check);
   const detail=el('span','collector-copy-detail');detail.append(el('strong','',(card?.name??'Игрушка')+' · №'+copy.instanceId.split(':').at(-1)));
   detail.append(el('small','',copy.reason?reasons[copy.reason]??'Недоступно':rarity[card?.rarity]??'В хранении'));label.append(detail);row.append(label);
   const sell=el('button','collector-sell','+'+copy.salePrice+' мон.');sell.type='button';sell.dataset.sellId=copy.instanceId;sell.disabled=locked||!copy.eligible;sell.setAttribute('aria-label','Продать '+(card?.name??'игрушку')+' за '+copy.salePrice+' монет');
   check.addEventListener('change',()=>{if(check.checked)selected.add(copy.instanceId);else selected.delete(copy.instanceId);selectionUI();message('')});
   sell.addEventListener('click',()=>{if(locked||!copy.eligible)return;if(!confirm('Продать '+(card?.name??'игрушку')+' №'+copy.instanceId.split(':').at(-1)+' за '+copy.salePrice+' монет?'))return;
    dispatch({type:'sell',instanceId:copy.instanceId,confirmed:true},'Продано: +'+copy.salePrice+' монет.');
   });
   row.append(sell);return row;
  }));
  if(!c.copies.length)list.append(el('p','collector-empty','Пока нет игрушек. Получи первую в магазине или автомате.'));
  selectionUI();
 }
 $('collector-open').addEventListener('click',()=>{if(locked)return;message('');dialog.showModal()});
 $('collector-close').addEventListener('click',()=>{if(!$('collector-close').disabled)dialog.close()});
 dialog.addEventListener('cancel',e=>{if(locked&&v?.collector)e.preventDefault()});
 target.addEventListener('change',()=>{selected.clear();message('');selectionUI()});
 $('collector-clear').addEventListener('click',()=>{if(locked)return;selected.clear();message('');selectionUI()});
 $('collector-exchange').addEventListener('click',()=>{
  const o=selectedTarget();if(locked||!o||selected.size!==o.cost)return;
  if(!confirm('Обменять '+o.cost+' выбранных экземпляров на «'+o.name+'»? Последние копии останутся у тебя.'))return;
  dispatch({type:'exchange',instanceIds:[...selected],targetSlot:o.slot,confirmed:true,...(o.seriesId?{seriesId:o.seriesId}:{})},'Обмен выполнен. Новая игрушка в коллекции.');
 });
 return Object.freeze({render,message,isOpen:()=>dialog.open});
}
