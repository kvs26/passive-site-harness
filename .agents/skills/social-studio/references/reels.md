# Reels

Every reel has a voice-over. The old silent 10–20 s text reels were too fast to read and too shallow, so people skipped them.

## Length (one idea per reel; the idea sets it; never pad)

**Owner decision 2026-12-20 (replaces the 40-75 s band below): every Short is 40-60 s and 100-140 spoken words (a how-to up to 150 words); the final mp4 includes the 1.5 s end-card.** **No empty tail (owner decision 2026-12-21):** the picture and voice must fill the reel. After the last spoken word, only the 1.5 s end-card plus at most about 1 s of hold may remain; never several seconds of silent or static ending. Gate before the mix: `ffprobe` the final length and the last word's end time from `transcript.json`; if (length - last word end) is over about 3 s, extend the script (more story, within 140 words) or tighten the visuals, then re-voice. Anything that needs more becomes long-form or two reels. Hook in 2 s unchanged; one re-hook only before a real turn. Reason: retention falls with length (Quacks 68 s = 26% viewed vs UNO 49 s = 57%). The table below is superseded: ignore its 75, 90, 160, 185 and 225 caps.

Older decision (2026-12-08, superseded): every reel is at least 40 s and at most 75 s; a how-to may run to 90 s (final mp4, `ffprobe`). This replaced the 2026-12-07 band of 55-120 s. The idea sets the length inside the band; never pad. Still one idea per reel and a claim-first hook in 2 s. Under 40 s means the idea is thin (and our Instagram data shows under 30 s does worst): add a real second example or merge it with a related idea. Over 75 s (90 s how-to) means two ideas: split.

Background: the 1:08 Quacks Short kept only 24.6% of viewers (2026-12-06); the fix is the opening and the story, not more time. The best-performing board-game Shorts we found run 37-59 s with 94-139 words (`story-craft.md`).

The word count sets the pace. Planning speed is about **2.5 words a second** of speech (voice speed 1.05-1.1, pauses 0.4 s or less); measure the first take and adjust.

| Type | Length | Spoken words (hard cap) |
|---|---|---|
| Trivia / history | 40–65 s | 100–160 |
| Strategy / rule fix | 40–75 s | 100–185 |
| How-to (complete in itself) | 50–90 s | 125–225 |
| Expansion verdict (only if asked) | 40–75 s | 100–185 |
| Launch promo | 40–65 s | 100–160 |

Estimated length = words ÷ 2.5 + 0.4 s per beat pause + tail. Check it before the plan goes to the owner: below 40 s or above the type's top is rewritten, not shipped. A strategy idea that needs more than 185 words is two ideas: pick one, put the other in the carousel or next week's reel.

## Pace and pauses (viewers need time to see each move)

- **Speed 1.05-1.1** (Ming: profile 1.05; Gemini · Charon: default 1.1; owner decisions 2026-12-06 and 12-07: calm voice and 1.0 s gaps let strangers scroll away). Don't go above 1.15; names get garbled.
- **Beat pauses 0.4 s or less:** in `script.txt`, a blank line between blocks becomes a silence of the gap (`voice.sh` gap argument, pass `0.4`). Use one after the hook, after each numbered step and before the payoff. Gemini's `<long pause>` is model-chosen and often too long: for Gemini keep blank lines to the three that matter, and check the printed pause list.
- **Hold rule (relaxed):** every animated move holds on screen about 0.5 s after George names it before the next one starts, so the eye can land. Something visual still changes every 1.5–2 s.
- **Story first:** read `story-craft.md` before writing any script. It sets the spine (claim, stake, turn, payoff, loop line), the story shapes and the script checks.
- A move that only lands during speech, with no hold at all, counts as a failed check.

## Retention rules

