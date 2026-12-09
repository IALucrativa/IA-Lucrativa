/* Kit de logos premium SHAKE'S — usa shDrip, goldDefs, PR, SERIF, SANS da página da embalagem */
window.KIT = (() => {
  const FONTS = () => `<style>${document.getElementById('fontcss').textContent}</style>`;
  const wrap = (w, h, defs, body, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs>${FONTS()}${defs}</defs>${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ''}${body}</svg>`;
  const INK = '#0F0C0B', CREAM = '#F3EAE0', GOLDSOLID = '#C98E72';

  /* 1 — selo principal (escuro) e 4 — selo para fundo claro */
  function seal(bg, light) {
    const id = light ? 'SL' : 'SD';
    const ring = light ? INK : `url(#gold${id})`, word = light ? INK : `url(#goldH${id})`, tag = light ? INK : CREAM, fill = light ? 'none' : INK;
    return wrap(1080, 1080, goldDefs(id) + `<clipPath id="c${id}"><circle cx="540" cy="540" r="446"/></clipPath>`, `
      <circle cx="540" cy="540" r="470" fill="${fill}"/>
      <circle cx="540" cy="540" r="458" fill="none" stroke="${ring}" stroke-width="5"/>
      <circle cx="540" cy="540" r="440" fill="none" stroke="${ring}" stroke-width="1.5" opacity=".7"/>
      <g clip-path="url(#c${id})"><path fill="url(#gold${id})" d="${shDrip(540, 0, 1080, 205, [[.38,70,19],[.54,120,19],[.68,52,17]])}"/></g>
      <text x="540" y="615" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="150" letter-spacing="4" fill="${word}">SHAKE'S</text>
      <rect x="400" y="671" width="115" height="2" fill="${light ? INK : '#D49C7E'}"/>
      <path d="M540 662 L550 672 L540 682 L530 672Z" fill="url(#gold${id})"/>
      <rect x="565" y="671" width="115" height="2" fill="${light ? INK : '#D49C7E'}"/>
      <text x="540" y="742" text-anchor="middle" font-family="${SANS}" font-weight="500" font-size="27" letter-spacing="12" fill="${tag}">MILKSHAKE ARTESANAL</text>`, bg);
  }

  /* 2 — logo horizontal: pequena calda dourada acima do nome */
  function horizontal(bg, light) {
    const id = light ? 'HL' : 'HD', word = light ? INK : `url(#goldH${id})`, tag = light ? INK : CREAM;
    return wrap(1800, 640, goldDefs(id), `
      <path fill="url(#gold${id})" d="${shDrip(900, 70, 360, 22, [[.22,30,9],[.5,58,9],[.76,22,8]])}"/>
      <text x="900" y="370" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="230" letter-spacing="10" fill="${word}">SHAKE'S</text>
      <rect x="560" y="440" width="270" height="2" fill="${light ? INK : '#D49C7E'}"/>
      <path d="M900 429 L911 441 L900 453 L889 441Z" fill="url(#gold${id})"/>
      <rect x="970" y="440" width="270" height="2" fill="${light ? INK : '#D49C7E'}"/>
      <text x="900" y="520" text-anchor="middle" font-family="${SANS}" font-weight="500" font-size="34" letter-spacing="18" fill="${tag}">MILKSHAKE ARTESANAL</text>`, bg);
  }

  /* 3 — monograma S */
  function monogram(bg, light) {
    const id = light ? 'ML' : 'MD', ring = light ? INK : `url(#gold${id})`;
    return wrap(1080, 1080, goldDefs(id) + `<clipPath id="m${id}"><circle cx="540" cy="540" r="446"/></clipPath>`, `
      <circle cx="540" cy="540" r="470" fill="${light ? 'none' : INK}"/>
      <circle cx="540" cy="540" r="458" fill="none" stroke="${ring}" stroke-width="5"/>
      <circle cx="540" cy="540" r="440" fill="none" stroke="${ring}" stroke-width="1.5" opacity=".7"/>
      <g clip-path="url(#m${id})"><path fill="url(#gold${id})" d="${shDrip(540, 0, 1080, 205, [[.38,70,19],[.54,120,19],[.68,52,17]])}"/></g>
      <text x="540" y="800" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="560" fill="${light ? INK : `url(#goldH${id})`}">S</text>
      <path d="M540 882 L554 896 L540 910 L526 896Z" fill="url(#gold${id})"/>`, bg);
  }

  /* 5 — folha da marca */
  function sheet() {
    const sw = (x, c, name, hex, txt) => `
      <rect x="${x}" y="1060" width="250" height="170" rx="18" fill="${c}" stroke="#3a302b" stroke-width="2"/>
      <text x="${x}" y="1270" font-family="${SANS}" font-weight="600" font-size="24" fill="${CREAM}">${name}</text>
      <text x="${x}" y="1302" font-family="${SANS}" font-weight="400" font-size="20" letter-spacing="2" fill="#B9AA9C">${hex}</text>`;
    const g = 'SH';
    return wrap(1600, 1500, goldDefs(g), `
      <rect width="1600" height="1500" fill="#14100E"/>
      <text x="100" y="130" font-family="${SERIF}" font-weight="700" font-size="64" letter-spacing="6" fill="url(#goldH${g})">SHAKE'S</text>
      <text x="100" y="180" font-family="${SANS}" font-weight="500" font-size="22" letter-spacing="10" fill="${CREAM}">MANUAL DA MARCA · LINHA PREMIUM</text>
      <rect x="100" y="220" width="1400" height="1.5" fill="#C98E72" opacity=".6"/>
      <g transform="translate(100 270)">${badgeInline('S1', 230, 230, 440)}</g>
      <g transform="translate(547.3 247.3) scale(0.468)">${monoInline('M1')}</g>
      <g transform="translate(1017.3 247.3) scale(0.468)"><circle cx="540" cy="540" r="470" fill="${CREAM}"/>${monoInline('M2', true)}</g>
      <text x="330" y="790" text-anchor="middle" font-family="${SANS}" font-weight="500" font-size="20" letter-spacing="4" fill="#B9AA9C">SELO PRINCIPAL</text>
      <text x="800" y="790" text-anchor="middle" font-family="${SANS}" font-weight="500" font-size="20" letter-spacing="4" fill="#B9AA9C">MONOGRAMA</text>
      <text x="1270" y="790" text-anchor="middle" font-family="${SANS}" font-weight="500" font-size="20" letter-spacing="4" fill="#B9AA9C">FUNDO CLARO</text>
      <text x="100" y="880" font-family="${SANS}" font-weight="600" font-size="22" letter-spacing="8" fill="#E2B396">TIPOGRAFIA</text>
      <text x="100" y="950" font-family="${SERIF}" font-weight="700" font-size="54" fill="${CREAM}">Playfair Display</text>
      <text x="560" y="950" font-family="${SERIF}" font-style="italic" font-weight="500" font-size="54" fill="${CREAM}">Itálico para sabores</text>
      <text x="1110" y="950" font-family="${SANS}" font-weight="500" font-size="40" letter-spacing="3" fill="${CREAM}">POPPINS</text>
      <text x="100" y="1020" font-family="${SANS}" font-weight="600" font-size="22" letter-spacing="8" fill="#E2B396">CORES</text>
      ${sw(100, INK, 'Preto fosco', '#0F0C0B')}
      ${sw(380, '#1B1513', 'Grafite', '#1B1513')}
      <rect x="660" y="1060" width="250" height="170" rx="18" fill="url(#gold${g})"/>
      <text x="660" y="1270" font-family="${SANS}" font-weight="600" font-size="24" fill="${CREAM}">Ouro rosé</text>
      <text x="660" y="1302" font-family="${SANS}" font-weight="400" font-size="20" letter-spacing="2" fill="#B9AA9C">#DDA585 → #B8775C</text>
      ${sw(940, CREAM, 'Creme', '#F3EAE0')}
      ${sw(1220, '#E2B396', 'Champanhe', '#E2B396')}
      <text x="100" y="1420" font-family="${SANS}" font-weight="400" font-size="20" fill="#B9AA9C">Na gráfica: o ouro rosé fica mais bonito com hot stamping (metalizado). Em impressão comum, use o degradê do arquivo.</text>`);
  }
  // versões "inline" (sem <svg> externo) para a folha da marca
  function badgeInline(id, cx, cy, d) { return badgeP(id, cx, cy, d); }
  function monoInline(id, light) { return monogram(null, light).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/<style>[\s\S]*?<\/style>/, '')
      .replace(/(id="|url\(#)(gold|goldH|m)(M[LD])/g, `$1$2$3${id}`); }

  return { seal, horizontal, monogram, sheet };
})();
