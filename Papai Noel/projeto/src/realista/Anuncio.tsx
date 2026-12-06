import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, getStaticFiles, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bokeh, Celular, Foto, OURO, SANS, SERIF, Selo, Titulo, useFontes} from './Base';

// Anúncio no estilo do vídeo de referência (mesma estrutura, material próprio): 1080×1920, 30 fps, 35 s.
// >>> Troque aqui o preço e o nome do exemplo. <<<
export const PRECO = 'R$ 4,90';
const NOME = 'Lucas';
const PRESENTE = 'caminhão de bombeiro';
export const DURACAO_ANUNCIO = 1050;

// Se existir public/noel.mp4 (o vídeo do SEU Papai Noel), ele aparece na metade de baixo.
const temNoel = () => getStaticFiles().some((f) => f.name === 'noel.mp4');

const VERDE_BOTAO = '#1fae5b';
const entra = (f: number, de = 0, dur = 10) => interpolate(f, [de, de + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ---------- legendas (o texto da narração, em blocos curtos) ----------
const LEGENDAS: [number, number, string][] = [
  [10, 70, 'O LUCAS NÃO ACREDITAVA'],
  [70, 120, 'NO PAPAI NOEL...'],
  [120, 175, 'ATÉ OUVIR O NOME DELE!'],
  [175, 235, '"MÃE, ELE FALOU MEU NOME!"'],
  [235, 285, 'E FALOU DO PRESENTE!'],
  [285, 345, `POR SÓ ${PRECO},`],
  [345, 410, 'VÍDEO PERSONALIZADO COM'],
  [410, 470, 'O NOME, A IDADE E'],
  [470, 530, 'O CERTIFICADO OFICIAL'],
  [530, 585, 'DE BOM COMPORTAMENTO.'],
  [585, 650, 'O NOEL FALA DO PRESENTE'],
  [650, 715, 'E CHEGA NO SEU WHATSAPP.'],
  [715, 790, 'A MAIOR ALEGRIA DO NATAL:'],
  [790, 865, 'OUVIR O NOEL CHAMAR PELO NOME.'],
  [865, 935, 'É RÁPIDO, ENTÃO CLICA'],
  [935, 1040, 'AQUI EMBAIXO E GARANTA O SEU!'],
];
const Legenda: React.FC<{de: number; y?: number}> = ({de, y = 1500}) => {
  const f = useCurrentFrame() + de; // as legendas seguem o tempo do vídeo inteiro
  const l = LEGENDAS.find(([a, b]) => f >= a && f < b);
  if (!l) return null;
  const pop = interpolate(f - l[0], [0, 5], [0.85, 1], {extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', top: y, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${pop})`}}>
      <div style={{maxWidth: 900, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 56, color: '#fff', lineHeight: 1.15, textShadow: '0 0 6px #000, 0 4px 14px rgba(0,0,0,0.9)', WebkitTextStroke: '2px #000'}}>{l[2]}</div>
    </div>
  );
};

// ---------- peças ----------
const Etiqueta: React.FC<{escala?: number; rot?: number}> = ({escala = 1, rot = 8}) => (
  <div style={{transform: `rotate(${rot}deg) scale(${escala})`, position: 'relative', width: 300, height: 170}}>
    <svg viewBox="0 0 300 170" width={300} height={170} style={{position: 'absolute', filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.5))'}}>
      <defs>
        <linearGradient id="etq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e23a44" />
          <stop offset="1" stopColor="#a3111c" />
        </linearGradient>
      </defs>
      <path d="M0,14 Q0,0 14,0 L230,0 L300,85 L230,170 L14,170 Q0,170 0,156 Z" fill="url(#etq)" stroke={OURO} strokeWidth={4} />
      <circle cx={248} cy={85} r={11} fill="#fff" stroke={OURO} strokeWidth={3} />
    </svg>
    <div style={{position: 'absolute', left: 0, width: 230, top: 18, textAlign: 'center', fontFamily: SANS, fontWeight: 900, color: '#fff'}}>
      <div style={{fontSize: 30, color: OURO}}>SÓ</div>
      <div style={{fontSize: 54, lineHeight: 1, whiteSpace: 'nowrap'}}>{PRECO}</div>
      <div style={{fontSize: 17, letterSpacing: 2, opacity: 0.9, marginTop: 4}}>RECADINHO DO NOEL</div>
    </div>
  </div>
);

const Marca: React.FC = () => (
  <div style={{position: 'absolute', top: 120, width: '100%', display: 'flex', justifyContent: 'center'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '10px 24px', borderRadius: 999, background: '#b3121d', border: `2px solid ${OURO}`, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 30, color: '#fff'}}>
      <Selo tam={34} /> Recadinho do Noel
    </div>
  </div>
);

const Selinho: React.FC<{texto: string; x: number; y: number; a: number}> = ({texto, x, y, a}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: a, transform: `scale(${0.7 + 0.3 * a}) rotate(-3deg)`, display: 'flex', alignItems: 'center', gap: 10, background: '#fff', borderRadius: 999, padding: '12px 22px', fontFamily: SANS, fontWeight: 800, fontSize: 28, color: '#1b1b1b', boxShadow: '0 8px 20px rgba(0,0,0,0.4)'}}>
    <span style={{width: 34, height: 34, borderRadius: 17, background: VERDE_BOTAO, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22}}>✓</span>
    {texto}
  </div>
);

// A metade do Noel: o vídeo real, se existir; senão, um espaço "falando" com a marca.
const MetadeNoel: React.FC = () => {
  const f = useCurrentFrame();
  if (temNoel()) return <OffthreadVideo src={staticFile('noel.mp4')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />;
  return (
    <AbsoluteFill>
      <Bokeh w={1080} h={960} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 28}}>
        <Selo tam={230} />
        <div style={{display: 'flex', gap: 10, alignItems: 'center', height: 90}}>
          {Array.from({length: 17}, (_, i) => (
            <div key={i} style={{width: 14, borderRadius: 7, background: OURO, height: 18 + Math.abs(Math.sin(f * 0.35 + i * 0.9)) * 70 * (0.5 + 0.5 * Math.sin(i * 0.7))}} />
          ))}
        </div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: '#fff'}}>🎅 Papai Noel falando com o {NOME}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- telas do celular ----------
