import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bokeh, Botao, Celular, Foto, Linha, OURO, SANS, Selo, Sombra, Titulo, useFontes} from './Base';
import {TelaMensagem} from './Pecas';

// Reels de demonstração, versão realista: 1080×1920, 30 fps, 25 s.
export const DURACAO_REAL = 750;

const entra = (f: number, de = 0, dur = 14) => interpolate(f, [de, de + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// A. Gancho (0–4 s): a reação, com zoom lento.
const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const a = entra(f, 6, 16);
  return (
    <AbsoluteFill>
      <Foto zoom={1.05 + f * 0.0012} foco="60% 40%" />
      <Sombra de="baixo" forca={0.95} />
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 330, opacity: a, transform: `translateY(${(1 - a) * 30}px)`}}>
        <Titulo linhas={['Ele não acreditou', 'quando o Papai Noel', ['chamou pelo nome...']]} tam={88} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// B. O vídeo do Noel chegando no celular (4–13 s).
const Mensagem: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 16}});
  // 0–60 notificação; 60+ conversa; falas aos 90, 150, 210
  const passo = f < 60 ? 0 : f < 90 ? 1 : f < 150 ? 2 : f < 210 ? 3 : 4;
  return (
    <AbsoluteFill>
      <Bokeh w={1080} h={1920} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 150, gap: 50}}>
        <Titulo linhas={['Um vídeo do Noel', ['só pra ele']]} tam={86} />
        <div style={{transform: `scale(${0.85 + 0.15 * s}) translateY(${(1 - s) * 120}px)`}}>
          <Celular w={500}>
            <TelaMensagem passo={passo} anim={entra(f, 10, 12)} />
          </Celular>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// C. Como funciona (13–19 s): 3 passos sobre a foto desfocada.
const passos = [
  {n: 1, t: ['Você conta', ['sobre a criança']], s: 'Nome, idade e o presente que pediu'},
  {n: 2, t: ['O Noel grava', ['só pra ele']], s: 'Chama pelo nome e fala do presente'},
  {n: 3, t: ['Chega no', ['seu celular']], s: 'É só mostrar e ver a reação'},
] as const;
const Passos: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.min(2, Math.floor(f / 60));
  const p = passos[i];
  const a = entra(f - i * 60, 0, 12);
  return (
    <AbsoluteFill>
      <Foto desfoque={30} escuro={0.5} foco={`${30 + i * 25}% 50%`} zoom={1.1} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 40, opacity: a, transform: `translateY(${(1 - a) * 40}px)`}}>
        <div style={{fontFamily: SANS, fontSize: 40, fontWeight: 800, letterSpacing: 8, color: OURO}}>PASSO {p.n} DE 3</div>
        <Titulo linhas={p.t as unknown as (string | [string])[]} tam={110} />
        <Linha w={300} />
        <div style={{fontFamily: SANS, fontSize: 46, fontWeight: 600, color: 'rgba(251,243,228,0.9)'}}>{p.s}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// D. A reação (19–22 s).
const Reacao: React.FC = () => {
  const f = useCurrentFrame();
  const a = entra(f, 4, 14);
  return (
    <AbsoluteFill>
      <Foto zoom={1.25 - f * 0.0015} foco="55% 35%" />
      <Sombra de="baixo" forca={0.9} />
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 340, opacity: a}}>
        <Titulo linhas={['Esse momento', ['não tem preço']]} tam={100} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// E. Chamada (22–25 s).
const Chamada: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - 4, fps, config: {damping: 12}});
  const pulso = 1 + Math.sin(f / 5) * 0.03;
  return (
    <AbsoluteFill>
      <Bokeh w={1080} h={1920} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 50}}>
        <div style={{transform: `scale(${s})`}}>
          <Selo tam={300} />
        </div>
        <Titulo linhas={['Peça o vídeo', ['do seu filho']]} tam={104} />
        <Botao texto="LINK NA BIO 👇" tam={52} escala={pulso} />
        <div style={{fontFamily: SANS, fontSize: 40, fontWeight: 700, color: 'rgba(251,243,228,0.85)', letterSpacing: 2}}>Recadinho do Noel</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const VideoReal: React.FC = () => {
  useFontes();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('trilha-real.wav')} />
      <Sequence durationInFrames={120}>
        <Gancho />
      </Sequence>
      <Sequence from={120} durationInFrames={270}>
        <Mensagem />
      </Sequence>
      <Sequence from={390} durationInFrames={180}>
        <Passos />
      </Sequence>
      <Sequence from={570} durationInFrames={90}>
        <Reacao />
      </Sequence>
      <Sequence from={660} durationInFrames={90}>
        <Chamada />
      </Sequence>
    </AbsoluteFill>
  );
};
