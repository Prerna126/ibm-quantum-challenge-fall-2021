# Animated short pipeline

Vertical (720×1280) 3D comedy shorts: three.js scenes rendered frame-by-frame in headless Chromium,
Kokoro TTS voiceover, HTML phone/caption overlays, synthesized music + SFX, ffmpeg encode.

## Setup
```
npm install three@0.170.0 playwright
pip install kokoro-onnx soundfile numpy
# Kokoro model files (put in ../tts/ or edit the path in tts2.py):
#   https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
#   https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
```

## Make an episode
1. Write `ep/epN.lines.json` — narration lines (`text`, optional `say`, `voice`, `speed`, `gap`).
2. `python3 tts2.py epN` → `ep/epN.voice.wav` + `ep/epN.timeline.json`.
3. Write `ep/epN.js` — one shot per line (see `ep/ep4.js`…`ep/ep7.js`), using helpers in `ep/common.js`
   (expressions: `X('evil')`, `X('scream')`, `X('cry')`, `X('dead')`, …).
4. `python3 -m http.server 8765` in this folder, then
   `EP=epN node render.js stills 1.5 4.2` to preview, `EP=epN node render.js frames 0 9999` to render (into `framesepN/`).
5. `python3 mix2.py epN` → `ep/epN.mix.wav`, then
   `ffmpeg -framerate 30 -i framesepN/f_%05d.jpg -i ep/epN.mix.wav -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -shortest out.mp4`

Episode 1 uses the older standalone `index.html` + `tts.py` + `mix.py`.