const TelaFormulario: React.FC<{f: number}> = ({f}) => {
  const nome = NOME.slice(0, Math.max(0, Math.floor((f - 20) / 6)));
  const idadeOk = f > 75;
  return (
    <AbsoluteFill style={{background: '#fbf3e4', fontFamily: SANS, padding: '90px 34px', color: '#2a140c'}}>
      <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 34, color: '#b3121d', textAlign: 'center'}}>Recadinho do Noel</div>
      <div style={{marginTop: 40, fontSize: 26, fontWeight: 800}}>Como a criança se chama?</div>
      <div style={{marginTop: 12, height: 64, borderRadius: 14, border: '2px solid #e2b45e', background: '#fff', fontSize: 30, padding: '12px 18px'}}>
        {nome}
        <span style={{opacity: f % 30 < 15 ? 1 : 0}}>|</span>
      </div>
      <div style={{marginTop: 34, fontSize: 26, fontWeight: 800}}>Quantos anos tem?</div>
      <div style={{marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 10}}>
        {['3', '4', '5', '6', '7', '8'].map((n) => (
          <div key={n} style={{padding: '10px 18px', borderRadius: 999, fontSize: 24, fontWeight: 800, background: idadeOk && n === '6' ? '#b3121d' : '#efe3cf', color: idadeOk && n === '6' ? '#fff' : '#5a3a2a'}}>{n} anos</div>
        ))}
      </div>
      <div style={{marginTop: 34, fontSize: 26, fontWeight: 800}}>O que pediu de presente?</div>
      <div style={{marginTop: 12, height: 64, borderRadius: 14, border: '2px solid #e2b45e', background: '#fff', fontSize: 28, padding: '14px 18px'}}>{f > 110 ? PRESENTE : ''}</div>
    </AbsoluteFill>
  );
};

const TelaCertificado: React.FC = () => (
  <AbsoluteFill style={{background: '#fbf3e4', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: 400, height: 640, border: '6px double #b3121d', borderRadius: 10, padding: 24, textAlign: 'center', fontFamily: SANS, color: '#2a140c', background: '#fffaf0'}}>
      <div style={{fontSize: 20, letterSpacing: 4, fontWeight: 800, color: '#7a1420'}}>POLO NORTE</div>
      <div style={{fontFamily: SERIF, fontWeight: 800, fontSize: 40, color: '#b3121d', marginTop: 16, lineHeight: 1.1}}>Certificado de Bom Comportamento</div>
      <div style={{fontSize: 20, marginTop: 18}}>Lista oficial dos bem-comportados</div>
      <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 66, color: '#1f6b45', marginTop: 24}}>{NOME}</div>
      <div style={{fontSize: 20, marginTop: 18, lineHeight: 1.4}}>foi um menino muito bom este ano e está na lista do Natal de 2026.</div>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 26}}>
        <Selo tam={120} />
      </div>
    </div>
  </AbsoluteFill>
);

