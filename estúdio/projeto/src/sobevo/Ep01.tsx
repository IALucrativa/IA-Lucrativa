import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Camera, Corda, Mundo, alturaMorro} from './Mundo';
import {Cachorro, Caique, Vizinho, VoLurdinha} from './Personagens';
import {Capsula, Toon} from './toon';

// "Sobe, Vó!" · Ep. 1 "A lama desceu". Câmera em primeira pessoa (você),
// com campo de visão bem aberto, estilo "Quake Pro".
export const FOV_POV = 125;
// Tempos provisórios até as vozes chegarem.

type V3 = [number, number, number];
const OLHO: V3 = [0, 1.9, 0.9];
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

// ---------- câmera: para onde você olha (em ângulos, para girar sem "virar do avesso") ----------
const angulos = (alvo: V3): [number, number] => {
  const dx = alvo[0] - OLHO[0];
  const dy = alvo[1] - OLHO[1];
  const dz = alvo[2] - OLHO[2];
  return [Math.atan2(dx, -dz), Math.atan2(dy, Math.hypot(dx, dz))];
};
// [quadro, alvo, tremida]
const OLHARES: [number, V3, number][] = [
  [0, [-2.4, 3.5, -16], 0.08],
  [75, [-2.4, -2.2, -0.5], 0.07],
  [100, [-7, 2, -14], 0.03],
  [205, [7, 2, -14], 0.03],
  [240, [1.5, 11, -27], 0.02],
  [360, [1.5, 11, -27], 0.02],
  [385, [-0.4, -1.0, -2.2], 0.03],
  [460, [-0.4, -1.0, -2.2], 0.03],
  [475, [2.4, 2.0, -3.6], 0.03],
  [515, [2.4, 2.0, -3.6], 0.03],
  [530, [-0.4, -1.0, -2.2], 0.03],
  [690, [-0.4, -0.9, -2.2], 0.03],
  [705, [2.4, 2.3, -3.6], 0.05],
  [740, [0.2, -0.4, -1.2], 0.06],
  [760, [-0.4, -1.1, -2.1], 0.09],
  [900, [-0.4, 0.0, -1.4], 0.09],
  [935, [-0.4, -1.2, -1.8], 0.14],
  [960, [-0.4, 0.6, -0.9], 0.05],
  [1020, [-0.4, 0.6, -0.9], 0.03],
  [1040, [1.5, 11, -27], 0.02],
  [1140, [1.5, 11, -27], 0.02],
  [1152, [-2.8, -1.2, 2.5], 0.06],
  [1245, [-2.8, -1.2, 2.5], 0.06],
  [1257, [3.4, 0.6, 2.0], 0.06],
  [1350, [3.4, 0.6, 2.0], 0.05],
  [1362, [0, -1.2, -1.4], 0.04],
  [1470, [0, -1.2, -1.4], 0.04],
  [1490, [-7, 13, -25], 0.05],
  [1590, [-7, 13, -25], 0.07],
  [1610, [0, 1.8, -10], 0.03],
];

const olharNo = (f: number): [V3, number] => {
  let i = 0;
  while (i < OLHARES.length - 1 && OLHARES[i + 1][0] <= f) i++;
  const a = OLHARES[i];
  const b = OLHARES[Math.min(i + 1, OLHARES.length - 1)];
  const k = b[0] === a[0] ? 0 : Math.min(1, Math.max(0, (f - a[0]) / (b[0] - a[0])));
  const e = k * k * (3 - 2 * k);
  const [ya, pa] = angulos(a[1]);
  let [yb, pb] = angulos(b[1]);
  while (yb - ya > Math.PI) yb -= 2 * Math.PI;
  while (yb - ya < -Math.PI) yb += 2 * Math.PI;
  const yaw = ya + (yb - ya) * e;
  const pitch = pa + (pb - pa) * e;
  const alvo: V3 = [OLHO[0] + Math.sin(yaw) * Math.cos(pitch) * 10, OLHO[1] + Math.sin(pitch) * 10, OLHO[2] - Math.cos(yaw) * Math.cos(pitch) * 10];
  return [alvo, a[2] + (b[2] - a[2]) * e];
};

