// Shared characters, props and animation helpers for the Notch Burger series.
const NB = {};

// ---------- palette ----------
NB.C = {
  orange: '#ff6b1a', red: '#e63946', yellow: '#ffc43d', ink: '#1b1b2f',
  cream: '#fff4e0', skin: '#ffd9b8', skinShade: '#f2b994', hair: '#1b1b2f',
  night: '#1e2140', white: '#ffffff',
};

// ---------- timing helpers ----------
NB.clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
NB.prog = (t, t0, t1) => NB.clamp((t - t0) / (t1 - t0));
NB.easeOut = (x) => 1 - Math.pow(1 - x, 3);
NB.easeIn = (x) => x * x * x;
NB.easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
NB.backOut = (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
// visibility window with fades
NB.vis = (t, a, b, f = 0.2) => NB.clamp(Math.min((t - a) / f + (a <= 0 ? 1 : 0), (b - t) / f));
NB.rand = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

// ---------- hero: Notch ----------
// origin = bottom of torso centre; head top ~ y -470. Parts toggled by NB.setHero().
NB.heroDefs = () => {
  const C = NB.C;
  const eye = (x, id, iris, pupil) => `
    <g id="${id}" transform="translate(${x},-220)">
      <ellipse rx="40" ry="48" fill="#fff" stroke="${C.ink}" stroke-width="6"/>
      <ellipse class="iris" cx="0" cy="6" rx="29" ry="37" fill="${iris}"/>
      <ellipse class="pupil" cx="0" cy="8" rx="${pupil[0]}" ry="${pupil[1]}" fill="#111"/>
      <circle cx="11" cy="-10" r="10" fill="#fff"/><circle cx="-10" cy="20" r="5" fill="#fff"/>
      <path d="M-46,-30 Q0,-70 46,-30" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
    </g>`;
  return `
  <radialGradient id="fireIris" cx="50%" cy="60%" r="60%">
    <stop offset="0" stop-color="#fff59d"/><stop offset=".5" stop-color="#ffb300"/><stop offset="1" stop-color="#e65100"/>
  </radialGradient>
  <g id="hero">
    <!-- torso -->
    <path d="M-200,400 L-180,40 Q-160,-40 -60,-60 L60,-60 Q160,-40 180,40 L200,400 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="8"/>
    <path d="M-115,60 L115,60 L135,400 L-135,400 Z" fill="${C.orange}" stroke="${C.ink}" stroke-width="8"/>
    <path d="M-110,62 L-70,-52 M110,62 L70,-52" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
    <rect x="-55" y="170" width="110" height="80" rx="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <text x="0" y="232" text-anchor="middle" font-family="CairoL" font-weight="900" font-size="64" fill="${C.ink}">N</text>
    <rect x="-34" y="-115" width="68" height="70" fill="${C.skinShade}"/>
    <path d="M-60,-60 L0,10 L60,-60" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>
    <!-- head -->
    <ellipse cx="-133" cy="-225" rx="20" ry="30" fill="${C.skin}" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="133" cy="-225" rx="20" ry="30" fill="${C.skin}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M-130,-280 Q-140,-150 -80,-108 Q-30,-76 0,-76 Q30,-76 80,-108 Q140,-150 130,-280 Q120,-400 0,-400 Q-120,-400 -130,-280 Z" fill="${C.skin}" stroke="${C.ink}" stroke-width="7"/>
    <!-- hair -->
    <path d="M-152,-215 L-180,-300 L-140,-312 L-168,-392 L-100,-372 L-96,-455 L-40,-408 L0,-475 L40,-408 L100,-458 L106,-372 L172,-392 L142,-312 L182,-297 L152,-215 Q140,-330 0,-336 Q-140,-330 -152,-215 Z" fill="${C.hair}"/>
    <!-- headband -->
    <path d="M-150,-348 Q0,-380 150,-348 L150,-312 Q0,-344 -150,-312 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5"/>
    <path id="bandTail" d="M145,-335 Q200,-330 250,-300 L238,-282 Q195,-305 148,-318 Z M148,-325 Q205,-300 230,-255 L212,-248 Q190,-288 146,-312 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
    <path d="M-128,-322 L-100,-262 L-70,-322 L-30,-255 L0,-322 L40,-258 L70,-322 L105,-268 L128,-322 Z" fill="${C.hair}"/>
    <!-- brows -->
    <rect id="browL" x="-95" y="-300" width="80" height="14" rx="7" fill="${C.ink}"/>
    <rect id="browR" x="15" y="-300" width="80" height="14" rx="7" fill="${C.ink}"/>
    <!-- eyes -->
    <g id="eyesNormal">${eye(-55, 'eL', '#6b3e1e', [14, 18])}${eye(55, 'eR', '#6b3e1e', [14, 18])}</g>
    <g id="eyesSad" opacity="0">${eye(-55, 'sL', '#4a3a5e', [14, 18])}${eye(55, 'sR', '#4a3a5e', [14, 18])}
      <path d="M-100,-275 L-8,-275 L-8,-246 L-100,-226 Z M8,-275 L100,-275 L100,-226 L8,-246 Z" fill="${C.skin}"/>
      <path d="M-98,-226 L-10,-246 M10,-246 L98,-226" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
      <path id="tear" d="M-80,-170 Q-90,-150 -80,-140 Q-70,-150 -80,-170Z" fill="#7ec8ff"/>
    </g>
    <g id="eyesFire" opacity="0">
      <g id="flames"></g>
      ${eye(-55, 'fL', 'url(#fireIris)', [6, 26])}${eye(55, 'fR', 'url(#fireIris)', [6, 26])}
    </g>
    <!-- cheeks / nose -->
    <ellipse cx="-88" cy="-158" rx="22" ry="11" fill="#ff8a8a" opacity=".55"/>
    <ellipse cx="88" cy="-158" rx="22" ry="11" fill="#ff8a8a" opacity=".55"/>
    <path d="M0,-175 L-8,-155 L4,-152" fill="none" stroke="${C.skinShade}" stroke-width="5" stroke-linecap="round"/>
    <!-- mouths -->
    <path id="mSmile" d="M-38,-128 Q0,-92 38,-128 Q0,-112 -38,-128Z" fill="#7a2d2d" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path id="mSad" opacity="0" d="M-26,-112 Q0,-132 26,-112" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <g id="mGrit" opacity="0"><path d="M-45,-132 L45,-132 L34,-104 L-34,-104 Z" fill="#fff" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M-40,-118 L40,-118 M-15,-132 L-13,-104 M15,-132 L13,-104" stroke="${C.ink}" stroke-width="3"/></g>
  </g>`;
};

NB.setHero = (mood, t = 0) => {
  const $ = (id) => document.getElementById(id);
  const on = (id, v) => $(id).setAttribute('opacity', v ? 1 : 0);
  on('eyesNormal', mood === 'happy');
  on('eyesSad', mood === 'sad');
  on('eyesFire', mood === 'fire');
  on('mSmile', mood === 'happy');
  on('mSad', mood === 'sad');
  on('mGrit', mood === 'fire');
  const br = { happy: [-5, 5, -4], sad: [-16, 16, 6], fire: [20, -20, 12] }[mood];
  $('browL').setAttribute('transform', `translate(0,${br[2]}) rotate(${br[0]} -55 -293)`);
  $('browR').setAttribute('transform', `translate(0,${br[2]}) rotate(${br[1]} 55 -293)`);
  // blink every ~3s while happy
  const blink = mood === 'happy' && (t % 3.1) > 2.95 ? 0.1 : 1;
  ['eL', 'eR'].forEach((id) => $(id).setAttribute('transform', `translate(${id === 'eL' ? -55 : 55},-220) scale(1,${blink})`));
  $('tear').setAttribute('transform', `translate(0,${(t * 120) % 90})`);
  $('bandTail').setAttribute('transform', `rotate(${Math.sin(t * 9) * 6} 148 -320)`);
  if (mood === 'fire') {
    let s = '';
    for (const x of [-55, 55]) for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.38, L = 95 + 35 * Math.sin(t * 22 + i * 2 + x);
      const bx = x + Math.cos(a) * 30, by = -220 + Math.sin(a) * 40;
      const tx = x + Math.cos(a) * L, ty = -220 + Math.sin(a) * L * 1.15;
      s += `<path d="M${bx - 16},${by} Q${(bx + tx) / 2 - 18},${(by + ty) / 2} ${tx},${ty} Q${(bx + tx) / 2 + 18},${(by + ty) / 2} ${bx + 16},${by}Z" fill="${i % 2 ? '#ffb300' : '#ff5722'}" opacity=".9"/>`;
    }
    $('flames').innerHTML = s;
  }
};

