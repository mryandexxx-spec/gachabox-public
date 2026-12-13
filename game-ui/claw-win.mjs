import {seriesRegistry} from '../game-series/registry.mjs';
import {GEOMETRY} from '../room/core/placement.mjs';
const labels={common:'Обычная',rare:'Редкая',ultra:'Ультраредкая',secret:'Секретная'};
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
export function createWinPopup(onClose){
 const dlg=el('dialog','claw-win');dlg.id='claw-win';dlg.setAttribute('aria-labelledby','claw-win-title');
 const panel=el('div','claw-win-panel'),spark=el('div','claw-win-sparks','✧　✦　✧');spark.setAttribute('aria-hidden','true');
 const label=el('p','claw-win-eyebrow','ПОЗДРАВЛЯЕМ'),title=el('h2','', 'Твой выигрыш!');title.id='claw-win-title';
 const summary=el('p','claw-win-summary');summary.id='claw-win-summary';
 const cards=el('div','claw-win-cards'),caption=el('p','claw-win-caption');
 const done=el('button','claw-win-done','Продолжить игру');done.type='button';done.id='claw-win-done';done.addEventListener('click',()=>dlg.close());
 panel.append(spark,label,title,summary,cards,caption,done);dlg.append(panel);document.body.append(dlg);
 let shown=null;dlg.addEventListener('close',()=>onClose?.());
 function show(result){
  if(!result||result.mode!=='finished'||!Array.isArray(result.items)||result.attemptId===shown||dlg.open)return false;
  const prizes=result.items.length,fillers=result.fillers??0,total=prizes+fillers;
  if(!Number.isSafeInteger(fillers)||fillers<0||!total)return false;
  cards.replaceChildren();cards.classList.toggle('claw-win-many',total>2);cards.scrollTop=0;
  for(const [i,item] of result.items.entries()){
   const type=seriesRegistry.type(item.catalogId),row=seriesRegistry.get(type.seriesId).itemById(item.catalogId),g=seriesRegistry.geometryFor(item.catalogId)??GEOMETRY.items.find(x=>x.catalogId===item.catalogId);
   const card=el('article','claw-win-card');card.style.setProperty('--delay',Math.min(i,5)*85+'ms');const art=el('div','claw-win-art'),img=el('img');img.alt=row.name;
   img.src='./assets/'+(g?.preview??'previews/'+type.asset.assetId+'-v'+type.asset.assetVersion+'-r2.png');art.append(img);
   card.append(art,el('strong','',row.name),el('span','claw-win-rarity',item.newDiscovery?'Новая в коллекции · '+labels[row.rarity]:labels[row.rarity]));cards.append(card);
  }
  if(fillers){
   const card=el('article','claw-win-card claw-win-filler'),art=el('div','claw-win-art claw-win-filler-art'),ball=el('span','claw-win-ball');ball.setAttribute('aria-hidden','true');art.append(ball);
   card.append(art,el('strong','','Пустышки × '+fillers),el('span','claw-win-rarity','Не входят в коллекцию'));cards.append(card);
  }
  dlg.classList.toggle('claw-win-only-fillers',!prizes);label.textContent=prizes?'ПОЗДРАВЛЯЕМ':'РЕЗУЛЬТАТ ПОПЫТКИ';
  title.textContent=prizes?(total===1?'Твой выигрыш!':'Поймано: '+total):'Пойманы пустышки';
  summary.textContent='Игрушки: '+prizes+' · Пустышки: '+fillers+' · Всего: '+total;
  summary.dataset.prizes=String(prizes);summary.dataset.fillers=String(fillers);summary.dataset.total=String(total);
  caption.textContent=prizes?(fillers?'Игрушки уже в коллекции. Пустышки не дают наград.':'Игрушки уже в твоей коллекции.'):'На этот раз без коллекционной игрушки.';
  dlg.showModal();cards.scrollTop=0;shown=result.attemptId;return true;
 }
 return {show,get open(){return dlg.open},dispose(){dlg.remove()}};
}
