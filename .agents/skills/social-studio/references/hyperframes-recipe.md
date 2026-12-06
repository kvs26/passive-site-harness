# HyperFrames recipe

Pinned `npx hyperframes@0.9.52`; no upgrade without the owner's approval (pass on any `_meta.updateNotice` once). Run `npx hyperframes@0.9.52 telemetry disable` once. Skip the skills' usage beacon (`events`) and the `feedback` step.

## Files

`sites/board-game-expansion-buyers-guide/social/batches/<id>/reels/<slug>/` is the project folder. It holds `beats.md` (the approved beat table, tail length, music track), `assets/voice.wav`, `assets/transcript.json`, `<slug>.mp4` and `<slug>-cover.png`.

**`init <slug>` must create the folder itself: never `mkdir` the reel folder first** (init refuses a non-empty folder; this cost a workaround on 2026-12-06). Put `script.txt`/tts elsewhere (batch `tts/`) until after init.

**Opening check before render (owner wanted it flashier, 2026-12-06):** snapshot at 0.3, 0.8, 1.5, 2.5 s. Frame at 0.3 s must already show motion in progress (punch-in scale 1.15+, a shake or flash, hook words slamming on), and something must hard-cut or push at about 1.5 s. A calm fade-in or static opening fails; redo it.

## Commands (run from the batch's `reels/` folder, then inside `<slug>/`)

```sh
npx hyperframes@0.9.52 init <slug> --skip-skills --resolution portrait \
  --audio <tts-dir>/voice.wav --model small.en   # 1080x1920, copies + transcribes the voice
cd <slug>
npx hyperframes@0.9.52 transcribe assets/voice.wav --model small.en --json  # after a new voice
npx hyperframes@0.9.52 lint
npx hyperframes@0.9.52 check --json
npx hyperframes@0.9.52 snapshot --at <hook>,<step1>,<step2>,<payoff>,<cta>
npx hyperframes@0.9.52 snapshot --review
npx hyperframes@0.9.52 render --quality delivery --fps 30 -o <slug>.mp4
ffprobe -v error -show_entries format=duration:stream=codec_type -of csv=p=0 <slug>.mp4
ffmpeg -ss <hook_s> -i <slug>.mp4 -frames:v 1 <slug>-cover.png
```

- `init` has no fps flag; 30 fps is the default (root `data-fps`, else 30), so pass `--fps 30` on render.
- The docs don't name the file `init --audio` writes. Check `assets/`, rename it to `voice.wav` if needed, and confirm with `timeline --json` that the voice is an `<audio>` with an `id`, starting at 0.
- Root `data-duration` = voice length (`ffprobe`) + tail.
- Read the transcript before using it: drop non-word tokens, inline-tag noise and words inside the final silence.
- The approved script is the go-ahead to render. Then mix (`reels.md`).

Fallback if HyperFrames fails: the same HTML with a paused GSAP timeline, seeked per frame by Playwright and piped to ffmpeg.

## Read these before building

Paths under `.agents/skills/`. Read in full, every reel:

- `hyperframes/SKILL.md`, `hyperframes-cli/SKILL.md`
- `hyperframes/references/captions.md`, `sound.md`, `types/vertical.md`, `types/explainer.md`

Read only when the reel needs it:

| Need | File |
|---|---|
| 3D board or pieces | `hyperframes/references/types/3d.md` |
| GSAP gotchas, Lottie, canvas, Three.js loading | `hyperframes/references/runtimes.md` |
| Transitions, eases, holds, punch-ins | `hyperframes/references/motion.md` |
| Scene files, attributes, fonts, media, lint errors | `hyperframes/references/format.md` |
| Odds, counts, charts | `hyperframes/references/types/data.md` |
| Launch promo | `hyperframes/references/types/launch.md` |
| Kinetic type, voice pacing | `hyperframes/references/film.md` |
| A new look as numbers | `hyperframes/references/spec.md` |
| Review pass | `hyperframes/references/review.md` |
| Registry blocks (transitions, caption styles, charts, 3D) | `hyperframes-registry/SKILL.md` |

Any command that fails: read its full reference in `hyperframes-cli/references/` (the table in `hyperframes-cli/SKILL.md` names it) before retrying.
