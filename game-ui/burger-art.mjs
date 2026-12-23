// Original SVG artwork. Each layer's origin is the centre of its bottom face.
export const height = {base:30, patty:30, cheese:11, tomato:16, lettuce:16, onion:12, pickle:14, crown:64};

function glaze(id, colors, horizontal = false) {
  return `<linearGradient id="bun-${id}" x2="${horizontal ? 1 : 0}" y2="${horizontal ? 0 : 1}">${colors.split(' ').map((color, i, a) =>
    `<stop offset="${i / (a.length - 1)}" stop-color="#${color}"/>`).join('')}</linearGradient>`;
}
const repeat = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('');
const seeds = repeat(23, i => {
  const x = (i * 53 % 123) - 61 + Math.sin(i)*6, y = -56 + 13 * (i % 3) + x*x*.006 + Math.cos(i)*3;
  return `<ellipse cx="${x}" cy="${y}" rx="3.8" ry="1.85" fill="#fff3ba" stroke="#dc7c26" stroke-width=".6" transform="rotate(${i * 53} ${x} ${y})"/>`;
});

export const art = `<defs>
${glaze('bread','d77821 ffab39 ffcc65 ffa336 cd5617',true)}
${glaze('top','ffde74 ffac32 f4891a e56613 ffc752')}
${glaze('beef','b35929 7d331e 4b211c')}
${glaze('cheddar','fff779 ffd326 ffac00')}
${glaze('leaf','d3f459 91cc22 47a12b')}
${glaze('red','ff8645 f53820 c6261a')}
${glaze('plate','cde9e9 fffffc b1d1da')}
<g id="bun-base" stroke="#b65c21" stroke-width="2">
 <path fill="url(#bun-bread)" d="M-78 -29Q-79 -6 -66 1C-44 15 44 15 66 1Q79 -6 78 -29Z"/>
 <ellipse cy="-30" rx="78" ry="15" fill="#ffdd86"/>
 <ellipse cy="-30" rx="72" ry="12" fill="#ffecb6" stroke="none"/>
 <path stroke="#fff1a0" stroke-width="4" stroke-linecap="round" fill="none" d="M-67 -16q2 8 10 10M-50 -4l5 1"/>
 ${repeat(29,i=>`<circle fill="#eaaa54" stroke="none" cx="${62*Math.cos(i*2.22)}" cy="${-30+8*Math.sin(i*5.2)}" r="${i%2+.7}"/>`)}
</g>
<g id="bun-crown">
 <path fill="url(#bun-top)" stroke="#b6581a" stroke-width="2" d="M-80 -5C-81 -45 -45 -65 0 -65S81 -45 80 -5C80 18 -80 18 -80 -5Z"/>
 <path d="M-68 -23Q-56 -48 -28 -52" stroke="#fff3ae" stroke-width="7" stroke-linecap="round" fill="none" opacity=".55"/>
 <path d="M-71 -4Q-4 12 70 -4" stroke="#ffdf81" stroke-width="4" fill="none" opacity=".75"/>
 ${seeds}
</g>
<g id="bun-patty">
 <path fill="url(#bun-beef)" stroke="#52211b" stroke-width="2" d="M-79 -27Q-85 -16 -79 -9Q-82 -4 -72 0Q-68 6 -56 5Q-51 9 -34 9Q-23 13 -10 11Q-2 14 12 11Q20 14 34 9Q48 11 57 5Q71 5 74 0Q82 -3 79 -11Q84 -24 77 -30Z"/>
 <ellipse cy="-29" rx="79" ry="15" fill="#ae572c" stroke="#692f1e" stroke-width="2"/>
 ${repeat(6,i=>`<path d="M${-66+23*i} -25l18 -9" stroke="#71311f" stroke-width="5" stroke-linecap="round"/>`)}
 ${repeat(79,i=>`<ellipse fill="${['#d38a46','#502218','#ab582b','#6d3021'][i%4]}" cx="${i*71%148-74}" cy="${-14+(i*19%21)-.0018*(i*71%148-74)**2}" rx="${1+i%3}" ry="${1+i%2}"/>`)}
</g>
<g id="bun-cheese" stroke-linejoin="round">
 <path fill="#f3a20c" stroke="#c8700b" stroke-width="2" d="M-79 -10L33 -24L81 3L-9 5L-81 4Z"/>
 <path fill="url(#bun-cheddar)" stroke="#e08700" stroke-width="2" d="M-86 -10L-7 -29L86 -10Q30 -2 17 15Q13 19 9 15Q-22 -3 -86 -10Z"/>
 <path d="M-66 -10L-10 -23L38 -15" fill="none" stroke="#fffda2" stroke-width="4" stroke-linecap="round"/>
</g>
<g id="bun-tomato">
 <path fill="url(#bun-red)" stroke="#c52720" stroke-width="2" d="M-76 -16V-3C-76 17 76 17 76 -3V-16Z"/>
 <ellipse cy="-16" rx="76" ry="14" fill="#ff5831" stroke="#dc2a1e" stroke-width="2"/>
 <ellipse cy="-16" rx="66" ry="11" fill="#f53923" stroke="#ff9971" stroke-width="2"/>
 <path d="M-46 -25L47 -7M46 -25L-47 -7" stroke="#ff8861" stroke-width="4"/>
 <path d="M-64 -3l12 3" stroke="#ffb098" stroke-width="3" stroke-linecap="round"/>
 ${repeat(13,i=>`<ellipse cx="${56*Math.sin(i)}" cy="${-16+7*Math.cos(i)}" rx="3" ry="1.3" fill="#ffce6b"/>`)}
</g>
<g id="bun-lettuce">
 <path fill="#46982d" d="M-79 -17Q0 -41 79 -17Q94 4 67 2Q55 13 43 4Q20 18 2 6Q-10 15 -26 6Q-45 16 -62 3Q-88 5 -79 -17"/>
 <path fill="url(#bun-leaf)" stroke="#408537" stroke-width="2" d="M-83 -17Q-77 -30 -53 -21Q-38 -33 -28 -24Q-7 -36 2 -26Q21 -34 36 -22Q56 -30 62 -19Q91 -26 86 -8Q95 4 67 -3Q55 10 43 -2Q29 -9 22 3Q11 13 0 1Q-9 -6 -19 3Q-34 11 -44 0Q-50 -7 -61 0Q-76 7 -85 -6Q-90 -11 -83 -17Z"/>
 <path fill="none" stroke="#ddff80" stroke-linecap="round" stroke-width="4" d="M-78 -10Q-73 -3 -64 -8T-46 -10M-32 -6Q-25 -5 -18 -10M5 -7Q13 0 20 -10M51 -10Q56 -4 63 -10"/>
</g>
<g id="bun-onion">
 ${[-33,31].map(x=>`<g transform="translate(${x} ${x>0?0:-6})"><ellipse rx="46" ry="10" cy="-2" fill="#ae5fa2"/><ellipse rx="46" ry="10" cy="-9" fill="#f9daff" stroke="#aa62a1" stroke-width="2"/><ellipse rx="34" ry="7" cy="-9" fill="#d696cf" stroke="white" stroke-width="3"/></g>`).join('')}
</g>
<g id="bun-pickle">
 ${[-49,49,0].map(x=>`<g transform="translate(${x} ${x?-7:1})"><rect x="-32" y="-14" width="64" height="22" rx="10" fill="#4a8627"/><ellipse rx="31" ry="10" cy="-13" fill="#d5ef7e" stroke="#699d27" stroke-width="3"/><path d="M-14 -14l4 2M0 -16v5M14 -14l-4 2" stroke="#98bc37" stroke-width="4" stroke-linecap="round"/></g>`).join('')}
</g>
</defs>`;

