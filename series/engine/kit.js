// Shared scene pieces for the story episodes (palettes, street, intro/question/outro scenes, cars).
(function(){
const K = {};
const { person, cart, brand, burgerOpen, sparkle, bubble, sky, skyline, ground } = SC;
K.DUSK = ['#2d1b4e', '#ff8f3d', '#3a2f5b', '#4b3f73', '#34343f'];
K.DAY = ['#7ec8ff', '#ffe9bf', '#c9b79c', '#b09a7e', '#4a4a54'];
K.NIGHT = ['#14162b', '#3a2f5b', '#262a4b', '#30345a', '#262630'];
K.street = (t, pal, scroll = 0, lit = true) => sky(pal[0], pal[1]) + skyline(scroll * 0.3, 1380, pal[2], 7, lit) + skyline(scroll * 0.6, 1420, pal[3], 11, lit) + ground(1500, pal[4], '#d8d8e0');
K.burst = (t, cx, cy) => {
  let s = '<defs><radialGradient id="bu" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#ffe082"/><stop offset=".4" stop-color="#e8461e"/><stop offset="1" stop-color="#7a0010"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#bu)"/>';
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 + t * 0.35; s += `<path d="M${cx},${cy} L${cx + Math.cos(a) * 1800},${cy + Math.sin(a) * 1800} L${cx + Math.cos(a + 0.12) * 1800},${cy + Math.sin(a + 0.12) * 1800}Z" fill="#fff" opacity=".12"/>`; }
  return s;
};
K.car = (x, y, s, col, flip, t) => `<g transform="translate(${x},${y}) scale(${s * flip},${s})">
  <path d="M-150,-40 Q-150,-90 -100,-95 L-60,-150 Q-40,-170 0,-170 L70,-170 Q100,-165 115,-130 L125,-95 Q160,-90 160,-45 L160,-20 L-150,-20 Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M-52,-140 L-30,-155 L0,-155 L0,-100 L-70,-100 Z M12,-155 L66,-155 Q86,-150 96,-122 L100,-100 L12,-100 Z" fill="#bfe3ff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <g transform="translate(-90,-20) rotate(${t * 300})"><circle r="34" fill="${INK}"/><circle r="15" fill="#aaa"/></g>
  <g transform="translate(95,-20) rotate(${t * 300})"><circle r="34" fill="${INK}"/><circle r="15" fill="#aaa"/></g></g>`;
K.intro = (t) => K.street(t, K.DUSK, t * 20) + cart(230, 1500, 0.95, { t, rot: t * 60 }) + `<use href="#hero" transform="translate(700,${1760 + Math.sin(t * 2.6) * 8}) scale(1.5)"/>`;
K.question = (t, l) => K.street(t, K.NIGHT, 0) + `<use href="#hero" transform="translate(540,${1780 + Math.sin(t * 2.6) * 8}) scale(1.7)"/>` +
  [0, 1, 2, 3, 4].map((i) => { const p = ((l * 0.35 + i / 5) % 1); return bubble(150 + ((i * 263) % 800), 1450 - p * 650, 0.8 + 0.3 * (i % 2), 3, l); }).join('');
K.outro = (l) => `<rect width="1080" height="1920" fill="#1b1a1b"/><circle cx="540" cy="700" r="${380 + 30 * Math.sin(l * 3)}" fill="#e8461e" opacity=".13"/>` +
  `<use href="#logoimg" transform="translate(540,720) scale(${SC.ease.out(SC.pr(l, 0, 0.6)) * 1.1})"/>`;
K.capsEnd = (n, a) => [
  { a: a + 0.5, b: a + 4.5, top: 1130, size: 78, html: `الحلقة ${n} من 30`, color: '#e8461e' },
  { a: a + 1.2, b: a + 4.5, top: 1310, size: 62, html: 'هاحكيلكوا الموضوع بدأ معايا<br>من الأول خالص إزاي', color: '#fff' }];
K.capIntro = { a: 0.3, b: 3.4, top: 360, size: 46, html: 'هاحكيلكوا الموضوع بدأ معايا إزاي', pill: 1 };
window.K = K;
})();
