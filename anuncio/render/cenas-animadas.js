// Cenas em estilo desenho animado: "abertura" (tela dividida, 10s) e "emocao" (abraço, 5s).
// Personagens originais desenhados em SVG. Usa CFG e helpers definidos em anuncio.html.
(function () {
  const SKIN = '#f4c7a1', NAVY = '#22315c', HAIR = '#7a4a26';

  /* ---------- falas (janelas em segundos) ---------- */
  const NOEL_FALA = [[0.2, 1.5], [1.8, 3.3], [4.9, 6.2], [6.3, 7.6]];
  const CRIANCA_FALA = [[3.5, 4.7], [7.8, 9.6]];
  const falando = (t, jan) => jan.some(([a, b]) => t > a && t < b);
  const flap = (t, k = 1) => Math.max(0, Math.sin(t * 21 * k)) * (0.55 + 0.45 * Math.abs(Math.sin(t * 6.7 * k)));
  const blink = (t, off = 0) => { const x = (t + off) % 3.4; return x < 0.12 ? 0.1 : 1; };

  /* ---------- cenário da sala ---------- */
  function sala(id) {
    let luzes = '';
    const cores = ['#ffd84a', '#ff5a5a', '#7fd3ff', '#ffffff', '#ffb347'];
    for (let i = 0; i < 26; i++) {
      const y = 90 + i * 16, half = 18 + i * 4.4, x = 615 + Math.sin(i * 2.1) * half * 0.8;
      luzes += `<circle class="${id}-luz" data-i="${i}" cx="${x.toFixed(1)}" cy="${y}" r="6" fill="${cores[i % 5]}"/>`;
    }
    return `
      <rect width="720" height="640" fill="#f1e4cf"/>
      <rect x="0" y="0" width="720" height="640" fill="url(#${id}-luzsol)"/>
      <rect x="40" y="110" width="140" height="460" rx="6" fill="#8a5a3a"/>
      <rect x="52" y="122" width="116" height="200" rx="4" fill="#9c6a47"/>
      <rect x="52" y="336" width="116" height="220" rx="4" fill="#9c6a47"/>
      <circle cx="160" cy="350" r="8" fill="#e8c26a"/>
      <rect x="250" y="120" width="150" height="110" rx="6" fill="#fff" stroke="#c9a27a" stroke-width="8"/>
      <path d="M262 215 L310 160 L340 190 L365 165 L390 215 Z" fill="#8fc4a0"/><circle cx="370" cy="148" r="12" fill="#ffd84a"/>
      <polygon points="615,40 520,230 710,230" fill="#2f7d4f"/>
      <polygon points="615,120 495,350 735,350" fill="#2a7047"/>
      <polygon points="615,230 470,500 760,500" fill="#256341"/>
      <rect x="600" y="495" width="30" height="40" fill="#6b4226"/>
      <path d="M615 22 l9 20 21 2 -16 14 5 21 -19 -11 -19 11 5 -21 -16 -14 21 -2z" fill="#ffd84a"/>
      ${luzes}
      <rect x="520" y="520" width="60" height="50" rx="4" fill="#c8102e"/><rect x="545" y="520" width="10" height="50" fill="#ffd84a"/>
      <rect x="600" y="530" width="70" height="40" rx="4" fill="#1fa64a"/><rect x="630" y="530" width="10" height="40" fill="#fff"/>
      <rect x="110" y="360" width="500" height="220" rx="46" fill="#d8c6aa"/>
      <rect x="140" y="390" width="210" height="160" rx="30" fill="#e2d2b8"/>
      <rect x="370" y="390" width="210" height="160" rx="30" fill="#e2d2b8"/>
      <rect x="70" y="450" width="100" height="200" rx="36" fill="#cdb894"/>
      <rect x="550" y="450" width="100" height="200" rx="36" fill="#cdb894"/>
      <rect x="120" y="540" width="480" height="110" rx="24" fill="#c9b38f"/>`;
  }
  const defsSala = id => `<radialGradient id="${id}-luzsol" cx="20%" cy="0%" r="90%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;
  function salaUpdate(id, t) {
    document.querySelectorAll('.' + id + '-luz').forEach(e => { const i = +e.dataset.i; e.setAttribute('opacity', (0.45 + 0.55 * Math.abs(Math.sin(t * 2.3 + i * 1.7))).toFixed(2)); });
  }

  /* ---------- menino ---------- */
  function braco(id) {
    return `<g id="${id}"><line x1="0" y1="0" x2="0" y2="34" stroke="${NAVY}" stroke-width="32" stroke-linecap="round"/>
      <line x1="0" y1="30" x2="0" y2="74" stroke="${SKIN}" stroke-width="22" stroke-linecap="round"/><circle cx="0" cy="82" r="15" fill="${SKIN}"/></g>`;
  }
  function menino(p) {
    return `<g id="${p}">
      <g id="${p}-corpo">
        <rect x="-82" y="-2" width="74" height="70" rx="24" fill="#1a264a"/><rect x="8" y="-2" width="74" height="70" rx="24" fill="#1a264a"/>
        <rect x="-72" y="60" width="54" height="80" rx="20" fill="${SKIN}"/><rect x="18" y="60" width="54" height="80" rx="20" fill="${SKIN}"/>
        <rect x="-90" y="-150" width="180" height="168" rx="60" fill="${NAVY}"/>
        <path d="M-26 -150 Q0 -128 26 -150" stroke="#16224a" stroke-width="7" fill="none"/>
        <rect x="-16" y="-170" width="32" height="30" fill="${SKIN}"/>
        <g id="${p}-cel"><rect x="-34" y="-122" width="68" height="104" rx="12" fill="#1c1c22"/><rect x="-28" y="-114" width="56" height="88" rx="8" fill="#9fd8ff"/>
          <text x="0" y="-60" text-anchor="middle" font-size="34">🎅</text></g>
        ${braco(p + '-bE')}${braco(p + '-bD')}
      </g>
      <g id="${p}-cab">
        <circle cx="-80" cy="-225" r="16" fill="${SKIN}"/><circle cx="80" cy="-225" r="16" fill="${SKIN}"/>
        <circle cx="0" cy="-230" r="80" fill="${SKIN}"/>
        <path d="M-84 -232 C-92 -322 92 -330 84 -232 C72 -268 44 -282 14 -268 C-6 -292 -50 -286 -84 -232 Z" fill="${HAIR}"/>
        <path d="M-60 -290 Q-20 -300 -10 -268 M10 -300 Q40 -296 50 -270" stroke="#5e3519" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="-50" cy="-200" r="13" fill="#f59a9a" opacity=".55"/><circle cx="50" cy="-200" r="13" fill="#f59a9a" opacity=".55"/>
        <path id="${p}-sE" d="M-48 -264 Q-32 -272 -16 -264" stroke="#5a341a" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path id="${p}-sD" d="M16 -264 Q32 -272 48 -264" stroke="#5a341a" stroke-width="6" fill="none" stroke-linecap="round"/>
        <g id="${p}-olhos">
          <g transform="translate(-32,-234)"><g class="${p}-ab"><ellipse rx="9" ry="12" fill="#2b1b14"/><circle cx="3" cy="-4" r="3.2" fill="#fff"/></g>
            <path class="${p}-fe" d="M-11 2 Q0 -8 11 2" stroke="#2b1b14" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"/></g>
          <g transform="translate(32,-234)"><g class="${p}-ab"><ellipse rx="9" ry="12" fill="#2b1b14"/><circle cx="3" cy="-4" r="3.2" fill="#fff"/></g>
            <path class="${p}-fe" d="M-11 2 Q0 -8 11 2" stroke="#2b1b14" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"/></g>
        </g>
        <ellipse cx="0" cy="-212" rx="7" ry="5" fill="#e3a27f"/>
        <g transform="translate(0,-186)">
          <path id="${p}-mR" d="M-14 0 Q0 4 14 0" stroke="#7a2a2a" stroke-width="5" fill="none" stroke-linecap="round"/>
          <ellipse id="${p}-mO" rx="11" ry="14" fill="#6b1f1f" opacity="0"/>
          <g id="${p}-mS" opacity="0"><path d="M-28 -6 Q0 36 28 -6 Z" fill="#6b1f1f"/><ellipse cx="0" cy="12" rx="12" ry="6" fill="#f07a8a"/><path d="M-22 -4 L22 -4 L20 2 L-20 2Z" fill="#fff"/></g>
        </g>
      </g></g>`;
  }
  // pose: {x,y,s,rot,dy, bE,bD (graus), exp:'serio'|'surpreso'|'feliz'|'atento'|'abraco', fala(0..1), olharY, cel(0/1)}
  function poseMenino(p, o, t) {
    const g = document.getElementById(p);
    g.setAttribute('transform', `translate(${o.x},${o.y + (o.dy || 0)}) scale(${o.s || 1}) rotate(${o.rot || 0})`);
    const sh = { bE: [-75, -135], bD: [75, -135] };
    for (const k of ['bE', 'bD']) document.getElementById(`${p}-${k}`).setAttribute('transform', `translate(${sh[k][0]},${sh[k][1]}) rotate(${o[k]})`);
    document.getElementById(`${p}-cel`).setAttribute('opacity', o.cel ?? 1);
    document.getElementById(`${p}-bD`).setAttribute('opacity', o.semBD ? 0 : 1);
    document.getElementById(`${p}-cab`).setAttribute('transform', `translate(0,${o.cabY || 0}) rotate(${o.cabRot || 0} 0 -170)`);
    const e = o.exp, f = o.fala || 0;
    const ab = { serio: 1, surpreso: 1.35, feliz: 1, atento: 1.15, abraco: 1 }[e];
    const sob = { serio: 4, surpreso: -12, feliz: -6, atento: -6, abraco: -4 }[e];
    const fechado = e === 'abraco';
    document.querySelectorAll(`.${p}-ab`).forEach(a => { a.setAttribute('transform', `translate(0,${o.olharY || 0}) scale(1,${ab * blink(t, p.length)})`); a.setAttribute('opacity', fechado ? 0 : 1); });
    document.querySelectorAll(`.${p}-fe`).forEach(a => a.setAttribute('opacity', fechado ? 1 : 0));
    document.getElementById(`${p}-sE`).setAttribute('transform', `translate(0,${sob}) rotate(${e === 'serio' ? 8 : 0} -32 -264)`);
    document.getElementById(`${p}-sD`).setAttribute('transform', `translate(0,${sob}) rotate(${e === 'serio' ? -4 : 0} 32 -264)`);
    const mR = document.getElementById(`${p}-mR`), mO = document.getElementById(`${p}-mO`), mS = document.getElementById(`${p}-mS`);
    mR.setAttribute('opacity', e === 'serio' ? 1 : 0);
    mO.setAttribute('opacity', e === 'surpreso' ? 1 : 0);
    mO.setAttribute('transform', `scale(1,${1 + 0.25 * Math.sin(t * 5)})`);
    const sorri = e === 'feliz' || e === 'atento' || e === 'abraco';
    mS.setAttribute('opacity', sorri ? 1 : 0);
    const base = e === 'atento' ? 0.45 : e === 'abraco' ? 0.5 : 0.8;
    mS.setAttribute('transform', `scale(${e === 'atento' ? 0.8 : 1},${Math.max(0.25, base + 0.6 * f)})`);
  }

  /* ---------- Papai Noel ---------- */
  function noel() {
    let barba = '';
    const pts = [[-130, 360, 50], [-150, 420, 52], [-120, 480, 56], [-70, 530, 58], [0, 550, 62], [70, 530, 58], [120, 480, 56], [150, 420, 52], [130, 360, 50], [-80, 450, 70], [0, 470, 80], [80, 450, 70]];
    for (const [x, y, r] of pts) barba += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fbfbf8" stroke="#e2e2da" stroke-width="3"/>`;
    return `<g id="noel">
      <path d="M-270 640 C-260 520 -170 470 0 470 C170 470 260 520 270 640 Z" fill="#c8102e"/>
      <path d="M-270 640 C-260 520 -170 470 0 470 C170 470 260 520 270 640" fill="none" stroke="#a00c22" stroke-width="6"/>
      <rect x="-40" y="520" width="80" height="130" fill="#fff"/>
      <g id="noel-braco"><line x1="0" y1="0" x2="0" y2="-120" stroke="#c8102e" stroke-width="64" stroke-linecap="round"/>
        <rect x="-38" y="-140" width="76" height="30" rx="14" fill="#fff"/>
        <ellipse cx="0" cy="-170" rx="40" ry="44" fill="#fff"/><ellipse cx="-38" cy="-160" rx="14" ry="22" fill="#fff" transform="rotate(-30 -38 -160)"/>
        <path d="M-20 -205 v-25 M0 -210 v-28 M20 -205 v-25" stroke="#e9e9e4" stroke-width="16" stroke-linecap="round"/></g>
      <ellipse cx="0" cy="300" rx="112" ry="118" fill="#f7cfb0"/>
      <circle cx="-108" cy="310" r="20" fill="#f2bf9c"/><circle cx="108" cy="310" r="20" fill="#f2bf9c"/>
      ${barba}
      <g transform="translate(0,392)" id="noel-boca">
        <ellipse id="noel-bocaE" rx="34" ry="14" fill="#5a1a1a"/><ellipse id="noel-lingua" cx="0" cy="8" rx="18" ry="6" fill="#e86a7a"/>
      </g>
      <g id="noel-bigode"><ellipse cx="-44" cy="368" rx="52" ry="24" fill="#fff" stroke="#e2e2da" stroke-width="3" transform="rotate(-12 -44 368)"/>
        <ellipse cx="44" cy="368" rx="52" ry="24" fill="#fff" stroke="#e2e2da" stroke-width="3" transform="rotate(12 44 368)"/></g>
      <circle cx="-66" cy="336" r="26" fill="#f29b9b" opacity=".6"/><circle cx="66" cy="336" r="26" fill="#f29b9b" opacity=".6"/>
      <circle cx="0" cy="334" r="24" fill="#f2a28a"/><circle cx="-7" cy="326" r="7" fill="#fff" opacity=".5"/>
      <g id="noel-olhos">
        <g transform="translate(-44,290)"><g class="noel-ab"><ellipse rx="11" ry="14" fill="#2b1b14"/><circle cx="4" cy="-5" r="4" fill="#fff"/></g></g>
        <g transform="translate(44,290)"><g class="noel-ab"><ellipse rx="11" ry="14" fill="#2b1b14"/><circle cx="4" cy="-5" r="4" fill="#fff"/></g></g>
      </g>
      <path d="M-128 232 Q-110 92 40 70 Q172 60 236 196 L208 208 Q166 136 112 140 Q126 196 128 232 Z" fill="#c8102e"/>
      <circle id="noel-pompom" cx="224" cy="214" r="32" fill="#fff"/>
      <rect x="-146" y="204" width="292" height="56" rx="28" fill="#fff" stroke="#e2e2da" stroke-width="3"/>
      <g id="noel-sob"><ellipse cx="-46" cy="270" rx="30" ry="11" fill="#fff" stroke="#e2e2da" stroke-width="2" transform="rotate(-8 -46 270)"/><ellipse cx="46" cy="270" rx="30" ry="11" fill="#fff" stroke="#e2e2da" stroke-width="2" transform="rotate(8 46 270)"/></g>
    </g>`;
  }
  function poseNoel(t, fala) {
    document.getElementById('noel').setAttribute('transform', `translate(360,${Math.sin(t * 1.6) * 4}) rotate(${Math.sin(t * 1.1) * 1.6} 0 400)`);
    const f = fala ? flap(t) : 0;
    document.getElementById('noel-bocaE').setAttribute('ry', (5 + 24 * f).toFixed(1));
    document.getElementById('noel-lingua').setAttribute('opacity', f > 0.35 ? 1 : 0);
    document.getElementById('noel-bigode').setAttribute('transform', `translate(0,${-4 * f})`);
    document.getElementById('noel-sob').setAttribute('transform', `translate(0,${fala ? -4 - 3 * f : 0})`);
    document.querySelectorAll('.noel-ab').forEach(a => a.setAttribute('transform', `scale(1,${blink(t, 1.3)})`));
    document.getElementById('noel-pompom').setAttribute('transform', `translate(${Math.sin(t * 2.4) * 4},${Math.cos(t * 2.4) * 3})`);
    // aceno no "Oi, Davi!" e no fim
    const aceno = seg(t, 0.1, 0.4) * (1 - seg(t, 1.6, 1.9)) + seg(t, 7.8, 8.1);
    document.getElementById('noel-braco').setAttribute('transform', `translate(${210},${640 - 40 + (1 - aceno) * 260}) rotate(${15 + Math.sin(t * 9) * 14 * aceno})`);
  }

  const cap = (id, cls) => `<div class="abs cap ${cls}" id="${id}"></div>`;
  function legenda(id, t, lista) {
    const el = document.getElementById(id);
    const it = lista.find(([a, b]) => t >= a && t < b);
    if (!it) { el.style.opacity = 0; return; }
    if (el.dataset.txt !== it[2]) { el.innerHTML = it[2]; el.dataset.txt = it[2]; }
    const k = eBack(seg(t, it[0], it[0] + 0.25));
    el.style.opacity = 1; el.style.transform = `translateX(-50%) scale(${k})`;
  }

  const CSS = `<style>
    .cap{left:50%;white-space:nowrap;font-weight:900;font-size:30px;padding:6px 18px;border-radius:12px;letter-spacing:.5px;box-shadow:0 6px 16px rgba(0,0,0,.35)}
    .cap.noel{background:#c8102e;color:#fff;border:3px solid #f5c842}
    .cap.cri{background:#ffd21f;color:#2a050c;border:3px solid #fff}
    .cap.nar{background:transparent;box-shadow:none;color:#fff;font-size:40px;-webkit-text-stroke:2px #c8102e;paint-order:stroke fill;text-shadow:0 4px 10px rgba(0,0,0,.5);white-space:normal;width:640px;text-align:center}
  </style>`;

  const N = () => CFG.nome.toUpperCase();
  window.EXTRA = {
    /* ===================== ABERTURA: tela dividida 10s ===================== */
    abertura: {
      html: () => CSS + `
        <svg class="abs" style="left:0;top:0" width="720" height="640" viewBox="0 0 720 640"><defs>${defsSala('s1')}</defs>${sala('s1')}${menino('m1')}</svg>
        <svg class="abs" style="left:0;top:640px" width="720" height="640" viewBox="0 0 720 640">
          <defs><radialGradient id="nbg" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="#6e2418"/><stop offset="1" stop-color="#240806"/></radialGradient></defs>
          <rect width="720" height="640" fill="url(#nbg)"/>
          ${Array.from({ length: 22 }, (_, i) => `<circle class="nbk" data-i="${i}" cx="${(i * 97) % 720}" cy="${(i * 53) % 600 + 20}" r="${18 + (i * 7) % 30}" fill="${i % 2 ? '#ffcf5a' : '#ff6b5a'}" opacity=".25" filter="url(#bl)"/>`).join('')}
          <filter id="bl"><feGaussianBlur stdDeviation="8"/></filter>
          ${noel()}
        </svg>
        <div class="abs" style="left:0;right:0;top:637px;height:6px;background:#fff"></div>
        <div class="abs" id="ovTitle"><span>${CFG.tituloGancho}</span></div>
        <div class="abs brand" id="ovBrand" style="top:612px">🎅 ${CFG.marca}</div>
        <div class="abs" id="ovSeal">${sealSVG()}<div class="txt"><div class="s">SÓ</div><div class="v">${CFG.preco}</div><div class="n">${CFG.marca.toUpperCase()}</div></div></div>
        ${cap('capN', 'noel')}${cap('capC', 'cri')}`,
      update(t) {
        salaUpdate('s1', t);
        document.querySelectorAll('.nbk').forEach(e => { const i = +e.dataset.i; e.setAttribute('transform', `translate(${Math.sin(t * .6 + i) * 12},${Math.cos(t * .5 + i) * 10})`); });
        // menino
        let o = { x: 360, y: 600, bE: -26, bD: 26, exp: 'serio', olharY: 5, cel: 1, cabY: 0, cabRot: 0 };
        if (t >= 1.6 && t < 3.4) { o.exp = 'surpreso'; o.olharY = 0; o.cabY = -6; }
        if (t >= 3.4 && t < 4.8) { o.exp = 'feliz'; o.olharY = 0; o.cabRot = -8; o.x = 350; o.fala = falando(t, CRIANCA_FALA) ? flap(t, 1.2) : 0; }
        if (t >= 4.8 && t < 7.6) { o.exp = 'atento'; o.olharY = 4; o.cabRot = 3 * Math.sin(t * 2); }
        if (t >= 6.6 && t < 7.6) { o.exp = 'surpreso'; o.olharY = 0; }
        if (t >= 7.6) {
          const j = seg(t, 7.6, 9.8), pulo = Math.abs(Math.sin(j * Math.PI * 3)) * (1 - j * 0.4);
          o.exp = 'feliz'; o.olharY = 0; o.dy = -110 * pulo; o.bE = 150 + Math.sin(t * 14) * 10; o.bD = -150 - Math.sin(t * 14) * 10;
          o.fala = falando(t, CRIANCA_FALA) ? flap(t, 1.3) : 0.3; o.cel = 0; o.cabRot = Math.sin(t * 10) * 5;
        }
        poseMenino('m1', o, t);
        poseNoel(t, falando(t, NOEL_FALA));
        // overlay
        const si = eBack(seg(t, 0.5, 1.0));
        $('#ovSeal').style.transform = `scale(${si}) rotate(${Math.sin(t * 2) * 6}deg)`;
        $('#ovSeal').style.opacity = seg(t, .5, .6);
        $('#ovTitle').style.opacity = seg(t, 0, .3);
        $('#ovBrand').style.opacity = seg(t, .3, .6);
        // legendas
        const cN = $('#capN'); cN.style.top = '700px'; const cC = $('#capC'); cC.style.top = '540px';
        legenda('capN', t, [[0.2, 1.7, `RÔ, RÔ, RÔ! OI, ${N()}! 👋`], [1.8, 3.4, 'EU SEI O SEU NOME!'], [4.9, 6.3, 'JÁ ANOTEI O SEU PEDIDO…'], [6.3, 8.0, `${CFG.presenteTxt.toUpperCase()}! ${CFG.presente}`]]);
        legenda('capC', t, [[3.5, 4.8, 'MÃE! ELE FALOU O MEU NOME!'], [7.8, 10, 'A MINHA BICICLETA! ELE SABE!']]);
      }
    },
    /* ===================== EMOÇÃO: entrega do celular + abraço 5s ===================== */
    emocao: {
      html: () => CSS + `
        <svg class="abs" style="left:0;top:0" width="720" height="1280" viewBox="0 0 720 1280">
          <defs>${defsSala('s2')}</defs>
          <rect width="720" height="1280" fill="#f1e4cf"/><rect y="1040" width="720" height="240" fill="#b89d77"/><g transform="translate(-216,40) scale(1.6)">${sala('s2')}</g>
          <g id="mae" opacity="0">
            <path d="M30 760 C-10 900 0 1060 60 1140 L330 1140 C360 1000 350 860 320 760 Z" fill="#6b3d1f"/>
            <path d="M-60 1280 C-50 1110 40 1030 190 1020 C300 1020 360 1090 370 1280 Z" fill="#c94a5a"/>
            <path d="M120 1030 Q190 1070 260 1030" stroke="#a83a49" stroke-width="8" fill="none"/>
            <rect x="160" y="930" width="56" height="80" fill="#f1c29e"/>
            <ellipse cx="188" cy="820" rx="118" ry="128" fill="#f1c29e"/>
            <path d="M66 820 C60 680 320 660 312 800 C280 740 200 720 140 760 C110 780 80 800 66 820 Z" fill="#6b3d1f"/>
            <path d="M130 828 Q148 812 166 828 M216 828 Q234 812 252 828" stroke="#3a2214" stroke-width="6" fill="none" stroke-linecap="round"/>
            <circle cx="132" cy="866" r="16" fill="#f59a9a" opacity=".55"/><circle cx="256" cy="866" r="16" fill="#f59a9a" opacity=".55"/>
            <path d="M166 890 Q192 914 220 890" stroke="#b5374a" stroke-width="7" fill="none" stroke-linecap="round"/>
          </g>
          ${menino('m2')}
          <g id="maoMae">
            <path d="M-80 1300 Q60 1180 150 1090" stroke="#efe3cf" stroke-width="70" fill="none" stroke-linecap="round"/>
            <path d="M120 1110 Q170 1060 200 1040" stroke="#f1c29e" stroke-width="50" fill="none" stroke-linecap="round"/>
            <g transform="translate(205,975) rotate(12)"><rect x="-38" y="-60" width="76" height="120" rx="14" fill="#1c1c22"/><rect x="-31" y="-52" width="62" height="104" rx="9" fill="#9fd8ff"/><text x="0" y="14" text-anchor="middle" font-size="40">🎅</text></g>
            <ellipse cx="214" cy="1036" rx="34" ry="26" fill="#f1c29e"/>
            <ellipse cx="236" cy="1010" rx="7" ry="10" fill="#c8102e"/><ellipse cx="244" cy="1030" rx="7" ry="10" fill="#c8102e"/>
          </g>
          ${Array.from({ length: 10 }, (_, i) => `<text class="cor" data-i="${i}" font-size="40" x="0" y="0">❤️</text>`).join('')}
        </svg>
        <div class="abs brand" style="top:70px">🎅 ${CFG.marca}</div>
        ${smallTag}
        ${cap('capE', 'nar')}`,
      update(t) {
        salaUpdate('s2', t);
        $('#tag').style.transform = `rotate(${Math.sin(t * 2.4) * 6}deg)`;
        const abraco = t >= 2.6;
        // mão da mãe com o celular (0–2.6s)
        const m = eOut(seg(t, 0, 1.2)), sai = eOut(seg(t, 2.2, 2.7));
        document.getElementById('maoMae').setAttribute('transform', `translate(${-260 + 260 * m - 300 * sai},${120 - 120 * m + 200 * sai})`);
        // mãe aparece no abraço
        const ma = eOut(seg(t, 2.5, 3.0));
        const mae = document.getElementById('mae'); mae.setAttribute('opacity', ma); mae.setAttribute('transform', `translate(${-120 + 120 * ma},0)`);
        let o;
        if (!abraco) {
          const r = seg(t, 0.8, 1.4);
          o = { x: 400, y: 1230, s: 1.6, bE: -26 + 134 * r, bD: 26 + 87 * r, exp: t < 0.8 ? 'surpreso' : 'feliz', cel: 0, cabRot: -6 * r, fala: t > 1.0 ? 0.4 + 0.3 * Math.sin(t * 8) : 0 };
        } else {
          o = { x: 470, y: 1230, s: 1.6, bE: 78, bD: 92, semBD: true, exp: 'abraco', cel: 0, cabRot: -14 + Math.sin(t * 2) * 2, rot: -5, dy: Math.sin(t * 3) * 3 };
        }
        poseMenino('m2', o, t);
        document.querySelectorAll('.cor').forEach(e => { const i = +e.dataset.i, k = (t - 2.8 - i * 0.18); const v = k > 0 ? k : 0;
          e.setAttribute('x', 320 + Math.sin(i * 2.3) * 160 + Math.sin(t * 2 + i) * 10); e.setAttribute('y', 560 - v * 160); e.setAttribute('opacity', k > 0 ? Math.max(0, 1 - v / 2) : 0); });
        const c = $('#capE'); c.style.top = '1110px';
        legenda('capE', t, [[0.2, 2.6, 'VER O SORRISO DELE…'], [2.6, 5, 'NÃO TEM PREÇO. ❤️']]);
      }
    }
  };
})();