// ---------- falas (legenda no estilo: nome de quem fala + palavras grandes) ----------
type Quem = 'NARRADOR' | 'CAÍQUE' | 'VÓ' | 'VIZINHO' | 'CACHORRO';
const COR: Record<Quem, string> = {NARRADOR: '#ffffff', 'CAÍQUE': '#7ee07a', 'VÓ': '#ff9cc0', VIZINHO: '#ffd05a', CACHORRO: '#f0b070'};
export const FALAS_EP01: [number, number, Quem, string][] = [
  [5, 85, 'CAÍQUE', 'SAI DAÍ! A LAMA TÁ DESCENDO!'],
  [100, 215, 'NARRADOR', 'Três dias de chuva. E agora o morro inteiro está descendo.'],
  [225, 370, 'NARRADOR', 'Você mora aqui, com a sua avó. E o único lugar seguro é a quadra, lá no alto.'],
  [385, 455, 'VÓ', 'Eu não saio sem minha panela de feijão!'],
  [470, 510, 'CAÍQUE', 'Vó, é a lama!'],
  [525, 590, 'VÓ', 'Lama passa. Feijão queima.'],
  [605, 685, 'NARRADOR', 'Você tem dez minutos até a próxima enxurrada.'],
  [700, 735, 'CAÍQUE', 'PEGA!'],
  [780, 840, 'VÓ', 'SEGURA, MENINO!'],
  [850, 890, 'CAÍQUE', 'PUXA!'],
  [950, 1010, 'VÓ', 'O feijão tá inteiro!'],
  [1030, 1135, 'NARRADOR', 'Primeira laje. Faltam quatrocentos e cinquenta metros.'],
  [1158, 1235, 'CACHORRO', 'AU! AU! AU!'],
  [1262, 1300, 'VIZINHO', 'SOCORRO!'],
  [1300, 1345, 'VIZINHO', 'ALGUÉM ME AJUDA!'],
  [1362, 1395, 'CAÍQUE', 'Dá tempo de um só!'],
  [1400, 1468, 'NARRADOR', 'Dois pedidos de socorro. Tempo pra salvar só um.'],
  [1480, 1585, 'NARRADOR', 'E lá em cima... o barranco começou a rachar.'],
  [1600, 1780, 'NARRADOR', 'Quem você salva primeiro? Comente: cachorro ou vizinho.'],
];
export const DURACAO_SOBEVO_EP01 = 1800;

const falando = (f: number, quem: Quem) => FALAS_EP01.some(([a, b, q]) => q === quem && f >= a && f < b);

const Legenda: React.FC<{f: number}> = ({f}) => {
  const atual = FALAS_EP01.find(([a, b]) => f >= a && f < b);
  if (!atual) return null;
  const [a, b, quem, texto] = atual;
  const blocos: string[] = [];
  let atualB: string[] = [];
  for (const p of texto.split(' ')) {
    atualB.push(p);
    if (/[.!?,:…]$/.test(p) || atualB.length === 3) {
      blocos.push(atualB.join(' '));
      atualB = [];
    }
  }
  if (atualB.length) blocos.push(atualB.join(' '));
  const idx = Math.min(blocos.length - 1, Math.floor(((f - a) / (b - a)) * blocos.length));
  const ini = a + ((b - a) / blocos.length) * idx;
  const pop = interpolate(f - ini, [0, 4], [0.8, 1], clamp);
  return (
    <div style={{position: 'absolute', top: 1040, left: 40, right: 40, textAlign: 'center', fontFamily: 'Inter, Arial', transform: `scale(${pop})`}}>
      {quem !== 'NARRADOR' && (
        <div style={{display: 'inline-block', background: '#fff', color: '#14121c', fontWeight: 900, fontSize: 28, padding: '3px 16px', borderRadius: 16, marginBottom: 6}}>
          {quem}
        </div>
      )}
      <div
        style={{
          fontWeight: 900,
          fontSize: 92,
          lineHeight: 1.05,
          color: COR[quem],
          textTransform: 'uppercase',
          textShadow: '0 0 4px #000, 6px 6px 0 #000, -6px 6px 0 #000, 6px -6px 0 #000, -6px -6px 0 #000, 0 7px 0 #000',
        }}
      >
        {blocos[idx]}
      </div>
    </div>
  );
};

