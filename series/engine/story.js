// Tiny runtime for the story episodes: scenes (SVG strings) + timed captions.
const Story = {};
Story.init = (cfg) => {
  document.body.innerHTML = `<div id="stage"><svg id="svg" viewBox="0 0 1080 1920" width="1080" height="1920"><defs id="defs"></defs><g id="sc"></g></svg><div id="caps"></div></div>`;
  document.getElementById('defs').insertAdjacentHTML('beforeend', NB.heroDefs() + `<clipPath id="hclip"><rect x="-260" y="-470" width="520" height="400"/></clipPath>`+`<image id="logoimg" href="${NB.logoSrc}" x="-260" y="-260" width="520" height="520"/>`);
  const caps = document.getElementById('caps');
  cfg.caps.forEach((c, i) => {
    const d = document.createElement('div');
    d.className = 'cap'; d.id = 'cap' + i;
    d.style.top = c.top + 'px'; d.style.fontSize = (c.size || 70) + 'px'; d.style.color = c.color || '#fff';
    if (c.pill) { d.style.left = '120px'; d.style.right = '120px'; }
    d.innerHTML = c.pill ? `<span class="pill">${c.html}</span>` : c.html;
    caps.appendChild(d);
  });
  window.DURATION = cfg.dur;
  window.render = (t) => {
    let s = '', mood = null;
    cfg.scenes.forEach((sc) => {
      const o = NB.vis(t, sc.a, sc.b, 0.15);
      if (o > 0.001) { s += `<g opacity="${o}">${sc.draw(t, t - sc.a)}</g>`; if (sc.hero) mood = sc.hero; }
    });
    document.getElementById('sc').innerHTML = s;
    if (mood) { NB.setHero(mood, t); document.getElementById('tear').setAttribute('opacity', 0); }
    cfg.caps.forEach((c, i) => {
      const d = document.getElementById('cap' + i);
      const p = NB.prog(t, c.a, c.a + 0.25), o = NB.vis(t, c.a, c.b, 0.18);
      d.style.opacity = o;
      d.style.transform = `translateY(${(1 - NB.backOut(p)) * 40}px) scale(${0.85 + 0.15 * NB.backOut(p)}) rotate(${c.rot || 0}deg)`;
    });
  };
  window.render(0);
};
window.Story = Story;
