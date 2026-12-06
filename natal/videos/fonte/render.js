// uso: node render.js <inicio|final> [t1,t2,... para quadros de teste]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
(async () => {
  const mode = process.argv[2], tests = process.argv[3];
  const dir = path.join(__dirname, mode);
  const TL = JSON.parse(fs.readFileSync(path.join(dir, 'timeline.json')));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('ERRO', e.message));
  await p.addInitScript(([tl, m]) => { window.TL = tl; window.MODE = m; }, [TL, mode]);
  await p.goto('file://' + path.join(__dirname, 'cena.html'));
  await p.evaluate(() => document.fonts.ready);
  if (tests) {
    for (const t of tests.split(',')) { await p.evaluate(t => render(+t), t); await p.screenshot({ path: `${dir}/test_${t}.jpg`, type: 'jpeg', quality: 80 }); }
  } else {
    const fdir = path.join(dir, 'frames'); fs.rmSync(fdir, { recursive: true, force: true }); fs.mkdirSync(fdir);
    const n = Math.ceil(TL.duration * TL.fps);
    for (let i = 0; i < n; i++) {
      await p.evaluate(t => render(t), i / TL.fps);
      await p.screenshot({ path: `${fdir}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 });
    }
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(TL.fps), '-i', `${fdir}/%05d.jpg`, '-i', `${dir}/audio.wav`,
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest',
      '-movflags', '+faststart', `${dir}/video.mp4`]);
    console.log(mode, n, 'quadros ->', `${dir}/video.mp4`);
  }
  await b.close();
})();