// ---------- placar ----------
const Placar: React.FC<{f: number}> = ({f}) => {
  const {fps} = useVideoConfig();
  const mostraDist = f >= 300;
  const dist = f >= 1060 ? 450 : 480;
  const mostraTempo = f >= 620;
  const seg = Math.max(0, Math.round(600 - ((f - 620) / 30) * 5.2));
  const relogio = `${String(Math.floor(seg / 60)).padStart(2, '0')}:${String(seg % 60).padStart(2, '0')}`;
  const e1 = spring({frame: f - 300, fps, config: {damping: 12}});
  const e2 = spring({frame: f - 620, fps, config: {damping: 12}});
  const pulso = f >= 1060 && f < 1080 ? 1.15 : 1;
  const pill = (bg: string, cor: string): React.CSSProperties => ({
    display: 'inline-block',
    background: bg,
    color: cor,
    fontFamily: 'Inter, Arial',
    fontWeight: 900,
    fontSize: 38,
    padding: '10px 24px',
    borderRadius: 40,
    border: '4px solid #14121c',
    marginRight: 14,
  });
  return (
    <div style={{position: 'absolute', top: 60, left: 40}}>
      {mostraDist && <div style={{...pill('#f2c14e', '#14121c'), transform: `scale(${e1 * pulso})`}}>🏠 QUADRA: {dist} m</div>}
      {mostraTempo && <div style={{...pill('#d6443a', '#ffffff'), transform: `scale(${e2})`}}>⏱ {relogio}</div>}
    </div>
  );
};

// ---------- voto ----------
const Voto: React.FC<{f: number}> = ({f}) => {
  const {fps} = useVideoConfig();
  if (f < 1600) return null;
  const e = spring({frame: f - 1605, fps, config: {damping: 11}});
  const botao = (txt: string, bg: string): React.CSSProperties => ({
    display: 'inline-block',
    background: bg,
    color: '#14121c',
    fontWeight: 900,
    fontSize: 52,
    padding: '16px 34px',
    borderRadius: 50,
    border: '5px solid #14121c',
  });
  return (
    <div style={{position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center', fontFamily: 'Inter, Arial', transform: `scale(${e})`}}>
      <div style={{background: '#14121cee', borderRadius: 40, padding: '34px 20px', border: '5px solid #f2c14e'}}>
        <div style={{color: '#fff', fontWeight: 900, fontSize: 46, marginBottom: 26}}>QUEM VOCÊ SALVA PRIMEIRO?</div>
        <span style={botao('CACHORRO', '#f2c14e')}>CACHORRO</span>
        <span style={{color: '#fff', fontWeight: 900, fontSize: 40, margin: '0 22px'}}>ou</span>
        <span style={botao('VIZINHO', '#ffffff')}>VIZINHO</span>
        <div style={{color: '#f2c14e', fontWeight: 900, fontSize: 34, marginTop: 24}}>Comente aqui embaixo 👇</div>
      </div>
    </div>
  );
};

// ---------- suas mãos (canvas por cima, câmera fixa) ----------
const PELE = '#e0a77f';
const Mao: React.FC<{pos: V3; rot: V3; espelho?: boolean; fechada?: boolean}> = ({pos, rot, espelho = false, fechada = true}) => {
  const sx = espelho ? -1 : 1;
  return (
    <group position={pos} rotation={rot} scale={[sx, 1, 1]}>
      {/* antebraço com manga */}
      <Toon geo={Capsula(0.05, 0.22)} cor={PELE} pos={[0, -0.2, 0]} />
      <Toon geo={Capsula(0.065, 0.16)} cor="#3d7cc9" pos={[0, -0.36, 0]} />
      {/* palma */}
      <Toon geo={<sphereGeometry args={[0.075, 14, 10]} />} cor={PELE} esc={[1, 1.1, 0.6]} />
      {/* dedos */}
      {[-0.045, -0.015, 0.015, 0.045].map((x, i) => (
        <group key={i} position={[x, 0.07, 0]} rotation={[fechada ? -1.3 : -0.2, 0, 0]}>
          <Toon geo={Capsula(0.016, 0.05 - Math.abs(x) * 0.15)} cor={PELE} pos={[0, 0.035, 0]} contorno={0.12} />
        </group>
      ))}
      {/* polegar */}
      <group position={[0.065, 0.0, 0.02]} rotation={[fechada ? -0.9 : -0.3, 0, -0.7]}>
        <Toon geo={Capsula(0.019, 0.05)} cor={PELE} pos={[0, 0.035, 0]} contorno={0.12} />
      </group>
    </group>
  );
};

const Maos: React.FC<{f: number; t: number}> = ({f, t}) => {
  const corda = f >= 740 && f < 1470;
  const pega = f >= 700 && f < 740;
  const puxa = corda ? Math.sin(t * 7) * 0.04 : 0;
  const ativa = corda || pega;
  // fora da ação, as mãos descem e saem da tela
  const baixo = corda ? 0.08 : pega ? 0.2 : -0.75;
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[2, 3, 4]} intensity={2} />
      {corda && <Toon geo={<cylinderGeometry args={[0.012, 0.012, 2, 8]} />} cor="#c9a66b" pos={[-0.01, -0.3, -0.95]} rot={[1.3, 0, 0.2]} contorno={0.18} />}
      <Mao pos={[-0.14, -0.34 + (ativa ? baixo * 0.6 : -0.9) + puxa, -0.42]} rot={[0.5, 0, -0.35]} fechada={corda} />
      <Mao pos={[0.14, -0.36 + (ativa ? baixo * 0.6 : -0.9) - puxa, -0.45]} rot={[0.5, 0, 0.35]} espelho fechada={corda} />
    </>
  );
};

