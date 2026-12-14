import os
import json
import wave
import numpy as np
from gtts import gTTS

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio")
MUSIC_DIR = os.path.join(BASE_DIR, "public", "music")
SUB_DIR = os.path.join(BASE_DIR, "public", "subtitles")
OUT_DIR = os.path.join(BASE_DIR, "output")

for d in (AUDIO_DIR, MUSIC_DIR, SUB_DIR, OUT_DIR):
    os.makedirs(d, exist_ok=True)

# Timeline (30 FPS, total 310s = 9300 frames)
# Scene 01: 0 - 25s (0 - 750)
# Scene 02: 25 - 60s (750 - 1800)
# Scene 03: 60 - 95s (1800 - 2850)
# Scene 04: 95 - 125s (2850 - 3750)
# Scene 05: 125 - 160s (3750 - 4800)
# Scene 06: 160 - 195s (4800 - 5850)
# Scene 07: 195 - 235s (5850 - 7050)
# Scene 08: 235 - 265s (7050 - 7950)
# Scene 09: 265 - 290s (7950 - 8700)
# Scene 10: 290 - 310s (8700 - 9300)

LINES = [
    # (id, start_sec, end_sec, speaker, tld, text)
    ("s01_rec_01", 3.5, 7.5, "Receptionist", "co.uk", "I'm sorry. I don't understand. Could you please explain?"),
    ("s01_vo_01", 10.0, 23.0, "Narrator", "com", "Imagine having something important to say, but nobody around you understands your language. For millions of people, this is not just a moment. It is an everyday reality."),

    ("s02_alex_01", 26.5, 30.0, "Alex", "us", "Hi! Are you okay? Do you need some help?"),
    ("s02_vo_01", 34.0, 48.0, "Narrator", "com", "With Transify's Hand Sign Recognition, supported ASL and Bangla Sign Language gestures, and manual fingerspelling, a simple smartphone can help turn gestures into understandable text."),
    ("s02_alex_02", 52.0, 56.5, "Alex", "us", "Oh! You need help. I understand now."),

    ("s03_vo_01", 62.0, 72.0, "Narrator", "com", "From emergency service counters to everyday public spaces, communication barriers can appear anywhere."),
    ("s03_vo_02", 75.0, 91.0, "Narrator", "com", "At work, in shops, in public services — the need to communicate does not disappear. And neither should the opportunity to be understood."),

    ("s04_alex_01", 104.0, 108.0, "Alex", "us", "I'm sorry. I can't read this."),
    ("s04_alex_02", 112.0, 116.5, "Alex", "us", "Maybe... I can read it with Transify."),

    ("s05_vo_01", 128.0, 146.0, "Narrator", "com", "Some messages are written not with ink, but with touch. Transify's Optical Braille Recognition helps convert embossed Braille patterns into readable text, while its Braille generator works in the opposite direction."),

    ("s06_vis_01", 162.0, 166.5, "Visitor", "com.au", "Excuse me! Could you help me find the nearest hospital?"),
    ("s06_tts_01", 171.5, 176.0, "Transify TTS", "ca", "Sure! Walk straight ahead and take the next right."),
    ("s06_vis_02", 177.0, 179.8, "Visitor", "com.au", "Thank you so much!"),
    ("s06_vo_01", 181.0, 193.5, "Narrator", "com", "Sometimes, the barrier is not silence. Sometimes, it is simply a different language of communication. With real-time Speech-to-Text and natural Text-to-Speech, Transify supports communication through spoken and written English and Bengali."),

    ("s07_vo_01", 198.0, 214.0, "Narrator", "com", "Transify also brings accessibility into healthcare workflows. Its care module combines structured triage guidance, emergency escalation, medication interaction alerts, and safety-focused calculation tools."),
    ("s07_vo_02", 216.0, 229.0, "Narrator", "com", "Because technology should help people make more informed decisions — while keeping healthcare professionals at the center."),

    ("s08_vo_01", 237.5, 253.0, "Narrator", "com", "Behind the experience is an intelligent ecosystem. Machine learning, computer vision, speech technologies, clinical decision support, and the Model Context Protocol work together to connect Transify's different capabilities."),
    ("s08_vo_02", 254.0, 263.5, "Narrator", "com", "The goal is not just to build separate tools. It is to create one connected accessibility platform."),

    ("s09_vo_01", 267.5, 275.0, "Narrator", "com", "Different abilities. Different languages. Different challenges."),
    ("s09_vo_02", 277.0, 287.5, "Narrator", "com", "Yet every person shares one simple desire. To express. To connect. To be understood."),

    ("s10_vo_01", 291.5, 302.5, "Narrator", "com", "We believe communication should never depend on what you can see, hear, speak, or understand. Because everyone deserves a voice. Everyone deserves to be understood."),
    ("s10_vo_02", 303.5, 309.0, "Narrator", "com", "Transify 2.0. Because being understood should never be out of reach."),
]

