# social-studio renderer

One shared renderer for every site. HTML/CSS (+ optional Three.js) -> exact 1080x1440 Instagram PNGs via Playwright's headless Chromium, plus `preview.html` (grid at phone size, every carousel slide, and the reels found in `reels/<slug>/`). No per-site scripts.

## Run

```sh
cd .agents/skills/social-studio
npm install                                   # once (playwright, three)
npx playwright install chromium-headless-shell # once, if the browser is missing
node render.mjs ../../../sites/<slug>/social/batches/<date>-NN
node render.mjs <batch-dir> --only <post-slug> # re-render one post (preview not rewritten)
```

Exit code is non-zero if any post fails; failures are listed per file and shown in red in `preview.html`.

## Design lint (on by default; `--no-lint` skips it for legacy batches)

Checks each rendered page (cover = the first slide; body = other slides):

- The cover has an element marked `data-hook`; hook <= 8 words; hook font >= 100 px.
- Visible text >= 26 px; put footnotes, prices and legal in `data-fine` elements (ignored by the size and word checks).
- Word budget: <= 18 visible words on a cover, <= 45 on a body slide.
- Sameness (warning, in the report and `preview.html`): more than 2 covers in one dominant-colour bucket.

`preview.html` opens with a grid test at phone size (130 px tiles, carousels and reel covers together) to judge the thumbnail view.

Limits live in the `LIMITS` object in `render.mjs`; change them only deliberately.

## Batch layout

```
sites/<slug>/social/
  style-kit/                       served at /kit/...
  batches/<id>/                    served at /batch/...
    instagram/<slug>/slide-NN.html -> slide-NN.png    1080x1440 (carousel)
    reels/<slug>/<slug>.mp4        + <slug>-cover.png (HyperFrames; shown in the preview)
    images/                        AI / stock / screenshot files
    preview.html                   generated
```

## Slide HTML contract

- Body is exactly 1080x1440; overflow fails the render.
- Reference shared assets by absolute path: `/kit/fonts.css`, `/batch/images/x.png`, `/node_modules/three/build/three.module.js` (use an importmap for `three`).
- Fonts: `@fontsource` packages or Google Fonts CDN. List `window.__info.fonts = [['900 40px Fraunces', document.fonts.check('900 40px Fraunces')]]` to fail on silent fallback fonts.
- Ready-wait: plain slides need nothing (the renderer waits for fonts, image decode, 2 frames). Slides with scripts/WebGL set `window.__ready = false` first and `true` last; on a Three.js failure set `window.__info.error`, and set `window.__info.webgl = 'webgl2'`. Use `preserveDrawingBuffer: true`, one static frame, no animation loop.
- Image slot: `<img data-slot="/batch/images/hero.png" data-fallback="/batch/images/hero-fallback.jpg">`. The owner's file wins if present; otherwise the fallback is used; if neither loads the render fails (never a broken image).

Details and measurements: `.scratch/social-studio-v1/research/03-rendering-stack.md`.

## Other tools in this folder

- `voice.sh <script.txt> <out-dir> [speed]`: reel voice-over (Ming-3.0-tts, voice from the site profile) -> `voice.wav`. Needs the venv at `~/.local/share/social-studio-tts/venv` (`uv venv --python 3.12 <venv> && VIRTUAL_ENV=<venv> uv pip install mlx-audio`).
- `voice-gemini.sh <script.txt> <out-dir> [speed]`: the same voice-over with Gemini 3.8 Flash TTS (voice Charon; `GEMINI_TTS_VOICE` overrides) -> `voice.wav`. One API call for the whole script, blank lines become `<long pause>`, the end-of-audio noise burst is cut, default speed 1.1, the last response is cached in `<out-dir>`. Needs `GEMINI_API_KEY` (env or the repo `.env`); the free tier allows about 10 TTS calls a day. Helper: `gemini_tts.py` (Python standard library, curl for HTTP). The skill asks the owner which engine to use before every reel voice step.
- `add-audio.sh <reel.mp4> <voice.wav|-> <music> [music_start_s] [voice_delay_s]`: replaces the reel's audio with the voice plus a music bed at 0.28 (override `MUSIC_VOL=0.35`), normalised (about -16 LUFS, -1 dBTP), AAC 48 kHz.
- `build-post-this.mjs <batch-dir>`: builds `post-this.md` from `copy/<slug>.md` + `copy/stories.md` (format documented at the top of the script) and lists missing pieces.
