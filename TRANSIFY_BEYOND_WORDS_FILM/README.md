# TRANSIFY 2.0 — BEYOND WORDS

> *One App. Many Voices. No Barriers.*

A ~5-minute (1920x1080, 30 FPS) cinematic 2.5D stylized animated short film produced in **Remotion** with generated character turnarounds/scenes, real Transify software demonstrations, synthesized English voiceover and character dialogue, original procedural ambient underscore & SFX, and synchronized English subtitles (`.srt`).

## Project Structure
- `src/Root.tsx` & `src/Video.tsx` — Remotion composition (`BeyondWordsFilm`, 1920x1080, 30 FPS)
- `src/scenes/` — Modular Scene 01–10 animated components
- `src/components/` — Reusable cinematic phone frame, subtitles, transitions, and lighting layers
- `public/characters/` — Character reference sheets (Alex, Maya, Daniel)
- `public/backgrounds/` — Stylized 3D scene illustrations (Scenes 01–10)
- `public/software_recordings/` — Real captured UI screens from Transify
- `public/audio/` & `public/music/` — Narrator voiceover, character dialogue, ambient SFX, and underscore
- `documentation/` — Storyboard, character design, voiceover script, dialogue script, editing notes
- `output/` — `FINAL_VIDEO.mp4`, `FINAL_SUBTITLES.srt`, `THUMBNAIL.png`

## Render Commands
```bash
npm run preview   # Low-res 960x540 QA preview
npm run build     # Final 1920x1080 30 FPS MP4 render
```
