// Motion-design helpers: springs (overshoot), squash/stretch, shockwaves, grain, camera.
const MG = {};
const INKC = '#1b1a1b';
MG.spring = (t, t0, o = {}) => { // damped spring 0 -> 1 with overshoot
  if (t < t0) return 0; const k = o.k || 170, d = o.d || 11, w = Math.sqrt(k), z = d / (2 * w), wd = w * Math.sqrt(1 - z * z), x = t - t0;
  return 1 - Math.exp(-z * w * x) * (Math.cos(wd * x) + (z * w / wd) * Math.sin(wd * x));
};
MG.cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
MG.pr = (t, a, b) => MG.cl((t - a) / (b - a));
MG.eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
MG.eo = (x) => 1 - Math.pow(1 - x, 3);
MG.rnd = NB.rand;
MG.ring = (t, t0, x, y, col = '#fff', R = 520) => { const p = MG.pr(t, t0, t0 + 0.6); if (p <= 0 || p >= 1) return ''; return `<circle cx="${x}" cy="${y}" r="${MG.eo(p) * R}" fill="none" stroke="${col}" stroke-width="${28 * (1 - p)}" opacity="${1 - p}"/>`; };
MG.word = (txt, x, y, t, t0, o = {}) => { // slam-in word: scale spring, slight rotation settle
  const s = MG.spring(t, t0, { k: 220, d: 13 }); if (t < t0) return '';
  const rot = (o.rot || 0) * (1 - MG.cl(s, 0, 1)) + (o.rest || 0), size = o.size || 200;
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${Math.max(0.001, s)})" opacity="${MG.cl((t - t0) / 0.06)}">
    <text y="${size * 0.07}" x="${size * 0.05}" text-anchor="middle" font-size="${size}" font-weight="900" font-family="Cairo" fill="${o.shadow || '#8b1a00'}" stroke="${o.shadow || '#8b1a00'}" stroke-width="22" stroke-linejoin="round">${txt}</text>
    <text text-anchor="middle" font-size="${size}" font-weight="900" font-family="Cairo" fill="${o.fill || '#fff4e8'}" stroke="${INKC}" stroke-width="18" paint-order="stroke" stroke-linejoin="round">${txt}</text></g>`;
};
MG.dust = (x, y, t, t0, n = 7) => { const p = MG.pr(t, t0, t0 + 0.7); if (p <= 0 || p >= 1) return ''; let s = ''; const r = MG.rnd(7);
  for (let i = 0; i < n; i++) { const dir = i % 2 ? 1 : -1, d = (60 + r() * 130) * MG.eo(p); s += `<circle cx="${x + dir * d}" cy="${y - 14 - Math.sin(p * 3) * 30 * r()}" r="${14 + r() * 22 * (1 - p)}" fill="#e8dfd0" opacity="${0.8 * (1 - p)}"/>`; } return s; };
MG.grainDefs = '<filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence id="grt" type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="1"/><feColorMatrix type="saturate" values="0"/></filter><radialGradient id="vg" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>';
MG.overlay = (t) => { const e = document.getElementById('grt'); if (e) e.setAttribute('seed', Math.floor(t * 24) % 50 + 1);
  return `<rect width="1080" height="1920" filter="url(#gr)" opacity=".13" style="mix-blend-mode:overlay"/><rect width="1080" height="1920" fill="url(#vg)"/>`; };
MG.cam = (inner, t, cx, cy, z, rot = 0, shake = 0) => `<g transform="translate(540,960) rotate(${rot}) scale(${z}) translate(${-cx + Math.sin(t * 90) * shake},${-cy + Math.cos(t * 83) * shake})">${inner}</g>`;
window.MG = MG;
