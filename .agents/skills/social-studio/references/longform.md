# Long-form YouTube video (weekly, slot `v1-`)

Owner decision 2026-12-13. One 16:9 video a week, YouTube only. It alternates between two types. Goal: search traffic that keeps earning after day one, subscribers, and watch hours.

## Types
1. **How to play** — teaches one famous game so a total newcomer can play after watching (owner decision 2026-12-14). **5 to 10 minutes per video, hard ceiling 10; under 5 is not allowed.** A game too big for 10 minutes is split into parts. Every part is 5-10 minutes and gives value on its own: its own hook, its own payoff, its own search title ("How to Play CATAN (Part 1: Setup)"). Suggested split: Part 1 goal + setup, Part 2 a turn, Part 3 strategy + common mistakes. Every how-to includes at least one on-screen worked example (a sample turn or a scoring round) with real numbers.
2. **Expansion explainer** — what the expansion adds, how it changes the base game, who should buy it (and who should skip). Every verdict must match the site's `catalog.json` entry for that expansion; link its site page in the first description line; disclose affiliate links. Never withhold the answer to sell.

## Before writing
- Run `yt-research.py search "how to play <game>"` (no `--short`) and check the top videos' views and age. If one big channel dominates, pick a sharper angle (faster, common mistakes, "what the rulebook doesn't say"), not the same tutorial.
- Reel/trivia rules still apply: famous game for how-to (tag page check), facts linked to sources in `copy/v1-<slug>.md`, no publisher art or box/card images (draw our own parts), no reading the rulebook aloud as the content.
- Rules facts come from the publisher's official rulebook PDF (see step 4 of SKILL.md).

## Structure (about 750-1500 words at ~2.5 words per second for 5-10 min; never pad, deepen: worked examples, the why behind each rule, newcomer questions)
1. 0-10 s: claim-first hook + what the viewer will be able to do by the end.
2. Goal in one sentence, then the 3-5 steps in teaching order, each with a diagram we draw.
3. One "most common mistake" beat with our own explanation (this is the original commentary).
4. A recap and one line pointing to the next part or related video. No mandatory CTA.
Re-hook at about the 1/3 and 2/3 marks (a question or a surprising rule). Chapters in the description.

## Build
- HyperFrames project at 1920×1080, 16:9; voice with the engine the owner picks (ask every time); music from `style-kit/audio/<mood>/` (YouTube Audio Library only, logged in `used.md`), quieter than for reels; same mix rules.
- **Pace:** target about 170 wpm (words / voice seconds, pauses included); 203 wpm sounded rushed. If the TTS comes out faster, slow it with `atempo=170/measured` into `assets/voice.wav` (keep the raw file as `voice-raw.wav`), multiply every `start`/`end` in `transcript.json` by measured/170 (keep `transcript-raw.json`), then rebuild, lint, check and render. Check the music bed is longer than the new video (chain 3 tracks with `acrossfade=d=4` if needed). Plan scripts around 900-1000 words for a 6-minute video.
- **Voice glitches:** run `python3 .agents/skills/social-studio/gemini_tts.py --check <voice.wav>` on every voice file before building (exit 1 on clipping; lists quiet-hiss runs). Gemini ends each clip with ~0.15 s of full-scale clipped noise after a -35..-50 dB tail; `gemini_tts.py` now trims it by level and fades 80-230 ms quiet-hiss runs at the pause joins to silence (see the voice glitch check in `reels.md` for the evidence). Peak/`astats` scans alone do not catch this. If a spot still sounds scratchy by ear, re-voice with `FORCE=1`, re-check, and re-verify the final mix (true peak ≤ -1 dBFS; never measure with `-ac 1`). Keep the music running, keep the raw voice as the transcript source.
- Safe margins 5%; text at least 48 px on a 1080p frame; one idea on screen at a time.
- Render check: ffprobe length between 300 and 600 s per video, every part included; a full render is heavy, so render once after the snapshot sheet is approved.