// A little diner behind the play area. The table follows the bottom edge.
export const cafe = `<svg viewBox="0 0 400 320" aria-hidden="true">
<defs>
 <pattern id="bun-check" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="skewX(-19) scale(1 .55)">
 <rect width="46" height="46" fill="#fff3dc"/><path d="M0 0h46v23H0z" fill="#fa8575" fill-opacity=".21"/><path d="M0 0h23v46H0z" fill="#ef6a62" opacity=".18"/></pattern>
</defs>
<path fill="#aadbc6" d="M0 92q24 -52 56 -11q34 -19 54 18q22 -25 44 5h90q23 -31 52 -7q41 -41 69 -17q9 -37 35 -27v145H0Z"/>
<path fill="#62b9af" opacity=".6" d="M0 109q25 -31 47 0q20 -17 40 14q20 -19 44 0h130q34 -25 61 -6q10 -26 41 -17q13 -19 37 -18v97H0Z"/>
<path fill="#fffbeb" d="M48 0h11v139H48zM340 0h12v139h-12zM0 128h400v19H0z"/>
<path fill="#73b9bc" d="M0 143h400v68H0z"/><path d="M0 153H400M0 186H400" stroke="#a2d4d1" stroke-width="4"/>
<path fill="#cb8352" d="M0 191h400v129H0z"/><path fill="#fbc384" d="M0 196h400v124H0z"/>
<path fill="url(#bun-check)" d="M0 207h400v113H0z"/>
<g transform="translate(6 109)">
 ${['#efae37','#eb6553'].map((c,i)=>`<g transform="translate(${i*29} ${-i*22})"><path d="M1 35q0 -11 9 -19L13 0h6l4 16q9 8 9 19v55q0 8 -31 0Z" fill="${c}"/><rect x="7" y="12" width="19" height="8" rx="3" fill="#fff8d7"/><rect x="1" y="44" width="31" height="28" fill="#fff2c7"/><circle cx="17" cy="58" r="8" fill="${c}"/><path d="M7 39v-7" stroke="white" opacity=".5" stroke-width="4" stroke-linecap="round"/></g>`).join('')}
</g>
<g transform="translate(372 153)">
 <path d="M0 19Q-54 -22 -41 -35Q-18 -43 -3 -5Q-13 -59 5 -63Q27 -57 11 -5Q32 -42 42 -27Q46 -4 0 19" fill="#439e87"/>
 <path d="M1 13Q-40 -3 -37 -14Q-15 -24 0 8Q0 -29 12 -23Q25 -12 1 13" fill="#a2d87c"/>
 <path d="M-28 3H28L20 46Q0 54 -20 46Z" fill="#fff7df"/><rect x="-31" y="1" width="62" height="12" rx="5" fill="#ffca87"/>
</g>
<ellipse cx="200" cy="263" rx="148" ry="32" fill="#ae5550" opacity=".25"/>
<ellipse cx="200" cy="253" rx="151" ry="34" fill="url(#bun-plate)" stroke="#709da7" stroke-width="2"/>
<ellipse cx="200" cy="246" rx="154" ry="32" fill="#fffcf0" stroke="#94bcca" stroke-width="2"/>
<ellipse cx="200" cy="246" rx="136" ry="26" fill="none" stroke="#77bac2" stroke-width="3"/>
<ellipse cx="200" cy="246" rx="111" ry="20" fill="#d9e8e4"/>
</svg>`;
