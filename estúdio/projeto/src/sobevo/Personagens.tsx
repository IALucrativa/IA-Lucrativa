import React from 'react';
import {Boca, Bola, Caixa, Capsula, Cilindro, Olhos, Toon} from './toon';

// Bonecos 3D de "Sobe, Vó!". NÃO mudar rosto nem corpo sem pedido.
// Todos olham para +z. Origem = entre os pés, no chão.

type V3 = [number, number, number];
type Base = {pos: V3; rot?: number; t: number; fala?: boolean; susto?: boolean; olhar?: [number, number]};

const PELE_VO = '#8a5a3c';
const PELE_CAIQUE = '#6e4630';
const PELE_VIZ = '#c98d66';

// Braço com duas partes (ombro e cotovelo em radianos, em torno de z).
const Braco: React.FC<{ombro: V3; a: number; b: number; cor: string; pele: string; comp?: number}> = ({ombro, a, b, cor, pele, comp = 0.34}) => (
  <group position={ombro} rotation={[0, 0, a]}>
    <Toon geo={Capsula(0.075, comp)} cor={cor} pos={[0, -comp / 2, 0]} />
    <group position={[0, -comp, 0]} rotation={[0, 0, b]}>
      <Toon geo={Capsula(0.065, comp * 0.9)} cor={pele} pos={[0, -comp * 0.45, 0]} />
      <Toon geo={Bola(0.075)} cor={pele} pos={[0, -comp * 0.95, 0]} />
    </group>
  </group>
);

// ---------- Vó Lurdinha ----------
export const VoLurdinha: React.FC<Base & {panela?: boolean; bracos?: [number, number, number, number]}> = ({
  pos,
  rot = 0,
  t,
  fala = false,
  susto = false,
  olhar,
  panela = true,
  bracos,
}) => {
  const boca = fala ? Math.abs(Math.sin(t * 16)) : 0.1;
  const [ae, be, ad, bd] = bracos ?? (panela ? [-0.5, 1.2, 0.5, -1.2] : [-0.2, 0, 0.2, 0]);
  return (
    <group position={pos} rotation={[0, rot, 0]}>
      {/* pernas e chinelos */}
      <Toon geo={Capsula(0.07, 0.3)} cor={PELE_VO} pos={[-0.1, 0.2, 0]} />
      <Toon geo={Capsula(0.07, 0.3)} cor={PELE_VO} pos={[0.1, 0.2, 0]} />
      <Toon geo={Caixa(0.14, 0.04, 0.24)} cor="#3d7cc9" pos={[-0.1, 0.02, 0.04]} />
      <Toon geo={Caixa(0.14, 0.04, 0.24)} cor="#3d7cc9" pos={[0.1, 0.02, 0.04]} />
      {/* vestido florido (corpo) e avental */}
      <Toon geo={Cilindro(0.26, 0.36, 0.62)} cor="#d9667a" pos={[0, 0.66, 0]} />
      {[[-0.15, 0.5], [0.12, 0.72], [-0.05, 0.85], [0.2, 0.48], [-0.22, 0.7]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.3 - Math.abs(x) * 0.3]}>
          <sphereGeometry args={[0.035, 8, 6]} />
          <meshBasicMaterial color="#fff3a8" />
        </mesh>
      ))}
      <Toon geo={Caixa(0.36, 0.42, 0.04)} cor="#f2eee3" pos={[0, 0.62, 0.33]} contorno={0.06} />
      {/* braços */}
      <Braco ombro={[-0.27, 0.92, 0]} a={ae} b={be} cor="#d9667a" pele={PELE_VO} comp={0.28} />
      <Braco ombro={[0.27, 0.92, 0]} a={ad} b={bd} cor="#d9667a" pele={PELE_VO} comp={0.28} />
      {/* panela de feijão, segura na frente */}
      {panela && (
        <group position={[0, 0.82, 0.46]}>
          <Toon geo={Cilindro(0.17, 0.15, 0.17)} cor="#b8bec6" />
          <Toon geo={Cilindro(0.18, 0.18, 0.03)} cor="#9aa0a8" pos={[0, 0.1, 0]} />
          <Toon geo={Bola(0.03)} cor="#2a2a2a" pos={[0, 0.13, 0]} />
          <Toon geo={Caixa(0.08, 0.03, 0.03)} cor="#2a2a2a" pos={[-0.22, 0.04, 0]} />
          <Toon geo={Caixa(0.08, 0.03, 0.03)} cor="#2a2a2a" pos={[0.22, 0.04, 0]} />
        </group>
      )}
      {/* cabeça, coque branco com grampo azul, óculos redondos */}
      <group position={[0, 1.22, 0]}>
        <Toon geo={Bola(0.27)} cor={PELE_VO} />
        <Toon geo={<sphereGeometry args={[0.285, 18, 14, 0, Math.PI * 2, 0, 1.25]} />} cor="#f1f1f1" pos={[0, 0.03, -0.03]} />
        <Toon geo={Bola(0.12)} cor="#f1f1f1" pos={[0, 0.25, -0.12]} />
        <Toon geo={Caixa(0.12, 0.03, 0.03)} cor="#3d7cc9" pos={[0.05, 0.3, -0.06]} />
        <Olhos y={0.02} z={0.22} dx={0.1} r={0.075} olhar={olhar} susto={susto} />
        {[-0.1, 0.1].map((x) => (
          <mesh key={x} position={[x, 0.02, 0.27]}>
            <torusGeometry args={[0.085, 0.012, 6, 18]} />
            <meshBasicMaterial color="#14121c" />
          </mesh>
        ))}
        <Toon geo={Bola(0.05)} cor="#7a4a30" pos={[0, -0.06, 0.26]} semContorno />
        <Boca y={-0.14} z={0.23} aberta={boca} />
      </group>
    </group>
  );
};

