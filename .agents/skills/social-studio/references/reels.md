# Reels

Every reel has a voice-over. The old silent 10–20 s text reels were too fast to read and too shallow, so people skipped them.

## Length (the idea sets it; never pad, never over 100 s)

The word count sets the pace; the length is words plus pauses. George at speed 0.95 speaks about **2.5 words a second** of speech (measured in test-reel-02: 194 words in 86.3 s including nine 1.0 s pauses). At 1.0 with no pauses (219 words in 85.6 s) the reel felt rushed, so budgets include the pauses and the context line.

| Type | Length | Spoken words (max is a hard cap; includes the context line) |
|---|---|---|
| Trivia / history | 45–70 s | 90–140 |
| Strategy / rule fix | 60–100 s | 115–210 |
| Expansion verdict | 45–80 s | 90–165 |
| Launch promo | 25–45 s | 55–100 |

Estimated length = words ÷ 2.5 + 1 s per beat pause + tail. The extra seconds over the old caps go to pauses, holds and the context line, never to more strategy talk. A strategy idea that needs more than 210 words becomes a carousel or a two-part reel.

## Pace and pauses (viewers need time to see each move)

- **Speed 0.95** (profile). Don't go below 0.9; TTS starts to drag.
- **Beat pauses:** in `script.txt`, a blank line between blocks becomes a silence of exactly the gap (default 1.0 s, `voice.sh` gap argument; Ming's own edge silence is trimmed). Put one after the promise, after the rule, after each numbered step and before the payoff. Lines inside a block keep George's natural sentence breaks.
- **Hold rule:** every animated move gets at least 1 s on screen after George names it, before the next move starts. If a move needs more, add a pause; never speed it up.
- A move that only lands during speech, with no hold, counts as a failed check.

## Retention rules

- **Hook in 1.5 s on three channels:** the first frame, the on-screen text and George's first words all say it. No intro, logo or greeting. Frame 0 is already the hook.
- **Stranger-proof hook (no game jargon in the first 2 s):** someone who has never heard of the game must understand the hook. Use plain words for what's at stake (points, a lost game, money, a surprise). Any game term in the first 2 s (a piece, a rule name, a card type) must be visible in the picture at the same moment, e.g. "Nine lake squares. Zero points." over a board where the 9 lake squares and the 0 are plain to see. Banned in the first 2 s: unexplained piece names, edition or scenario numbers, insider questions ("6 white in Quacks: 25% or 40%?", "Rolled a 7. Do dev cards count?"). Frame 0 is already moving: something lands, stamps or slides in by 0.3 s. **Game kicker from frame 0:** a small on-screen line naming the game and its kind ("Kingdomino · family board game", ≤5 words, ≥26 px, quiet tier, in the title-safe box), so even the first 2 s tell a stranger what this is about. On screen only; not spoken. (Owner decision 2026-11-28: the 11-16 and 11-21 reels had insider hooks on static frames, and their 3-second hold was close to zero.)
- **Promise within 3 s:** "By the end you'll know…". Then keep it. A hook the reel doesn't pay off causes a drop-off cliff.
- **Context line (required opening for every reel type):** right after the promise, one or two sentences (15–25 words, its own pause block) that tell someone who has never played what the game is. **Its first sentence always names the game and says what kind of game it is: "<Game> is a <kind of> board game."** ("Kingdomino is a family board game.") Describing how it plays without first saying what it is fails the rule. Show it on screen as George says it. After that first sentence, what it covers depends on the type:
  - Strategy and expansion: then how it plays: what you build or race for, and the one or two pieces the rest of the reel names (tiles, crowns, cards).
  - Trivia / history: what the game is and who plays it ("Quacks is a push-your-luck game where you pull ingredients from a bag").
  - Launch promo: what the game is, then what the guide covers. Every term used later (territory, line, engine, track) is either defined here or obvious from the picture. Test: a viewer who has never seen the game can follow the worked example. Most reach comes from strangers who don't own the game; without this line they enjoy the feel but learn nothing. (Owner decision 2026-11-28, from the Kingdomino test reel.)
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

**Trivia, 58 s (about 120 words)**

| Time | Beat |
|---|---|
| 0–1.5 | Hook: the surprising fact or question |
| 1.5–5 | Promise + open loop · pause |
| 5–11 | Context line: what the game is and who plays it · pause |
| 11–17 | Setup: who, when, where (date and place on screen) |
| 17–41 | The story in 3 numbered beats, a new visual every 3–5 s · pause after each |
| 41–49 | Payoff: the answer the hook promised |
| 49–54 | CTA (send / comment) |
| 54–58 | Loop line back to the hook |

**Strategy, 92 s (about 195 words)**

| Time | Beat |
|---|---|
| 0–1.5 | Hook: the mistake or the claim, shown on the board |
| 1.5–5 | Promise ("By the end you'll know when to…") · pause |
| 5–13 | Context line: what the game is and what you do, shown on the board · pause |
| 13–21 | The usual play, and what it costs |
| 21–29 | The rule or idea in one sentence · pause |
| 29–68 | Worked example: steps 1–3 move by move, pause after each; re-hook near 48 s |
| 68–78 | Payoff: the result in numbers (points, odds, turns) |
| 78–85 | One-line recap the viewer can use tonight |
| 85–92 | CTA (save) + loop back |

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
2. **Beat table:** `time · spoken line (the exact words George says) · on-screen text · what moves`. The context line is its own row right after the promise.
3. **Beginner check:** one line naming every game term the reel uses and where it's defined (context line or picture).
4. **CTA**, plus word count and estimated length (words ÷ 2.5 + pauses + tail), with the blank-line pauses marked.

Build only after the owner says "ok".

## Build order (one Opus subagent per reel)

The voice comes first because its word timings drive every caption and animation.

1. **Voice:** write the approved spoken lines to `reels/<slug>/script.txt`. The main session asks the owner which engine to use (every time; see SKILL.md "Tools in this folder") and gives the answer to the reel subagent. Then run one of:
   - **Ming · UK_George:** `sh .agents/skills/social-studio/voice.sh reels/<slug>/script.txt reels/<slug>/tts` → `tts/voice.wav` (voice, model and speed 0.95 come from the profile; speed via `atempo`, pitch kept; blank lines become exact 1.0 s beat pauses).
   - **Gemini · Charon:** `sh .agents/skills/social-studio/voice-gemini.sh reels/<slug>/script.txt reels/<slug>/tts` → `tts/voice.wav` (one call for the whole script; blank lines become `<long pause>` whose length the model picks, so read the printed pause list and rely on the transcript's word timings, not on a fixed 1.0 s; speed default 1.0). A regenerated Gemini script sounds like a new take: redo the whole script, never splice one new line into an old take.

   Listen to the names and the very end of the clip; regenerate any line the voice says wrong.
2. **Transcribe** for word timings (`hyperframes-recipe.md`). Fix any word the transcript got wrong; if George said it wrong, regenerate the line.
3. **Build** the HyperFrames project: kit fonts and colours, the board or diagram, word-synced captions.
4. **Check** (below).
5. **Render** `<slug>.mp4`.
6. **Mix:** `sh .agents/skills/social-studio/add-audio.sh <slug>.mp4 assets/voice.wav <music> [music_start_s]`. It replaces the render's audio with voice (from t = 0, so start the voice at 0 in the composition) plus music at 0.14, normalised. Measure the track's loudness per second first (`ffmpeg … astats`) to skip a quiet intro or land a drop on the payoff.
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
- Hook passes the stranger test (no unexplained game jargon in the first 2 s; frame 0 moving by 0.3 s). Context line present right after the promise; a viewer who has never played can follow the rest.

## Cover

- Stands alone in the grid at about 130 px wide: one bold hook of 8 words or fewer (at least 100 px type at full size), high contrast, one picture.
- Keep it inside the centre 3:4 crop (1080×1440) the profile grid shows.
- Use the hook frame or a designed cover.
- Always a designed cover (not just a paused frame), per the thumbnail rules in `design-playbook.md` (rules 9-12: 4-word hook, one loud object, colour clash, pick of 3).
- Make it 1080×1920 with key text in the centre 3:4 crop; the same file is the YouTube Shorts and Pinterest cover.

## Results (per reel, in `results.md`)

3-second hold rate, average watch time, % watched. A low hold rate points at the hook.