// ---------- props ----------
NB.burger = (fill = true) => {
  const C = NB.C;
  return `<g>
    <path d="M-150,-10 Q-150,-150 0,-150 Q150,-150 150,-10 Z" fill="#f4a340" stroke="${C.ink}" stroke-width="8"/>
    <g fill="#fff3c4"><ellipse cx="-60" cy="-95" rx="9" ry="5"/><ellipse cx="0" cy="-118" rx="9" ry="5"/><ellipse cx="55" cy="-90" rx="9" ry="5"/><ellipse cx="-20" cy="-70" rx="9" ry="5"/></g>
    <path d="M-165,0 Q-140,-25 -110,0 Q-80,-25 -50,0 Q-20,-25 10,0 Q40,-25 70,0 Q100,-25 130,0 Q150,-20 165,0 L160,15 L-160,15 Z" fill="#59c135" stroke="${C.ink}" stroke-width="6"/>
    <path d="M-150,10 L150,10 L110,60 L60,25 L-150,25 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="-158" y="22" width="316" height="48" rx="24" fill="#6d3b1f" stroke="${C.ink}" stroke-width="8"/>
    <path d="M-150,72 L150,72 Q150,130 0,130 Q-150,130 -150,72 Z" fill="#f4a340" stroke="${C.ink}" stroke-width="8"/>
  </g>`;
};

