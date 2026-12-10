// Scene kit for the story episodes: cartoon people, cart, fridges, buildings, map...
// Every function returns an SVG string. Origin = feet / ground-centre unless noted.
const SC = {};
const INK = '#1b1a1b';
const rad = (d) => (d * Math.PI) / 180;
SC.ease = { out: (x) => 1 - Math.pow(1 - x, 3), io: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2) };
SC.cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
SC.pr = (t, a, b) => SC.cl((t - a) / (b - a));

const limb = (pts, w, col) => {
  const d = 'M' + pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L');
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/>` +
         `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
};
const arm = (sx, sy, a1, a2, side, col, hand) => {
  const r1 = rad(a1 * side), r2 = rad((a1 + a2) * side);
  const ex = sx + Math.sin(r1) * 74, ey = sy + Math.cos(r1) * 74;
  const hx = ex + Math.sin(r2) * 70, hy = ey + Math.cos(r2) * 70;
  return limb([[sx, sy], [ex, ey], [hx, hy]], 24, col) +
    `<circle cx="${hx}" cy="${hy}" r="17" fill="${hand}" stroke="${INK}" stroke-width="6"/>`;
};

// ---------- person ----------
SC.person = (x, y, s, o = {}) => {
  o = Object.assign({ skin: '#d9a273', hair: '#1b1a1b', shirt: '#4a6fa5', pants: '#2b2b40', face: 'smile', aL: [0, 0], aR: [0, 0],
    walk: null, flip: 1, apron: false, cap: false, bob: 0, look: 0, scarf: null, notch: false }, o);
  if (o.notch) { o.apron = true; o.skin = '#e9c197'; }
  let lL = [0, 0], lR = [0, 0];
  if (o.walk !== null) { lL = [Math.sin(o.walk) * 30, 8]; lR = [-Math.sin(o.walk) * 30, 8]; }
  const leg = (hx, a) => {
    const r1 = rad(a[0]), r2 = rad(a[0] + a[1]);
    const kx = hx + Math.sin(r1) * 78, ky = -150 + Math.cos(r1) * 78;
    const fx = kx + Math.sin(r2) * 74, fy = ky + Math.cos(r2) * 74;
    return limb([[hx, -150], [kx, ky], [fx, fy]], 28, o.pants) +
      `<ellipse cx="${fx + 8}" cy="${fy + 6}" rx="26" ry="13" fill="#2a2018" stroke="${INK}" stroke-width="6"/>`;
  };
  const face = {
    smile: `<path d="M-17,-326 Q0,-308 17,-326" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
    frown: `<path d="M-15,-318 Q0,-332 15,-318" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
    flat: `<path d="M-14,-322 L14,-322" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
    wow: `<ellipse cx="0" cy="-320" rx="12" ry="16" fill="#7a2d2d" stroke="${INK}" stroke-width="5"/>`,
    open: `<path d="M-18,-330 Q0,-300 18,-330 Z" fill="#7a2d2d" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`,
  }[o.face] || '';
  const brow = { smile: [0, 0], frown: [-12, 12], flat: [0, 0], wow: [-8, 8], open: [4, -4] }[o.face] || [0, 0];
  const e = (ex) => `<ellipse cx="${ex}" cy="-352" rx="9" ry="${o.face === 'wow' ? 13 : 11}" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="${ex + o.look * 4}" cy="-351" r="5.5" fill="${INK}"/>`;
  const hair = o.cap
    ? `<path d="M-52,-362 Q-48,-418 0,-420 Q48,-418 52,-362 L72,-358 Q76,-346 52,-348 L-52,-348 Z" fill="#1b1a1b" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`
    : `<path d="M-52,-355 Q-54,-412 0,-414 Q54,-412 52,-355 Q40,-384 0,-386 Q-40,-384 -52,-355 Z" fill="${o.hair}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  const torso = o.apron
    ? `<path d="M-54,-150 L-48,-292 Q0,-312 48,-292 L54,-150 Z" fill="#1b1a1b" stroke="${INK}" stroke-width="8"/>
       <path d="M-34,-160 L-26,-286 L26,-286 L34,-160 Z" fill="#e8461e" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
       <rect x="-14" y="-236" width="28" height="26" rx="5" fill="#fff" stroke="${INK}" stroke-width="4"/><text x="0" y="-215" text-anchor="middle" font-family="CairoL" font-weight="900" font-size="22" fill="${INK}">N</text>`
    : `<path d="M-54,-150 L-48,-292 Q0,-312 48,-292 L54,-150 Z" fill="${o.shirt}" stroke="${INK}" stroke-width="8"/>`;
  const sc = o.scarf ? `<path d="M-60,-368 Q0,-300 60,-368 L60,-300 Q0,-250 -60,-300 Z" fill="${o.scarf}" stroke="${INK}" stroke-width="6" stroke-linejoin="round" opacity="0"/>` : '';
  return `<g transform="translate(${x},${y + o.bob}) scale(${s * o.flip},${s})">
    ${arm(-40, -278, o.aL[0], o.aL[1], -1, o.apron ? '#1b1a1b' : o.shirt, o.skin)}
    ${leg(-22, lL)}${leg(22, lR)}
    ${torso}
    ${o.notch ? '' : `<rect x="-14" y="-316" width="28" height="30" fill="${o.skin}" stroke="${INK}" stroke-width="6"/>`}
    ${arm(40, -278, o.aR[0], o.aR[1], 1, o.apron ? '#1b1a1b' : o.shirt, o.skin)}
    ${o.notch ? `<g transform="translate(0,-352) scale(.5) translate(0,237)"><use href="#hero" clip-path="url(#hclip)"/></g>` : `
    <circle cx="0" cy="-352" r="52" fill="${o.skin}" stroke="${INK}" stroke-width="8"/>
    <ellipse cx="-52" cy="-350" rx="9" ry="13" fill="${o.skin}" stroke="${INK}" stroke-width="5"/><ellipse cx="52" cy="-350" rx="9" ry="13" fill="${o.skin}" stroke="${INK}" stroke-width="5"/>
    ${hair}
    ${e(-19)}${e(19)}
    <path d="M${-32},${-370 + brow[0]} L${-8},${-372 + brow[1]}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <path d="M${32},${-370 + brow[0]} L${8},${-372 + brow[1]}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    ${face}${sc}`}
  </g>`;
};

// ---------- the Notch cart ----------
SC.cart = (x, y, s, o = {}) => {
  const t = o.t || 0, rot = o.rot || 0;
  const fl = Math.sin(t * 20) * 0.5 + 0.5;
  let steam = '';
  if (o.steam !== false) for (let i = 0; i < 4; i++) {
    const p = ((t * 0.7 + i * 0.25) % 1);
    steam += `<circle cx="${-90 + i * 26 + Math.sin(p * 6 + i) * 10}" cy="${-215 - p * 150}" r="${14 + p * 22}" fill="#fff" opacity="${0.55 * (1 - p)}"/>`;
  }
  const wheel = (wx) => `<g transform="translate(${wx},-46) rotate(${rot})"><circle r="46" fill="${INK}"/><circle r="26" fill="#888" stroke="${INK}" stroke-width="5"/><path d="M-26,0 H26 M0,-26 V26" stroke="${INK}" stroke-width="5"/></g>`;
  return `<g transform="translate(${x},${y}) scale(${s})">
    ${steam}
    <path d="M-170,-190 L-280,-140" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M-290,-146 h20" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
    <rect x="-180" y="-230" width="360" height="160" rx="16" fill="#2c2c32" stroke="${INK}" stroke-width="9"/>
    <rect x="-180" y="-236" width="360" height="24" rx="8" fill="#e9dcc8" stroke="${INK}" stroke-width="7"/>
    <rect x="-150" y="-205" width="190" height="105" rx="8" fill="#17140f" stroke="${INK}" stroke-width="6"/>
    <path d="M-140,-110 Q-110,${-150 - fl * 24} -85,-110 Q-60,${-165 - fl * 24} -35,-110 Q-10,${-148 - fl * 20} 15,-110 Z" fill="#ff7a1a"/>
    <path d="M-120,-110 Q-100,${-132 - fl * 14} -80,-110 Z M-20,-110 Q-5,${-130 - fl * 14} 10,-110 Z" fill="#ffd54a"/>
    <path d="M70,-190 q22,-20 44,0 t44,0 M80,-130 l60,-26 M100,-100 q28,12 56,0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
    <rect x="-170" y="-338" width="340" height="96" rx="12" fill="${INK}" stroke="${INK}" stroke-width="8"/>
    <rect x="-176" y="-348" width="352" height="22" rx="6" fill="#e8461e" stroke="${INK}" stroke-width="6"/>
    <path d="M-176,-326 q22,22 44,0 q22,22 44,0 q22,22 44,0 q22,22 44,0 q22,22 44,0 q22,22 44,0 q22,22 44,0 q22,22 44,0" fill="#fff4e8" stroke="${INK}" stroke-width="5"/>
    <text x="0" y="-266" font-size="68" font-weight="900" text-anchor="middle" fill="#ffc43d" font-family="CairoL" opacity="${0.88 + 0.12 * fl}">NOTCH</text>
    ${wheel(-105)}${wheel(105)}
  </g>`;
};

// ---------- props ----------
SC.fridge = (x, y, s, o = {}) => {
  const open = o.open || 0;
  const door = `<g transform="translate(-60,0) scale(${Math.cos(rad(open * 70))},1)"><rect x="0" y="-300" width="120" height="300" rx="10" fill="#f3f6fb" stroke="${INK}" stroke-width="8"/><rect x="${96 - 0}" y="-220" width="10" height="70" rx="4" fill="#9aa4b5" stroke="${INK}" stroke-width="3"/></g>`;
  return `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-60" y="-300" width="120" height="300" rx="10" fill="#cfe6ff" stroke="${INK}" stroke-width="8"/>
    ${open > 0 ? `<rect x="-52" y="-292" width="104" height="284" fill="#eaf6ff"/><path d="M-52,-210 H52 M-52,-120 H52" stroke="${INK}" stroke-width="5"/><rect x="-40" y="-272" width="20" height="50" rx="5" fill="#59c135" stroke="${INK}" stroke-width="4"/><rect x="-12" y="-262" width="20" height="40" rx="5" fill="#e8461e" stroke="${INK}" stroke-width="4"/><rect x="18" y="-176" width="30" height="50" rx="5" fill="#ffc43d" stroke="${INK}" stroke-width="4"/>` : ''}
    ${open === 0 ? `<line x1="-60" y1="-190" x2="60" y2="-190" stroke="${INK}" stroke-width="6"/><rect x="38" y="-250" width="10" height="50" rx="4" fill="#9aa4b5" stroke="${INK}" stroke-width="3"/><rect x="38" y="-170" width="10" height="50" rx="4" fill="#9aa4b5" stroke="${INK}" stroke-width="3"/>` : door}
  </g>`;
};
SC.bucket = (x, y, s, t = 0) => `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-60,-100 L-48,0 L48,0 L60,-100 Z" fill="#6aa6d8" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-100" rx="60" ry="14" fill="#d8efff" stroke="${INK}" stroke-width="7"/>
  ${[0, 1, 2].map((i) => { const p = ((t * 0.6 + i / 3) % 1); return `<circle cx="${-30 + i * 30 + Math.sin(p * 7 + i) * 8}" cy="${-110 - p * 120}" r="${10 + 6 * (i % 2)}" fill="#fff" stroke="#bfe3ff" stroke-width="3" opacity="${1 - p}"/>`; }).join('')}
</g>`;
SC.sponge = (x, y, rot, s = 1) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-30" y="-18" width="60" height="36" rx="10" fill="#ffd23d" stroke="${INK}" stroke-width="6"/><path d="M-20,-8 h10 M2,2 h12 M-12,8 h8" stroke="#c99a00" stroke-width="4" stroke-linecap="round"/></g>`;
SC.plate = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="60" ry="14" fill="#fff" stroke="${INK}" stroke-width="6"/><ellipse cx="0" cy="-4" rx="36" ry="7" fill="#eee"/></g>`;
SC.sparkle = (x, y, r, rot = 0, col = '#ffe082') => `<path transform="translate(${x},${y}) rotate(${rot})" d="M0,${-r} Q${r * 0.18},${-r * 0.18} ${r},0 Q${r * 0.18},${r * 0.18} 0,${r} Q${-r * 0.18},${r * 0.18} ${-r},0 Q${-r * 0.18},${-r * 0.18} 0,${-r}Z" fill="${col}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
SC.burgerOpen = (x, y, s, pw = 150, lift = 0) => `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-150,${-6 - lift} Q-150,${-140 - lift} 0,${-140 - lift} Q150,${-140 - lift} 150,${-6 - lift} Z" fill="#f4a340" stroke="${INK}" stroke-width="8"/>
  <path d="M-160,${14 - lift * 0.5} q20,-24 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 L160,${30 - lift * 0.5} L-160,${30 - lift * 0.5}Z" fill="#59c135" stroke="${INK}" stroke-width="6"/>
  <rect x="${-pw}" y="30" width="${pw * 2}" height="48" rx="24" fill="#6d3b1f" stroke="${INK}" stroke-width="8"/>
  <path d="M-150,84 L150,84 Q150,138 0,138 Q-150,138 -150,84 Z" fill="#f4a340" stroke="${INK}" stroke-width="8"/>
</g>`;

// ---------- city ----------
SC.sky = (c1, c2) => `<defs><linearGradient id="skyg${c1.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#skyg${c1.slice(1)})"/>`;
SC.skyline = (scroll, base, col, seed, lit = true, t = 0) => {
  const r = NB.rand(seed); let s = '', x = -300 + ((scroll % 1500) - 1500) % 1500;
  while (x < 1500) {
    const w = 130 + r() * 150, h = 260 + r() * 520; x0 = x;
    s += `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${col}" stroke="${INK}" stroke-width="6"/>`;
    for (let wy = base - h + 40; wy < base - 60; wy += 64) for (let wx = x + 22; wx < x + w - 34; wx += 44) {
      const on = lit && r() > 0.55;
      s += `<rect x="${wx}" y="${wy}" width="22" height="32" fill="${on ? '#ffd27a' : 'rgba(0,0,0,.25)'}"/>`;
    }
    x += w + 8 + r() * 14;
  }
  return s;
};
SC.ground = (base, col, line) => `<rect y="${base}" width="1080" height="${1920 - base}" fill="${col}"/><rect y="${base}" width="1080" height="16" fill="#8d8d99" stroke="${INK}" stroke-width="5"/>
  <path d="M0,${base + 200} H1080" stroke="${line}" stroke-width="8" stroke-dasharray="70 50"/>`;
SC.brand = (x, y, s, o = {}) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${o.shake ? Math.sin((o.t || 0) * 40) * 0.6 : 0})">
  <rect x="-230" y="-330" width="460" height="330" fill="#f6efe2" stroke="${INK}" stroke-width="9"/>
  <rect x="-250" y="-390" width="500" height="70" fill="#c9202e" stroke="${INK}" stroke-width="9"/>
  <text x="0" y="-338" font-size="54" font-weight="900" text-anchor="middle" fill="#fff" font-family="CairoL" letter-spacing="3">BIG BRAND</text>
  <rect x="-200" y="-290" width="170" height="150" fill="#bfe3ff" stroke="${INK}" stroke-width="7"/><rect x="30" y="-290" width="170" height="150" fill="#bfe3ff" stroke="${INK}" stroke-width="7"/>
  <rect x="-48" y="-180" width="96" height="180" fill="#8fc7e8" stroke="${INK}" stroke-width="7"/><path d="M0,-180 V0" stroke="${INK}" stroke-width="5"/>
  <path d="M-250,-320 q30,34 60,0 q30,34 60,0 q30,34 60,0 q30,34 60,0 q30,34 60,0 q30,34 60,0 q30,34 60,0 q30,34 60,0" fill="#fff" stroke="${INK}" stroke-width="5" opacity=".9"/>
