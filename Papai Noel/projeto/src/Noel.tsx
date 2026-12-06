import React from 'react';

// O Noel do Recadinho do Noel (o mesmo desenho da foto de perfil), agora animado:
// boca que fala, piscada, sobrancelha e pompom balançando. Centro em (0,0), raio ~300.
export const ESC = '#3a1c14';
export const VERM = '#c8202f';
export const VERM2 = '#e8404c';
export const VERDE = '#1f6b45';
export const VERDE2 = '#2f8c5c';
export const OURO = '#f5c84a';
export const CREME = '#fff6e6';

export const Noel: React.FC<{frame: number; falando?: boolean; olhosAbertos?: boolean}> = ({frame, falando = false, olhosAbertos = true}) => {
  // boca: abre e fecha em ritmo irregular quando fala
  const abre = falando ? Math.max(0, Math.sin(frame * 0.9) * 0.6 + Math.sin(frame * 0.37) * 0.5) : 0;
  const piscando = frame % 84 > 80;
  const sobr = Math.sin(frame / 9) * 4;
  const pompom = Math.sin(frame / 7) * 6;
  const olho = (cx: number) =>
    olhosAbertos && !piscando ? (
      <g>
        <ellipse cx={cx} cy={-22} rx={17} ry={21} fill={ESC} />
        <circle cx={cx + 6} cy={-30} r={6} fill="#fff" />
      </g>
    ) : (
      <path d={`M${cx - 25},-15 Q${cx},-42 ${cx + 25},-15`} fill="none" stroke={ESC} strokeWidth={12} strokeLinecap="round" />
    );
  return (
    <g>
      {/* barba */}
      <path d="M-190,10 Q-215,150 -130,240 Q-70,300 0,305 Q70,300 130,240 Q215,150 190,10 Q120,70 0,70 Q-120,70 -190,10 Z" fill="#fff" stroke="#e3d9cc" strokeWidth={6} />
      <circle cx={-150} cy={150} r={48} fill="#fff" />
      <circle cx={150} cy={150} r={48} fill="#fff" />
      <circle cx={-90} cy={235} r={50} fill="#fff" />
      <circle cx={90} cy={235} r={50} fill="#fff" />
      <circle cx={0} cy={262} r={52} fill="#fff" />
      {/* rosto */}
      <ellipse cx={0} cy={-10} rx={150} ry={140} fill="#f4c7a4" />
      <ellipse cx={-88} cy={35} rx={38} ry={26} fill="#ef8f86" opacity={0.65} />
      <ellipse cx={88} cy={35} rx={38} ry={26} fill="#ef8f86" opacity={0.65} />
      {olho(-55)}
      {olho(55)}
      {/* sobrancelhas */}
      <path d={`M-100,${-70 - sobr} Q-60,${-95 - sobr} -20,${-75 - sobr}`} fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" />
      <path d={`M20,${-75 - sobr} Q60,${-95 - sobr} 100,${-70 - sobr}`} fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" />
      {/* boca (atrás do bigode) */}
      <ellipse cx={0} cy={112 + abre * 10} rx={36} ry={8 + abre * 26} fill="#8b2a2a" />
      {abre > 0.3 && <ellipse cx={0} cy={124 + abre * 18} rx={18} ry={6 + abre * 6} fill="#e0707a" />}
      {/* nariz */}
      <ellipse cx={0} cy={25} rx={30} ry={26} fill="#e9967f" />
      {/* bigode */}
      <path d="M0,58 Q-40,35 -95,60 Q-120,75 -125,100 Q-80,80 -45,92 Q-15,100 0,80 Q15,100 45,92 Q80,80 125,100 Q120,75 95,60 Q40,35 0,58 Z" fill="#fff" stroke="#e3d9cc" strokeWidth={5} />
      {/* gorro */}
      <path d="M-165,-95 Q-150,-280 40,-300 Q190,-305 250,-170 Q270,-120 250,-90 Q205,-170 150,-170 Q160,-120 165,-95 Z" fill={VERM} />
      <path d="M-60,-270 Q40,-300 140,-260" fill="none" stroke={VERM2} strokeWidth={18} strokeLinecap="round" opacity={0.6} />
      <rect x={-185} y={-130} width={370} height={76} rx={38} fill="#fff" stroke="#e3d9cc" strokeWidth={5} />
      <circle cx={250} cy={-80 + pompom} r={48} fill="#fff" stroke="#e3d9cc" strokeWidth={5} />
    </g>
  );
};
