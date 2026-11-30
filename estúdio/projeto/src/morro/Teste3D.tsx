import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';

// Teste do visual 3D: cartoon com contorno, câmera em primeira pessoa.

// Material "toon" de 3 tons (sombra dura, estilo desenho).
const useGradiente = () =>
  useMemo(() => {
    const data = new Uint8Array([90, 170, 255]);
    const tex = new THREE.DataTexture(data, 3, 1, THREE.RedFormat);
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.needsUpdate = true;
    return tex;
  }, []);

// Peça com contorno preto (casca invertida).
const Toon: React.FC<{
  geo: React.ReactNode;
  cor: string;
  pos?: [number, number, number];
  rot?: [number, number, number];
  esc?: [number, number, number];
  contorno?: number;
}> = ({geo, cor, pos = [0, 0, 0], rot = [0, 0, 0], esc = [1, 1, 1], contorno = 0.035}) => {
  const grad = useGradiente();
  return (
    <group position={pos} rotation={rot} scale={esc}>
      <mesh>
        {geo}
        <meshToonMaterial color={cor} gradientMap={grad} />
      </mesh>
      <mesh scale={[1 + contorno * 2, 1 + contorno * 2, 1 + contorno * 2]}>
        {geo}
        <meshBasicMaterial color="#14121c" side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

const CORES_CASAS = ['#e86f51', '#f2c14e', '#5fb3a1', '#7b8cde', '#e8e1d0', '#d9667a', '#8fc06b', '#f29e4c'];

// Casinhas de tijolo e reboco empilhadas na encosta.
const Morro: React.FC = () => {
  const casas = useMemo(() => {
    const lista: {p: [number, number, number]; s: [number, number, number]; c: string}[] = [];
    let k = 0;
    for (let fila = 0; fila < 7; fila++) {
      for (let i = -4; i <= 4; i++) {
        if (Math.abs(i) < 1) continue; // a viela no meio
        const larg = 1.6 + ((k * 37) % 5) * 0.15;
        const alt = 1.4 + ((k * 13) % 4) * 0.35;
        lista.push({
          p: [i * 1.9 + ((k * 7) % 3) * 0.1, fila * 1.3 + alt / 2 - 1, -fila * 2.6 - 7],
          s: [larg, alt, 1.8],
          c: CORES_CASAS[k % CORES_CASAS.length],
        });
        k++;
      }
    }
    return lista;
  }, []);
  return (
    <group>
      {casas.map((c, i) => (
        <group key={i}>
          <Toon geo={<boxGeometry args={c.s} />} cor={c.c} pos={c.p} />
          {/* janela */}
          <Toon geo={<boxGeometry args={[0.45, 0.45, 0.05]} />} cor="#2b3a55" pos={[c.p[0], c.p[1] + 0.1, c.p[2] + c.s[2] / 2 + 0.03]} contorno={0.08} />
          {/* caixa d'água azul em cima de algumas casas */}
          {i % 3 === 0 && (
            <Toon geo={<cylinderGeometry args={[0.35, 0.3, 0.5, 12]} />} cor="#3d7cc9" pos={[c.p[0] + 0.3, c.p[1] + c.s[1] / 2 + 0.25, c.p[2]]} />
          )}
        </group>
      ))}
    </group>
  );
};

// Lama descendo a viela.
const Lama: React.FC<{t: number}> = ({t}) => (
  <group>
    <mesh rotation={[-Math.PI / 2 + 0.42, 0, 0]} position={[0, 1.2, -14]}>
      <planeGeometry args={[3.2, 30, 1, 1]} />
      <meshBasicMaterial color="#7a4a26" />
    </mesh>
    {Array.from({length: 18}).map((_, i) => {
      const z = -26 + ((i * 1.4 + t * 6) % 24);
      const y = 1.2 + (-14 - z) * Math.tan(0.42) * -1 + 0.08;
      return (
        <mesh key={i} position={[((i * 53) % 7) * 0.35 - 1.1, y, z]} rotation={[-Math.PI / 2 + 0.42, 0, 0]}>
          <planeGeometry args={[0.6, 0.12]} />
          <meshBasicMaterial color="#b07a46" />
        </mesh>
      );
    })}
  </group>
);

// Personagem cartoon de teste (gritando no telhado).
const Amigo: React.FC<{t: number}> = ({t}) => {
  const aceno = Math.sin(t * 9) * 0.5;
  return (
    <group position={[1.9, 1.85, -9.6]} rotation={[0, -0.25, 0]}>
      <Toon geo={<capsuleGeometry args={[0.32, 0.5, 6, 12]} />} cor="#2f9e6e" pos={[0, 0.55, 0]} />
      <Toon geo={<capsuleGeometry args={[0.12, 0.45, 4, 8]} />} cor="#2a3f7a" pos={[-0.15, -0.1, 0]} />
      <Toon geo={<capsuleGeometry args={[0.12, 0.45, 4, 8]} />} cor="#2a3f7a" pos={[0.15, -0.1, 0]} />
      <group position={[0.38, 0.85, 0]} rotation={[0, 0, -2.3 + aceno]}>
        <Toon geo={<capsuleGeometry args={[0.09, 0.45, 4, 8]} />} cor="#7a4a32" pos={[0, 0.25, 0]} />
      </group>
      <Toon geo={<capsuleGeometry args={[0.09, 0.45, 4, 8]} />} cor="#7a4a32" pos={[-0.4, 0.55, 0]} rot={[0, 0, 0.3]} />
      {/* cabeça grande, olhos grandes, boca aberta */}
      <Toon geo={<sphereGeometry args={[0.42, 20, 16]} />} cor="#7a4a32" pos={[0, 1.35, 0]} />
      <Toon geo={<sphereGeometry args={[0.44, 16, 12, 0, Math.PI * 2, 0, 1.3]} />} cor="#1d1412" pos={[0, 1.42, -0.02]} />
      {[-0.15, 0.15].map((x) => (
        <group key={x}>
          <mesh position={[x, 1.42, 0.38]}>
            <sphereGeometry args={[0.11, 12, 10]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[x, 1.42, 0.48]}>
            <sphereGeometry args={[0.05, 10, 8]} />
            <meshBasicMaterial color="#111" />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.18, 0.39]} scale={[1, 0.6 + Math.abs(Math.sin(t * 14)) * 0.5, 1]}>
        <sphereGeometry args={[0.1, 12, 10]} />
        <meshBasicMaterial color="#5a1a1a" />
      </mesh>
    </group>
  );
};

// Mãos do "público" (câmera em primeira pessoa) segurando uma corda.
const Maos: React.FC<{t: number}> = ({t}) => {
  const puxa = Math.sin(t * 5) * 0.06;
  return (
    <group>
      <Toon geo={<cylinderGeometry args={[0.018, 0.018, 3, 8]} />} cor="#c9a66b" pos={[0.05, -0.42, -1.4]} rot={[1.35, 0, 0.1]} contorno={0.15} />
      <Toon geo={<capsuleGeometry args={[0.055, 0.32, 4, 8]} />} cor="#e0a77f" pos={[-0.2, -0.5 + puxa, -1.1]} rot={[1.3, 0, 0.5]} />
      <Toon geo={<capsuleGeometry args={[0.055, 0.32, 4, 8]} />} cor="#e0a77f" pos={[0.2, -0.56 - puxa, -1.2]} rot={[1.3, 0, -0.4]} />
    </group>
  );
};

const Chuva: React.FC<{t: number}> = ({t}) => (
  <group>
    {Array.from({length: 120}).map((_, i) => {
      const x = ((i * 97) % 200) / 10 - 10;
      const z = -((i * 61) % 180) / 10 - 1;
      const y = 8 - (((i * 37) % 100) / 10 + t * 14) % 10;
      return (
        <mesh key={i} position={[x, y, z]} rotation={[0, 0, 0.15]}>
          <boxGeometry args={[0.015, 0.35, 0.015]} />
          <meshBasicMaterial color="#c9d6e8" transparent opacity={0.7} />
        </mesh>
      );
    })}
  </group>
);

const Cena: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const treme = 0.035;
  const cx = Math.sin(t * 23) * treme + Math.sin(t * 7) * 0.08;
  const cy = Math.cos(t * 19) * treme;
  return (
    <>
      <color attach="background" args={['#8fa3b8']} />
      <fog attach="fog" args={['#8fa3b8', 10, 34]} />
      <ambientLight intensity={1.4} />
      <directionalLight position={[5, 10, 6]} intensity={2.2} />
      <group position={[-cx, -3.2 - cy, 0]} rotation={[0.28 + cy, cx * 0.6, Math.sin(t * 3) * 0.03]}>
        <Morro />
        <Lama t={t} />
        <Amigo t={t} />
        <Chuva t={t} />
      </group>
      <Maos t={t} />
    </>
  );
};

export const Teste3D: React.FC = () => {
  const {width, height} = useVideoConfig();
  const f = useCurrentFrame();
  const fala = f < 70 ? 'SEGURA FIRME!' : 'A LAMA TÁ DESCENDO!';
  const pop = interpolate(f % 70, [0, 6], [0.7, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#8fa3b8'}}>
      <ThreeCanvas width={width} height={height} camera={{fov: 70, position: [0, 0, 0], near: 0.05, far: 60}}>
        <Cena />
      </ThreeCanvas>
      <div style={{position: 'absolute', top: 820, width: '100%', textAlign: 'center', fontFamily: 'Inter, Arial', transform: `scale(${pop})`}}>
        <div style={{display: 'inline-block', background: '#fff', color: '#2f9e6e', fontWeight: 900, fontSize: 30, padding: '4px 18px', borderRadius: 20, marginBottom: 8}}>AMIGO</div>
        <div style={{fontWeight: 900, fontSize: 86, color: '#7ee07a', textShadow: '0 0 3px #000, 5px 5px 0 #000, -5px 5px 0 #000, 5px -5px 0 #000, -5px -5px 0 #000'}}>{fala}</div>
      </div>
    </AbsoluteFill>
  );
};