- **Hook in 2 s, claim first (owner decision 2026-12-06):** George's first words are a bold claim or a mistake the viewer recognises (or a payoff-first or problem-first hook, see `hooks.md`), spoken while the same line is on screen and the first frame is already moving. Not a game introduction, not "today", not a question the viewer must be an owner to care about. The game's name and what it is come only after the first payoff (see the context line below); until then the on-screen game kicker does that job silently.
- **Hook formats that work cold:** a surprising specific claim ("When you land on a property, buy it"), a question the viewer answers wrongly in their head, "You've been playing X wrong" followed at once by the exact mistake and its cost, a number + stake ("5 of 36 rolls pay a 6"), a challenge ("Spot the losing move"), or a payoff-first or problem-first picture whose text names it. Pick from the 8-hook sheet (`hooks.md`).
- **Share trigger (guidance, not a CTA):** build the reel so someone would send it to a specific person: a rule people argue about, a "who's right?" moment, a mistake their friend makes. Write it in the beat table as "Sent to / because". The best Short we found has no CTA and got shares from the payoff alone.
- **Stranger-proof hook (no game jargon in the first 2 s):** someone who has never heard of the game must understand the hook. Use plain words for what's at stake (points, a lost game, money, a surprise). Any game term in the first 2 s (a piece, a rule name, a card type) must be visible in the picture at the same moment, e.g. "Nine lake squares. Zero points." over a board where the 9 lake squares and the 0 are plain to see. Banned in the first 2 s: unexplained piece names, edition or scenario numbers, insider questions ("6 white in Quacks: 25% or 40%?", "Rolled a 7. Do dev cards count?"). Frame 0 is already moving: something lands, stamps or slides in by 0.3 s. **Game kicker from frame 0:** a small on-screen line naming the game and its kind ("Kingdomino · family board game", ≤5 words, ≥26 px, quiet tier, in the title-safe box), so even the first 2 s tell a stranger what this is about. On screen only; not spoken. (Owner decision 2026-11-28: the 11-16 and 11-21 reels had insider hooks on static frames, and their 3-second hold was close to zero.)
- **Promise within 3 s:** "By the end you'll know…". Then keep it. A hook the reel doesn't pay off causes a drop-off cliff.
- **Context line (only when the story needs it; owner decision 2026-12-08):** never before the hook and never a "<Game> is a <kind> board game" opener. The on-screen game kicker (frame 0) already tells a stranger the game and its kind. Add one short spoken sentence (up to 15 words, its own pause block) after the first payoff only if a stranger could not follow the rest without it; most Shorts need none. When used, show it on screen as George says it. What it covers depends on the type:
  - Strategy and expansion: then how it plays: what you build or race for, and the one or two pieces the rest of the reel names (tiles, crowns, cards).
  - Trivia / history: what the game is and who plays it ("Quacks is a push-your-luck game where you pull ingredients from a bag").
  - Launch promo: what the game is, then what the guide covers. Every term used later (territory, line, engine, track) is either defined here or obvious from the picture. Test: a viewer who has never seen the game can follow the worked example. Most reach comes from strangers who don't own the game; without this line they enjoy the feel but learn nothing. (Owner decision 2026-11-28, from the Kingdomino test reel.)
- **Open one loop early** and close it in the last line ("the last move is the one that wins"). Show progress while it is open so the viewer doesn't give up.
- **Number the steps** in a how-to so progress shows ("Step 2").
- **A worked example** on an animated board or diagram: one real game situation, move by move. George names each move as it happens on screen.
- **Something changes every 1.5–3 s.** Re-hook once in the middle, only on reels over about 55 s and only before a real turn ("Here's where it gets strange"). Not every 20 s.
- **Payoff** cashes the hook's promise with the exact answer, number or result, in the **last line**.
- **Ending (owner decision 2026-12-20, see `story-craft.md` rule 11):** payoff first, then a 1.5 s series end-card with our own playlist and the next named episode; one short spoken series line is allowed. Never "like & follow", never a bait comment ask. Pin a comment on every YouTube Short with a one-line link to the matching long-form or the series playlist.
- **Cognitive load (owner decision 2026-12-20):** one idea on screen at a time (one object, one text line of at most 6 words); the picture shows what is said and captions don't repeat the voice word for word; motion only where it carries the point; calm background loops; worked examples change one number per beat and hold the result about 0.5 s; our own drawn art, no box photos or stock footage. Faceless, same TTS voice, no mascot.
- **Instagram specifics (2026-12-20):** first caption line holds the search keywords (game + angle); 3-5 topic hashtags at most; the cover frame is the thumbnail frame (at most 4 big words, own art); keep "Sent to / because" in the beat table, since sends drive Instagram reach; trivia slot is the series Rules Court.
- **Loop:** the last line also answers the first line, and the last frame flows back into frame 1, so a replay makes sense.
- **Sends test:** who would send this to whom, and why? Write it in the beat table; no concrete answer, rethink the angle.
- **Line jobs:** every spoken line is a grab, a teach or a setup for the payoff (tag it in the beat table). A line with no job is cut.

