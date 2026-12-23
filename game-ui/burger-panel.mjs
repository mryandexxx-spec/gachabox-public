import {ingredient, total, land, newBurger, nextBurger, resumeBurger} from '../game-core/burger.mjs';
import {art, cafe, height} from './burger-art.mjs';
import styles from './burger.css' with {type:'text'};

const names = {patty:'Котлета', cheese:'Сыр', tomato:'Томат', lettuce:'Салат',
  onion:'Красный лук', pickle:'Огурчики', crown:'Верхняя булочка'};
const layer = (kind,x,y) => `<use href="#bun-${kind}" x="${x}" y="${y}"/>`;
const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

export function createBurgerPanel() {
  const style = document.createElement('style');
  style.textContent = styles;
  document.head.append(style);
  const entry = document.createElement('button');
  entry.id = 'activity-start-burger';
  entry.disabled = true;
  entry.innerHTML = `<svg viewBox="-94 -146 188 164" aria-hidden="true">${art}
    ${layer('base',0,0)}${layer('patty',0,-30)}${layer('cheese',0,-60)}
    ${layer('lettuce',0,-71)}${layer('crown',0,-84)}</svg>
    <span><strong>Ровный бургер</strong><small></small></span><b aria-hidden="true">›</b>`;
  const choices = document.querySelector('.activity-choices');
  choices.previousElementSibling.textContent = 'За раунд в парах или сортировке — 10 монет и 2 жетона.';
  choices.after(entry);
  const panel = document.createElement('dialog');
  panel.id = 'burger';
  panel.setAttribute('aria-labelledby','burger-title');
  panel.innerHTML = `
    <div class="b-head">
      <button class="b-icon b-back" aria-label="На игровую полку">${icon('M14 5l-7 7 7 7')}</button>
      <h2 id="burger-title">Ровный бургер</h2>
      <button class="b-icon b-reset" aria-label="Начать заново">${icon('M3 5v6h6M3 11a9 9 0 1 1 2 7')}</button>
    </div>
    <div class="b-stats"><div>Уровень<b></b></div><div>Очки<b></b></div><div>Рекорд<b></b></div></div>
    <div class="b-scene">
      <svg class="b-sky" viewBox="0 0 400 110" fill="#fffdf0" aria-hidden="true">
        <path d="M-20 72Q-9 48 13 54C6 26 56 19 61 48Q94 39 96 65Q125 61 129 75H-20Z"/>
        <path d="M281 41Q283 25 303 28C306 2 343 1 349 26Q382 13 389 34Q404 30 412 45H281Z"/>
      </svg>
      <div class="b-cafe">${cafe}</div>
      <button class="b-board" tabindex="-1" aria-label="Сбросить ингредиент">
        <svg aria-hidden="true">
          <path stroke="#459395" stroke-dasharray="6 9" opacity=".62" stroke-width="2.5" stroke-linecap="round"/>
          <g class="b-stack"></g>
          <g class="b-moving"></g>
        </svg>
      </button>
      <div class="b-label"><div></div></div>
      <div class="b-float" role="status"></div>
      <div class="b-result" hidden><strong>Бургер готов!</strong><span></span></div>
    </div>
    <div class="b-footer"><p></p><button class="b-action" autofocus></button></div>`;
  document.body.append(panel);
  const find = cls => panel.querySelector('.b-'+cls);
  const board = find('board'), action = find('action'), stack = find('stack');
  const moving = find('moving'), feedback = find('float'), svg = board.querySelector('svg');
  const [level,score,record] = panel.querySelectorAll('.b-stats b');
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  let key, game, best, phase, frame, lastTime, elapsed, angle, x, from, to, H;
  const complete = () => game.count === total(game.level);
  const current = () => ingredient(game.level,game.count);

  function caption() {
    entry.querySelector('small').textContent = game?.score ?
      `Уровень ${game.level} · ${game.score} очк. · Продолжить` : 'Бесконечные уровни · На очки';
  }
  function bind(profileId, disabled) {
    entry.disabled = disabled || !profileId;
    if (!profileId) return;
    const id = 'gachabox:burger:1:' + profileId;
    if (key === id) return;
    key = id;
    game = resumeBurger(read(key));
    best = Math.max(game.score, Number(read(key+':best')) || 0);
    caption();
  }
  function save() {
    best = Math.max(game.score,best);
    try {
      localStorage.setItem(key,JSON.stringify(game));
      localStorage.setItem(key+':best',String(best));
    } catch { /* Continue in memory if storage is unavailable. */ }
    caption();
  }

  function layout() {
    if (!panel.open) return;
    const rect = board.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    H = rect.height * 400 / rect.width;
    svg.setAttribute('viewBox',`0 0 400 ${H}`);
    const first = game.count - game.offsets.length;
    const kinds = game.offsets.map((_,i) => ingredient(game.level,first+i));
    const size = kinds.reduce((sum,k) => sum + height[k],height.base);
    // Keep room for the drop. The camera follows the contact plane, even
    // when the first layers have long since left the viewport.
    // Pull back for the finished burger. Pan the counter and plate with
    // the base, so the stack never slides through its support.
    const scale = complete() ? Math.max(.5, Math.min(1, (H*.6-71)/size)) : 1;
    const bottom = Math.max(H-71, size*scale + H*(complete() ? .4 : .57));
    find('cafe').style.transform = `translateY(${(bottom-H+71)*rect.width/400}px)`;
    let y = bottom-height.base;
    let html = first ? '' : layer('base',200,bottom);
    kinds.forEach((kind,i) => {
      if (bottom-(bottom-y+height[kind])*scale <= H+16) html += layer(kind,200+game.offsets[i]*1.6,y);
      y -= height[kind];
    });
    stack.innerHTML = scale === 1 ? html :
      `<g transform="translate(200 ${bottom}) scale(${scale}) translate(-200 ${-bottom})">${html}</g>`;
    from = Math.min(H*.42, Math.max(92 + (complete()?0:height[current()]), H*.29));
    to = y;
    svg.querySelector('path').setAttribute('d',complete() ? '' : `M200 ${from-14}V${to-10}`);
    feedback.style.bottom = (H-to+58)/H*100+'%';
    position();
  }
  function show() {
    level.textContent=game.level;
    score.textContent=game.score;
    record.textContent=best;
    const done = complete();
    find('label').hidden = done;
    find('result').hidden = !done;
    board.disabled = done;
    moving.innerHTML = done ? '' : layer(current(),0,0);
    if (done) {
      find('result span').textContent = `+${game.points} из ${total(game.level)*100} очков`;
      find('footer p').textContent = 'В следующем бургере на один слой больше';
      action.textContent = 'Уровень ' + (game.level+1) + '  →';
    } else {
      find('label div').innerHTML = `<b>${game.count+1} / ${total(game.level)}</b>${names[current()]}`;
      find('footer p').textContent = 'Нажимай, когда слой над центром булочки';
      action.innerHTML = '<span aria-hidden="true">↓</span> Сбросить слой';
    }
    layout();
  }

  function position() {
    let y = from, tilt = 0, dx = x*1.6;
    if (phase === 'fall') y += (to-from)*Math.min(1,elapsed/335)**2;
    if (phase === 'miss') {
      const t = elapsed/400, side = Math.sign(x);
      dx += side*t*104;
      y = to+(H-to+100)*t*t;
      tilt = side*t*74;
    }
    moving.setAttribute('transform',`translate(${200+dx} ${y}) rotate(${tilt})`);
  }
  function aim() {
    angle = game.count%2 ? 1.2 : -1.2;
    x = 74*Math.sin(angle);
    phase = 'aim';
    elapsed = 0;
    position();
  }
  function celebrate() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i=0; i<26; i++) {
      const spark = document.createElement('i');
      spark.className='b-spark';
      spark.style.background=['#f76550','#ffc124','#35afa0','#fffbed','#b48bc7'][i%5];
      spark.style.bottom='16%';
      spark.style.left=i%2 ? '32%' : '68%';
      find('scene').append(spark);
      const dx = (i%2 ? -1 : 1)*(20+i*43%123);
      const anim=spark.animate([
        {transform:'translate(0,0)'},
        {transform:`translate(${dx}px,-${110+i*61%200}px) rotate(${340+i*12}deg)`,offset:.42},
        {transform:`translate(${dx*1.5}px,90px) rotate(680deg)`,opacity:0}
      ],{duration:890+i%7*70,easing:'ease-out'});
      anim.onfinish = () => spark.remove();
    }
  }
  function tick(time) {
    if (!panel.open || document.hidden || complete()) return;
    const dt = lastTime === null ? 0 : Math.min(50,time-lastTime);
    lastTime = time;
    elapsed += dt;
    if (phase === 'aim') {
      angle += dt*Math.min(3.55,1.42+.12*(game.level-1))/1000;
      x = 74*Math.sin(angle);
    } else if (phase === 'fall' && elapsed >= 335) {
      const next = land(game,x);
      elapsed = 0;
      if (next === game) {
        phase = 'miss';
        feedback.textContent = 'Мимо! Ещё раз';
      } else {
        const gain = next.score-game.score;
        game = next;
        save();
        aim();
        show();
        stack.animate([{transform:'translateY(4px)'},{transform:'translateY(0)'}],180);
        feedback.textContent = complete() ? '' : (gain===100?'Идеально! ':'')+'+'+gain;
        if (complete()) {
          celebrate();
          find('result').animate([{opacity:0,transform:'translateY(-12px)'},{opacity:1,transform:'none'}],300);
          action.focus({preventScroll:true});
          return;
        }
      }
      feedback.animate([{opacity:1,transform:'translateY(0)'},{opacity:1,offset:.55},{opacity:0,transform:'translateY(-26px)'}],{duration:880,fill:'forwards'});
    } else if (phase === 'miss' && elapsed >= 400) aim();
    position();
    frame = requestAnimationFrame(tick);
  }
  function stop() { cancelAnimationFrame(frame); lastTime = null; }
  function start() {
    stop();
    for (const spark of panel.querySelectorAll('.b-spark')) spark.remove();
    feedback.textContent = '';
    aim();
    show();
    if (!complete()) frame=requestAnimationFrame(tick);
  }
  function drop() {
    if (phase !== 'aim' || complete() || document.hidden || !panel.open) return;
    phase='fall';
    elapsed=0;
  }
  board.onclick=drop;
  action.onclick=() => {
    if (complete()) { game=nextBurger(game); save(); start(); }
    else drop();
  };
  entry.onclick=() => { panel.showModal(); start(); };
  find('reset').onclick=() => {
    if (!game.score || confirm('Начать с первого уровня? Рекорд сохранится.')) {
      game=newBurger(); save(); start();
    }
  };
  find('back').onclick=() => panel.close();
  panel.onclose=stop;
  panel.onkeydown=e=>{
    if (e.code==='Space' && !e.target.closest('.b-icon')) {
      e.preventDefault();
      if (!e.repeat) action.click();
    }
  };
  new ResizeObserver(layout).observe(board);
  document.addEventListener('visibilitychange',()=>{
    stop();
    if (panel.open && !document.hidden && !complete()) frame=requestAnimationFrame(tick);
  });
  window.addEventListener('pagehide',stop);
  caption();
  return {bind};
}
