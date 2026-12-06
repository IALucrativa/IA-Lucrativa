import React from 'react';
import {Composition} from 'remotion';
import {Demo, DURACAO_DEMO} from './Demo';
import {VideoReal, DURACAO_REAL} from './realista/VideoReal';
import {CarrosselReal, DestaqueReal, FotoPerfilReal} from './realista/Pecas';

export const RemotionRoot: React.FC = () => (
  <>
    {/* versão animada */}
    <Composition id="Demo" component={Demo} durationInFrames={DURACAO_DEMO} fps={30} width={1080} height={1920} />
    {/* versão realista */}
    <Composition id="VideoReal" component={VideoReal} durationInFrames={DURACAO_REAL} fps={30} width={1080} height={1920} />
    <Composition id="FotoPerfilReal" component={FotoPerfilReal} durationInFrames={1} fps={30} width={1080} height={1080} />
    <Composition id="DestaqueReal" component={DestaqueReal} defaultProps={{tipo: 'criar' as const}} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="CarrosselReal" component={CarrosselReal} defaultProps={{slide: 1}} durationInFrames={1} fps={30} width={1080} height={1350} />
  </>
);
