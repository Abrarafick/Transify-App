# Editing & Technical Production Notes

- **Resolution & Frame Rate:** `1920 x 1080` (`16:9` landscape), `30 FPS`, total `9,300` frames (`310` seconds / `5m 10s`).
- **Animation Method:** Remotion 4 (`@remotion/renderer`) 2.5D layered parallax compositing combining stylized 3D character reference sheets (`alex_ref.jpg`, `maya_ref.jpg`, `daniel_ref.jpg`), generated 16:9 stylized 3D environments (`scene_02`–`scene_10`), animated smartphone UI frames embedding actual captured Transify application screens (`public/software_recordings/*.png`), smooth camera dolly/zoom curves (`interpolate`, `spring`), depth-of-field vignettes, and crossfades.
- **Audio Mix:** Synthesized English narrator voiceover + distinct-accented character dialogue tracks (`gTTS` MP3s) mixed over a custom procedural warm ambient piano/pad underscore (`44.1 kHz` stereo WAV) and gentle interface/ambience cues, with voiceover ducking music cleanly.
- **Honest Accuracy Notes:**
  - Scene 02 demonstrates supported ASL/BdSL gestures (`HELP`, `PEACE`, `LIKE`) and manual A–Z fingerspelling without claiming universal fluent sign translation.
  - Scene 05 demonstrates Optical Braille Recognition (`"Hello, Friend!"`) and Text-to-Braille 6-dot tactile matrix.
  - Scene 06 demonstrates English/Bengali STT & TTS without claiming arbitrary cross-language translation.
  - Scene 07 presents Transify Care strictly as clinical decision-support keeping healthcare professionals at the center.
  - Scene 01 & Scene 09 visuals were composed from generated character/scene assets due to image-generator API rate-limit (`HTTP 429`) on the final two image requests.