## Scene backgrounds (owner decision 2026-12-14)
No single background for the whole video. Split the script into chapters (setup, turn, scoring, mistakes, verdict...) and give each chapter its own **animated looping background** made new for that game and that chapter, with the same approach as the shorts: our own art drawn from the game's theme (a portrait of the game plus the chapter's idea; e.g. CATAN setup = shimmering hex board and resource cards, scoring = glowing victory-point track).
- Make typically 5-9 short seamless loops (4-8 s, first frame = last frame; recipe in `hyperframes-recipe.md`), one per chapter; a loop repeats only inside its chapter.
- **No library, no reuse across videos or parts.** Loops are built fresh per video and live in that video's project; nothing is stored in the style kit (reused visuals risk the YouTube "repetitive / mass-produced" rule). Parts of one game get different loop sets.
- No loop on screen for more than about 60 s straight; never the same loop in two consecutive chapters; change palette or mood at each chapter change with a short transition.
- Diagrams, text and worked examples sit on top of the loop and change every beat; the loop stays calm enough not to hurt legibility (dim or blur if needed).
- **Quality bar (owner, 2026-12-20: the Splendor backgrounds looked cheap: flat gradient plus faint tiled icons, big empty areas, small diagrams):** a background must read as a designed scene at thumbnail size. Needs: a lit focal scene or table-top vignette in the game's setting with at least 3 depth layers (far, mid, near) moving at different speeds; real light (vignette, glow, soft shadows, grain); the game's own pieces drawn large and detailed (not small outlines); diagrams fill at least 60% of the frame width, no big dead zones; motion visible within 1 s (drift, parallax, particles, light sweep). Never a flat gradient with scattered low-opacity icons. Before building all chapters, render one background frame to PNG, view it, and only continue if it passes; snapshot sheet must pass the "stop scrolling" test per chapter.
- Layout QA, design critique and facts review follow the same one-time loops as for reels (SKILL.md steps 11-13).

## Script variation (mass-produced check)
The fixed skeleton above is a floor, not a template. A reviewer must not be able to swap the game name and reuse a script.
1. **Pick a different script shape for each how-to** (record it in `plan.md`; none in the last 5 long videos):
   - *One-round walkthrough*: play one full example round and explain each move as it happens.
   - *Mistakes first*: open with the three things new players get wrong, teach the rules through them.
   - *Question-led*: answer the 4-5 questions a newcomer asks (what do I do on my turn? how do I win?).
   - *Teach by the win*: start from how someone wins, then work back to setup.
   - *Table-talk*: a first-game scenario (a 3-player example) narrated from setup to the end.
2. **Expansion explainers** vary too: "compare by what changes in a turn", "who it's for / who should skip", "what it fixes in the base game", "price vs what you get".
3. **No repeated phrases across videos**: do not reuse the same opening line, step labels ("Step one"), transition lines or closing line. Before writing, read the last 5 long scripts and the 4 latest reel scripts in `batches/` and list their openers and closers; new ones must differ.
4. **Our own content in each video**: at least one thing a rulebook doesn't say (a common mistake, a tip, a rule people get wrong), sourced.
5. **Different pacing and visuals**: different diagram style and scene order per video; vary sentence length and where the pauses fall.
6. **Check at the end of writing:** swap the game name in the script; if it still makes sense for another game, rewrite it.

## YouTube metadata safety (policy: no mass-produced, generic, repetitive content; reviewers check titles, thumbnails, descriptions)
- **Titles (owner decision 2026-12-20, replaces the rotation and "never the same template twice" rule):** search phrase first plus one specific number or a completeness promise, in one repeatable pattern per series (How to Play, Expansion Verdict; e.g. "How to Play X: Every Rule in 8 Minutes", "X Expansions Ranked: 7 Tested"). Reuse the pattern; vary the script skeleton, own commentary, scene art and description every video. 5 title options per video in `copy/`. **Exception, multi-part games:** all parts of one game use one fixed pattern, e.g. "How to Play CATAN (Part 1: Setup)", "How to Play CATAN (Part 2: Your Turn)"; the rotation applies between games, not between parts. Parts share a part-number badge on the thumbnail but each has its own main image and colour.
- **Voice:** a TTS voice is not itself a policy problem (the owner will not use their own voice). What protects us is that no two scripts share a skeleton; follow "Script variation" below.
- **Thumbnails (2026-12-20, replaces "colour differs every video"):** one claim of at most 4 big words, one focal image of our own drawn art, no face, a fixed series colour band and series name; the main image and accent colour change per video. Readable at 130 px; honest. Check the last 5 uploads' thumbnails before designing; if two look alike, redesign. Also add one cover per part.
- **Descriptions:** unique text per video; no copied blocks except the standard footer (site link, disclosure).
- **Content:** each video has a different angle and facts; our own commentary and analysis; no fake stats or sources.
- **Playlists:** owner creates them later (one per game for parts, one per series).
- **Synthetic media question in Studio:** answer honestly (TTS over motion graphics does not clearly need disclosure).

## Posting sheet
`post-this.md` gets a YouTube long-form block: 5 title options, thumbnail file, description with chapters, site link first line, pinned comment, playlist, and the end-screen suggestion (link to the strategy reel's game or the next part).

**Ending and conversion (owner decision 2026-12-20):** payoff first, then one spoken line naming the next episode in the series, then YouTube end screens (next episode + subscribe). No mid-video subscribe ask. Publish the long-form first in the week so each Short's pinned comment can link to it. Alternation: weekly, how-to with a proven-angle title, then expansion-led; the game may differ. Channel page: banner naming the three series, a featured Short of the best series, series playlists in order.

## Results
Track per video: impressions, CTR, average view duration and %, returning viewers, subscribers gained, search-term share. Retention curve reading in `results.md`.