// ---------- Caíque ----------
export const Caique: React.FC<Base & {bracoD?: [number, number]; bracoE?: [number, number]}> = ({
  pos,
  rot = 0,
  t,
  fala = false,
  susto = false,
  olhar,
  bracoD = [0.3, 0],
  bracoE = [-0.3, 0],
}) => {
  const boca = fala ? 0.4 + Math.abs(Math.sin(t * 18)) * 0.6 : 0.15;
  return (
    <group position={pos} rotation={[0, rot, 0]}>
      <Toon geo={Capsula(0.1, 0.42)} cor="#2a3f7a" pos={[-0.13, 0.32, 0]} />
      <Toon geo={Capsula(0.1, 0.42)} cor="#2a3f7a" pos={[0.13, 0.32, 0]} />
      <Toon geo={Caixa(0.16, 0.08, 0.28)} cor="#f2f2f2" pos={[-0.13, 0.04, 0.04]} />
      <Toon geo={Caixa(0.16, 0.08, 0.28)} cor="#f2f2f2" pos={[0.13, 0.04, 0.04]} />
      {/* camiseta verde */}
      <Toon geo={Capsula(0.27, 0.42)} cor="#2f9e6e" pos={[0, 0.98, 0]} />
      <Braco ombro={[-0.33, 1.25, 0]} a={bracoE[0]} b={bracoE[1]} cor="#2f9e6e" pele={PELE_CAIQUE} />
      <Braco ombro={[0.33, 1.25, 0]} a={bracoD[0]} b={bracoD[1]} cor="#2f9e6e" pele={PELE_CAIQUE} />
      {/* cabeça e boné vermelho virado para trás */}
      <group position={[0, 1.62, 0]}>
        <Toon geo={Bola(0.3)} cor={PELE_CAIQUE} />
        <Toon geo={<sphereGeometry args={[0.31, 18, 14, 0, Math.PI * 2, 0, 1.2]} />} cor="#d6443a" pos={[0, 0.03, 0]} />
        <Toon geo={Caixa(0.22, 0.03, 0.2)} cor="#d6443a" pos={[0, 0.16, -0.33]} />
        <Olhos y={0.03} z={0.25} dx={0.11} r={0.09} olhar={olhar} susto={susto} />
        <Toon geo={Bola(0.055)} cor="#5a3826" pos={[0, -0.05, 0.29]} semContorno />
        <Boca y={-0.16} z={0.25} aberta={boca} />
      </group>
    </group>
  );
};

