# Reels

Every reel has a voice-over. The old silent 10–20 s text reels were too fast to read and too shallow, so people skipped them.

## Length (one idea per reel; the idea sets it; never pad)

Owner decision 2026-12-06 (from the first YouTube/Instagram numbers: the 1:08 Quacks Short kept only 24.6% of viewers, 75.4% swiped away in the opening; a new account has no follower base, so long calm reels get tested on almost nobody). **One idea per reel, hook payoff within 2 s, no slow beats.** Depth goes to the how-to reel, the carousel and the site page, not into a longer reel.

The word count sets the pace. Planning speed is now about **2.9 words a second** of speech (voice speed 1.05-1.1, pauses 0.4 s or less); measure the first take and adjust.

| Type | Length | Spoken words (hard cap; includes the context line) |
|---|---|---|
| Trivia / history | 25–40 s | 60–100 |
| Strategy / rule fix | 35–50 s | 90–130 |
| How-to (complete in itself) | 45–75 s | 120–190 |
| Expansion verdict (only if asked) | 35–60 s | 90–140 |
| Launch promo | 25–45 s | 55–100 |

Estimated length = words ÷ 2.9 + 0.4 s per beat pause + tail. A strategy idea that needs more than 130 words is two ideas: pick one, put the other in the carousel or next week's reel.

## Pace and pauses (viewers need time to see each move)

- **Speed 1.05-1.1** (profile; owner decision 2026-12-06: calm voice and 1.0 s gaps let strangers scroll away). Don't go above 1.15; names get garbled.
- **Beat pauses 0.4 s or less:** in `script.txt`, a blank line between blocks becomes a silence of the gap (`voice.sh` gap argument, pass `0.4`). Use one after the hook, after each numbered step and before the payoff. Gemini's `<long pause>` is model-chosen and often too long: for Gemini keep blank lines to the three that matter, and check the printed pause list.
- **Hold rule (relaxed):** every animated move holds on screen about 0.5 s after George names it before the next one starts, so the eye can land. Something visual still changes every 1.5–2 s.
- A move that only lands during speech, with no hold at all, counts as a failed check.

## Retention rules

- **Hook in 2 s, claim first (owner decision 2026-12-06):** George's first words are a bold claim or a mistake the viewer recognises, spoken while the same line is on screen and the first frame is already moving. Not a game introduction, not "today", not a question the viewer must be an owner to care about. The game's name and what it is come only after the first payoff (see the context line below); until then the on-screen game kicker does that job silently.
- **Hook formats that work cold:** "You've been playing X wrong", "This one mistake loses you X", "Nobody tells you this about X", a number + stake ("5 of 36 rolls pay a 6"), a challenge ("Spot the losing move"). Pick from the 8-hook sheet (`hooks.md`).
- **Share trigger (required):** each reel is built so someone would send it to a specific person: a rule people argue about, a "who's right?" moment, a mistake their friend makes. Write that sentence in the beat table as "Sent to / because".
- **Stranger-proof hook (no game jargon in the first 2 s):** someone who has never heard of the game must understand the hook. Use plain words for what's at stake (points, a lost game, money, a surprise). Any game term in the first 2 s (a piece, a rule name, a card type) must be visible in the picture at the same moment, e.g. "Nine lake squares. Zero points." over a board where the 9 lake squares and the 0 are plain to see. Banned in the first 2 s: unexplained piece names, edition or scenario numbers, insider questions ("6 white in Quacks: 25% or 40%?", "Rolled a 7. Do dev cards count?"). Frame 0 is already moving: something lands, stamps or slides in by 0.3 s. **Game kicker from frame 0:** a small on-screen line naming the game and its kind ("Kingdomino · family board game", ≤5 words, ≥26 px, quiet tier, in the title-safe box), so even the first 2 s tell a stranger what this is about. On screen only; not spoken. (Owner decision 2026-11-28: the 11-16 and 11-21 reels had insider hooks on static frames, and their 3-second hold was close to zero.)
- **Promise within 3 s:** "By the end you'll know…". Then keep it. A hook the reel doesn't pay off causes a drop-off cliff.
- **Context line (required for every reel type):** placed right after the first payoff beat (about 5–10 s in), never before the hook. One or two sentences (12–20 words, its own pause block) that tell someone who has never played what the game is. **Its first sentence always names the game and says what kind of game it is: "<Game> is a <kind of> board game."** ("Kingdomino is a family board game.") Describing how it plays without first saying what it is fails the rule. Show it on screen as George says it. After that first sentence, what it covers depends on the type:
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

## Beat structures (one idea each; the times below are the plan, tighten if it runs long)

**Trivia, about 32 s (about 80 words)**

| Time | Beat |
|---|---|
| 0–2 | Hook: the surprising claim, on screen and spoken |
| 2–6 | One-line promise / open loop |
| 6–11 | Context line: what the game is and who plays it |
| 11–25 | The story in 2–3 beats, a new visual every 1.5–2 s |
| 25–30 | Payoff: the answer the hook promised |
| 30–32 | CTA (send) + loop back to the hook |

**Strategy, about 42 s (about 110 words)**

