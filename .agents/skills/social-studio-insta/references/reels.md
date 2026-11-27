# Reels

Every reel has a voice-over. The old silent 10–20 s text reels were too fast to read and too shallow, so people skipped them.

## Length (the idea sets it; never pad, never over 100 s)

The word count sets the pace; the length is words plus pauses. George at speed 0.95 speaks about **2.4 words a second** (measured: 219 words took 85.6 s at 1.0 in test-reel-02, 2026-11-27; that reel felt rushed, so budgets were cut and the extra time went to pauses).

| Type | Length | Spoken words (max is a hard cap) |
|---|---|---|
| Trivia / history | 45–70 s | 90–135 |
| Strategy / rule fix | 60–100 s | 115–190 |
| Expansion verdict | 45–80 s | 90–155 |
| Launch promo | 25–45 s | 55–100 |

Estimated length = words ÷ 2.4 + 1 s per beat pause + tail. The extra seconds over the old caps go to pauses and holds, never to more words. A strategy idea that needs more than 190 words becomes a carousel or a two-part reel.

## Pace and pauses (viewers need time to see each move)

- **Speed 0.95** (profile). Don't go below 0.9; TTS starts to drag.
- **Beat pauses:** in `script.txt`, a blank line between blocks becomes a silence of exactly the gap (default 1.0 s, `voice.sh` gap argument; Ming's own edge silence is trimmed). Put one after the promise, after the rule, after each numbered step and before the payoff. Lines inside a block keep George's natural sentence breaks.
- **Hold rule:** every animated move gets at least 1 s on screen after George names it, before the next move starts. If a move needs more, add a pause; never speed it up.
- A move that only lands during speech, with no hold, counts as a failed check.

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

**Trivia, 55 s (about 110 words)**

| Time | Beat |
|---|---|
| 0–1.5 | Hook: the surprising fact or question |
| 1.5–5 | Promise + open loop · pause |
| 5–14 | Setup: who, when, where (date and place on screen) |
| 14–38 | The story in 3 numbered beats, a new visual every 3–5 s · pause after each |
| 38–46 | Payoff: the answer the hook promised |
| 46–51 | CTA (send / comment) |
| 51–55 | Loop line back to the hook |

**Strategy, 85 s (about 175 words)**

| Time | Beat |
|---|---|
| 0–1.5 | Hook: the mistake or the claim, shown on the board |
| 1.5–5 | Promise ("By the end you'll know when to…") · pause |
| 5–14 | The usual play, and what it costs |
| 14–23 | The rule or idea in one sentence · pause |
| 23–62 | Worked example: steps 1–3 move by move, pause after each; re-hook near 43 s |
| 62–72 | Payoff: the result in numbers (points, odds, turns) |
| 72–79 | One-line recap the viewer can use tonight |
| 79–85 | CTA (save) + loop back |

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
3. **CTA**, plus word count and estimated length (words ÷ 2.4 + pauses + tail), with the blank-line pauses marked.

Build only after the owner says "ok".

## Build order (one Opus subagent per reel)

The voice comes first because its word timings drive every caption and animation.

1. **Voice:** write the approved spoken lines to `reels/<slug>/script.txt`, then `sh .agents/skills/social-studio-insta/voice.sh reels/<slug>/script.txt reels/<slug>/tts` → `tts/voice.wav` (voice, model and speed 0.95 come from the profile; speed via `atempo`, pitch kept; blank lines become beat pauses). Listen to the names; regenerate any line George says wrong.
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
- **Fill the frame.** The safe zone keeps key text out; it never leaves space empty. The usable area is y ≈ 270–1248: centre the focal object (board, diagram, chart) in it, near y ≈ 760, and scale it up to fill it. The world backdrop (Concept card WORLD line) runs to all four edges, including the bottom 35%, with scene art there (landscape, table edge, scattered pieces) but no key text.
- **Background is the game's world,** never a flat colour or a plain field with a border (`design-playbook.md`, thumbnail rules 4a–4b). Keep it quieter than the focal object so captions read.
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
- Nothing important in the bottom 35%, and that zone isn't blank either (world art runs to the edges).
- Focal object centred in the usable area (y ≈ 270–1248), with no empty band above or below it.
- Background is the game's world, never flat.
- Every animated move holds at least 1 s after George names it; spoken words within the type's cap.

## Cover

- Stands alone in the grid at about 130 px wide: one bold hook of 8 words or fewer (at least 100 px type at full size), high contrast, one picture.
- Keep it inside the centre 3:4 crop (1080×1440) the profile grid shows.
- Use the hook frame or a designed cover.

## Results (per reel, in `results.md`)

3-second hold rate, average watch time, % watched. A low hold rate points at the hook.