// ---------- Vizinho (Seu Dito, da birosca) ----------
export const Vizinho: React.FC<Base & {acena?: boolean}> = ({pos, rot = 0, t, fala = false, olhar, acena = true}) => {
  const boca = fala ? 0.5 + Math.abs(Math.sin(t * 15)) * 0.5 : 0.2;
  const balanca = acena ? Math.sin(t * 9) * 0.5 : 0;
  return (
    <group position={pos} rotation={[0, rot, 0]}>
      <Toon geo={Capsula(0.1, 0.42)} cor="#5a5560" pos={[-0.13, 0.32, 0]} />
      <Toon geo={Capsula(0.1, 0.42)} cor="#5a5560" pos={[0.13, 0.32, 0]} />
      <Toon geo={Capsula(0.3, 0.38)} cor="#f2c14e" pos={[0, 0.98, 0]} />
      <Braco ombro={[-0.35, 1.22, 0]} a={-2.6 - balanca} b={0.2} cor="#f2c14e" pele={PELE_VIZ} />
      <Braco ombro={[0.35, 1.22, 0]} a={2.6 + balanca} b={-0.2} cor="#f2c14e" pele={PELE_VIZ} />
      <group position={[0, 1.6, 0]}>
        <Toon geo={Bola(0.29)} cor={PELE_VIZ} />
        {/* careca com cabelo grisalho dos lados e bigode */}
        <Toon geo={Bola(0.1)} cor="#cfcfcf" pos={[-0.26, 0.02, -0.04]} />
        <Toon geo={Bola(0.1)} cor="#cfcfcf" pos={[0.26, 0.02, -0.04]} />
        <Olhos y={0.04} z={0.24} dx={0.1} r={0.08} olhar={olhar} susto />
        <Toon geo={Caixa(0.2, 0.05, 0.05)} cor="#cfcfcf" pos={[0, -0.09, 0.27]} contorno={0.1} />
        <Boca y={-0.17} z={0.24} aberta={boca} />
      </group>
    </group>
  );
};

// ---------- Cachorro caramelo (Pipoca) ----------
export const Cachorro: React.FC<{pos: V3; rot?: number; t: number; late?: boolean}> = ({pos, rot = 0, t, late = false}) => {
  const rabo = Math.sin(t * 20) * 0.6;
  const boca = late ? Math.abs(Math.sin(t * 12)) : 0;
  return (
    <group position={pos} rotation={[0, rot, 0]}>
      <Toon geo={Capsula(0.17, 0.42)} cor="#d79a4e" pos={[0, 0.42, 0]} rot={[Math.PI / 2, 0, 0]} />
      {[[-0.1, 0.18], [0.1, 0.18], [-0.1, -0.18], [0.1, -0.18]].map(([x, z], i) => (
        <Toon key={i} geo={Capsula(0.05, 0.22)} cor="#d79a4e" pos={[x, 0.17, z]} />
      ))}
      <group position={[0, 0.48, -0.32]} rotation={[0.8 + rabo * 0.2, rabo, 0]}>
        <Toon geo={Capsula(0.035, 0.22)} cor="#d79a4e" pos={[0, 0.11, 0]} />
      </group>
      <group position={[0, 0.7, 0.32]}>
        <Toon geo={Bola(0.2)} cor="#d79a4e" />
        <Toon geo={Caixa(0.16, 0.12, 0.16)} cor="#f2d3a6" pos={[0, -0.06, 0.16]} />
        <Toon geo={Bola(0.04)} cor="#1a1a1a" pos={[0, -0.01, 0.25]} semContorno />
        <Toon geo={Caixa(0.08, 0.16, 0.04)} cor="#a86a30" pos={[-0.15, 0.12, -0.02]} rot={[0, 0, 0.5]} />
        <Toon geo={Caixa(0.08, 0.16, 0.04)} cor="#a86a30" pos={[0.15, 0.12, -0.02]} rot={[0, 0, -0.5]} />
        <Olhos y={0.06} z={0.15} dx={0.08} r={0.055} susto />
        <mesh position={[0, -0.12, 0.2]} scale={[1, 0.2 + boca, 0.5]}>
          <sphereGeometry args={[0.05, 10, 8]} />
          <meshBasicMaterial color="#6a1f1f" />
        </mesh>
      </group>
    </group>
  );
};
