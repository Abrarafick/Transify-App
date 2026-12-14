import React from 'react';
import { Composition } from 'remotion';
import { BeyondWordsVideo } from './Video';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BeyondWordsFilm"
      component={BeyondWordsVideo}
      durationInFrames={9300}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
