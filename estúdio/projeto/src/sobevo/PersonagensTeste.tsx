import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Cachorro, Caique, Vizinho, VoLurdinha} from './Personagens';

// Folha de personagens 3D (não vai para o episódio).
export const PersonagensTeste: React.FC = () => {
  const {width, height, fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  return (
    <AbsoluteFill style={{background: '#dfe6ee'}}>
      <ThreeCanvas width={width} height={height} camera={{fov: 30, position: [0, 0.2, 15]}}>
        <color attach="background" args={['#dfe6ee']} />
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 6, 5]} intensity={2.2} />
        <group position={[0, -0.3, 0]}>
          <VoLurdinha pos={[-1.2, 1.4, 0]} t={t} fala rot={0.25} />
          <Caique pos={[0.9, 1.2, 0]} t={t} fala rot={-0.25} bracoD={[2.4, 0.3]} />
          <Vizinho pos={[-1.0, -1.6, 0]} t={t} fala rot={0.2} />
          <Cachorro pos={[1.0, -1.4, 0]} t={t} late rot={-0.6} />
        </group>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
