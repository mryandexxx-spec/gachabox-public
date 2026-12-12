import assert from 'node:assert/strict';
import {BLUE,clawView,roomArt} from '../theme-blue/palette.mjs';
import * as C6 from './series-transforms.mjs';
const once=(s,a,b)=>{assert.equal(s.split(a).length,2,'expected exact source boundary: '+a.slice(0,90));return s.replace(a,b)};
export const sourceLocks={
 'forest-box/app.mjs':'aa182085027a7a2b5c5f55930adae5d9b99d5965',
 'forest-box/loader.mjs':'dd25e6b11b48a5f24091797a9fa86784b95d12d7',
 'blind-box/visual/app-core.mjs':'18c0e2c5ed015208817cd3b323976cbeb13eaeab',
 'blind-box/visual/scene.mjs':'72811ea4d6ba90a5d3239453b2e47600700e01c8',
 'forest-claw/view.mjs':'0a14ea9ed5e5a85a335a52cfd31cb0a9bf197fc0',
 'room-r3/app.mjs':'c9c8b4b0761e943b6bd5f33db85d82cace437912',
 'room-r3/visual/view.mjs':'3ffd2a28ba9ab5e354862ff74ba1af42113d3746',
 'room-r2/visual/art.mjs':'cffadfd8fb27e9c2d8af1ec6a61649161ad50b55'
};
function boxApp(s){
 s=once(s,"import {openForestBoxStore} from './core.mjs';","import {openIntegratedBoxStore} from '../game-ui/box-binding.mjs';");
 return once(s,"openStore:openForestBoxStore","openStore:openIntegratedBoxStore");
}
function boxCore(s,{boxCost=3}={}){
 s="import {registerScene,ready,failure,isLeaving} from '../../game-ui/lifecycle.mjs';\n"+s;
 s=once(s,"refreshEpoch=0;","refreshEpoch=0,closed=false;");
 s=once(s,"function status(){if(view&&scene)","function status(){if(!closed&&view&&scene)");
 s=once(s,"if(document.hidden||busy)return;\n try{const latest","if(closed||document.hidden||busy)return;\n try{const latest");
 s=once(s,"if(epoch===refreshEpoch&&!document.hidden&&!busy)","if(!closed&&epoch===refreshEpoch&&!document.hidden&&!busy)");
 s=once(s,"if(!view||!scene)return;const mode","if(closed||!view||!scene)return;const mode");
 s=once(s,"function sync(){if(!view||!scene)return;","function sync(){if(closed||!view||!scene)return;");
 s=once(s,"if(document.hidden||busy||!id||!type)return;","if(closed||document.hidden||busy||!id||!type)return;");
 s=once(s,"view=await store[type](id);if(type","view=await store[type](id);if(closed)return;if(type");
 s=once(s,"catch(e){console.warn('BOX_ACTION_FAILED'","catch(e){if(closed)return;console.warn('BOX_ACTION_FAILED'");
 s=once(s,"uiError='Не удалось сохранить действие. Попробуй ещё раз.';","uiError=e?.message==='INSUFFICIENT_FUNDS'?'Не хватает монет.':'Не удалось сохранить действие. Попробуй ещё раз.';");
 s=once(s,"catch{}clearGesture();sync();}\n finally{busy=false;syncPanel();}","catch{}if(!closed){clearGesture();sync();}}\n finally{busy=false;if(!closed)syncPanel();}");
 s=once(s,"В лаборатории покупка бесплатна.",boxCost===3?"Цена: 3 монетки.":"Цена: "+boxCost+" монет.");
 s=once(s,"inspect:'Взять коробочку'","inspect:'Купить · "+boxCost+(boxCost===3?" монетки'":" монет'"));
 s=once(s,"kind==='odds'?'Шансы серии':'Мои игрушки'","kind==='odds'?'Шансы серии':'Игрушки из коробочек'");
 s=once(s,"store=await openStore();view=await store.getView();scene=createScene(canvas,status);sync();","store=await openStore();if(isLeaving())return;view=await store.getView();if(isLeaving())return;scene=createScene(canvas,status);registerScene({canLeave:()=>!busy,stop:()=>{closed=true;refreshEpoch++;clearInput();scene.dispose();store.close();ctx?.close().catch(()=>{})}});sync();");
 s=once(s,"document.body.dataset.ready='true';","ready();");
 s=once(s,"document.body.dataset.ready='error';","failure(e);");
 return s;
}
function boxScene(s){
 s=once(s,"renderer.setClearColor('#ead9ce')","renderer.setClearColor('#dceaf4')");
 s=once(s,"frameElapsed=0;\n const picks","frameElapsed=0,disposed=false;\n const picks");
 const i=s.indexOf(' function addShelf('),j=s.indexOf(' function cameraFit(');assert.ok(i>=0&&j>i);
 const part=s.slice(i,j).replaceAll('palette.cream',"'#dceaf4'").replaceAll('palette.wood',"'#789bb8'").replaceAll('palette.rose',"'#bfd7ea'").replaceAll('palette.lilac',"'#f7f4ee'").replaceAll("'#e7d4da'","'#dceaf4'");
 s=s.slice(0,i)+part+s.slice(j);
 s=once(s,"frame=0;if(document.hidden)return;","frame=0;if(disposed||document.hidden)return;");
 s=once(s,"if(!frame&&!document.hidden)frame=requestAnimationFrame(draw)","if(!disposed&&!frame&&!document.hidden)frame=requestAnimationFrame(draw)");
 s=once(s,"dispose(){observer.disconnect();","dispose(){if(disposed)return;disposed=true;observer.disconnect();");
 return s;
}
function roomApp(s){
 s=once(s,"import {openRoomStore} from './core/store.mjs';","import {openRoomStore,albumView,placementVerdict,furnitureVerdict,decorVerdict} from '../game-ui/room-binding.mjs';\nimport {registerScene,ready,failure,isLeaving,goTo} from '../game-ui/lifecycle.mjs';");
 s=once(s,"locationOf,placementVerdict,furnitureVerdict,decorVerdict,itemGeometry","locationOf,itemGeometry");
 s=once(s,"import {albumView} from '../room/core/album.mjs';\n","");
 s=once(s,"function status(){if(!view)return;","function status(){if(closed||!view)return;");
 s=once(s,"function sync(){\n const a=","function sync(){\n if(closed)return;const a=");
 s=once(s,"store.commit(command,previous.revision,previous.source?.sessionId??null)","store.commit(command,previous.revision,previous.source?.sessionId??null,state.owned.source?.revision)");
 s=once(s,"window.addEventListener('pagehide',e=>{suspend();if(e.persisted)return;closed=true;view?.dispose();store?.close();});window.addEventListener('pageshow',e=>{if(e.persisted)refresh();});","");
 s=once(s,"$('backup').onclick=()=>{$('backup-status').textContent='';$('backup-sheet').showModal();};$('backup-close').onclick=()=>$('backup-sheet').close();","$('backup').onclick=()=>goTo('index.html');");
 const lines=s.split('\n'),filtered=lines.filter(l=>!["$('export-layout').onclick=","$('recover-layout').onclick=","$('import-layout').onclick="].some(k=>l.trim().startsWith(k)));assert.equal(lines.length-filtered.length,3);s=filtered.join('\n');
 s=once(s,"store=await openRoomStore();view=createGalleryView(canvas,status);install();","store=await openRoomStore();if(isLeaving())return;view=createGalleryView(canvas,status);registerScene({canLeave:()=>!busy,stop:()=>{closed=true;epoch++;clearPresses();cancelDrag();view?.dispose();store?.close()}});install();");
 s=once(s,"sync();document.body.dataset.ready='true';","sync();ready();");
 s=once(s,"document.body.dataset.ready='error';","failure(e);");
 return s;
}
export const transforms={
 'forest-box/app.mjs':(s,o)=>o.series?C6.seriesBoxApp(boxApp(s)):boxApp(s),
 'forest-box/loader.mjs':(s,o)=>{const a=once(s,"'assets/toys/'+record.file","'assets/'+record.file");return o.series?C6.seriesBoxLoader(a):a},
 'blind-box/visual/app-core.mjs':(s,o)=>o.series?C6.seriesBoxCore(boxCore(s,o),o):boxCore(s,o),
 'blind-box/visual/scene.mjs':(s,o)=>o.series?C6.seriesBoxScene(boxScene(s)):boxScene(s),
 'forest-claw/view.mjs':clawView,
 'room-r3/app.mjs':(s,o)=>o.series?C6.seriesRoomApp(roomApp(s)):roomApp(s),
 'room-r3/visual/view.mjs':(s,o)=>o.series?C6.seriesRoomView(s):s,
 'room-r2/visual/art.mjs':roomArt
};
const routes=[['index.html','✦','Бутик'],['claw.html','✧','Автомат'],['boxes.html','▣','Коробки'],['room.html','⌂','Комната']];
export function chrome(current){
 return '<div class="game-chrome"><div class="game-wallet" aria-label="Игровой кошелёк"><span><i></i><b id="game-coins">—</b> монет</span><span><i class="token"></i><b id="game-tokens">—</b> жетонов</span><span><i class="toy"></i><b id="game-count">—</b> игрушек</span></div><nav id="game-nav" aria-label="Локации">'+routes.map(([path,icon,label])=>'<button type="button" disabled data-game-route="'+path+'"'+(path===current?' aria-current="page"':'')+'><span aria-hidden="true">'+icon+'</span>'+label+'</button>').join('')+'</nav><p id="game-notice" role="status" hidden></p></div>';
}
export function pageHTML(s,page,{economy=false,collection=false,activities=false,series=false}={}){
 const file=page==='claw'?'claw.html':page==='boxes'?'boxes.html':page==='room'?'room.html':'index.html';
 if(page==='hub'){
  if(economy){
   s=once(s,'<h2>Подарок</h2><p>Пробный подарок: 5 монет и 2 жетона, один раз. Настоящий баланс ещё не утверждён.</p><button id="gift" disabled>Получить подарок</button>','<h2>Экономика B · I3</h2><p>Старт: 50 монет и 10 жетонов. Коробочка — 10, захват — 1. Ежедневные подарки, обмен, уровни и бесплатные мини-игры подключаются на следующих этапах. Это отдельная тестовая версия, не релиз.</p><button id="gift" disabled hidden>Подарок</button>');
  }
  if(collection){
   s=once(s,'<div class="hub-card"><h2>Экономика B · I3</h2><p>Старт: 50 монет и 10 жетонов. Коробочка — 10, захват — 1. Ежедневные подарки, обмен, уровни и бесплатные мини-игры подключаются на следующих этапах. Это отдельная тестовая версия, не релиз.</p><button id="gift" disabled hidden>Подарок</button></div>',"<div class=\"hub-card\" id=\"collector-card\"><h2>Коллекционер</h2><div class=\"collector-head\"><div class=\"collector-seal\" aria-label=\"Уровень\"><span id=\"collector-level\">—</span></div><div><h2>Личный уровень</h2><p id=\"collector-xp\"></p></div></div><progress id=\"collector-progress\" class=\"collector-progress\" value=\"0\" max=\"1\" aria-label=\"Прогресс до следующего уровня\"></progress><p id=\"collector-duplicates\"></p><div id=\"collector-achievements\" class=\"collector-milestones\"></div><p id=\"collector-eligibility\" class=\"collector-card-text\"></p><div id=\"collector-certificate\" class=\"collector-certificate\" hidden><div class=\"eyebrow\">СЕРТИФИКАТ КОЛЛЕКЦИОНЕРА</div><strong>Лесные секреты · собраны</strong><p>Награда +20 монет и +4 жетона получена. Тематический декор станет доступен после его допуска.</p></div><button id=\"collector-open\" disabled>Дубликаты · продажа и обмен</button><button id=\"gift\" hidden disabled>Подарок</button></div>");
   s=once(s,'<h2>Сохранения</h2>',"<h2>Сохранения</h2><p id=\"i3-import-info\">Можно начать заново или импортировать резервную копию I3 до первого входа в локацию. Исходная игра останется неизменной.</p>");
   s=once(s,'</head>','<link rel="stylesheet" href="./collector.css"></head>');
   s=once(s,'</main>',"</main><dialog id=\"collector-dialog\" aria-label=\"Дубликаты\"><div class=\"collector-dialog-head\"><h2>Дубликаты</h2><button id=\"collector-close\">Закрыть</button></div><p class=\"collector-dialog-note\">Последняя копия каждого вида остаётся у тебя. Размещённые игрушки сначала убери в хранение.</p><label class=\"collector-target-row\">Желаемая игрушка<select id=\"collector-target\"></select></label><div id=\"collector-copy-list\" class=\"collector-copy-list\" aria-label=\"Экземпляры коллекции\"></div><p id=\"collector-selection\" class=\"collector-selection\"></p><p id=\"collector-action-status\" role=\"status\"></p><div class=\"collector-dialog-actions\"><button id=\"collector-clear\">Снять выбор</button><button id=\"collector-exchange\" disabled>Обменять</button></div></dialog>");
  }
  if(activities){
   s=once(s,'<div class="hub-card" id="collector-card">',"<div class=\"hub-card\" id=\"income-card\"><div class=\"income-intro\"><div class=\"income-icon\" aria-hidden=\"true\">✦</div><div><h2>Подарки</h2><p>Бесплатное пополнение, без пропусков и штрафов.</p></div></div><button id=\"income-create\" disabled>Начать игру</button><div class=\"income-row\"><div><strong>Ежедневный подарок</strong><small id=\"income-daily-status\"></small></div><button id=\"income-daily\" disabled>+20 монет · +4 жетона</button></div><div class=\"income-row\"><div><strong>Резерв монет</strong><small id=\"income-coins-status\"></small></div><button id=\"income-coins\" disabled>+10 монет</button></div><div class=\"income-row\"><div><strong>Резерв жетонов</strong><small id=\"income-tokens-status\"></small></div><button id=\"income-tokens\" disabled>+2 жетона</button></div></div><div class=\"hub-card\" id=\"activities-card\"><h2>Игровая полка</h2><p>За каждый завершённый раунд — 10 монет и 2 жетона. Бесплатно, без таймера.</p><div class=\"activity-choices\"><button id=\"activity-start-pairs\" disabled><span aria-hidden=\"true\">✧ ✧</span><strong>Найди пару</strong><small>6 пар карточек</small></button><button id=\"activity-start-sort\" disabled><span aria-hidden=\"true\">● ◆ ★</span><strong>Разложи по местам</strong><small>12 предметов</small></button></div><button id=\"activity-resume\" hidden disabled>Продолжить</button><p id=\"activity-total\"></p><h2>Идеи для игры</h2><p>Необязательные занятия, без сроков и дополнительных наград.</p><ul id=\"income-guide\" class=\"income-guide\"></ul></div><div class=\"hub-card\" id=\"collector-card\">");
   s=once(s,'Можно начать заново или импортировать резервную копию I3 до первого входа в локацию. Исходная игра останется неизменной.','Можно начать заново или импортировать копию I4/I3 до начала новой игры. Исходное сохранение останется неизменным.');
   s=once(s,'</head>','<link rel="stylesheet" href="./activities.css"></head>');
   s=once(s,'</main>',"</main><dialog id=\"activity-dialog\" aria-label=\"Мини-игра\"><div class=\"activity-head\"><h2 id=\"activity-title\">Игровая полка</h2><button id=\"activity-close\">Закрыть</button></div><p id=\"activity-progress\" class=\"activity-progress\"></p><p id=\"activity-guide\" class=\"activity-guide\"></p><div id=\"activity-grid\" class=\"activity-grid\" hidden></div><div id=\"activity-bins\" class=\"activity-bins\" hidden></div><p id=\"activity-message\" role=\"status\"></p><div class=\"activity-actions\"><button id=\"activity-hint\" hidden>Показать карточки</button><button id=\"activity-cancel\" hidden>Отменить раунд</button></div><div id=\"activity-finish\" class=\"activity-finish\" hidden><div class=\"eyebrow\">ПОЛКА СОБРАНА</div><strong id=\"activity-finish-text\"></strong><p>Награда уже в твоём кошельке.</p></div><button id=\"activity-again\" hidden>Сыграть ещё раз</button></dialog>");
  }
  if(series)s=once(s,'Можно начать заново или импортировать копию I4/I3 до начала новой игры. Исходное сохранение останется неизменным.','Можно импортировать копию прежнего прогресса B (I3–I5) до начала игры. Исходное сохранение останется неизменным.');
  return once(once(s,'<body>','<body data-game-page="hub">'),'<!-- GAME_CHROME -->',chrome(file));
 }
 s=once(s,'<body>','<body data-game-page="'+page+'">');
 if(page==='claw'){
  s=once(s,'<nav aria-label="Лаборатории"><a href="../forest-boxes/">Коробочки</a><a href="../room-blue/">Галерея</a><span id="build">T3.2</span></nav>','');
  s=once(s,'• BLUE BOUTIQUE','• ЗАЛ АВТОМАТОВ');
  s=once(s,'Призы <b id="wins">0</b>','В автомате <b id="wins">0</b>');
  s=once(s,'Лабораторный режим','Загрузка…');
  s=once(s,'<span aria-hidden="true">✦</span> Захват','<span aria-hidden="true">✦</span> Захват · 1 жетон');
  s=once(s,'<div class="fixtures"><button data-fixture="mixed">Набор</button><button data-fixture="owl">Совёнок</button><button data-fixture="postman">Грибочек</button><button data-fixture="empty">Пусто</button></div>','<button id="refill" hidden>Пополнить автомат</button>');
  s=once(s,'Двигай клешню и нажми «Захват». Набор сбрасывает тест; призы пока не добавляются в коллекцию.','Управляй клешней. Пойманные игрушки попадут в твою комнату.');
  s=once(s,'href="./lab.css"','href="./claw.css"');
  s=once(s,'src="./app.js"','src="./claw.js"');
  if(series){s=once(s,'<h1>Лесные секреты</h1>','<h1>Игрушечный автомат</h1>');s=once(s,'ЛЕСНЫЕ СЕКРЕТЫ <span>','ВСЕ ОТКРЫТЫЕ СЕРИИ <span>');s=once(s,'В автомате <b id="wins">0</b>','Призы / предметы <b id="wins">0</b>');s=once(s,'Управляй клешней. Пойманные игрушки попадут в твою комнату.','Игрушки — в коллекцию, цветные шарики — пустышки. Пополняй автомат, когда захочешь.');s=once(s,'</head>','<link rel="stylesheet" href="./claw-win.css"></head>')}

 }else if(page==='boxes'){
  s=once(s,'content="#f7eee3"','content="#e7f0f7"');
  s=once(s,'• FOREST LAB','• МАГАЗИН');
  s=once(s,'<a href="../boxes/">Старая серия</a>','');
  s=once(s,'Мои игрушки <b id="count">','Мои коробки <b id="count">');
  s=once(s,'href="./style.css"','href="./box.css"');
  s=once(s,'src="./app.js"','src="./boxes.js"');
  s=once(s,'assets/toys/NOTICE.txt','assets/NOTICE.txt');
  if(economy)s=once(s,'Пробные шансы · не релизный баланс.','Утверждённые шансы B · тестовая версия экономики.');
  if(series)s=once(s,'</nav></header>','</nav><label id="series-choice" class="series-choice" hidden><span>Коллекция</span><select id="series-select" aria-label="Коллекция"></select></label></header>');
 }else{
  s=once(s,'GACHABOX · COLLECTION ROOM','GACHABOX · ЛИЧНОЕ ПРОСТРАНСТВО');
  s=once(s,'<a href="../forest-boxes/">Коробки</a>','');
  s=once(s,'aria-label="Сохранения"','aria-label="Бутик и сохранения"');
  s=once(s,'href="style.css"','href="./room.css"');
  s=once(s,'src="app.js"','src="./room.js"');
  const start=s.indexOf('<dialog id="backup-sheet">'),end=s.indexOf('</dialog>',start);assert.ok(start>=0&&end>start);
  s=s.slice(0,start)+'<dialog id="backup-sheet"><p>Полное сохранение доступно в бутике.</p></dialog>'+s.slice(end+9);
  if(series){s=once(s,'<p id="album-summary"></p>','<label id="album-series-choice" class="series-choice" hidden><span>Коллекция</span><select id="album-series" aria-label="Коллекция альбома"></select></label><p id="album-summary"></p>');s=once(s,'<span class="tag">Лесные секреты</span>','<span class="tag">Коллекции</span>');s=once(s,'<div class="eyebrow">ЛЕСНЫЕ СЕКРЕТЫ</div>','<div class="eyebrow">МОИ КОЛЛЕКЦИИ</div>');s=once(s,'<dialog id="style-sheet">','<dialog id="style-sheet"><label id="display-theme-choice" class="series-choice" hidden><span>Витрина</span><select id="display-theme" aria-label="Тематическая витрина"></select></label>')}
 }
 if(!s.includes('rel="manifest"'))s=once(s,'</head>','<meta name="apple-mobile-web-app-capable" content="yes"><link rel="manifest" href="./manifest.webmanifest"><link rel="icon" href="./icon.svg" type="image/svg+xml"></head>');
 s=once(s,'</head>','<link rel="stylesheet" href="./game.css"></head>');
 return once(s,'</main>',chrome(file)+'</main>');
}
export function boxChrome(s){
 const m={'#f7eee3':'#e7f0f7','#66505a':'#30485e','#fff9ef':'#fdfbf7','#efddd9':'#dceaf4','#906b7c':'#52748f','#bc7e94':'#789bb8','#614652':'#30485e','#d6b7c2':'#acc4d7','#fff7ef':'#f7f4ee','#eed7df':'#dceaf4','#e5bccb':'#bfd7ea','#937c80':'#4c647b','#d9bfb7':'#acc4d7','#ead8cb':'#dceaf4','#85586519':'#52748f19','#fff9efed':'#fdfbf7ed','#dec8bd':'#c9d6e3','#876577':'#52748f','#fffaf1':'#fdfbf7','#e6cdc4':'#c9d6e3','#8b6a6719':'#52748f19','#7a6570':'#4c647b','#edc9d2':'#dceaf4','#d29bac':'#bfd7ea','#bc8b9b':'#789bb8','#b88d9b':'#789bb8','#50343f':'#30485e','#e8d9d4':'#c9d6e3','#b98ca3':'#789bb8','#dbc3c2':'#acc4d7','#fff9f0':'#fdfbf7','#543a5060':'#30485e60','#46324366':'#30485e66','#eadbd2':'#c9d6e3','#917580':'#4c647b','#947982':'#4c647b'};
 return s.replace(/#[0-9a-f]{8}|#[0-9a-f]{6}/gi,k=>m[k.toLowerCase()]??k);
}