## Beat structures (one idea each; times are the plan, stretch or tighten within the type's band; shapes in `story-craft.md`)

**Trivia, about 50 s (about 125 words)**

| Time | Beat |
|---|---|
| 0–3 | Hook: the surprising claim or question, on screen and spoken |
| 3–8 | Stake: why a casual viewer cares (open the loop) |
| 8–33 | The story: 2–3 beats, each raising the question; a new visual every 1.5–2 s |
| 33–43 | The turn: the twist or the escalation |
| 43–50 | Payoff in the last line; it answers the hook (loop line) |

A one-line context sentence goes in after the first payoff only when needed. Over about 55 s, add one re-hook before the turn.

**Strategy, about 55 s (about 140 words)**

| Time | Beat |
|---|---|
| 0–3 | Hook: the mistake or claim, shown on the board |
| 3–8 | The stake: what it costs you |
| 8–30 | The fix as a worked example, 2–3 moves, a visual change every 1.5–2 s |
| 30–44 | The turn: the same fix under pressure, or a second situation where it flips |
| 44–55 | Payoff: the result in numbers, as the last line (loop line) |

**How-to, about 70 s (about 175 words). Complete in itself (owner decision 2026-12-06):** a viewer who watches only this reel can do the thing without opening anything else. Fixed shape, no teaser ending. Up to 90 s if the steps need it; past that, split into two reels.

| Time | Beat |
|---|---|
| 0–3 | Promise as hook: "Set up CATAN in 70 seconds" / "Win your first Ticket to Ride" |
| 3–60 | Numbered steps (3–6), each with its own visual and an on-screen "Step N", one action per step |
| 60–68 | The one common mistake, shown |
| 68–70 | One-line recap; the last line answers the promise |

The context sentence, when needed, goes right after the hook. The title carries a search phrase ("How to play/set up/win X"). If a game can't fit in 90 s, split it into two complete reels ("Setup", "Your first turn"), never one rushed reel.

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
- Run the script checks in `story-craft.md` (mute-first, cut test, portability, payoff check, 10-second triage). Plan at least two drafts.

## Script approval (always, before any build)

All reel scripts in one message. Per reel:

1. **Hook:** the chosen one, then the 4 alternates on one line.
2. **Beat table:** `time · spoken line (the exact words George says) · line job (grab / teach / setup) · on-screen text · what moves`. The context sentence, if used, is its own row after the first payoff. Add one line "Sent to / because" (the share trigger) and one line naming the story shape from `story-craft.md`.
3. **Beginner check:** one line naming every game term the reel uses and where it's defined (context line or picture).
4. **Ending** (the payoff line; an optional one-line question or send line for the caption), plus word count and estimated length (words ÷ 2.5 + 0.4 s per pause + tail), with the blank-line pauses marked. The estimate must fall inside the type's band (40–75 s, how-to up to 90 s).

Build only after the owner says "ok".

## Build order (one subagent per reel)

The voice comes first because its word timings drive every caption and animation.

