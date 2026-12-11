// Like render.js but with motion blur: renders sub-frames and blends them (tmix) down to the target fps.
// Usage: node render_mb.js <html> <out.mp4> <fps> <sub> [audio.wav]
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
(async () => {
  const [html, out, fpsArg, subArg, audio] = process.argv.slice(2); const fps = +fpsArg || 30, sub = +subArg || 4;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(html)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const dur = await p.evaluate(() => window.DURATION), frames = Math.round(dur * fps * sub);
  const args = ['-y', '-f', 'image2pipe', '-framerate', String(fps * sub), '-i', '-'];
  if (audio) args.push('-i', audio, '-c:a', 'aac', '-b:a', '192k', '-shortest');
  args.push('-vf', `tmix=frames=${sub},select='not(mod(n\\,${sub}))',setpts=N/(${fps}*TB)`, '-r', String(fps), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', out);
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'ignore', 'inherit'] });
  for (let i = 0; i < frames; i++) {
    await p.evaluate((t) => window.render(t), i / (fps * sub));
    const buf = await p.screenshot({ type: 'png' }); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 120 === 0) process.stdout.write(`frame ${i}/${frames}\n`);
  }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await b.close(); console.log('done ->', out);
})();