// food truck. sketch=true -> pencil lines with pathLength for draw-on.
NB.truck = (sketch = false) => {
  const C = NB.C;
  const st = (fill) => sketch
    ? `fill="none" stroke="#3b3b55" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" pathLength="1" class="sk"`
    : `fill="${fill}" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"`;
  return `<g>
    <path d="M-400,-80 L-400,-390 Q-400,-420 -370,-420 L260,-420 Q290,-420 290,-390 L290,-80 Z" ${st(C.cream)}/>
    <path d="M290,-80 L290,-330 Q290,-360 320,-360 L400,-360 Q430,-360 440,-325 L470,-210 L470,-80 Z" ${st(C.orange)}/>
    <path d="M318,-330 L395,-330 Q410,-330 415,-315 L440,-220 L318,-220 Z" ${st('#9bd8ff')}/>
    <path d="M-330,-350 L170,-350 L170,-200 L-330,-200 Z" ${st('#2b2b40')}/>
    <path d="M-350,-360 L-350,-395 L190,-395 L190,-360 Q163,-330 136,-360 Q109,-330 82,-360 Q55,-330 28,-360 Q1,-330 -26,-360 Q-53,-330 -80,-360 Q-107,-330 -134,-360 Q-161,-330 -188,-360 Q-215,-330 -242,-360 Q-269,-330 -296,-360 Q-323,-330 -350,-360 Z" ${st(C.red)}/>
    <path d="M-350,-205 L190,-205 L190,-182 L-350,-182 Z" ${st('#c7c7d6')}/>
    <path d="M-400,-140 L470,-140 L470,-105 L-400,-105 Z" ${st(C.orange)}/>
    <path d="M-250,-530 L150,-530 L150,-430 L-250,-430 Z" ${st(C.ink)}/>
    <path d="M-220,-80 m-75,0 a75,75 0 1,0 150,0 a75,75 0 1,0 -150,0" ${st('#333')}/>
    <path d="M330,-80 m-75,0 a75,75 0 1,0 150,0 a75,75 0 1,0 -150,0" ${st('#333')}/>
    ${sketch ? '' : `
      <circle cx="-220" cy="-80" r="30" fill="#bbb"/><circle cx="330" cy="-80" r="30" fill="#bbb"/>
      <text x="-50" y="-462" text-anchor="middle" font-family="CairoL" font-weight="900" font-size="62" fill="${C.yellow}" letter-spacing="4">NOTCH</text>
      <g transform="translate(-50,-270) scale(.38)">${NB.burger()}</g>
      <circle id="headlight" cx="462" cy="-170" r="20" fill="#fff8c4" stroke="${C.ink}" stroke-width="6"/>`}
  </g>`;
};

window.NB = NB;
