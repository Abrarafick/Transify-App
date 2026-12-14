import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface SubtitleCue {
  id: string;
  startFrame: number;
  endFrame: number;
  speaker: string;
  text: string;
  audio: string;
}

export const SubtitleBar: React.FC<{ cues: SubtitleCue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const active = cues.find((c) => frame >= c.startFrame && frame <= c.endFrame);
  if (!active) return null;

  const fadeIn = interpolate(frame, [active.startFrame, active.startFrame + 6], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [active.endFrame - 6, active.endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 54,
        left: '50%',
        transform: 'translateX(-50%)',
        maxWidth: '82%',
        opacity: Math.min(fadeIn, fadeOut),
        background: 'rgba(14, 12, 23, 0.86)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        borderRadius: 14,
        padding: '12px 26px',
        textAlign: 'center',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        boxShadow: '0 10px 30px rgba(0,0,0,0.55)',
      }}
    >
      {active.speaker !== 'Narrator' ? (
        <span
          style={{
            color: '#FFCB05',
            fontWeight: 800,
            fontSize: 22,
            marginRight: 10,
          }}
        >
          {active.speaker}:
        </span>
      ) : null}
      <span
        style={{
          color: '#FFFFFF',
          fontSize: 24,
          fontWeight: 600,
          lineHeight: 1.38,
        }}
      >
        {active.text}
      </span>
    </div>
  );
};
