# Reels

Every reel has a voice-over. The old silent 10–20 s text reels were too fast to read and too shallow, so people skipped them.

## Length (the idea sets it; never pad, never over 90 s)

George speaks about 2.8 words a second.

| Type | Length | Spoken words |
|---|---|---|
| Trivia / history | 40–60 s | 110–165 |
| Strategy / rule fix | 50–90 s | 140–250 |
| Expansion verdict | 40–70 s | 110–195 |
| Launch promo | 25–45 s | 70–125 |

A strategy idea that needs more than 90 s becomes a carousel or a two-part reel.

## Retention rules

- **Hook in 1.5 s on three channels:** the first frame, the on-screen text and George's first words all say it. No intro, logo or greeting. Frame 0 is already the hook.
- **Promise within 3 s:** "By the end you'll know…". Then keep it. A hook the reel doesn't pay off causes a drop-off cliff.
- **Open a loop early** and close it late ("the last move is the one that wins").
- **Number the steps** so progress shows ("Step 2").
- **A worked example** on an animated board or diagram: one real game situation, move by move. George names each move as it happens on screen.
- **Something changes every 3–5 s.** Re-hook around the middle of anything over 35 s.
- **Payoff** cashes the hook's promise with the exact answer, number or result.
- **One CTA** tied to the value (save, send or comment, from `profile.md`), on screen for at least 3 s. Never "like & follow".
- **Loop:** the last line and frame flow back into frame 1.
- **Sends test:** who would send this to whom, and why? No concrete answer, no reel.
- Cut any line that doesn't hook, teach or set up the payoff.

## Beat structures

**Trivia, 50 s (about 135 words)**

| Time | Beat |
|---|---|
| 0–1.5 | Hook: the surprising fact or question |
| 1.5–4 | Promise + open loop |
| 4–12 | Setup: who, when, where (date and place on screen) |
| 12–34 | The story in 3 numbered beats, a new visual every 3–5 s |
| 34–42 | Payoff: the answer the hook promised |
| 42–47 | CTA (send / comment) |
| 47–50 | Loop line back to the hook |

**Strategy, 75 s (about 200 words)**

| Time | Beat |
|---|---|
| 0–1.5 | Hook: the mistake or the claim, shown on the board |
| 1.5–4 | Promise ("By the end you'll know when to…") |
| 4–12 | The usual play, and what it costs |
| 12–20 | The rule or idea in one sentence |
| 20–55 | Worked example: steps 1–3 move by move; re-hook near 38 s |
| 55–64 | Payoff: the result in numbers (points, odds, turns) |
| 64–70 | One-line recap the viewer can use tonight |
| 70–75 | CTA (save) + loop back |

## Writing the voice script

- Write spoken English. Short sentences, one idea each.
- Pauses come from sentence breaks. Use a full stop where George should breathe.
- Write numbers and years as spoken: "nineteen oh four", "five in thirty-six", "two to one".
- Spell odd names the way they sound, then check them in the transcript or by listening.
- Inline tags (`[Laughter]`, `[Surprise-oh]`, `[Sigh]`) at most once per reel.
- Run `writing-rules.md` on the final script, then read it aloud.

## Script approval (always, before any build)

All reel scripts in one message. Per reel:

1. **Hook:** the chosen one, then the 4 alternates on one line.
2. **Beat table:** `time · spoken line (the exact words George says) · on-screen text · what moves`.
3. **CTA**, plus word count and estimated length (words ÷ 2.8).

Build only after the owner says "ok".

## Build order (one Opus subagent per reel)

The voice comes first because its word timings drive every caption and animation.

1. **Voice:** write the approved spoken lines to `reels/<slug>/script.txt`, then `sh .agents/skills/social-studio-insta/voice.sh reels/<slug>/script.txt reels/<slug>/tts [speed]` → `tts/voice.wav` (voice and model come from the profile; speed via `atempo`, pitch kept). Listen to the names; regenerate any line George says wrong.
2. **Transcribe** for word timings (`hyperframes-recipe.md`). Fix any word the transcript got wrong; if George said it wrong, regenerate the line.
3. **Build** the HyperFrames project: kit fonts and colours, the board or diagram, word-synced captions.
4. **Check** (below).
5. **Render** `<slug>.mp4`.
6. **Mix:** `sh .agents/skills/social-studio-insta/add-audio.sh <slug>.mp4 assets/voice.wav <music> [music_start_s]`. It replaces the render's audio with voice (from t = 0, so start the voice at 0 in the composition) plus music at 0.14, normalised. Measure the track's loudness per second first (`ffmpeg … astats`) to skip a quiet intro or land a drop on the payoff.
7. **Cover:** `<slug>-cover.png`.
8. **Add to `preview.html`** with the cover.

## On screen

- Captions come from the voice transcript, 2–5 words per group, one group at a time, matched word for word.
- Diagram labels are 2–4 words and appear when George names the part.
- Key text stays inside the 80% title-safe box and above the bottom ~35%: on 1080×1920, everything below y = 1248 px sits under Instagram's UI. Caption groups end just above that line.
- Muted test: with sound off, the captions and labels still tell the whole story.

## Audio

- Voice at full level. Music from `sites/board-game-expansion-buyers-guide/social/style-kit/audio/<mood>/` (chill, playful, quirky, suspenseful, uplifting) at about 0.14 under the voice.
- Final mix about −16 to −14 LUFS, true peak at or below −1 dBTP.
- Log every track in `style-kit/audio/used.md`. No track reused within 3 batches. No seasonal track out of season.

## Checks (all must pass before handing over)

- `check --json` clean: every error fixed, every warning weighed.
- Snapshots viewed: the hook frame, each step of the worked example, the payoff and the CTA.
- `ffprobe` duration equals voice length + tail (the tail written in `beats.md`).
- `ffprobe` shows an audio stream after the mix.
- Captions match the spoken words, in order, with no stale group left on screen.
- Nothing important in the bottom 35%.

## Cover

- Stands alone in the grid at about 130 px wide: one bold hook of 8 words or fewer (at least 100 px type at full size), high contrast, one picture.
- Keep it inside the centre 3:4 crop (1080×1440) the profile grid shows.
- Use the hook frame or a designed cover.

## Results (per reel, in `results.md`)

3-second hold rate, average watch time, % watched. A low hold rate points at the hook.