</g>`;

// ---------- Egypt map + globe ----------
SC.EG = [[25.0, 31.6], [29.0, 31.0], [32.3, 31.3], [34.2, 31.3], [34.9, 29.5], [34.2, 27.8], [35.7, 24.2], [36.9, 22.0], [25.0, 22.0]];
SC.egX = (lon, w, x0) => x0 + ((lon - 24) / 14) * w;
SC.egY = (lat, h, y0) => y0 + ((32 - lat) / 10.6) * h;
SC.egypt = (x0, y0, w, h) => `<polygon points="${SC.EG.map((p) => SC.egX(p[0], w, x0).toFixed(1) + ',' + SC.egY(p[1], h, y0).toFixed(1)).join(' ')}" fill="#e8c06f" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M${SC.egX(31.2, w, x0)},${SC.egY(31.2, h, y0)} Q${SC.egX(30.6, w, x0)},${SC.egY(27, h, y0)} ${SC.egX(32.8, w, x0)},${SC.egY(22.2, h, y0)}" fill="none" stroke="#4aa3d9" stroke-width="10" stroke-linecap="round"/>`;
SC.CITIES = [[31.2, 30.0], [29.9, 31.2], [32.6, 25.7], [32.9, 24.1], [34.3, 27.9], [33.8, 27.2], [32.3, 30.6], [31.1, 29.1]];
SC.pin = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 L-26,-48 A34,34 0 1 1 26,-48 Z" fill="#e8461e" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="0" cy="-70" r="22" fill="#fff4e8" stroke="${INK}" stroke-width="4"/><text x="0" y="-61" text-anchor="middle" font-family="CairoL" font-weight="900" font-size="26" fill="#e8461e">N</text></g>`;
SC.globe = (cx, cy, r, rot) => {
  const blobs = [[-0.2, -0.15, 0.32, 0.22], [0.35, 0.05, 0.2, 0.28], [-0.5, 0.25, 0.18, 0.16], [0.1, -0.55, 0.24, 0.12]];
  return `<defs><clipPath id="gl"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><radialGradient id="glg" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#6cc4ff"/><stop offset="1" stop-color="#1f5fa8"/></radialGradient></defs>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#glg)" stroke="${INK}" stroke-width="10"/>
  <g clip-path="url(#gl)">${blobs.map((b, i) => { const bx = cx + ((((b[0] * r * 2 + rot * 90) % (r * 2.6)) + r * 2.6) % (r * 2.6)) - r * 1.3; return `<ellipse cx="${bx}" cy="${cy + b[1] * r}" rx="${b[2] * r}" ry="${b[3] * r}" fill="#7bc96a" stroke="${INK}" stroke-width="5"/>`; }).join('')}
  ${[-0.5, 0, 0.5].map((k) => `<ellipse cx="${cx}" cy="${cy}" rx="${r * Math.abs(Math.cos(rot * 0.3 + k * 2))}" ry="${r}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3"/>`).join('')}</g>`;
};
SC.bubble = (x, y, s, dots = 3, t = 0, flip = 1) => `<g transform="translate(${x},${y}) scale(${s * flip},${s})"><path d="M-90,-50 Q-90,-80 -60,-80 L60,-80 Q90,-80 90,-50 L90,10 Q90,40 60,40 L10,40 L-20,70 L-20,40 L-60,40 Q-90,40 -90,10 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  ${Array.from({ length: dots }, (_, i) => `<circle cx="${-40 + i * 40}" cy="${-20 - Math.max(0, Math.sin(t * 7 - i)) * 10}" r="10" fill="${INK}"/>`).join('')}</g>`;
window.SC = SC;
