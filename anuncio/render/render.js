// Renderiza as cenas animadas do anúncio em MP4 (720x1280, 30fps) e o overlay em PNG transparente.
// Uso: node render.js   (precisa de playwright e ffmpeg)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');

const OUT = path.join(__dirname, '..');
const FPS = 30;
const SCENES = [
  { name: 'abertura', seconds: 10, file: '1-abertura-animada.mp4' },
  { name: 'oferta', seconds: 17, file: '2-oferta.mp4' },
  { name: 'emocao', seconds: 5, file: '3-emocao-animada.mp4' },
  { name: 'cta', seconds: 8, file: '4-cta.mp4' },
];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1 });
  const url = s => 'file://' + path.join(__dirname, 'anuncio.html') + '?scene=' + s;

  for (const sc of SCENES) {
    await page.goto(url(sc.name));
    await page.evaluate(() => document.fonts.ready);
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium', '-movflags', '+faststart',
      path.join(OUT, sc.file)], { stdio: ['pipe', 'inherit', 'inherit'] });
    const total = sc.seconds * FPS;
    for (let i = 0; i < total; i++) {
      await page.evaluate(t => window.setT(t), i / FPS);
      const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    await new Promise(r => ff.on('close', r));
    console.log('ok', sc.file);
  }

  await page.goto(url('overlay'));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(OUT, '1-overlay-tela-dividida.png'), omitBackground: true });
  console.log('ok 1-overlay-tela-dividida.png');
  await browser.close();

  // junta as 4 cenas em um anúncio completo (sem áudio)
  const list = ['1-abertura-animada.mp4', '2-oferta.mp4', '3-emocao-animada.mp4', '4-cta.mp4'].map(f => path.join(OUT, f));
  const args = ['-y', '-v', 'error'];
  list.forEach(f => args.push('-i', f));
  args.push('-filter_complex', list.map((_, i) => `[${i}:v]`).join('') + `concat=n=${list.length}:v=1:a=0[v]`, '-map', '[v]',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', path.join(OUT, 'anuncio-completo-sem-audio.mp4'));
  await new Promise(r => spawn('ffmpeg', args, { stdio: 'inherit' }).on('close', r));
  console.log('ok anuncio-completo-sem-audio.mp4');
})();
