import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const CinematicBackground: React.FC<{
  src: string;
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  dim?: number;
}> = ({
  src,
  zoomFrom = 1.0,
  zoomTo = 1.09,
  panXFrom = 0,
  panXTo = -18,
  panYFrom = 0,
  panYTo = -8,
  dim = 0.25,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const scale = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomTo], {
    extrapolateRight: 'clamp',
  });
  const tx = interpolate(frame, [0, durationInFrames], [panXFrom, panXTo], {
    extrapolateRight: 'clamp',
  });
  const ty = interpolate(frame, [0, durationInFrames], [panYFrom, panYTo], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#0E0C17' }}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translate(${tx}px, ${ty}px)`,
        }}
      />
      {/* Cinematic vignette & color grading */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, rgba(14,12,23,${dim * 0.35}) 40%, rgba(14,12,23,${Math.min(0.88, dim + 0.45)}) 100%)`,
        }}
      />
      {/* Subtle letterbox bars for cinematic 2.35 feel */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 36,
          background: 'rgba(10, 8, 18, 0.92)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 36,
          background: 'rgba(10, 8, 18, 0.92)',
        }}
      />
    </AbsoluteFill>
  );
};

export const ActTitleCard: React.FC<{
  act: string;
  title: string;
  location?: string;
}> = ({ act, title, location }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 90 } });
  const fadeOut = interpolate(frame, [85, 110], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (frame > 115) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: 64,
        left: 72,
        opacity: enter * fadeOut,
        transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px)`,
        background: 'rgba(20, 17, 31, 0.78)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 203, 5, 0.35)',
        borderRadius: 16,
        padding: '14px 24px',
        color: '#FFFFFF',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
      }}
    >
      <div
        style={{
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: '0.14em',
          color: '#FFCB05',
          textTransform: 'uppercase',
        }}
      >
        {act} {location ? `• ${location}` : ''}
      </div>
      <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>{title}</div>
    </div>
  );
};

export const SmartphoneDemo: React.FC<{
  screenshotSrc: string;
  badge: string;
  caption?: string;
  enterFrame?: number;
  side?: 'right' | 'center';
  children?: React.ReactNode;
}> = ({ screenshotSrc, badge, caption, enterFrame = 45, side = 'right', children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - enterFrame);
  if (frame < enterFrame) return null;

  const progress = spring({ frame: local, fps, config: { damping: 16, stiffness: 85 } });
  const y = interpolate(progress, [0, 1], [80, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        right: side === 'right' ? 76 : '50%',
        transform:
          side === 'right'
            ? `translateY(calc(-50% + ${y}px))`
            : `translate(50%, calc(-50% + ${y}px))`,
        opacity: progress,
        width: side === 'center' ? 980 : 820,
        borderRadius: 28,
        padding: 14,
        background: 'linear-gradient(145deg, #272238, #14111F)',
        border: '2px solid rgba(168, 85, 247, 0.55)',
        boxShadow: '0 32px 90px rgba(0, 0, 0, 0.72), 0 0 40px rgba(139, 92, 246, 0.25)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '6px 14px 12px',
          color: '#FFFFFF',
          fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: '#22C55E',
              boxShadow: '0 0 10px #22C55E',
            }}
          />
          <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.04em', color: '#FFCB05' }}>
            {badge}
          </span>
        </div>
        {caption ? (
          <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.78)', fontWeight: 500 }}>
            {caption}
          </span>
        ) : null}
      </div>
      <div
        style={{
          position: 'relative',
          borderRadius: 18,
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.12)',
          background: '#0E0C17',
        }}
      >
        <Img
          src={staticFile(screenshotSrc)}
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
        {children}
      </div>
    </div>
  );
};
