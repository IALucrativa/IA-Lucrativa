// Renderiza a camada gráfica (fundo transparente) e junta com bg.mp4 + audio.wav -> comercial.mp4
// uso: node render_ov.js [t1,t2 para teste]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
(async () => {
  const D = __dirname, TL = JSON.parse(fs.readFileSync(path.join(D, 'timeline.json'))), tests = process.argv[2];
  const PAGE = { x: 120, y: 430, rot: 32, s: 1.2 };
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('ERRO', e.message));
  await p.addInitScript(([tl, pg]) => { window.TL = tl; window.PAGE = pg; }, [TL, PAGE]);
  await p.goto('file://' + path.join(D, 'overlay.html')); await p.evaluate(() => document.fonts.ready);
  const od = path.join(D, 'ov'); fs.rmSync(od, { recursive: true, force: true }); fs.mkdirSync(od);
  const ts = tests ? tests.split(',').map(Number) : [...Array(Math.ceil(TL.duration * TL.fps)).keys()].map(i => i / TL.fps);
  for (let i = 0; i < ts.length; i++) {
    await p.evaluate(t => render(t), ts[i]);
    await p.screenshot({ path: path.join(od, String(i).padStart(5, '0') + '.png'), omitBackground: true });
  }
  await b.close();
  if (tests) {  // compõe os quadros de teste sobre o fundo
    for (let i = 0; i < ts.length; i++) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(D, `test_bg_${process.argv[2].split(',')[i]}.jpg`), '-i', path.join(od, String(i).padStart(5, '0') + '.png'), '-filter_complex', 'overlay', path.join(D, `test_full_${i}.jpg`)]);
  } else {
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(D, 'bg.mp4'), '-framerate', String(TL.fps), '-i', path.join(od, '%05d.png'), '-i', path.join(D, 'audio.wav'),
      '-filter_complex', '[0][1]overlay=format=auto,format=yuv420p', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', path.join(D, 'comercial.mp4')]);
    console.log('comercial.mp4 ok');
  }
})();