// ---------- cena ----------
const Cena: React.FC<{f: number; t: number}> = ({f, t}) => {
  const [alvo, treme] = olharNo(f);
  const onda = f < 90 ? interpolate(f, [0, 80], [-16, 2], clamp) : undefined;
  const racha = interpolate(f, [1490, 1580], [0, 1], clamp);
  // a vó sobe para a laje (escorrega no quadro 920)
  const subida = interpolate(f, [760, 900, 920, 935, 970], [0, 0.85, 0.85, 0.6, 1], clamp);
  const lado = interpolate(f, [990, 1030], [0, 1], clamp);
  const voPos: V3 = [-0.4 - lado * 0.8, -1.6 + subida * 1.6, -2.2 + subida * 1.2 + lado * 0.8];
  const lancando = f >= 700 && f < 745;
  const maoCaique: V3 = [2.75, 2.45, -3.5];
  const suaMao: V3 = [0.05, 1.2, 0.1];
  return (
    <>
      <Camera pos={OLHO} alvo={alvo} treme={treme} t={t} />
      <Mundo t={t} onda={onda} racha={racha} />
      <Caique
        pos={[2.4, 1.05, -3.6]}
        rot={-0.5}
        t={t}
        fala={falando(f, 'CAÍQUE')}
        susto={f < 100}
        bracoD={lancando ? [2.5, 0.4] : [0.4, 0.2]}
        bracoE={f < 100 ? [-2.4, -0.3] : [-0.3, 0]}
      />
      <VoLurdinha pos={voPos} rot={0.23 + lado * 1.2} t={t} fala={falando(f, 'VÓ')} susto={f >= 920 && f < 960} />
      <Cachorro pos={[-2.8, -1.6, 2.5]} rot={2.3} t={t} late={falando(f, 'CACHORRO')} />
      <Vizinho pos={[3.4, -0.8, 2.0]} rot={-1.9} t={t} fala={falando(f, 'VIZINHO')} />
      {lancando && <Corda a={maoCaique} b={suaMao} barriga={interpolate(f, [700, 745], [1.2, 0.3])} />}
      {f >= 745 && f < 1000 && <Corda a={suaMao} b={[voPos[0], voPos[1] + 1.0, voPos[2] + 0.3]} barriga={0.15} />}
      {f >= 745 && f < 1470 && <Corda a={maoCaique} b={suaMao} barriga={0.35} />}
    </>
  );
};

export const SobeVoEp01: React.FC = () => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = f / fps;
  return (
    <AbsoluteFill style={{background: '#8fa3b8'}}>
      <ThreeCanvas width={width} height={height} camera={{fov: FOV_POV, near: 0.05, far: 80, position: OLHO}}>
        <Cena f={f} t={t} />
      </ThreeCanvas>
      <AbsoluteFill>
        <ThreeCanvas width={width} height={height} camera={{fov: FOV_POV, near: 0.02, far: 10, position: [0, 0, 0]}}>
          <Maos f={f} t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <Placar f={f} />
      <Legenda f={f} />
      <Voto f={f} />
    </AbsoluteFill>
  );
};

// usado só para não deixar o import sem uso quando a altura do morro muda
export const _alturaDoMorro = alturaMorro;
