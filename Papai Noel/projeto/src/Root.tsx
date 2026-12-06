import React from 'react';
import {Composition} from 'remotion';
import {Demo, DURACAO_DEMO} from './Demo';
import {VideoReal, DURACAO_REAL} from './realista/VideoReal';
import {CarrosselReal, DestaqueReal, FotoPerfilReal} from './realista/Pecas';
import {Anuncio, Certificado, DURACAO_ANUNCIO} from './realista/Anuncio';

export const RemotionRoot: React.FC = () => (
  <>
    {/* versão animada */}
    <Composition id="Demo" component={Demo} durationInFrames={DURACAO_DEMO} fps={30} width={1080} height={1920} />
    {/* versão realista */}
    <Composition id="VideoReal" component={VideoReal} durationInFrames={DURACAO_REAL} fps={30} width={1080} height={1920} />
    <Composition id="FotoPerfilReal" component={FotoPerfilReal} durationInFrames={1} fps={30} width={1080} height={1080} />
    <Composition id="DestaqueReal" component={DestaqueReal} defaultProps={{tipo: 'criar' as const}} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="CarrosselReal" component={CarrosselReal} defaultProps={{slide: 1}} durationInFrames={1} fps={30} width={1080} height={1350} />
    {/* anúncio no estilo do vídeo de referência */}
    <Composition id="Anuncio" component={Anuncio} durationInFrames={DURACAO_ANUNCIO} fps={30} width={1080} height={1920} />
    <Composition id="Certificado" component={Certificado} defaultProps={{nome: 'Lucas', ano: 2026}} durationInFrames={1} fps={30} width={1754} height={1240} />
  </>
);
