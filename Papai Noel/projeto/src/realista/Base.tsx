import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';

// Estética realista do Recadinho do Noel: foto de verdade, luzes de Natal desfocadas,
// dourado e letras serifadas elegantes. Nada de desenho animado.
export const OURO = '#e9c27a';
export const OURO2 = '#f6dea6';
export const CREME = '#fbf3e4';
export const VINHO = '#7a1420';
export const SANS = 'Inter, Arial, sans-serif';
export const SERIF = "'Playfair Display', 'DejaVu Serif', serif";

// Carrega a fonte serifada antes de desenhar o quadro.
export const useFontes = () => {
  const [h] = useState(() => delayRender('fontes'));
  useEffect(() => {
    const fs = [
      new FontFace('Playfair Display', `url(${staticFile('playfair-display-latin-800-normal.woff2')})`, {weight: '800', style: 'normal'}),
      new FontFace('Playfair Display', `url(${staticFile('playfair-display-latin-700-italic.woff2')})`, {weight: '700', style: 'italic'}),
    ];
    Promise.all(fs.map((f) => f.load())).then((ok) => {
      ok.forEach((f) => (document.fonts as unknown as {add: (x: FontFace) => void}).add(f));
      continueRender(h);
    });
  }, [h]);
};

// Luzes de Natal desfocadas (bokeh), com um leve movimento no vídeo.
export const Bokeh: React.FC<{w: number; h: number; base?: string; mov?: boolean}> = ({w, h, base = '#1c0d09', mov = true}) => {
  const f = useCurrentFrame();
  const cores = ['#ffcf7a', '#ffb347', '#ff6b5a', '#fff1c9', '#e9c27a'];
  const luzes = Array.from({length: 46}, (_, i) => {
    const r = 30 + ((i * 53) % 110);
    const x = (i * 211) % w;
    const y = (i * 347) % h;
    const dy = mov ? Math.sin((f + i * 17) / 60) * 14 : 0;
    const op = 0.18 + ((i * 13) % 10) / 22;
    return <circle key={i} cx={x} cy={y + dy} r={r} fill={cores[i % cores.length]} opacity={op} />;
  });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
        <defs>
          <radialGradient id="bk" cx="0.5" cy="0.45" r="0.8">
            <stop offset="0" stopColor="#4a1d12" />
            <stop offset="1" stopColor={base} />
          </radialGradient>
          <filter id="desfoque" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
        </defs>
        <rect width={w} height={h} fill="url(#bk)" />
        <g filter="url(#desfoque)">{luzes}</g>
        <rect width={w} height={h} fill="#000" opacity={0.25} />
      </svg>
    </AbsoluteFill>
  );
};

// A foto, cobrindo o quadro, com zoom lento opcional e desfoque opcional.
export const Foto: React.FC<{zoom?: number; desfoque?: number; foco?: string; escuro?: number}> = ({zoom = 1, desfoque = 0, foco = '55% 40%', escuro = 0}) => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    <Img
      src={staticFile('foto-reacao.jpg')}
      style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: foco, transform: `scale(${zoom})`, transformOrigin: foco, filter: desfoque ? `blur(${desfoque}px) saturate(1.1)` : 'saturate(1.08) contrast(1.03)'}}
    />
    {escuro > 0 && <AbsoluteFill style={{background: `rgba(15,6,4,${escuro})`}} />}
  </AbsoluteFill>
);

