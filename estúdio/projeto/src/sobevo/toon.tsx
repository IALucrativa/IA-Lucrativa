import React, {useMemo} from 'react';
import * as THREE from 'three';

// Peças 3D no estilo cartoon com contorno ("Sobe, Vó!").

export const CONTORNO = '#14121c';

export const useGradiente = () =>
  useMemo(() => {
    const data = new Uint8Array([95, 175, 255]);
    const tex = new THREE.DataTexture(data, 3, 1, THREE.RedFormat);
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.needsUpdate = true;
    return tex;
  }, []);

type V3 = [number, number, number];

// Peça com sombra dura e contorno preto (casca invertida).
export const Toon: React.FC<{
  geo: React.ReactNode;
  cor: string;
  pos?: V3;
  rot?: V3;
  esc?: V3;
  contorno?: number;
  semContorno?: boolean;
}> = ({geo, cor, pos = [0, 0, 0], rot = [0, 0, 0], esc = [1, 1, 1], contorno = 0.04, semContorno = false}) => {
  const grad = useGradiente();
  const k = 1 + contorno * 2;
  return (
    <group position={pos} rotation={rot} scale={esc}>
      <mesh>
        {geo}
        <meshToonMaterial color={cor} gradientMap={grad} />
      </mesh>
      {!semContorno && (
        <mesh scale={[k, k, k]}>
          {geo}
          <meshBasicMaterial color={CONTORNO} side={THREE.BackSide} />
        </mesh>
      )}
    </group>
  );
};

// Atalhos de formas.
export const Caixa = (l: number, a: number, p: number) => <boxGeometry args={[l, a, p]} />;
export const Bola = (r: number) => <sphereGeometry args={[r, 20, 16]} />;
export const Capsula = (r: number, c: number) => <capsuleGeometry args={[r, c, 6, 12]} />;
export const Cilindro = (r1: number, r2: number, a: number) => <cylinderGeometry args={[r1, r2, a, 16]} />;

// Olhos grandes de desenho (branco + pupila), virados para +z.
export const Olhos: React.FC<{y: number; z: number; dx?: number; r?: number; olhar?: [number, number]; susto?: boolean}> = ({
  y,
  z,
  dx = 0.13,
  r = 0.1,
  olhar = [0, 0],
  susto = false,
}) => (
  <group>
    {[-dx, dx].map((x) => (
      <group key={x}>
        <mesh position={[x, y, z]} scale={[1, susto ? 1.25 : 1.1, 0.6]}>
          <sphereGeometry args={[r, 14, 12]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh position={[x, y, z]} scale={[1.12, susto ? 1.37 : 1.22, 0.55]}>
          <sphereGeometry args={[r, 14, 12]} />
          <meshBasicMaterial color={CONTORNO} side={THREE.BackSide} />
        </mesh>
        <mesh position={[x + olhar[0] * r * 0.35, y + olhar[1] * r * 0.35, z + r * 0.55]}>
          <sphereGeometry args={[r * (susto ? 0.38 : 0.5), 12, 10]} />
          <meshBasicMaterial color="#121212" />
        </mesh>
      </group>
    ))}
  </group>
);

// Boca: aberta (gritando) ou fechada.
export const Boca: React.FC<{y: number; z: number; aberta: number; cor?: string}> = ({y, z, aberta, cor = '#5a1a1a'}) => (
  <mesh position={[0, y, z]} scale={[1, 0.25 + aberta * 0.85, 0.4]}>
    <sphereGeometry args={[0.09, 12, 10]} />
    <meshBasicMaterial color={cor} />
  </mesh>
);