const TelaPresente: React.FC<{f: number}> = ({f}) => {
  const s = 1 + Math.sin(f / 5) * 0.04;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 30}}>
      <Bokeh w={480} h={1022} mov={false} />
      <div style={{fontSize: 210, transform: `scale(${s})`}}>🎁</div>
      <div style={{fontSize: 120, marginTop: -40}}>🚒</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: '#fff', textAlign: 'center', padding: '0 30px'}}>"E o {PRESENTE} que você pediu..."</div>
    </AbsoluteFill>
  );
};

const TelaWhatsapp: React.FC = () => (
  <AbsoluteFill style={{background: '#efe7dd', fontFamily: SANS}}>
    <div style={{marginTop: 64, height: 96, background: '#075e54', display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', color: '#fff'}}>
      <div style={{width: 60, height: 60, borderRadius: 30, background: '#2a0d0a', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Selo tam={52} />
      </div>
      <div>
        <div style={{fontSize: 28, fontWeight: 800}}>Recadinho do Noel</div>
        <div style={{fontSize: 20, opacity: 0.8}}>online</div>
      </div>
    </div>
    <div style={{padding: 24, display: 'flex', flexDirection: 'column', gap: 16}}>
      <div style={{alignSelf: 'flex-start', background: '#fff', borderRadius: 18, padding: 12, width: 360, boxShadow: '0 1px 2px rgba(0,0,0,0.2)'}}>
        <div style={{height: 300, borderRadius: 12, overflow: 'hidden', position: 'relative'}}>
          <Bokeh w={336} h={300} mov={false} />
          <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: 90, height: 90, borderRadius: 45, background: 'rgba(0,0,0,0.5)', color: '#fff', fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingLeft: 8}}>▶</div>
          </AbsoluteFill>
        </div>
        <div style={{fontSize: 24, marginTop: 10, color: '#1b1b1b'}}>🎅 O vídeo do Papai Noel para o {NOME} está pronto! 🎄</div>
        <div style={{fontSize: 18, textAlign: 'right', color: '#888'}}>20:15 ✓✓</div>
      </div>
      <div style={{alignSelf: 'flex-start', background: '#fff', borderRadius: 18, padding: '12px 16px', fontSize: 24, color: '#1b1b1b'}}>📄 Certificado-{NOME}.pdf</div>
    </div>
  </AbsoluteFill>
);

// ---------- cenas ----------
// A. 0–9,5 s: tela dividida, criança em cima e Noel embaixo.
const Dividida: React.FC = () => {
  const f = useCurrentFrame();
  const z = 1.15 + Math.sin(f / 25) * 0.03;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 0, height: 960, width: 1080, overflow: 'hidden'}}>
        <Foto zoom={z} foco="62% 40%" />
      </div>
      <div style={{position: 'absolute', top: 960, height: 960, width: 1080, overflow: 'hidden'}}>
        <MetadeNoel />
      </div>
      <div style={{position: 'absolute', top: 952, height: 16, width: 1080, background: OURO}} />
      <div style={{position: 'absolute', top: 800, width: '100%', display: 'flex', justifyContent: 'center', opacity: entra(f, 0, 8)}}>
        <div style={{background: '#fff', borderRadius: 16, padding: '12px 22px', fontFamily: SANS, fontWeight: 800, fontSize: 34, color: '#1b1b1b', textAlign: 'center', boxShadow: '0 6px 18px rgba(0,0,0,0.4)'}}>
          O {NOME} não acreditava no Papai Noel...
          <br />
          até ouvir o nome dele 😱
        </div>
      </div>
      <div style={{position: 'absolute', top: 600, left: 10}}>
        <Etiqueta escala={0.75} rot={-8} />
      </div>
      <Marca />
      <Legenda de={0} y={1720} />
    </AbsoluteFill>
  );
};

// B. 9,5–11,5 s: o preço.
const Preco: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 9}});
  return (
    <AbsoluteFill>
      <Bokeh w={1080} h={1920} base="#3a0a0e" />
      <Marca />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Etiqueta escala={2 * s} rot={-8} />
      </AbsoluteFill>
      <Legenda de={285} />
    </AbsoluteFill>
  );
};

// C. 11,5–23,8 s: o que vem no pedido, no celular.
const Pedido: React.FC = () => {
  const f = useCurrentFrame();
  // 0–125 formulário · 125–250 certificado · 250–310 presente · 310–370 WhatsApp
  const tela = f < 125 ? <TelaFormulario f={f} /> : f < 250 ? <TelaCertificado /> : f < 310 ? <TelaPresente f={f} /> : <TelaWhatsapp />;
  return (
    <AbsoluteFill>
      <Bokeh w={1080} h={1920} base="#3a0a0e" />
      <Marca />
      <div style={{position: 'absolute', top: 250, right: 30}}>
        <Etiqueta escala={0.7} />
      </div>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 300}}>
        <Celular w={500}>{tela}</Celular>
      </AbsoluteFill>
      <Selinho texto="Nome, idade e presente" x={30} y={430} a={entra(f, 100)} />
      <Selinho texto="Certificado p/ imprimir" x={560} y={760} a={entra(f, 200)} />
      <Selinho texto="O presente que ele pediu" x={20} y={1090} a={entra(f, 270)} />
      <Selinho texto="Chega no WhatsApp" x={600} y={1290} a={entra(f, 330)} />
      <Legenda de={345} />
    </AbsoluteFill>
  );
};