def fmt_srt_time(sec: float) -> str:
    ms = int(round(sec * 1000))
    h = ms // 3600000
    m = (ms % 3600000) // 60000
    s = (ms % 60000) // 1000
    rem = ms % 1000
    return f"{h:02d}:{m:02d}:{s:02d},{rem:03d}"

subtitles = []
srt_lines = []

for idx, (lid, start_s, end_s, speaker, tld, text) in enumerate(LINES, 1):
    mp3_path = os.path.join(AUDIO_DIR, f"{lid}.mp3")
    if not os.path.exists(mp3_path):
        tts = gTTS(text=text, lang="en", tld=tld, slow=False)
        tts.save(mp3_path)
    subtitles.append({
        "id": lid,
        "startFrame": int(round(start_s * 30)),
        "endFrame": int(round(end_s * 30)),
        "speaker": speaker,
        "text": text,
        "audio": f"audio/{lid}.mp3",
    })
    prefix = "" if speaker == "Narrator" else f"[{speaker}] "
    srt_lines.append(f"{idx}\n{fmt_srt_time(start_s)} --> {fmt_srt_time(end_s)}\n{prefix}{text}\n")

with open(os.path.join(SUB_DIR, "subtitles.json"), "w", encoding="utf-8") as f:
    json.dump(subtitles, f, indent=2)

with open(os.path.join(OUT_DIR, "FINAL_SUBTITLES.srt"), "w", encoding="utf-8") as f:
    f.write("\n".join(srt_lines))

# Generate warm 310s ambient cinematic underscore WAV (44.1 kHz, stereo, 16-bit)
score_path = os.path.join(MUSIC_DIR, "beyond_words_score.wav")
sr = 44100
dur = 310
n = sr * dur
t = np.linspace(0, dur, n, endpoint=False, dtype=np.float32)

# Gentle chord progression (C maj7 -> G6 -> Am7 -> Fmaj7, 8s per chord)
chords = [
    [261.63, 329.63, 392.00, 493.88],  # Cmaj7
    [196.00, 293.66, 392.00, 493.88],  # G6
    [220.00, 261.63, 329.63, 392.00],  # Am7
    [174.61, 261.63, 349.23, 440.00],  # Fmaj7
]

left = np.zeros(n, dtype=np.float32)
right = np.zeros(n, dtype=np.float32)

chord_len = 8 * sr
for i in range(0, dur, 8):
    c_idx = (i // 8) % len(chords)
    freqs = chords[c_idx]
    s_i = i * sr
    e_i = min(n, (i + 8) * sr)
    seg_t = t[s_i:e_i] - i
    # Smooth bell envelope per chord
    env = np.sin(np.pi * seg_t / 8.0) ** 0.7
    pad = np.zeros_like(seg_t)
    for k, f in enumerate(freqs):
        pad += 0.22 * np.sin(2.0 * np.pi * f * seg_t)
        pad += 0.06 * np.sin(2.0 * np.pi * (f * 0.5) * seg_t)
    # Gentle crescendo in final act (265s - 310s)
    act_boost = 1.0 + 0.35 * np.clip((t[s_i:e_i] - 265.0) / 45.0, 0.0, 1.0)
    left[s_i:e_i] = pad * env * act_boost * 0.14
    right[s_i:e_i] = pad * env * act_boost * 0.14

# Overall fade in (2s) and fade out (4s)
left[:2*sr] *= np.linspace(0, 1, 2*sr, dtype=np.float32)
right[:2*sr] *= np.linspace(0, 1, 2*sr, dtype=np.float32)
left[-4*sr:] *= np.linspace(1, 0, 4*sr, dtype=np.float32)
right[-4*sr:] *= np.linspace(1, 0, 4*sr, dtype=np.float32)

stereo = np.stack([left, right], axis=1)
pcm = np.clip(stereo * 32767.0, -32767, 32767).astype(np.int16)
with wave.open(score_path, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(sr)
    wf.writeframes(pcm.tobytes())

# Generate gentle UI interaction chime WAV
chime_path = os.path.join(AUDIO_DIR, "ui_chime.wav")
ct = np.linspace(0, 0.35, int(sr * 0.35), endpoint=False, dtype=np.float32)
c_env = np.exp(-ct * 10.0)
c_wave = (0.5 * np.sin(2 * np.pi * 880.0 * ct) + 0.35 * np.sin(2 * np.pi * 1318.5 * ct)) * c_env * 0.35
c_pcm = np.clip(c_wave * 32767.0, -32767, 32767).astype(np.int16)
with wave.open(chime_path, "wb") as wf:
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(sr)
    wf.writeframes(c_pcm.tobytes())

print(f"Generated {len(subtitles)} voice tracks, SRT, chime, and 310s underscore.")