// Degradê escuro embaixo (ou em cima) para o texto ler bem sobre a foto.
export const Sombra: React.FC<{de?: 'baixo' | 'cima'; forca?: number}> = ({de = 'baixo', forca = 0.85}) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(${de === 'baixo' ? 'to top' : 'to bottom'}, rgba(12,5,3,${forca}) 0%, rgba(12,5,3,${forca * 0.6}) 30%, rgba(12,5,3,0) 60%)`,
    }}
  />
);

// Lacre de cera vermelho com "N" dourado: o símbolo da marca.
export const Selo: React.FC<{tam: number}> = ({tam}) => (
  <svg viewBox="-110 -110 220 220" width={tam} height={tam} style={{overflow: 'visible'}}>
    <defs>
      <radialGradient id="cera" cx="0.38" cy="0.32" r="0.75">
        <stop offset="0" stopColor="#e0404a" />
        <stop offset="0.55" stopColor="#a3141f" />
        <stop offset="1" stopColor="#5e0a12" />
      </radialGradient>
      <radialGradient id="ceraMiolo" cx="0.6" cy="0.65" r="0.7">
        <stop offset="0" stopColor="#c9202c" />
        <stop offset="1" stopColor="#7a0f18" />
      </radialGradient>
      <linearGradient id="ouroN" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff0c4" />
        <stop offset="0.5" stopColor="#e2b45e" />
        <stop offset="1" stopColor="#a8772c" />
      </linearGradient>
      <filter id="sombraSelo" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="4" dy="10" stdDeviation="9" floodColor="#000" floodOpacity="0.55" />
      </filter>
    </defs>
    <g filter="url(#sombraSelo)">
      {/* borda irregular da cera derretida */}
      <path
        d="M0,-100 C30,-104 52,-90 70,-74 C92,-62 104,-36 100,-6 C108,22 96,52 76,70 C58,92 30,104 2,100 C-28,106 -56,94 -74,74 C-96,56 -106,26 -100,-4 C-106,-34 -92,-62 -70,-78 C-52,-96 -28,-100 0,-100 Z"
        fill="url(#cera)"
      />
      <circle r={68} fill="url(#ceraMiolo)" />
      <circle r={68} fill="none" stroke="#5e0a12" strokeWidth={5} opacity={0.6} />
      <circle r={60} fill="none" stroke="url(#ouroN)" strokeWidth={2.5} opacity={0.8} />
      <text y={30} fontFamily={SERIF} fontSize={92} fontWeight={800} textAnchor="middle" fill="url(#ouroN)">
        N
      </text>
      {/* brilho da cera */}
      <ellipse cx={-38} cy={-58} rx={26} ry={10} fill="#fff" opacity={0.25} transform="rotate(-30 -38 -58)" />
    </g>
  </svg>
);

// Título serifado: linhas; [texto] sai em dourado itálico.
export const Titulo: React.FC<{linhas: (string | [string])[]; tam: number; cor?: string; alinha?: 'center' | 'left'; sombra?: boolean}> = ({linhas, tam, cor = CREME, alinha = 'center', sombra = true}) => (
  <div style={{fontFamily: SERIF, fontSize: tam, lineHeight: 1.08, textAlign: alinha, color: cor, textShadow: sombra ? '0 4px 24px rgba(0,0,0,0.6)' : undefined}}>
    {linhas.map((l, i) => (
      <div key={i} style={Array.isArray(l) ? {color: OURO, fontStyle: 'italic', fontWeight: 700} : {fontWeight: 800}}>
        {Array.isArray(l) ? l[0] : l}
      </div>
    ))}
  </div>
);

export const Linha: React.FC<{w?: number}> = ({w = 160}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, justifyContent: 'center'}}>
    <div style={{width: w / 2, height: 2, background: `linear-gradient(to left, ${OURO}, transparent)`}} />
    <div style={{width: 10, height: 10, transform: 'rotate(45deg)', background: OURO}} />
    <div style={{width: w / 2, height: 2, background: `linear-gradient(to right, ${OURO}, transparent)`}} />
  </div>
);

export const Botao: React.FC<{texto: string; tam?: number; escala?: number}> = ({texto, tam = 44, escala = 1}) => (
  <div
    style={{
      display: 'inline-block',
      transform: `scale(${escala})`,
      padding: `${tam * 0.55}px ${tam * 1.3}px`,
      borderRadius: 999,
      background: `linear-gradient(180deg, ${OURO2}, ${OURO} 55%, #c99a4c)`,
      color: '#3a1a0c',
      fontFamily: SANS,
      fontWeight: 900,
      fontSize: tam,
      letterSpacing: 1,
      boxShadow: '0 10px 30px rgba(0,0,0,0.45), inset 0 2px 0 rgba(255,255,255,0.6)',
    }}
  >
    {texto}
  </div>
);

// Celular realista (moldura escura, reflexo) com qualquer conteúdo na tela.
export const Celular: React.FC<{w: number; children: React.ReactNode}> = ({w, children}) => {
  const h = w * 2.05;
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: w * 0.13, background: 'linear-gradient(145deg,#3a3a3e,#0d0d10 40%,#26262a)', boxShadow: '0 40px 80px rgba(0,0,0,0.6), inset 0 0 0 3px #55555c', padding: w * 0.035}}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: w * 0.1, overflow: 'hidden', background: '#000'}}>
        {/* a tela é desenhada sempre em 480 de largura e encolhida/aumentada para caber */}
        <div style={{position: 'absolute', left: 0, top: 0, width: 480, height: 1022, transform: `scale(${(w * 0.93) / 480})`, transformOrigin: 'top left'}}>{children}</div>
        <div style={{position: 'absolute', top: w * 0.03, left: '50%', transform: 'translateX(-50%)', width: w * 0.3, height: w * 0.085, borderRadius: 999, background: '#000'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 35%)'}} />
      </div>
    </div>
  );
};