1. **Voice:** write the approved spoken lines to `reels/<slug>/script.txt`. The main session asks the owner which engine to use (every time; see SKILL.md "Tools in this folder") and gives the answer to the reel subagent. Then run one of:
   - **Ming · UK_George:** `sh .agents/skills/social-studio/voice.sh reels/<slug>/script.txt reels/<slug>/tts` → `tts/voice.wav` (voice, model and speed 1.05 come from the profile; speed via `atempo`, pitch kept; blank lines become beat pauses of the gap argument, pass 0.4).
   - **Gemini · Charon:** `sh .agents/skills/social-studio/voice-gemini.sh reels/<slug>/script.txt reels/<slug>/tts` → `tts/voice.wav` (one call for the whole script; blank lines become `<long pause>` whose length the model picks, so read the printed pause list and rely on the transcript's word timings, not on a fixed 1.0 s; speed default 1.1). A regenerated Gemini script sounds like a new take: redo the whole script, never splice one new line into an old take.

   Listen to the names and the very end of the clip; regenerate any line the voice says wrong.
2. **Transcribe** for word timings (`hyperframes-recipe.md`). Fix any word the transcript got wrong; if George said it wrong, regenerate the line.
3. **Build** the HyperFrames project: kit fonts and colours, the board or diagram, word-synced captions.
4. **Check** (below).
5. **Render** `<slug>.mp4`.
6. **Mix:** `sh .agents/skills/social-studio/add-audio.sh <slug>.mp4 assets/voice.wav <music> [music_start_s]`. It replaces the render's audio with voice (from t = 0, so start the voice at 0 in the composition) plus music at 0.28 (louder than before, for TV and speaker listening; `MUSIC_VOL=` overrides), normalised. Measure the track's loudness per second first (`ffmpeg … astats`) to skip a quiet intro or land a drop on the payoff.
   **Voice glitch check (before building and again after the mix):** run `python3 .agents/skills/social-studio/gemini_tts.py --check <voice.wav>` (exit 1 on clipping; lists quiet-hiss runs). Measured 2026-12-21 on four Gemini reels: the old `ebur128`/`astats` peak scan missed the real defects. (1) Gemini ends each clip with ~0.15 s of full-scale clipped noise that follows a -35..-50 dB tail, not silence; the old trim (100 ms under -55 dB) missed it in 3 of 4 clips, leaving peaks of +1.1..+1.3 and 100+ clipped samples in `voice.wav` (fixed: `gemini_tts.py` now cuts it by level). (2) Short 80-230 ms runs of quiet, mostly >4 kHz hiss at -37..-47 dB sit in or at the edge of the `<long pause>` joins (about 9.3 s in two reels, 12.6 s in another, raw-file times) and loudnorm lifts them; `gemini_tts.py` now fades them to silence (15 ms ramps, logged as "gated hiss at"). `afftdn tn=1` and `atempo` were checked and are not the cause (latency-aligned HF change under 6 dB in 99% of frames). The final mixes were true-peak clean (-1.5..-2.4 dBFS); do not measure them with `-ac 1`, the downmix itself overshoots. If a spot still sounds scratchy by ear, re-voice with `FORCE=1` (the model is random, a new take usually clears a bad spot), then re-run the check and re-verify the mix (true peak at or below -1 dBFS). Keep the music running and keep the raw voice as the transcript source. Same rule as long-form.
7. **Cover:** `<slug>-cover.png`.
8. **Add to `preview.html`** with the cover.

The reel subagent stops here. The main session then runs the one-time **layout QA loop** (SKILL.md step 11): a fresh inspector writes `layout-qa.md`, a different fixer corrects the reel (re-render, re-mix with the same track and start, view the fixed frames). It happens once; no second inspection.

## On screen

- Captions come from the voice transcript, 2–5 words per group, one group at a time, matched word for word.
- Diagram labels are 2–4 words and appear when George names the part.
- Key text stays inside the 80% title-safe box and above the bottom ~35%: on 1080×1920, everything below y = 1248 px sits under Instagram's UI. Caption groups end just above that line.
- **Fill the frame.** The safe zone keeps key text out; it never leaves space empty. The usable area is y ≈ 270–1248: centre the focal object (board, diagram, chart) in it, near y ≈ 760, and scale it up to fill it. The world backdrop (Concept card WORLD line) runs to all four edges, including the bottom 35%, with scene art there (landscape, table edge, scattered pieces) but no key text.
- **Background is the game's world,** never a flat colour or a plain field with a border (`design-playbook.md`, thumbnail rules 4a–4b). Keep it quieter than the focal object so captions read.
- Muted test: with sound off, the captions and labels still tell the whole story.

## Audio

- Voice at full level. Music from `sites/board-game-expansion-buyers-guide/social/style-kit/audio/<mood>/` (the YouTube Audio Library moods: angry, bright, chill, dark, dramatic, funky, happy, love, sad, uplifting) at about 0.28 (about 11 dB under the voice) under the voice.
- **Beat analysis (librosa):** `python .agents/skills/social-studio/beats.py <track> [start_s] [length_s]` prints the tempo, beat times and onset peaks so the hook's hard cuts, punch-ins and the payoff can land on the beat. Install librosa in the TTS venv (`~/.local/share/social-studio-tts/venv/bin/pip install librosa`). Pick a start point where the first beat sits at or just after 0 s.
- **Beat sync (optional):** `python .agents/skills/social-studio/beats.py <track> <start_s> <length_s> --snap 0,3.1,5.4,8 --end <voice_end_s> [--json beats.json]` prints tempo, beats and the cut times snapped to the nearest beat within ±0.25 s. A cut never moves if that would leave a scene under 1 s (the hold rule) or put it past the voice-over end. Without librosa it falls back to a rougher ffmpeg-only estimate. In a reel's `build.py`, keep the cuts in a list and replace it with the snapped list (`from beats import snap` with `sys.path` set to the skill folder, then `CUTS = snap(CUTS, beats, VOICE)`), or paste the printed values. Only re-time scene starts; keep the words synced to `words.json`.
- Final mix about −16 to −14 LUFS, true peak at or below −1 dBTP.
- Log every track in `style-kit/audio/used.md`. No track reused within 3 batches. No seasonal track out of season.

## Checks (all must pass before handing over)

- `check --json` clean: every error fixed, every warning weighed.
- Snapshots viewed: the hook frame, each step of the worked example, the turn and the payoff.
- `ffprobe` duration equals voice length + tail (the tail written in `beats.md`) **and is between 40 and 75 s (how-to up to 90 s)** (hard gate).
- `ffprobe` shows an audio stream after the mix; the music is clearly audible under the voice (about 11 dB below it).
- Captions match the spoken words, in order, with no stale group left on screen.
- Nothing important in the bottom 35%, and that zone isn't blank either (world art runs to the edges).
- Focal object centred in the usable area (y ≈ 270–1248), with no empty band above or below it.
- Background is the game's world, never flat.
- Every animated move holds about 0.5 s after George names it; spoken words within the type's cap; the first 3 s follow the animation standard.
- Hook passes the stranger test (no unexplained game jargon in the first 2 s; frame 0 moving by 0.3 s) and is claim-first. The payoff is the last line and answers the hook. A viewer who has never played can follow the whole reel (a context sentence only if needed). A how-to is complete in itself. The `story-craft.md` script checks were run.

## Cover

- Stands alone in the grid at about 130 px wide: one bold hook of 8 words or fewer (at least 100 px type at full size), high contrast, one picture.
- Keep it inside the centre 3:4 crop (1080×1440) the profile grid shows.
- Use the hook frame or a designed cover.
- Always a designed cover (not just a paused frame), per the thumbnail rules in `design-playbook.md` (rules 9-12: 4-word hook, one loud object, colour clash, pick of 3).
- Make it 1080×1920 with key text in the centre 3:4 crop; the same file is the YouTube Shorts and Pinterest cover.

## Results (per reel, in `results.md`)

Add per reel: 3-second hold (Instagram) or % stayed to watch (YouTube Shorts "Stayed to watch"), average watch time, % viewed, **shares per 1,000 views**, **non-follower share**, top countries (YouTube geography), and the **hook mechanism and format used**. A low hold points at the hook; low shares at a missing share trigger. After each batch, write one line: which hook type held viewers best, and carry it into the next hook sheet and `trends/swipe-file.md`.