// D. 23,8–28,8 s: a alegria.
const Alegria: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Foto zoom={1.08 + f * 0.0012} foco="58% 38%" />
      <Marca />
      <div style={{position: 'absolute', top: 260, right: 30}}>
        <Etiqueta escala={0.7} />
      </div>
      <Legenda de={715} />
    </AbsoluteFill>
  );
};

// E. 28,8–35 s: chamada.
const Chamada: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 10}});
  const pulso = 1 + Math.sin(f / 4) * 0.035;
  const seta = Math.abs(Math.sin(f / 6)) * 24;
  return (
    <AbsoluteFill>
      <Foto desfoque={24} escuro={0.35} foco="55% 45%" />
      <Marca />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 420, gap: 34}}>
        <div style={{height: 300, display: 'flex', alignItems: 'center'}}>
          <Etiqueta escala={1.6 * s} rot={-6} />
        </div>
        <div style={{marginTop: 20, background: '#fff', borderRadius: 999, padding: '10px 22px', fontFamily: SANS, fontWeight: 800, fontSize: 30, color: '#1b1b1b'}}>
          <span style={{color: VERDE_BOTAO}}>✓</span> Entrega no WhatsApp
        </div>
        <div style={{transform: `scale(${pulso})`, background: VERDE_BOTAO, color: '#fff', borderRadius: 999, padding: '30px 60px', fontFamily: SANS, fontWeight: 900, fontSize: 50, textAlign: 'center', boxShadow: '0 12px 30px rgba(0,0,0,0.45)', border: '4px solid #fff'}}>
          GARANTA O VÍDEO
          <br />
          DO SEU FILHO
        </div>
        <div style={{fontSize: 110, transform: `translateY(${seta}px)`}}>👇</div>
      </AbsoluteFill>
      <Legenda de={865} y={1640} />
    </AbsoluteFill>
  );
};

export const Anuncio: React.FC = () => {
  useFontes();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('trilha-anuncio.wav')} volume={0.55} />
      {getStaticFiles().some((x) => x.name === 'narracao-anuncio.mp3') && <Audio src={staticFile('narracao-anuncio.mp3')} />}
      <Sequence durationInFrames={285}>
        <Dividida />
      </Sequence>
      <Sequence from={285} durationInFrames={60}>
        <Preco />
      </Sequence>
      <Sequence from={345} durationInFrames={370}>
        <Pedido />
      </Sequence>
      <Sequence from={715} durationInFrames={150}>
        <Alegria />
      </Sequence>
      <Sequence from={865} durationInFrames={185}>
        <Chamada />
      </Sequence>
    </AbsoluteFill>
  );
};

// Certificado para imprimir (A4 deitado, 1754×1240): o que o cliente recebe junto com o vídeo.
export const Certificado: React.FC<{nome: string; ano?: number}> = ({nome, ano = 2026}) => {
  useFontes();
  return (
    <AbsoluteFill style={{background: '#fffaf0', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'absolute', inset: 40, border: '14px double #b3121d', borderRadius: 18}} />
      <div style={{position: 'absolute', inset: 80, border: `3px solid ${OURO}`, borderRadius: 10}} />
      <div style={{textAlign: 'center', fontFamily: SANS, color: '#2a140c', width: 1300}}>
        <div style={{fontSize: 40, letterSpacing: 14, fontWeight: 800, color: '#7a1420'}}>POLO NORTE</div>
        <div style={{fontFamily: SERIF, fontWeight: 800, fontSize: 104, color: '#b3121d', marginTop: 20}}>Certificado de Bom Comportamento</div>
        <div style={{fontSize: 40, marginTop: 20}}>O Papai Noel certifica que</div>
        <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 170, color: '#1f6b45', marginTop: 10, lineHeight: 1.1}}>{nome}</div>
        <div style={{fontSize: 40, marginTop: 10}}>está na lista oficial dos bem-comportados do Natal de {ano}.</div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 50, padding: '0 120px'}}>
          <div style={{width: 380, borderTop: '3px solid #2a140c', paddingTop: 10, fontSize: 30, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700}}>Papai Noel</div>
          <Selo tam={230} />
          <div style={{width: 380, borderTop: '3px solid #2a140c', paddingTop: 10, fontSize: 30}}>Natal de {ano}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
