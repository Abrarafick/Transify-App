import React from 'react';
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ActTitleCard, CinematicBackground, SmartphoneDemo } from '../components/CinematicScene';

export const Scene01: React.FC = () => {
  const frame = useCurrentFrame();
  // Crossfade to emotional close-up zoom on Maya at frame 240
  const zoomFrom = frame < 240 ? 1.0 : 1.15;
  const zoomTo = frame < 240 ? 1.1 : 1.24;
  return (
    <AbsoluteFill>
      <CinematicBackground
        src="backgrounds/scene_01.jpg"
        zoomFrom={zoomFrom}
        zoomTo={zoomTo}
        panXFrom={0}
        panXTo={24}
        dim={0.28}
      />
      <ActTitleCard
        act="ACT 1 — THE WORLD OF SILENCE"
        title="A Normal Day, An Unexpected Moment"
        location="Hospital Reception"
      />
    </AbsoluteFill>
  );
};

export const Scene02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pillIn = spring({ frame: Math.max(0, frame - 360), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill>
      <CinematicBackground src="backgrounds/scene_02.jpg" zoomFrom={1.02} zoomTo={1.1} panXTo={-30} dim={0.35} />
      <ActTitleCard act="ACT 1" title="A Phone, A New Connection" location="Hospital Reception" />
      <SmartphoneDemo
        screenshotSrc="software_recordings/04_Live_Sign_Translator.png"
        badge="TRANSIFY • HAND SIGN RECOGNITION (ASL & BdSL)"
        caption="A–Z Fingerspelling • User-Controlled TTS"
        enterFrame={150}
      >
        {frame > 360 ? (
          <div
            style={{
              position: 'absolute',
              bottom: 18,
              left: 18,
              opacity: pillIn,
              background: 'rgba(14,12,23,0.9)',
              border: '1px solid #22C55E',
              borderRadius: 12,
              padding: '8px 16px',
              color: '#FFFFFF',
              fontFamily: 'system-ui, sans-serif',
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            Recognized Sign: <span style={{ color: '#FFCB05' }}>HELP</span> • Fingerspelling: H-E-L-P
          </div>
        ) : null}
      </SmartphoneDemo>
    </AbsoluteFill>
  );
};

export const Scene03: React.FC = () => {
  return (
    <AbsoluteFill>
      <CinematicBackground src="backgrounds/scene_03.jpg" zoomFrom={1.0} zoomTo={1.08} panXFrom={20} panXTo={-20} dim={0.32} />
      <ActTitleCard
        act="ACT 2 — ONE SOLUTION, MANY PLACES"
        title="Beyond the Hospital"
        location="Fire Service • Workplace • Grocery Shop"
      />
      <SmartphoneDemo
        screenshotSrc="software_recordings/04_Live_Sign_Translator.png"
        badge="CONSISTENT MODULE ACROSS ENVIRONMENTS"
        caption="Supported ASL & BdSL Gestures"
        enterFrame={220}
      />
    </AbsoluteFill>
  );
};

export const Scene04: React.FC = () => {
  return (
    <AbsoluteFill>
      <CinematicBackground src="backgrounds/scene_04_05.jpg" zoomFrom={1.0} zoomTo={1.09} panXFrom={-15} panXTo={15} dim={0.22} />
      <ActTitleCard
        act="ACT 3 — BEYOND WHAT WE CAN SEE"
        title="A Message Written in Touch"
        location="Peaceful Park"
      />
    </AbsoluteFill>
  );
};

export const Scene05: React.FC = () => {
  const frame = useCurrentFrame();
  const showGenerator = frame > 560;
  return (
    <AbsoluteFill>
      <CinematicBackground src="backgrounds/scene_04_05.jpg" zoomFrom={1.05} zoomTo={1.12} dim={0.38} />
      <ActTitleCard act="ACT 3" title="Reading Beyond Sight" location="Optical Braille & 6-Dot Matrix" />
      <SmartphoneDemo
        screenshotSrc={
          showGenerator
            ? 'software_recordings/desktop_1280x720_hd_braille.png'
            : 'software_recordings/05_Braille_Image_Translator.png'
        }
        badge={showGenerator ? 'TEXT-TO-BRAILLE • 6-DOT TACTILE MATRIX' : 'OPTICAL BRAILLE RECOGNITION (UEB GRADE 1)'}
        caption={showGenerator ? 'Bidirectional Braille Output' : 'CLAHE Normalization • Decoded: "Hello, Friend!"'}
        enterFrame={60}
      >
        {!showGenerator && frame > 210 ? (
          <div
            style={{
              position: 'absolute',
              bottom: 18,
              left: 18,
              background: 'rgba(14,12,23,0.92)',
              border: '1px solid #FFCB05',
              borderRadius: 12,
              padding: '10px 18px',
              color: '#FFFFFF',
              fontFamily: 'system-ui, sans-serif',
              fontSize: 17,
              fontWeight: 700,
            }}
          >
            Decoded Output: <span style={{ color: '#FFCB05' }}>"Hello, Friend!"</span>
          </div>
        ) : null}
      </SmartphoneDemo>
    </AbsoluteFill>
  );
};

export const Scene06: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <CinematicBackground src="backgrounds/scene_06.jpg" zoomFrom={1.0} zoomTo={1.09} panXTo={-20} dim={0.34} />
      <ActTitleCard
        act="ACT 4 — WHEN LANGUAGES BECOME BARRIERS"
        title="A Visitor From Another World"
        location="City Street"
      />
      <SmartphoneDemo
        screenshotSrc="software_recordings/06_Speech_TTS_STT.png"
        badge="VOICE HUB • REAL-TIME STT & NATURAL TTS"
        caption="English & Bengali Support"
        enterFrame={90}
      >
        {frame > 300 ? (
          <div
            style={{
              position: 'absolute',
              bottom: 18,
              left: 18,
              right: 18,
              background: 'rgba(14,12,23,0.9)',
              border: '1px solid #8B5CF6',
              borderRadius: 12,
              padding: '10px 16px',
              color: '#FFFFFF',
              fontFamily: 'system-ui, sans-serif',
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            TTS Reply: <span style={{ color: '#FFCB05' }}>"Sure! Walk straight ahead and take the next right."</span>
          </div>
        ) : null}
      </SmartphoneDemo>
    </AbsoluteFill>
  );
};

export const Scene07: React.FC = () => {
  const frame = useCurrentFrame();
  const showPortal = frame > 580;
  return (
    <AbsoluteFill>
      <CinematicBackground src="backgrounds/scene_07.jpg" zoomFrom={1.0} zoomTo={1.08} dim={0.38} />
      <ActTitleCard
        act="ACT 5 — ACCESSIBILITY MEETS HEALTHCARE"
        title="More Than Communication"
        location="Hospital Consultation Room"
      />
      <SmartphoneDemo
        screenshotSrc={
          showPortal
            ? 'software_recordings/desktop_1280x720_hd_clinician_portal.png'
            : 'software_recordings/desktop_1280x720_hd_care.png'
        }
        badge="TRANSIFY CARE • CLINICAL DECISION SUPPORT"
        caption="999 & 16263 • ChronicCare • OpenFDA • Zipline"
        enterFrame={80}
      >
        <div
          style={{
            position: 'absolute',
            bottom: 14,
            left: 14,
            right: 14,
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            fontFamily: 'system-ui, sans-serif',
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          <span style={{ background: '#DC2626', color: '#fff', padding: '5px 10px', borderRadius: 8 }}>RED Emergency</span>
          <span style={{ background: '#D97706', color: '#fff', padding: '5px 10px', borderRadius: 8 }}>YELLOW Urgent</span>
          <span style={{ background: '#16A34A', color: '#fff', padding: '5px 10px', borderRadius: 8 }}>GREEN Routine</span>
          <span style={{ background: 'rgba(14,12,23,0.9)', color: '#FFCB05', border: '1px solid #FFCB05', padding: '5px 10px', borderRadius: 8 }}>
            Clinician-Centered Decision Support
          </span>
        </div>
      </SmartphoneDemo>
    </AbsoluteFill>
  );
};

export const Scene08: React.FC = () => {
  const frame = useCurrentFrame();
  const tools = [
    'resolve_sign_ambiguity',
    'resolve_braille_ambiguity',
    'triage_symptom',
    'calculate_insulin_correction',
    'check_polypharmacy',
    'chat_assistive_agent',
  ];
  return (
    <AbsoluteFill>
      <CinematicBackground src="backgrounds/scene_08.jpg" zoomFrom={1.0} zoomTo={1.12} dim={0.35} />
      <ActTitleCard
        act="ACT 6 — THE INTELLIGENCE BEHIND THE EXPERIENCE"
        title="One Connected Intelligence"
        location="MCP Server & AI Ecosystem"
      />
      <SmartphoneDemo
        screenshotSrc="software_recordings/desktop_1280x720_hd_chat.png"
        badge="MCP JSON-RPC 2.0 • AI ASSISTANT"
        caption="Init → Discovery → Selection → Invocation → Response"
        enterFrame={90}
      />
      <div
        style={{
          position: 'absolute',
          left: 72,
          top: 200,
          width: 480,
          background: 'rgba(20, 17, 31, 0.85)',
          border: '1px solid rgba(255, 203, 5, 0.4)',
          borderRadius: 18,
          padding: 22,
          color: '#FFFFFF',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        }}
      >
        <div style={{ color: '#FFCB05', fontSize: 14, fontWeight: 700, marginBottom: 12 }}>
          EXPOSED MCP TOOLS (/api/mcp)
        </div>
        {tools.map((t, i) => {
          const vis = interpolate(frame, [60 + i * 25, 80 + i * 25], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={t}
              style={{
                opacity: vis,
                padding: '7px 12px',
                marginBottom: 8,
                borderRadius: 8,
                background: 'rgba(139, 92, 246, 0.2)',
                border: '1px solid rgba(139, 92, 246, 0.45)',
                fontSize: 15,
                color: '#E9D5FF',
              }}
            >
              • {t}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const Scene09: React.FC = () => {
  const clips = [
    { src: 'backgrounds/scene_02.jpg', label: 'Maya — Hospital' },
    { src: 'backgrounds/scene_04_05.jpg', label: 'Daniel — Park' },
    { src: 'backgrounds/scene_03.jpg', label: 'Public Spaces' },
    { src: 'backgrounds/scene_06.jpg', label: 'City Street' },
    { src: 'backgrounds/scene_07.jpg', label: 'Transify Care' },
  ];
  return (
    <AbsoluteFill>
      {clips.map((c, idx) => (
        <Sequence key={c.src} from={idx * 150} durationInFrames={150}>
          <CinematicBackground src={c.src} zoomFrom={1.03} zoomTo={1.12} dim={0.28} />
          <ActTitleCard act="ACT 7 — A WORLD THAT UNDERSTANDS" title="Different People, One Shared Need" location={c.label} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoIn = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 16 } });
  const textIn = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 16 } });

  return (
    <AbsoluteFill>
      <CinematicBackground src="backgrounds/scene_10.jpg" zoomFrom={1.0} zoomTo={1.06} dim={0.35} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
          color: '#FFFFFF',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            opacity: logoIn,
            transform: `scale(${interpolate(logoIn, [0, 1], [0.82, 1])})`,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            marginBottom: 24,
          }}
        >
          <Img src={staticFile('branding/logo.png')} style={{ width: 96, height: 96, borderRadius: 22 }} />
          <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: '-0.02em' }}>
            TRANSIFY <span style={{ color: '#FFCB05' }}>2.0</span>
          </div>
        </div>
        <div style={{ opacity: textIn, transform: `translateY(${interpolate(textIn, [0, 1], [20, 0])}px)` }}>
          <div style={{ fontSize: 52, fontWeight: 800, color: '#FFCB05', letterSpacing: '0.08em' }}>
            BEYOND WORDS.
          </div>
          <div style={{ fontSize: 28, fontWeight: 600, marginTop: 14, color: '#E9D5FF' }}>
            One App. Many Voices. No Barriers.
          </div>
          <div style={{ fontSize: 18, marginTop: 22, color: 'rgba(255,255,255,0.72)' }}>
            Breaking Communication Barriers through Artificial Intelligence
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
