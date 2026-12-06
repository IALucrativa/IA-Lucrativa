import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Noel, CREME, ESC, OURO, VERDE2, VERM, VERM2} from './Noel';

// Reels de demonstração do Recadinho do Noel: 1080×1920, 30 fps, 25 s.
// A criança é fictícia ("Ana"). Nenhuma imagem de criança real.
export const DURACAO_DEMO = 750;
const F = 'Inter, Arial, sans-serif';

const Fundo: React.FC<{cor: 'verm' | 'verde'}> = ({cor}) => {
  const f = useCurrentFrame();
  const [a, b] = cor === 'verm' ? [VERM2, '#7e101b'] : [VERDE2, '#0d3523'];
  // neve caindo (posições fixas, cada floco desce na sua velocidade)
  const flocos = Array.from({length: 70}, (_, i) => {
    const x = (i * 157) % 1080;
    const v = 1.2 + ((i * 37) % 10) / 4;
    const y = (((i * 263) % 1920) + f * v) % 1980 - 30;
    const r = 3 + ((i * 11) % 8);
    return <circle key={i} cx={x + Math.sin((f + i * 20) / 30) * 12} cy={y} r={r} fill="#fff" opacity={0.25 + ((i * 7) % 10) / 20} />;
  });
  return (
    <g>
      <defs>
        <radialGradient id={'f' + cor} cx="0.5" cy="0.4" r="0.8">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill={`url(#f${cor})`} />
      {flocos}
    </g>
  );
};

// Título grande, com palavras em dourado ([texto] vira dourado).
const Titulo: React.FC<{y: number; linhas: (string | [string])[]; tam: number; entrada?: number}> = ({y, linhas, tam, entrada = 1}) => (
  <g opacity={entrada} transform={`translate(0,${(1 - entrada) * 40})`}>
    {linhas.map((l, i) => (
      <text key={i} x={540} y={y + i * tam * 1.12} fontFamily={F} fontSize={tam} fontWeight={900} textAnchor="middle" fill={Array.isArray(l) ? OURO : '#fff'} stroke="#4a0a12" strokeWidth={tam / 6.5} paintOrder="stroke">
        {Array.isArray(l) ? l[0] : l}
      </text>
    ))}
  </g>
);

const Pilula: React.FC<{y: number; w: number; texto: string; fundo?: string; cor?: string; tam?: number; escala?: number}> = ({y, w, texto, fundo = OURO, cor = ESC, tam = 48, escala = 1}) => (
  <g transform={`translate(540,${y + tam}) scale(${escala}) translate(-540,${-(y + tam)})`}>
    <rect x={540 - w / 2} y={y} width={w} height={tam * 2} rx={tam} fill={fundo} />
    <text x={540} y={y + tam * 1.36} fontFamily={F} fontSize={tam} fontWeight={900} textAnchor="middle" fill={cor}>
      {texto}
    </text>
  </g>
);

const Presente: React.FC<{x: number; y: number; s?: number; laco?: string; caixa?: string}> = ({x, y, s = 1, laco = VERM, caixa = '#fff'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-130} y={-60} width={260} height={150} rx={14} fill={caixa} />
    <rect x={-150} y={-100} width={300} height={56} rx={12} fill={caixa} />
    <rect x={-20} y={-100} width={40} height={190} fill={laco} />
    <path d="M0,-100 Q-70,-170 -95,-125 Q-102,-92 0,-100 Z" fill="none" stroke={caixa} strokeWidth={18} />
    <path d="M0,-100 Q70,-170 95,-125 Q102,-92 0,-100 Z" fill="none" stroke={caixa} strokeWidth={18} />
  </g>
);

// ---------- A. Gancho (0–3 s) ----------
const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - 8, fps, config: {damping: 11}});
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <Fundo cor="verm" />
      <Titulo y={330} linhas={['IMAGINA O', ['PAPAI NOEL'], 'CHAMANDO O SEU', ['FILHO PELO NOME...']]} tam={84} entrada={interpolate(f, [0, 10], [0, 1], {extrapolateRight: 'clamp'})} />
      <g transform={`translate(540,1230) scale(${0.95 * s})`}>
        <Noel frame={f} />
      </g>
    </svg>
  );
};

// ---------- B. O Noel falando no celular (3–12 s) ----------
const falas: {de: number; ate: number; texto: string[]}[] = [
  {de: 0, ate: 80, texto: ['"Oi, Ana! Ho ho ho!"']},
  {de: 80, ate: 175, texto: ['"Eu vi que você ajudou muito', 'a mamãe esse ano..."']},
  {de: 175, ate: 270, texto: ['"E a bicicleta que você pediu', 'já está no meu trenó!" 🎁']},
];
const NoCelular: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ent = spring({frame: f, fps, config: {damping: 14}});
  const fala = falas.find((x) => f >= x.de && f < x.ate) ?? falas[2];
  const pausa = f - fala.de > fala.ate - fala.de - 14; // a boca para no fim de cada frase
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <Fundo cor="verde" />
      <Titulo y={250} linhas={['UM VÍDEO SÓ', ['PRA SUA CRIANÇA']]} tam={88} />
      <g transform={`translate(540,1060) scale(${0.6 + 0.4 * ent}) translate(-540,-1060)`}>
        {/* celular */}
        <rect x={215} y={470} width={650} height={1180} rx={70} fill="#151515" />
        <rect x={245} y={500} width={590} height={1120} rx={48} fill={VERDE2} />
        <rect x={470} y={518} width={140} height={28} rx={14} fill="#151515" />
        {/* cenário dentro do vídeo: árvore e janela, apoiadas */}
        <rect x={245} y={1330} width={590} height={290} fill="#7a4a2a" />
        <path d="M300,1330 L360,1150 L420,1330 Z" fill="#14502f" />
        <path d="M320,1250 L360,1110 L400,1250 Z" fill="#1d6b3f" />
        <circle cx={360} cy={1105} r={12} fill={OURO} />
        <rect x={690} y={640} width={110} height={130} rx={8} fill="#13314a" stroke="#fff" strokeWidth={6} />
        <line x1={745} y1={640} x2={745} y2={770} stroke="#fff" strokeWidth={5} />
        <g transform="translate(540,1080) scale(0.95)">
          <Noel frame={f} falando={!pausa} />
        </g>
        {/* legenda dentro do vídeo */}
        <rect x={258} y={1440} width={564} height={fala.texto.length * 56 + 40} rx={24} fill="#000" opacity={0.6} />
        {fala.texto.map((l, i) => (
          <text key={i} x={540} y={1495 + i * 56} fontFamily={F} fontSize={33} fontWeight={900} textAnchor="middle" fill="#fff">
            {l}
          </text>
        ))}
        {/* barra de progresso do vídeo */}
        <rect x={290} y={1585} width={500} height={8} rx={4} fill="#ffffff55" />
        <rect x={290} y={1585} width={500 * Math.min(1, f / 270)} height={8} rx={4} fill={OURO} />
      </g>
    </svg>
  );
};

