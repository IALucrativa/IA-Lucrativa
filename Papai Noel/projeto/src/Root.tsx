import React from 'react';
import {Composition} from 'remotion';
import {Demo, DURACAO_DEMO} from './Demo';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Demo" component={Demo} durationInFrames={DURACAO_DEMO} fps={30} width={1080} height={1920} />
  </>
);
