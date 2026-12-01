import React, {useLayoutEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {Caixa, Cilindro, Toon} from './toon';

// O morro de "Sobe, Vó!". Você (a câmera) está na laje em (0, 0, 0).
// O morro sobe para -z; a viela de lama desce pelo x = -2.4.

type V3 = [number, number, number];
export const INCLINACAO = 0.5; // quanto o morro sobe por metro
export const alturaMorro = (z: number) => -3.2 + -z * INCLINACAO;
export const VIELA_X = -2.4;

// Texto pintado numa placa (vira textura).
const usePlaca = (texto: string, fundo: string, cor: string) =>
  useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    const g = c.getContext('2d')!;
    g.fillStyle = fundo;
    g.fillRect(0, 0, 512, 128);
    g.fillStyle = cor;
    g.font = '900 72px Inter, Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(texto, 256, 68);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [texto, fundo, cor]);

export const Placa: React.FC<{texto: string; pos: V3; rot?: V3; larg?: number; fundo?: string; cor?: string}> = ({
  texto,
  pos,
  rot = [0, 0, 0],
  larg = 2,
  fundo = '#f2c14e',
  cor = '#1b1b2a',
}) => {
  const tex = usePlaca(texto, fundo, cor);
  return (
    <group position={pos} rotation={rot}>
      <mesh>
        <planeGeometry args={[larg, larg / 4]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      <mesh position={[0, 0, -0.02]} scale={[1.05, 1.15, 1]}>
        <planeGeometry args={[larg, larg / 4]} />
        <meshBasicMaterial color="#14121c" />
      </mesh>
    </group>
  );
};

const CORES = ['#e86f51', '#f2c14e', '#5fb3a1', '#7b8cde', '#e8e1d0', '#d9667a', '#8fc06b', '#f29e4c', '#c9b8a6'];

// Casinhas empilhadas na encosta, com janela, porta e algumas caixas d'água.
const Casas: React.FC = () => {
  const casas = useMemo(() => {
    const lista: {p: V3; s: V3; c: string; caixa: boolean}[] = [];
    let k = 0;
    for (let fila = -2; fila < 9; fila++) {
      const z = -3.2 - fila * 2.8;
      for (let i = -5; i <= 5; i++) {
        const x = i * 2.0 + ((k * 7) % 3) * 0.12;
        if (Math.abs(x - VIELA_X) < 1.25) continue; // a viela
        if (fila <= 0 && Math.abs(x) < 2.4) continue; // sua laje e a casa da vó
        if (fila === 0 && Math.abs(x - 2.8) < 1.4) continue; // laje do Caíque
        const larg = 1.7 + ((k * 37) % 5) * 0.06;
        const alt = 1.6 + ((k * 13) % 4) * 0.4;
        const base = alturaMorro(z);
        lista.push({p: [x, base + alt / 2, z], s: [larg, alt, 2.2], c: CORES[k % CORES.length], caixa: k % 3 === 0});
        k++;
      }
    }
    return lista;
  }, []);
  return (
    <group>
      {casas.map((c, i) => (
        <group key={i}>
          <Toon geo={Caixa(...c.s)} cor={c.c} pos={c.p} contorno={0.02} />
          <Toon geo={Caixa(0.45, 0.45, 0.04)} cor="#2b3a55" pos={[c.p[0] - 0.35, c.p[1] + 0.15, c.p[2] + c.s[2] / 2 + 0.03]} contorno={0.08} />
          <Toon geo={Caixa(0.4, 0.75, 0.04)} cor="#6e4630" pos={[c.p[0] + 0.4, c.p[1] - c.s[1] / 2 + 0.38, c.p[2] + c.s[2] / 2 + 0.03]} contorno={0.08} />
          {c.caixa && <Toon geo={Cilindro(0.35, 0.3, 0.5)} cor="#3d7cc9" pos={[c.p[0] + 0.3, c.p[1] + c.s[1] / 2 + 0.25, c.p[2] - 0.3]} />}
        </group>
      ))}
    </group>
  );
};

// Terreno do morro (por baixo das casas).
const Terreno: React.FC = () => (
  <mesh rotation={[-Math.PI / 2 + Math.atan(INCLINACAO), 0, 0]} position={[0, alturaMorro(-12) - 0.05, -12]}>
    <planeGeometry args={[40, 60]} />
    <meshToonMaterial color="#6f8f4e" />
  </mesh>
);

// A viela com lama descendo; "onda" opcional (a frente da enxurrada).
export const Lama: React.FC<{t: number; onda?: number}> = ({t, onda}) => {
  const ang = -Math.PI / 2 + Math.atan(INCLINACAO);
  return (
    <group>
      <mesh rotation={[ang, 0, 0]} position={[VIELA_X, alturaMorro(-10) + 0.06, -10]}>
        <planeGeometry args={[2.3, 44]} />
        <meshBasicMaterial color="#7a4a26" />
      </mesh>
      {Array.from({length: 40}).map((_, i) => {
        const z = -30 + ((i * 1.1 + t * 7) % 38);
        return (
          <mesh key={i} position={[VIELA_X + (((i * 53) % 9) / 9 - 0.5) * 1.6, alturaMorro(z) + 0.09, z]} rotation={[ang, 0, 0]}>
            <planeGeometry args={[0.5, 0.14]} />
            <meshBasicMaterial color="#b07a46" />
          </mesh>
        );
      })}
      {onda !== undefined && (
        <group position={[VIELA_X, alturaMorro(onda) + 0.6, onda]} scale={[1.6, 1.8, 1.6]}>
          {[[-0.6, 0, 0.5], [0, 0.15, 0.7], [0.6, 0, 0.55], [-0.3, 0.3, 0.45], [0.3, 0.35, 0.5], [0, 0.6, 0.45], [-0.5, 0.5, 0.3], [0.5, 0.55, 0.35]].map(([x, y, r], i) => (
            <Toon key={i} geo={<sphereGeometry args={[r, 14, 10]} />} cor={i % 2 ? '#8a5530' : '#6e4220'} pos={[x, y, 0]} contorno={0.03} />
          ))}
        </group>
      )}
    </group>
  );
};

// Sua laje: piso de concreto, mureta e um varal.
const Laje: React.FC = () => (
  <group>
    <Toon geo={Caixa(2.6, 0.3, 2.6)} cor="#c9c2b6" pos={[0, -0.15, 0.5]} contorno={0.01} />
    <Toon geo={Caixa(0.12, 0.45, 2.6)} cor="#b3aa9c" pos={[1.24, 0.22, 0.5]} contorno={0.02} />
    <Toon geo={Caixa(2.6, 3.6, 2.6)} cor="#e8e1d0" pos={[0, -2.1, 0.5]} contorno={0.01} />
  </group>
);

// Varanda da casa da vó, embaixo e à frente.
const CasaDaVo: React.FC = () => (
  <group>
    <Toon geo={Caixa(3.0, 2.6, 2.2)} cor="#7b8cde" pos={[-0.4, -2.9, -3.7]} contorno={0.015} />
    <Toon geo={Caixa(3.0, 0.2, 1.6)} cor="#c9c2b6" pos={[-0.4, -1.7, -2.0]} contorno={0.02} />
    <Toon geo={Caixa(0.7, 0.7, 0.05)} cor="#2b3a55" pos={[0.6, -1.0, -2.59]} contorno={0.06} />
  </group>
);

// A quadra lá no alto, com refletores e placa.
const Quadra: React.FC<{t: number}> = ({t}) => {
  const z = -27;
  const y = alturaMorro(z) + 1.2;
  const pisca = 0.75 + Math.sin(t * 3) * 0.25;
  return (
    <group position={[1.5, y, z]}>
      <Toon geo={Caixa(9, 0.4, 5)} cor="#5f9e6e" contorno={0.01} />
      <Toon geo={Caixa(9, 1.6, 0.05)} cor="#b8bec6" pos={[0, 1, 2.5]} contorno={0.01} />
      {[-4.2, 4.2].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <Toon geo={Cilindro(0.08, 0.08, 4)} cor="#8a8f96" pos={[0, 2, 0]} />
          <mesh position={[0, 4.1, 0]}>
            <boxGeometry args={[0.9, 0.5, 0.3]} />
            <meshBasicMaterial color="#fff6c8" transparent opacity={pisca} />
          </mesh>
        </group>
      ))}
      <Placa texto="QUADRA · ABRIGO" pos={[0, 2.4, 2.56]} larg={4} />
    </group>
  );
};

