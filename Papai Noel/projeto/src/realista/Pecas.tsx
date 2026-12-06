import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Bokeh, Botao, CREME, Celular, Foto, Linha, OURO, SANS, SERIF, Selo, Sombra, Titulo, useFontes} from './Base';

// Peças estáticas do perfil, versão realista.

// ---------- Tela do celular: o vídeo do Noel chegando ----------
// passo: 0 = só a notificação; 1 = conversa aberta com o vídeo; 2,3,4 = falas aparecendo.
export const TelaMensagem: React.FC<{passo: number; nome?: string; anim?: number}> = ({passo, nome = 'Lucas', anim = 1}) => {
  const falas = [`"Oi, ${nome}! Ho ho ho!" 🎅`, '"Eu vi que você se comportou muito bem esse ano..."', '"E o carrinho que você pediu já está no meu trenó!" 🎁'];
  return (
    <AbsoluteFill>
      <Bokeh w={480} h={1022} mov={false} />
      {passo === 0 ? (
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 150, fontFamily: SANS, color: '#fff'}}>
          <div style={{fontSize: 30, opacity: 0.85}}>sábado, 24 de dezembro</div>
          <div style={{fontSize: 120, fontWeight: 300, lineHeight: 1.1}}>20:15</div>
          <div style={{marginTop: 70 - (1 - anim) * 40, opacity: anim, width: 420, borderRadius: 30, background: 'rgba(40,30,28,0.55)', backdropFilter: 'blur(20px)', padding: 22, display: 'flex', gap: 16, alignItems: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.35)'}}>
            <div style={{width: 74, height: 74, borderRadius: 18, background: '#2a0d0a', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Selo tam={66} />
            </div>
            <div style={{flex: 1}}>
              <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 24}}>
                <b>Papai Noel</b>
                <span style={{opacity: 0.7}}>agora</span>
              </div>
              <div style={{fontSize: 24, opacity: 0.95}}>Enviou um vídeo para o {nome} 🎥</div>
            </div>
          </div>
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{fontFamily: SANS, color: '#fff'}}>
          {/* cabeçalho da conversa */}
          <div style={{marginTop: 70, height: 100, display: 'flex', alignItems: 'center', gap: 14, padding: '0 24px', background: 'rgba(20,10,8,0.6)', backdropFilter: 'blur(14px)'}}>
            <span style={{fontSize: 40, opacity: 0.8}}>‹</span>
            <div style={{width: 64, height: 64, borderRadius: 32, background: '#2a0d0a', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Selo tam={58} />
            </div>
            <div>
              <div style={{fontSize: 28, fontWeight: 800}}>Papai Noel</div>
              <div style={{fontSize: 20, opacity: 0.7}}>Polo Norte</div>
            </div>
          </div>
          <div style={{padding: '30px 24px', display: 'flex', flexDirection: 'column', gap: 18}}>
            {/* mensagem de vídeo */}
            <div style={{width: 330, height: 400, borderRadius: 26, overflow: 'hidden', position: 'relative', boxShadow: '0 8px 24px rgba(0,0,0,0.4)'}}>
              <Bokeh w={330} h={400} base="#2a0d0a" mov={false} />
              <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
                <div style={{width: 110, height: 110, borderRadius: 55, background: 'rgba(255,255,255,0.88)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, color: '#3a1a0c', paddingLeft: 10}}>▶</div>
              </AbsoluteFill>
              <div style={{position: 'absolute', bottom: 14, left: 16, fontSize: 22, fontWeight: 700}}>🎅 Para o {nome} · 0:48</div>
            </div>
            {falas.slice(0, Math.max(0, passo - 1)).map((t, i) => (
              <div key={i} style={{maxWidth: 380, alignSelf: 'flex-start', background: 'rgba(255,248,236,0.95)', color: '#2a140c', borderRadius: '24px 24px 24px 6px', padding: '14px 20px', fontSize: 25, fontWeight: 600, lineHeight: 1.3, boxShadow: '0 4px 14px rgba(0,0,0,0.3)'}}>
                {t}
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ---------- Foto de perfil (1080×1080) ----------
export const FotoPerfilReal: React.FC = () => {
  useFontes();
  return (
    <AbsoluteFill>
      <Bokeh w={1080} h={1080} mov={false} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Selo tam={640} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Capas de destaque (1080×1920; o Instagram mostra o círculo do meio) ----------
const icones: Record<string, React.ReactNode> = {
  criar: (
    <g fill="none" stroke={OURO} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-120} y={-40} width={240} height={160} rx={8} />
      <rect x={-140} y={-90} width={280} height={52} rx={8} />
      <line x1={0} y1={-90} x2={0} y2={120} />
      <path d="M0,-90 Q-70,-160 -95,-120 Q-100,-90 0,-90 Z" />
      <path d="M0,-90 Q70,-160 95,-120 Q100,-90 0,-90 Z" />
    </g>
  ),
  como: (
    <g fill="none" stroke={OURO} strokeWidth={14} strokeLinejoin="round">
      <circle r={130} />
      <path d="M-40,-60 L75,0 L-40,60 Z" fill={OURO} />
    </g>
  ),
  depo: <path d="M0,120 L-125,0 A68,68 0 0 1 0,-90 A68,68 0 0 1 125,0 Z" fill="none" stroke={OURO} strokeWidth={14} strokeLinejoin="round" />,
  duvidas: (
    <text y={90} fontFamily={SERIF} fontSize={280} fontWeight={800} fontStyle="italic" textAnchor="middle" fill={OURO}>
      ?
    </text>
  ),
};
export const DestaqueReal: React.FC<{tipo: 'criar' | 'como' | 'depo' | 'duvidas'}> = ({tipo}) => {
  useFontes();
  return (
    <AbsoluteFill>
      <Bokeh w={1080} h={1920} mov={false} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute'}}>
        <circle cx={540} cy={960} r={400} fill="rgba(20,8,5,0.55)" stroke={OURO} strokeWidth={6} />
        <circle cx={540} cy={960} r={372} fill="none" stroke={OURO} strokeWidth={2} opacity={0.6} />
        <g transform="translate(540,960)">{icones[tipo]}</g>
      </svg>
    </AbsoluteFill>
  );
};

// ---------- Carrossel "Como funciona" (1080×1350, 4 telas) ----------
const Pontos: React.FC<{n: number}> = ({n}) => (
  <div style={{position: 'absolute', bottom: 46, width: '100%', display: 'flex', justifyContent: 'center', gap: 18}}>
    {[1, 2, 3, 4].map((i) => (
      <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: i === n ? OURO : 'rgba(255,255,255,0.4)'}} />
    ))}
  </div>
);
const Deslize: React.FC = () => (
  <div style={{position: 'absolute', bottom: 92, right: 60, fontFamily: SANS, fontSize: 32, fontWeight: 800, color: OURO}}>deslize →</div>
);
const Numero: React.FC<{n: number}> = ({n}) => (
  <div style={{width: 120, height: 120, borderRadius: 60, border: `3px solid ${OURO}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 70, color: OURO, background: 'rgba(20,8,5,0.45)'}}>{n}</div>
);
const Vidro: React.FC<{children: React.ReactNode; w?: number}> = ({children, w = 760}) => (
  <div style={{width: w, borderRadius: 36, background: 'rgba(30,14,10,0.55)', border: '1.5px solid rgba(233,194,122,0.5)', backdropFilter: 'blur(18px)', padding: '44px 50px', boxShadow: '0 20px 60px rgba(0,0,0,0.45)'}}>{children}</div>
);

export const CarrosselReal: React.FC<{slide: number}> = ({slide}) => {
  useFontes();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {slide === 1 && (
        <>
          <Foto foco="60% 45%" />
          <Sombra de="baixo" forca={0.92} />
          <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 190}}>
            <Titulo linhas={['O Papai Noel vai', ['chamar seu filho'], ['pelo nome']]} tam={92} />
            <div style={{height: 26}} />
            <Linha w={260} />
          </AbsoluteFill>
          <Deslize />
        </>
      )}
      {slide === 2 && (
        <>
          <Foto desfoque={28} escuro={0.45} />
          <AbsoluteFill style={{alignItems: 'center', paddingTop: 110, gap: 34}}>
            <Numero n={1} />
            <Titulo linhas={['Conte sobre', ['a criança']]} tam={90} />
            <Vidro>
              {[['Nome', 'Lucas'], ['Idade', '6 anos'], ['O que fez de bom', 'Ajudou a mamãe'], ['Presente', 'Um carrinho']].map(([k, v], i) => (
                <div key={k} style={{display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontSize: 36, padding: '16px 0', borderBottom: i < 3 ? '1px solid rgba(233,194,122,0.3)' : 'none'}}>
                  <span style={{color: 'rgba(251,243,228,0.7)'}}>{k}</span>
                  <b style={{color: CREME}}>{v}</b>
                </div>
              ))}
            </Vidro>
          </AbsoluteFill>
          <Deslize />
        </>
      )}
      {slide === 3 && (
        <>
          <Foto desfoque={28} escuro={0.45} foco="30% 60%" />
          <AbsoluteFill style={{alignItems: 'center', paddingTop: 90, gap: 26}}>
            <Numero n={2} />
            <Titulo linhas={['O Noel grava', ['só pra ele']]} tam={86} />
            <div>
              <Celular w={380}>
                <TelaMensagem passo={0} />
              </Celular>
            </div>
          </AbsoluteFill>
          <Deslize />
        </>
      )}
      {slide === 4 && (
        <>
          <Foto foco="55% 35%" zoom={1.12} />
          <Sombra de="baixo" forca={0.95} />
          <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 120, gap: 28}}>
            <Titulo linhas={['E você guarda', ['essa reação'], ['pra sempre']]} tam={76} />
            <Botao texto="PEÇA NO LINK DA BIO" tam={40} />
          </AbsoluteFill>
        </>
      )}
      <Pontos n={slide} />
    </AbsoluteFill>
  );
};

