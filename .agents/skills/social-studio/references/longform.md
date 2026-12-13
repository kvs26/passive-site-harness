# Long-form YouTube video (weekly, slot `v1-`)

Owner decision 2026-12-13. One 16:9 video a week, YouTube only. It alternates between two types. Goal: search traffic that keeps earning after day one, subscribers, and watch hours.

## Types
1. **How to play** — teaches one famous game. Under 5 minutes. Complex game: split into parts, each part complete in itself with its own search title ("How to Play CATAN: Setup"). Suggested split: Part 1 goal + setup, Part 2 a turn, Part 3 strategy + common mistakes.
2. **Expansion explainer** — what the expansion adds, how it changes the base game, who should buy it (and who should skip). Every verdict must match the site's `catalog.json` entry for that expansion; link its site page in the first description line; disclose affiliate links. Never withhold the answer to sell.

## Before writing
- Run `yt-research.py search "how to play <game>"` (no `--short`) and check the top videos' views and age. If one big channel dominates, pick a sharper angle (faster, common mistakes, "what the rulebook doesn't say"), not the same tutorial.
- Reel/trivia rules still apply: famous game for how-to (tag page check), facts linked to sources in `copy/v1-<slug>.md`, no publisher art or box/card images (draw our own parts), no reading the rulebook aloud as the content.
- Rules facts come from the publisher's official rulebook PDF (see step 4 of SKILL.md).

## Structure (about 450-750 words at ~2.5 words per second; never pad)
1. 0-10 s: claim-first hook + what the viewer will be able to do by the end.
2. Goal in one sentence, then the 3-5 steps in teaching order, each with a diagram we draw.
3. One "most common mistake" beat with our own explanation (this is the original commentary).
4. A recap and one line pointing to the next part or related video. No mandatory CTA.
Re-hook at about the 1/3 and 2/3 marks (a question or a surprising rule). Chapters in the description.

## Build
- HyperFrames project at 1920×1080, 16:9; voice with the engine the owner picks (ask every time); music from `style-kit/audio/<mood>/` (YouTube Audio Library only, logged in `used.md`), quieter than for reels; same mix rules.
- Safe margins 5%; text at least 48 px on a 1080p frame; one idea on screen at a time.
- Render check: ffprobe length under 300 s per video (a part may be shorter, never longer); a full render is heavy, so render once after the snapshot sheet is approved.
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
- **Titles:** search phrase first. Rotate 2-3 styles across the channel ("How to Play X (Under 5 Minutes)", "X Rules You Might Be Getting Wrong", "X Expansion: Is It Worth It?"). Never the same template twice in a row. 5 title options per video in `copy/`. **Exception, multi-part games:** all parts of one game use one fixed pattern, e.g. "How to Play CATAN (Part 1: Setup)", "How to Play CATAN (Part 2: Your Turn)"; the rotation applies between games, not between parts. Parts share a part-number badge on the thumbnail but each has its own main image and colour.
- **Voice:** a TTS voice is not itself a policy problem (the owner will not use their own voice). What protects us is that no two scripts share a skeleton; follow "Script variation" below.
- **Thumbnails:** shared series frame is fine; main image, colour and wording differ every video. At most 4 big words; readable at 130 px; honest. Check the last 5 uploads' thumbnails before designing; if two look alike, redesign. Also add one cover per part.
- **Descriptions:** unique text per video; no copied blocks except the standard footer (site link, disclosure).
- **Content:** each video has a different angle and facts; our own commentary and analysis; no fake stats or sources.
- **Playlists:** owner creates them later (one per game for parts, one per series).
- **Synthetic media question in Studio:** answer honestly (TTS over motion graphics does not clearly need disclosure).

## Posting sheet
`post-this.md` gets a YouTube long-form block: 5 title options, thumbnail file, description with chapters, site link first line, pinned comment, playlist, and the end-screen suggestion (link to the strategy reel's game or the next part).

## Results
Track per video: impressions, CTR, average view duration and %, returning viewers, subscribers gained, search-term share. Retention curve reading in `results.md`.
