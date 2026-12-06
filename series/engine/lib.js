// Shared characters, props and animation helpers for the Notch Burger series.
const NB = {};

// ---------- palette (sampled from the Notch Burger logo) ----------
NB.C = {
  orange: '#e8461e', red: '#db0010', yellow: '#ffc43d', ink: '#1b1a1b',
  cream: '#fff4e8', skin: '#e9c197', skinShade: '#c99a6c', hair: '#f33b1a', hairDark: '#b81d0c',
  night: '#1e2140', white: '#ffffff', freckle: '#9a5a32',
};
NB.logoSrc = '../assets/logo.png';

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

// ---------- hero: Notch (the girl from the logo) ----------
// origin = bottom of torso centre; head top ~ y -450. Parts toggled by NB.setHero().
NB.heroDefs = () => {
  const C = NB.C;
  // lid: [outerY, innerY] eyelid line (null = wide open); side -1 = left eye
  const eye = (x, id, iris, pupil, side, lid) => {
    const yo = lid ? lid[0] : -40, yi = lid ? lid[1] : -40;
    const yL = side < 0 ? yo : yi, yR = side < 0 ? yi : yo;
    return `
    <g id="${id}" transform="translate(${x},-215)">
      <ellipse rx="38" ry="44" fill="#fff" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="${-side * 4}" cy="6" rx="28" ry="35" fill="${iris}"/>
      <ellipse cx="${-side * 4}" cy="8" rx="${pupil[0]}" ry="${pupil[1]}" fill="#000"/>
      <circle cx="${-side * 4 + 10}" cy="-6" r="10" fill="#fff"/><circle cx="${-side * 4 - 10}" cy="22" r="5" fill="#fff"/>
      ${lid ? `<path d="M-52,-80 L52,-80 L52,${yR} L-52,${yL} Z" fill="${C.skin}"/>`
            : ''}
      <path d="M-46,${yL + (lid ? 0 : 12)} Q0,${(yL + yR) / 2 - (lid ? 6 : 30)} 46,${yR + (lid ? 0 : 12)}" fill="none" stroke="${C.ink}" stroke-width="11" stroke-linecap="round"/>
      <path d="M${side * 44},${(side < 0 ? yL : yR) + (lid ? 0 : 12)} l${side * 20},-14 M${side * 40},${(side < 0 ? yL : yR) + (lid ? 6 : 18)} l${side * 18},2" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
    </g>`;
  };
  const pig = `<path d="M0,0 Q-40,-75 -150,-70 L-118,-38 Q-200,-30 -215,25 L-160,18 Q-200,70 -185,115 L-120,60 Q-95,95 -55,85 L-70,45 Q-20,50 10,30 Z" fill="${C.hair}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
               <path d="M-40,-30 Q-90,-40 -130,-20 M-60,20 Q-110,30 -150,70" fill="none" stroke="${C.hairDark}" stroke-width="7" stroke-linecap="round"/>
               <ellipse cx="0" cy="8" rx="20" ry="26" fill="${C.ink}"/>`;
  return `
  <radialGradient id="fireIris" cx="50%" cy="60%" r="60%">
    <stop offset="0" stop-color="#fff59d"/><stop offset=".5" stop-color="#ffb300"/><stop offset="1" stop-color="#e65100"/>
  </radialGradient>
  <g id="hero">
    <!-- pigtails (behind head) -->
    <g id="pigL" transform="translate(-135,-330)">${pig}</g>
    <g id="pigR" transform="translate(135,-330) scale(-1,1)">${pig}</g>
    <!-- torso: black tee + orange apron -->
    <path d="M-195,400 L-178,45 Q-160,-38 -62,-58 L62,-58 Q160,-38 178,45 L195,400 Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="8"/>
    <path d="M-112,65 L112,65 L132,400 L-132,400 Z" fill="${C.orange}" stroke="${C.ink}" stroke-width="8"/>
    <path d="M-108,66 L-66,-50 M108,66 L66,-50" stroke="${C.white}" stroke-width="10" stroke-linecap="round"/>
    <rect x="-55" y="170" width="110" height="82" rx="14" fill="${C.white}" stroke="${C.ink}" stroke-width="6"/>
    <text x="0" y="233" text-anchor="middle" font-family="CairoL" font-weight="900" font-size="64" fill="${C.ink}">N</text>
    <rect x="-32" y="-112" width="64" height="66" fill="${C.skinShade}"/>
    <path d="M-62,-58 Q0,10 62,-58" fill="${C.skinShade}" stroke="${C.ink}" stroke-width="7"/>
    <!-- back hair -->
    <path d="M-158,-190 Q-178,-440 0,-452 Q178,-440 158,-190 Q140,-250 120,-262 L-120,-262 Q-140,-250 -158,-190 Z" fill="${C.hair}" stroke="${C.ink}" stroke-width="7"/>
    <!-- head -->
    <ellipse cx="-130" cy="-215" rx="20" ry="28" fill="${C.skin}" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="130" cy="-215" rx="20" ry="28" fill="${C.skin}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M-128,-268 Q-136,-150 -76,-106 Q-30,-80 0,-80 Q30,-80 76,-106 Q136,-150 128,-268 Q118,-392 0,-395 Q-118,-392 -128,-268 Z" fill="${C.skin}" stroke="${C.ink}" stroke-width="7"/>
    <!-- fringe: side-swept like the logo -->
    <path d="M-138,-255 Q-150,-432 0,-440 Q150,-432 140,-252 Q128,-292 102,-306 Q70,-280 30,-300 Q-10,-282 -40,-305 Q-80,-282 -110,-300 Q-128,-280 -138,-255 Z" fill="${C.hair}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M-20,-430 Q30,-380 20,-320 M60,-420 Q100,-370 95,-320 M-70,-420 Q-90,-370 -80,-318" fill="none" stroke="${C.hairDark}" stroke-width="7" stroke-linecap="round"/>
    <path d="M-120,-400 Q-60,-440 0,-430" fill="none" stroke="#ff8a5c" stroke-width="10" stroke-linecap="round" opacity=".8"/>
    <path d="M-138,-262 L-152,-160 L-116,-222 Z M138,-262 L152,-160 L116,-222 Z" fill="${C.hair}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <!-- hair clip -->
    <g transform="translate(92,-338) rotate(-35)"><rect x="-38" y="-9" width="76" height="18" rx="9" fill="${C.ink}"/><rect x="-26" y="-4" width="40" height="5" rx="2.5" fill="#fff" opacity=".7"/></g>
    <!-- brows -->
    <rect id="browL" x="-92" y="-288" width="72" height="11" rx="5.5" fill="${C.ink}"/>
    <rect id="browR" x="20" y="-288" width="72" height="11" rx="5.5" fill="${C.ink}"/>
    <!-- eyes -->
    <g id="eyesNormal">${eye(-55, 'eL', '#2a1a14', [15, 19], -1, [-24, -12])}${eye(55, 'eR', '#2a1a14', [15, 19], 1, [-24, -12])}</g>
    <g id="eyesSad" opacity="0">${eye(-55, 'sL', '#3b2a3e', [15, 19], -1, [-6, -26])}${eye(55, 'sR', '#3b2a3e', [15, 19], 1, [-6, -26])}
      <path id="tear" d="M-80,-165 Q-90,-145 -80,-135 Q-70,-145 -80,-165Z" fill="#7ec8ff"/>
    </g>
    <g id="eyesShock" opacity="0">${eye(-55, 'kL', '#2a1a14', [8, 10], -1, null)}${eye(55, 'kR', '#2a1a14', [8, 10], 1, null)}</g>
    <g id="eyesFire" opacity="0">
      <g id="flames"></g>
      ${eye(-55, 'fL', 'url(#fireIris)', [6, 26], -1, null)}${eye(55, 'fR', 'url(#fireIris)', [6, 26], 1, null)}
    </g>
    <!-- cheeks, freckles, nose -->
    <ellipse cx="-86" cy="-152" rx="24" ry="11" fill="#ff7a6a" opacity=".35"/>
    <ellipse cx="86" cy="-152" rx="24" ry="11" fill="#ff7a6a" opacity=".35"/>
    <g fill="${C.freckle}"><circle cx="-98" cy="-160" r="4"/><circle cx="-84" cy="-150" r="3.5"/><circle cx="-102" cy="-145" r="3"/><circle cx="-72" cy="-162" r="3"/>
      <circle cx="98" cy="-160" r="4"/><circle cx="84" cy="-150" r="3.5"/><circle cx="102" cy="-145" r="3"/><circle cx="72" cy="-162" r="3"/></g>
    <path d="M0,-172 Q-10,-156 2,-152" fill="none" stroke="${C.skinShade}" stroke-width="6" stroke-linecap="round"/>
    <!-- mouths -->
    <g id="mSmile"><path d="M-58,-138 Q-5,-92 56,-136" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <path d="M50,-146 Q60,-138 58,-126 M-52,-146 Q-62,-140 -60,-130" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/></g>
    <ellipse id="mO" opacity="0" cx="0" cy="-116" rx="17" ry="22" fill="#7a2d2d" stroke="${C.ink}" stroke-width="6"/>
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
  on('eyesShock', mood === 'shock');
  on('mO', mood === 'shock');
  on('mSmile', mood === 'happy');
  on('mSad', mood === 'sad');
  on('mGrit', mood === 'fire');
  const br = { happy: [10, -10, 4], sad: [-16, 16, 4], fire: [22, -22, 12], shock: [-6, 6, -16] }[mood];
  $('browL').setAttribute('transform', `translate(0,${br[2]}) rotate(${br[0]} -56 -283)`);
  $('browR').setAttribute('transform', `translate(0,${br[2]}) rotate(${br[1]} 56 -283)`);
  // blink every ~3s while happy
  const blink = mood === 'happy' && (t % 3.1) > 2.95 ? 0.1 : 1;
  ['eL', 'eR'].forEach((id) => $(id).setAttribute('transform', `translate(${id === 'eL' ? -55 : 55},-215) scale(1,${blink})`));
  $('tear').setAttribute('transform', `translate(0,${(t * 120) % 90})`);
  $('pigL').setAttribute('transform', `translate(-135,-330) rotate(${Math.sin(t * 7) * 6})`);
  $('pigR').setAttribute('transform', `translate(135,-330) scale(-1,1) rotate(${Math.sin(t * 7 + 1) * 6})`);
  if (mood === 'fire') {
    let s = '';
    for (const x of [-55, 55]) for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.38, L = 95 + 35 * Math.sin(t * 22 + i * 2 + x);
      const bx = x + Math.cos(a) * 30, by = -215 + Math.sin(a) * 40;
      const tx = x + Math.cos(a) * L, ty = -215 + Math.sin(a) * L * 1.15;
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
NB.truck = (sketch = false, idp = '') => {
  const C = NB.C;
  const st = (fill) => sketch
    ? `fill="none" stroke="#3b3b55" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" pathLength="1" class="sk"`
    : `fill="${fill}" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"`;
  return `<g>
    <path d="M-400,-80 L-400,-390 Q-400,-420 -370,-420 L260,-420 Q290,-420 290,-390 L290,-80 Z" ${st(C.cream)}/>
    <path d="M290,-80 L290,-330 Q290,-360 320,-360 L400,-360 Q430,-360 440,-325 L470,-210 L470,-80 Z" ${st(C.ink)}/>
    <path d="M318,-330 L395,-330 Q410,-330 415,-315 L440,-220 L318,-220 Z" ${st('#9bd8ff')}/>
    <path d="M-330,-350 L170,-350 L170,-200 L-330,-200 Z" ${st('#2b2b40')}/>
    <path d="M-350,-360 L-350,-395 L190,-395 L190,-360 Q163,-330 136,-360 Q109,-330 82,-360 Q55,-330 28,-360 Q1,-330 -26,-360 Q-53,-330 -80,-360 Q-107,-330 -134,-360 Q-161,-330 -188,-360 Q-215,-330 -242,-360 Q-269,-330 -296,-360 Q-323,-330 -350,-360 Z" ${st(C.orange)}/>
    <path d="M-350,-205 L190,-205 L190,-182 L-350,-182 Z" ${st('#c7c7d6')}/>
    <path d="M-400,-140 L470,-140 L470,-105 L-400,-105 Z" ${st(C.ink)}/>
    <path d="M-250,-530 L150,-530 L150,-430 L-250,-430 Z" ${st(C.ink)}/>
    <path d="M-220,-80 m-75,0 a75,75 0 1,0 150,0 a75,75 0 1,0 -150,0" ${st('#333')}/>
    <path d="M330,-80 m-75,0 a75,75 0 1,0 150,0 a75,75 0 1,0 -150,0" ${st('#333')}/>
    ${sketch ? '' : `
      <circle cx="-220" cy="-80" r="30" fill="#bbb"/><circle cx="330" cy="-80" r="30" fill="#bbb"/>
      <text x="-50" y="-458" text-anchor="middle" font-family="CairoL" font-weight="900" font-size="44" fill="${C.white}" letter-spacing="3">NOTCH BURGER</text>
      <image href="${NB.logoSrc}" x="-180" y="-760" width="260" height="260"/>
      <g transform="translate(-50,-270) scale(.38)">${NB.burger()}</g>
      <circle id="headlight${idp}" cx="462" cy="-170" r="20" fill="#fff8c4" stroke="${C.ink}" stroke-width="6"/>`}
  </g>`;
};

window.NB = NB;
