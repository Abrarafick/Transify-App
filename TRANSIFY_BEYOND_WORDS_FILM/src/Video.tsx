import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { SubtitleBar, SubtitleCue } from './components/SubtitleBar';
import {
  Scene01,
  Scene02,
  Scene03,
  Scene04,
  Scene05,
  Scene06,
  Scene07,
  Scene08,
  Scene09,
  Scene10,
} from './scenes/AllScenes';
import cuesData from '../public/subtitles/subtitles.json';

const CUES: SubtitleCue[] = cuesData as SubtitleCue[];

// Phone reveal chime frames
const CHIME_FRAMES = [900, 2020, 3810, 4890, 5930, 7140, 8740];

export const BeyondWordsVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0E0C17' }}>
      {/* Background Cinematic Score (ducked under voiceover) */}
      <Audio src={staticFile('music/beyond_words_score.wav')} volume={0.35} />

      {/* Scene Timeline (30 FPS, Total 9300 frames = 310s / 5m10s) */}
      <Sequence from={0} durationInFrames={750}>
        <Scene01 />
      </Sequence>
      <Sequence from={750} durationInFrames={1050}>
        <Scene02 />
      </Sequence>
      <Sequence from={1800} durationInFrames={1050}>
        <Scene03 />
      </Sequence>
      <Sequence from={2850} durationInFrames={900}>
        <Scene04 />
      </Sequence>
      <Sequence from={3750} durationInFrames={1050}>
        <Scene05 />
      </Sequence>
      <Sequence from={4800} durationInFrames={1050}>
        <Scene06 />
      </Sequence>
      <Sequence from={5850} durationInFrames={1200}>
        <Scene07 />
      </Sequence>
      <Sequence from={7050} durationInFrames={900}>
        <Scene08 />
      </Sequence>
      <Sequence from={7950} durationInFrames={750}>
        <Scene09 />
      </Sequence>
      <Sequence from={8700} durationInFrames={600}>
        <Scene10 />
      </Sequence>

      {/* UI Interaction Chimes */}
      {CHIME_FRAMES.map((f) => (
        <Sequence key={f} from={f} durationInFrames={20}>
          <Audio src={staticFile('audio/ui_chime.wav')} volume={0.4} />
        </Sequence>
      ))}

      {/* Synchronized Narrator & Character Dialogue Audio */}
      {CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={cue.startFrame}
          durationInFrames={Math.max(30, cue.endFrame - cue.startFrame + 15)}
        >
          <Audio src={staticFile(cue.audio)} volume={1.0} />
        </Sequence>
      ))}

      {/* Synchronized English Subtitles */}
      <SubtitleBar cues={CUES} />
    </AbsoluteFill>
  );
};