// ---------- C. Como funciona (12–18 s) ----------
const passos = [
  {n: 1, t: ['CONTE SOBRE', ['A CRIANÇA']], s: ['Nome, idade e o', 'presente que ela pediu']},
  {n: 2, t: ['O NOEL GRAVA', ['SÓ PRA ELA']], s: ['Chama pelo nome e', 'fala do presente']},
  {n: 3, t: ['VOCÊ RECEBE', ['NO CELULAR']], s: ['É só mostrar e', 'ver a reação']},
] as const;
const ComoFunciona: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const i = Math.min(2, Math.floor(f / 60));
  const p = passos[i];
  const s = spring({frame: f - i * 60, fps, config: {damping: 12}});
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <Fundo cor={i === 1 ? 'verde' : 'verm'} />
      <Titulo y={260} linhas={['É SIMPLES:']} tam={80} />
      <g transform={`translate(540,700) scale(${s}) translate(-540,-700)`}>
        <circle cx={540} cy={560} r={130} fill={OURO} />
        <text x={540} y={620} fontFamily={F} fontSize={170} fontWeight={900} textAnchor="middle" fill={ESC}>
          {p.n}
        </text>
        <Titulo y={830} linhas={p.t as unknown as (string | [string])[]} tam={110} />
        {p.s.map((l, k) => (
          <text key={k} x={540} y={1080 + k * 70} fontFamily={F} fontSize={56} fontWeight={700} textAnchor="middle" fill={CREME}>
            {l}
          </text>
        ))}
      </g>
      {/* os 3 passos embaixo, o atual aceso */}
      {[0, 1, 2].map((k) => (
        <circle key={k} cx={440 + k * 100} cy={1480} r={k === i ? 26 : 18} fill={k <= i ? OURO : '#ffffff55'} />
      ))}
    </svg>
  );
};

// ---------- D. A reação (18–21 s) ----------
const Reacao: React.FC = () => {
  const f = useCurrentFrame();
  const coracoes = Array.from({length: 14}, (_, i) => {
    const x = 120 + ((i * 263) % 840);
    const y = 1900 - ((f * (6 + (i % 4) * 2) + i * 90) % 1500);
    const s = 0.6 + (i % 3) * 0.3;
    return <path key={i} transform={`translate(${x},${y}) scale(${s})`} d="M0,40 L-40,0 A22,22 0 0 1 0,-28 A22,22 0 0 1 40,0 Z" fill={i % 2 ? '#ff5a6a' : '#fff'} opacity={0.85} />;
  });
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <Fundo cor="verm" />
      {coracoes}
      <Titulo y={560} linhas={['A CARINHA', 'NESSE MOMENTO...', ['NÃO TEM PREÇO ❤️']]} tam={86} entrada={interpolate(f, [0, 12], [0, 1], {extrapolateRight: 'clamp'})} />
      <Presente x={540} y={1180} s={1.4 + Math.sin(f / 5) * 0.03} />
    </svg>
  );
};

// ---------- E. Chamada (21–25 s) ----------
const Chamada: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - 6, fps, config: {damping: 10}});
  const pulso = 1 + Math.sin(f / 4) * 0.04;
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <Fundo cor="verde" />
      <g transform="translate(540,620) scale(0.75)">
        <Noel frame={f + 200} />
      </g>
      <Titulo y={1020} linhas={['PEÇA O VÍDEO', ['DO SEU FILHO']]} tam={100} />
      <Pilula y={1240} w={800} texto="LINK NA BIO 👇" tam={60} escala={s * pulso} />
      <text x={540} y={1500} fontFamily={F} fontSize={52} fontWeight={900} textAnchor="middle" fill="#fff">
        🎅 Recadinho do Noel
      </text>
    </svg>
  );
};

export const Demo: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Audio src={staticFile('trilha.wav')} />
    <Sequence durationInFrames={90}>
      <Gancho />
    </Sequence>
    <Sequence from={90} durationInFrames={270}>
      <NoCelular />
    </Sequence>
    <Sequence from={360} durationInFrames={180}>
      <ComoFunciona />
    </Sequence>
    <Sequence from={540} durationInFrames={90}>
      <Reacao />
    </Sequence>
    <Sequence from={630} durationInFrames={120}>
      <Chamada />
    </Sequence>
  </AbsoluteFill>
);