| Time | Beat |
|---|---|
| 0–2 | Hook: the mistake or claim, shown on the board |
| 2–6 | What it costs you (the stake) |
| 6–11 | Context line: what the game is, shown on the board |
| 11–32 | The fix as one worked example, 2–3 moves, a visual change every 1.5–2 s |
| 32–38 | Payoff: the result in numbers |
| 38–42 | Recap line + CTA (save / send) + loop back |

**How-to, about 60 s (about 155 words). Complete in itself (owner decision 2026-12-06):** a viewer who watches only this reel can do the thing without opening anything else. Fixed shape, no teaser ending.

| Time | Beat |
|---|---|
| 0–3 | Promise as hook: "Set up CATAN in 60 seconds" / "Win your first Ticket to Ride" |
| 3–8 | Context line: what the game is |
| 8–48 | Numbered steps (3–6), each with its own visual and an on-screen "Step N", one action per step |
| 48–54 | The one common mistake, shown |
| 54–60 | One-line recap of the steps + CTA (save) |

The title carries a search phrase ("How to play/set up/win X"). If a game can't fit in 75 s, split it into two complete reels ("Setup", "Your first turn"), never one rushed reel.

## Animation standard (owner decision 2026-12-06)

- **First 3 s get full motion design:** the focal object punches in (scale/overshoot) by 0.3 s, hook words snap on the beat, a red/yellow arrow or circle draws on the problem, and a hard cut or camera push lands at about 1.5 s.
- After 3 s, use a simpler template: one clear move per beat, captions synced, a change every 1.5–2 s.
- Cuts and big moves land on the music beat; get beat times with `librosa` (see Audio).
- Never trade a legible hook for motion: the muted test still passes.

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
2. **Beat table:** `time · spoken line (the exact words George says) · on-screen text · what moves`. The context line is its own row after the first payoff. Add one line "Sent to / because" (the share trigger).
3. **Beginner check:** one line naming every game term the reel uses and where it's defined (context line or picture).
4. **CTA**, plus word count and estimated length (words ÷ 2.5 + pauses + tail), with the blank-line pauses marked.

Build only after the owner says "ok".

## Build order (one subagent per reel)

The voice comes first because its word timings drive every caption and animation.

1. **Voice:** write the approved spoken lines to `reels/<slug>/script.txt`. The main session asks the owner which engine to use (every time; see SKILL.md "Tools in this folder") and gives the answer to the reel subagent. Then run one of:
   - **Ming · UK_George:** `sh .agents/skills/social-studio/voice.sh reels/<slug>/script.txt reels/<slug>/tts` → `tts/voice.wav` (voice, model and speed 1.05 come from the profile; speed via `atempo`, pitch kept; blank lines become beat pauses of the gap argument, pass 0.4).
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

- Voice at full level. Music from `sites/board-game-expansion-buyers-guide/social/style-kit/audio/<mood>/` (the YouTube Audio Library moods: angry, bright, chill, dark, dramatic, funky, happy, love, sad, uplifting) at about 0.14 under the voice.
- **Beat analysis (librosa):** `python .agents/skills/social-studio/beats.py <track> [start_s] [length_s]` prints the tempo, beat times and onset peaks so the hook's hard cuts, punch-ins and the payoff can land on the beat. Install librosa in the TTS venv (`~/.local/share/social-studio-tts/venv/bin/pip install librosa`). Pick a start point where the first beat sits at or just after 0 s.
- **Beat sync (optional):** `python .agents/skills/social-studio/beats.py <track> <start_s> <length_s> --snap 0,3.1,5.4,8 --end <voice_end_s> [--json beats.json]` prints tempo, beats and the cut times snapped to the nearest beat within ±0.25 s. A cut never moves if that would leave a scene under 1 s (the hold rule) or put it past the voice-over end. Without librosa it falls back to a rougher ffmpeg-only estimate. In a reel's `build.py`, keep the cuts in a list and replace it with the snapped list (`from beats import snap` with `sys.path` set to the skill folder, then `CUTS = snap(CUTS, beats, VOICE)`), or paste the printed values. Only re-time scene starts; keep the words synced to `words.json`.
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
- Every animated move holds about 0.5 s after George names it; spoken words within the type's cap; the first 3 s follow the animation standard.
- Hook passes the stranger test (no unexplained game jargon in the first 2 s; frame 0 moving by 0.3 s) and is claim-first. Context line present after the first payoff; a viewer who has never played can follow the rest. A how-to is complete in itself.

## Cover

- Stands alone in the grid at about 130 px wide: one bold hook of 8 words or fewer (at least 100 px type at full size), high contrast, one picture.
- Keep it inside the centre 3:4 crop (1080×1440) the profile grid shows.
- Use the hook frame or a designed cover.
- Always a designed cover (not just a paused frame), per the thumbnail rules in `design-playbook.md` (rules 9-12: 4-word hook, one loud object, colour clash, pick of 3).
- Make it 1080×1920 with key text in the centre 3:4 crop; the same file is the YouTube Shorts and Pinterest cover.

## Results (per reel, in `results.md`)

Add per reel: 3-second hold (Instagram) or % stayed to watch (YouTube Shorts "Stayed to watch"), average watch time, % viewed, **shares per 1,000 views**, **non-follower share**, top countries (YouTube geography), and the **hook mechanism and format used**. A low hold points at the hook; low shares at a missing share trigger. After each batch, write one line: which hook type held viewers best, and carry it into the next hook sheet and `trends/swipe-file.md`.