// Barranco no alto, à esquerda; a rachadura cresce (0..1).
const Barranco: React.FC<{racha: number}> = ({racha}) => {
  const z = -25;
  const y = alturaMorro(z) + 2.5;
  return (
    <group position={[-7, y, z]}>
      <Toon geo={<coneGeometry args={[4, 6, 6]} />} cor="#8a6a46" rot={[0, 0.4, 0]} contorno={0.01} />
      {racha > 0 && (
        <mesh position={[0.3, 1 - racha * 1.2, 3.2]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.12, racha * 3, 0.1]} />
          <meshBasicMaterial color="#14121c" />
        </mesh>
      )}
    </group>
  );
};

// Laje baixa onde fica o portão do cachorro.
const LajeCachorro: React.FC = () => (
  <group>
    <Toon geo={Caixa(2.6, 3, 2.6)} cor="#d9667a" pos={[-3.2, -3.1, 2.4]} contorno={0.015} />
  </group>
);

// Portão onde o cachorro ficou preso (atrás, à esquerda).
export const Portao: React.FC = () => (
  <group position={[-3.2, -1.6, 2.4]}>
    {[-0.6, -0.3, 0, 0.3, 0.6].map((x) => (
      <Toon key={x} geo={Caixa(0.06, 1.2, 0.06)} cor="#5a5560" pos={[x, 0.6, 0]} contorno={0.1} />
    ))}
    <Toon geo={Caixa(1.4, 0.08, 0.08)} cor="#5a5560" pos={[0, 1.15, 0]} contorno={0.1} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0.4]}>
      <circleGeometry args={[1.6, 20]} />
      <meshBasicMaterial color="#7a4a26" />
    </mesh>
  </group>
);

// Birosca do vizinho (atrás, à direita).
export const Birosca: React.FC = () => (
  <group position={[4.2, -2.6, 2.2]}>
    <Toon geo={Caixa(2.6, 1.8, 2.2)} cor="#e8e1d0" pos={[0, 0.9, 0]} contorno={0.015} />
    <Placa texto="BIROSCA DO DITO" pos={[0, 1.4, 1.12]} larg={2.3} fundo="#d6443a" cor="#ffffff" />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 1.6]}>
      <circleGeometry args={[2, 20]} />
      <meshBasicMaterial color="#7a4a26" />
    </mesh>
  </group>
);

// Laje do Caíque, à frente e à direita.
const LajeCaique: React.FC = () => (
  <group>
    <Toon geo={Caixa(2.0, 4.0, 2.0)} cor="#f29e4c" pos={[2.8, -1.1, -5.0]} contorno={0.015} />
    <Toon geo={Caixa(2.1, 0.2, 2.1)} cor="#c9c2b6" pos={[2.8, 0.95, -5.0]} contorno={0.02} />
  </group>
);

const Chuva: React.FC<{t: number}> = ({t}) => (
  <group>
    {Array.from({length: 160}).map((_, i) => {
      const x = ((i * 97) % 240) / 10 - 12;
      const z = -((i * 61) % 260) / 10 + 4;
      const y = 10 - ((((i * 37) % 120) / 10 + t * 16) % 12);
      return (
        <mesh key={i} position={[x, y, z]} rotation={[0, 0, 0.12]}>
          <boxGeometry args={[0.018, 0.4, 0.018]} />
          <meshBasicMaterial color="#d3deec" transparent opacity={0.65} />
        </mesh>
      );
    })}
  </group>
);

// Corda com barriga entre dois pontos.
export const Corda: React.FC<{a: V3; b: V3; barriga?: number}> = ({a, b, barriga = 0.4}) => {
  const curva = useMemo(() => {
    const m = new THREE.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - barriga, (a[2] + b[2]) / 2);
    return new THREE.CatmullRomCurve3([new THREE.Vector3(...a), m, new THREE.Vector3(...b)]);
  }, [a, b, barriga]);
  return (
    <group>
      <mesh>
        <tubeGeometry args={[curva, 24, 0.025, 6, false]} />
        <meshToonMaterial color="#c9a66b" />
      </mesh>
      <mesh>
        <tubeGeometry args={[curva, 24, 0.04, 6, false]} />
        <meshBasicMaterial color="#14121c" side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

// Câmera em primeira pessoa: posição, para onde olha e tremida.
export const Camera: React.FC<{pos: V3; alvo: V3; treme: number; t: number}> = ({pos, alvo, treme, t}) => {
  const camera = useThree((s) => s.camera);
  useLayoutEffect(() => {
    const tx = Math.sin(t * 23) * treme + Math.sin(t * 7.3) * treme * 0.6;
    const ty = Math.cos(t * 19) * treme;
    camera.position.set(pos[0] + tx * 0.3, pos[1] + ty * 0.3, pos[2]);
    camera.lookAt(alvo[0] + tx, alvo[1] + ty, alvo[2]);
    camera.updateProjectionMatrix();
  });
  return null;
};

export const Mundo: React.FC<{t: number; onda?: number; racha: number}> = ({t, onda, racha}) => (
  <>
    <color attach="background" args={['#8fa3b8']} />
    <fog attach="fog" args={['#8fa3b8', 14, 46]} />
    <ambientLight intensity={1.4} />
    <directionalLight position={[5, 12, 8]} intensity={2.1} />
    <Terreno />
    <Casas />
    <Laje />
    <CasaDaVo />
    <LajeCaique />
    <Lama t={t} onda={onda} />
    <Quadra t={t} />
    <Barranco racha={racha} />
    <LajeCachorro />
    <Portao />
    <Birosca />
    <Chuva t={t} />
  </>
);
