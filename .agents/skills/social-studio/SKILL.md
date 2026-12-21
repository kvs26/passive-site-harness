---
name: social-studio
description: Make a weekly social batch (2 Instagram-only trivia reels, 2 strategy reels for Instagram + YouTube Shorts + Pinterest, 1 long-form 16:9 YouTube video, plus a launch reel in guide-launch weeks and daily Story stickers) for a live site's board-game account: trend and hook research, sourced facts, scored claim-first hooks, HyperFrames reels and long-form video with a TTS voice-over, clickbait-but-true thumbnails and YouTube titles, ending in a ready-to-post sheet. Use when asked to "run social-studio", make Instagram/YouTube Shorts/Pinterest posts or reels, or a "social batch".
---

# Social Studio

One batch a week for one Instagram account and one YouTube channel. The strategy reels are reused unchanged on **YouTube Shorts** and **Pinterest** (video pins); the trivia reels stay on Instagram; the weekly long-form video is YouTube only (see the 2026-12-13 decisions). No new content is made for them; the posting sheet only adds a YouTube table (catchy titles) and a Pinterest table (title + link). **Agent researches, writes, designs and renders; the owner approves and posts.** Quality first: every post teaches or delights with real, sourced facts, and every design is made for that one post.

## Read first, every run
1. `sites/<slug>/social/profile.md`: goal, audience, voice, weekly content mix, CTA lines, hashtag bank, link targets, reel voice. It overrides anything generic here.
2. `sites/<slug>/social/style-kit/kit.json`: palette bank, font bank, constants, parts list.
3. The latest batch's `results.md` (if any) and `sites/<slug>/social/trends/swipe-file.md`.

Today the only site is `board-game-expansion-buyers-guide` (whichexpansion.com).

Read each file under `references/` **only at the step that names it.**

## Files
```
sites/<slug>/social/
  profile.md  games-covered.md (ledger)  site-gaps.md  trends/swipe-file.md
  style-kit/  kit.json, parts/, fonts/, audio/<mood>/ + audio/used.md, archive/ (retired; never use)
  batches/<YYYY-MM-DD>-NN/
    trends.md  plan.md  research/  copy/<slug>.md  copy/stories.md
    instagram/<slug>/slide-NN.html -> .png      reels/<slug>/ (HyperFrames project, script.txt, tts/, <slug>.mp4, <slug>-cover.png, beats.md)
    preview.html  post-this.md  results.md
```
Slugs: `c1-…` for the carousel, `r1-…`, `r2-…`, `r3-…` for reels, `l1-…` for the launch reel.

## Owner decisions, 2026-12-06 (from the first YouTube/Instagram numbers)
The first reels lost about 75% of viewers in the opening and had no shares. Changes: reels are one idea each (the 2026-12-08 decision below sets their length: 40–75 s, how-to up to 90 s); claim-first hooks in 2 s; full motion design on the first 3 s; faster voice (pauses 0.4 s); famous games for reels (the carousel may use a top-traffic site game); clickbait-but-true covers and 5 YouTube title options per reel (YouTube is as important as Instagram); one carousel only; hook, topic-demand and competitor research added to the trend step; results track retention, shares per 1,000 views and hook type. Details are in the references.

## Owner decisions, 2026-12-07
1. ~~Reel length 55–120 s~~ replaced by the 2026-12-08 band below.
2. **Music louder:** most people watch on a TV or a phone speaker without headphones. The music bed in `add-audio.sh` is now 0.28 (about 11 dB under the voice, was 0.14); the voice stays at -16 LUFS.
3. **One layout QA loop per post, then stop:** after the build, a fresh *inspector* subagent finds alignment, margin and collision bugs and writes a report; a different *fixer* subagent corrects them. No second inspection round. The owner then reviews and asks for changes one by one. The facts check (final review) is the same one-time loop: check, fix, done.
4. **Gemini · Charon default speed is 1.1** (was 1.0). Ming keeps the profile speed 1.05. Don't go above 1.15.

## Owner decisions, 2026-12-08 (story-first rebuild)
Views were fine but shares, comments and follows were almost zero, and the scripts read as fact lists. Goal now: grow the YouTube channel with premium storytelling (Kurzgesagt / Thoughty2 feel); Shorts only for now (superseded 2026-12-13: a weekly long-form video is now part of this skill, see `references/longform.md`). No recurring mascot (tried, dropped). Changes:
1. **Reel length 40–75 s, how-to up to 90 s** (`ffprobe`). Never pad. About 2.5 words a second, so 100–185 words (how-to up to 225).
2. **Story first:** every script follows `references/story-craft.md` (claim, stake, turn, payoff in the last line, loop line), is rewritten at least twice and passes its script checks. The context line is optional and short; no "<Game> is a…" opener; one re-hook only on reels over about 55 s; **no mandatory CTA**.
3. Our own data outranks the benchmarks: after each batch record a retention-curve reading (`story-craft.md`) per reel in `results.md`.
4. **YouTube policy safety** (checked 2026-12-08, official YouTube Help): keep each video clearly different in story, angle and facts (the "inauthentic / mass-produced" rule targets interchangeable template videos); add our own commentary and analysis; never read rulebook text aloud as the content; no Instagram watermarks on uploads (render from the HyperFrames mp4); music from the YouTube Audio Library only; synthetic-media disclosure is needed only for realistic fake people, places or events (TTS over motion graphics doesn't clearly trigger it; answer the Studio question honestly); keep the repeated-layout ban; never fake stats or sources. New-creator YPP thresholds from 1 Feb 2027: 1,000 subscribers and 8,000 watch hours (or 20M Shorts views in 90 days); the Shorts revenue pool needs 10M views in 90 days; stay active (5 Shorts or 2 long videos every 90 days).

## Owner decisions, 2026-12-13 (from the first batch's numbers)
Data (3 reels): trivia did well on Instagram only (1,232 views vs 204 on YouTube); strategy/rule-fix worked on both (UNO: 1.6K YouTube, 15 Instagram sends); the how-to worked on YouTube through search (1.3K views, 14% from search) and flopped on Instagram (154). YouTube Shorts get one test wave in the first hours, then stop unless search keeps them alive. Subscribers: 2 from about 3,000 views. Changes:
1. **No carousel** (it underperformed; dropped).
2. **Instagram-only trivia reels (2 a week)**: never uploaded to YouTube.
3. **Strategy reels (2 a week)**: posted on Instagram and YouTube Shorts.
4. **One long-form YouTube video a week (16:9; length replaced by the 2026-12-14 note below)**, alternating *how to play* and *expansion explainer*; complex games are split into parts. No how-to reel on Instagram. Read `references/longform.md` for it.
5. **YouTube metadata safety** (YouTube channel monetization policy: content must not be "mass-produced, generic, repetitive"; reviewers check main theme, most viewed videos and metadata: titles, thumbnails, descriptions): vary thumbnails (main image, colour, words), rotate 2–3 title styles, write a unique description and a different angle for every video. A shared series frame is fine; swapping only the game name is not. **Voice:** a TTS voice is not itself a policy problem (no YouTube rule found that bans it); the risk is the same voice reading near-identical scripts over templated visuals, so vary script angle and pacing, keep our own commentary in every video, and follow the script-variation rules in `references/longform.md`. **Multi-part games** keep one fixed title pattern across parts (`references/longform.md`). The Shorts revenue pool needs 10M Shorts views in 90 days from 1 Feb 2027, so long-form watch hours are the realistic route.
6. Opening still needs fixing: all reels lost most viewers in the first 5–10 s. Target 60%+ "stayed to watch".

## Owner decisions, 2026-12-14 (long-form rework)
The first long video was too short and thin. Details in `references/longform.md`:
1. **Long-form is 5-10 minutes, hard ceiling 10; under 5 is not allowed.** Big games split into parts; every part is 5-10 minutes and gives value alone.
2. **Deeper teaching:** a total newcomer can play after watching; every how-to has an on-screen worked example.
3. **Several animated looping backgrounds**, one per chapter, themed to the game and chapter, made fresh per video (no stored library, no reuse across videos or parts, to stay safe under YouTube's repetitive-content rule). Recipe in `references/hyperframes-recipe.md`.

## Owner decisions, 2026-12-20 (channel growth map: outlier research, conversion)
Evidence: `.scratch/board-game-channel-growth/` (tickets 01-06, `research/`). Reach was fine (6.8K Shorts views), conversion was not (12 subs, 5 returning viewers). These **override** any conflicting older rule in this file or the references.
1. **Topic system:** weekly outlier sheet (`references/trends.md` §2d), angle first, then a famous game. Weekly 5 videos: 1 long-form (alternates how-to with a proven-angle title, then expansion-led; game may differ), 2 famous-game x angle Shorts (Instagram + YouTube Shorts + Pinterest), 1 expansion-led Short (same platforms), 1 trivia reel (Instagram only, series Rules Court). This replaces the 2 trivia + 2 strategy split in the week table.
2. **Experience:** faceless, same TTS voice, no mascot; series frame (Playing It Wrong, Expansion Verdict, How to Play, Rules Court) in the kicker and title; Shorts 40-60 s and 100-140 words; long-form titles = search phrase + number in a repeatable pattern per series, thumbnail = one claim of at most 4 words, own art, fixed series band; one idea on screen at a time (`reels.md`, `longform.md`).
3. **Conversion:** payoff first, then a 1.5 s series end-card with our own playlist and the next named episode, one short spoken series line allowed (Instagram card may say "Follow for <series>"); never "like and subscribe"; pinned comment on every Short links to the long-form or playlist; long-form ends with a spoken next-episode line plus end screens; channel page with series banner, featured Short and ordered playlists.
4. **Measure** (in `results.md`): subscribers per 1K views, returning viewers, end-card/pinned-link clicks where Studio shows them, next-episode views; Instagram follows per 1K reach and sends per reach. Baseline about 1.8 subs per 1K views; no fixed target. A series counts as working only if it beats the baseline across 3+ videos.
5. **Weekly order:** results review, refresh outlier sheet and pick angle, pick games per slot, write and fact-check scripts **before** voicing, voice and build, package (titles, thumbnails, end-cards, pinned comments), publish long-form first, log results. **Hold this 5-video mix for 4 batches**; then compare subs per 1K views and watch hours by format and shift only if one format clearly leads. Until then change only packaging and topics.

## YouTube playlists (owner creates them in Studio; `playlist:` in front matter must match exactly)
- **Playing It Wrong**: Shorts on rules people get wrong, plus strategy mistakes.
- **Expansion Verdict**: expansion-led Shorts and expansion-ranking long-form videos.
- **How to Play**: how-to-play long-form videos (all parts of a game in order).
- **Rules Court**: trivia series, Instagram only, so no YouTube playlist.

The posting sheet's Shorts table has a Playlist column; long-form shows its playlist too.

## The week
| Slot | Format | Platforms | Day |
|---|---|---|---|
| Long-form | (publish first) how to play, or expansion-led (2026-12-20: alternates weekly) | YouTube only | Sun |
| Famous game x angle Short 1 | 40-60 s | Instagram + YouTube Shorts + Pinterest | Mon |
| Famous game x angle Short 2 | 40-60 s | Instagram + YouTube Shorts + Pinterest | Wed |
| Expansion-led Short | 40-60 s | Instagram + YouTube Shorts + Pinterest | Fri |
| Trivia (Rules Court) | 40-60 s | Instagram only | Sat |

The superseded 2026-12-13 table follows for reference only:

| Slot | Format | Platforms | Day |
|---|---|---|---|
| Trivia / history 1 | reel, 40–65 s, famous game | Instagram only | Mon |
| Strategy / rule fix 1 | reel, 40–75 s, famous game | Instagram + YouTube Shorts + Pinterest | Wed |
| Trivia / history 2 | reel, 40–65 s, famous game | Instagram only | Fri |
| Strategy / rule fix 2 | reel, 40–75 s, famous game | Instagram + YouTube Shorts + Pinterest | Sat |
| Long-form | how to play (5-10 min; parts for complex games, each 5-10 min) or expansion explainer (what it adds, how it differs from the base game, who should buy it) | YouTube only | Sun |
| Launch (guide-launch weeks only) | promo reel, 40–65 s, free sample chapter only | all | launch day |

The profile's mix wins if it differs. Slugs: `r1-`, `r2-`, `r3-`, `r4-` for reels, `v1-` for the long video. Different games per post, none covered in the last 3 batches (check the ledger); the long video may reuse a reel game only if the angle is different. Reel games must be well known (check below). Skip every carousel/Stories-from-carousel step; Stories stay. Stories every day: one text-only interactive sticker; on post days, reshare the post plus a sticker.

## Hard rules
- **Owner posts** on Instagram, YouTube and Pinterest. No bots, posting APIs or third-party schedulers. The agent never logs in to any of them; only light, logged-out, text-only reads.
- **Real facts only.** Every claim on a slide, in a caption or in the voice-over has a source link in `copy/<slug>.md`. No invented facts, stats, quotes, poll results or urgency.
- **Images:** no publisher art (box covers, card art, logos) as an image; names in text are fine. Text lives in HTML, never in AI images. Stock only with a commercial licence, recorded.
- **Paid guides stay paid:** only the free sample chapter, public facts and free site pages.
- **One game per post; the design looks like that game** (its setting, mood and mechanism, drawn with our own parts).
- **No repeated layout** in a batch. Shared parts are fine; shared composition is not. Lint failures are design bugs: redesign, never loosen `LIMITS`.
- **Hook and Concept card before any HTML.**
- **Stranger-proof:** every hook passes the stranger test (no game jargon a newcomer can't read, unless the picture shows it), and every post has a context line saying what the game is: on a reel only when a stranger couldn't follow without it, one short sentence after the first payoff (never before the hook; the on-screen game kicker covers the first seconds); on a carousel, slide 2 (`references/hooks.md`, `reels.md`, `carousels.md`).
- **Catchy thumbnails:** every carousel cover and reel cover follows the thumbnail rules in `references/design-playbook.md` (curiosity or payoff in at most 4 big words, one huge focal object, bold colour clash, readable at 130 px). The reel cover is made once at 1080×1920 and reused as the YouTube Shorts and Pinterest cover.
- **Value rule:** every post leaves the viewer with something usable or shareable without clicking. Never withhold the answer to sell.
- **Music:** tracks from `style-kit/audio/<mood>/` only (**YouTube Audio Library only, owner-downloaded, "Attribution not required"; no Meta Sound Collection tracks**, they risk Content ID claims on the cross-posted Shorts), logged in `style-kit/audio/used.md` (create it with header `| Batch | Post | Track | Mood | Source |` on first use; the old Meta-era log was deleted 2026-12-06) with source and licence, no reuse within 3 batches, no seasonal tracks out of season. Files are named `Artist - Title.mp3`. **Stock check before every batch's build:** for each reel pick the mood, count the tracks not used in the last 3 batches; if a mood has fewer than 2 free tracks (or none fits the reel's feel), stop and ask the owner to download more before building. Say: the folder to drop them in (`sites/<slug>/social/style-kit/audio/<mood>/`), how many, the feel, and the exact YouTube Audio Library filters (Studio > Audio Library > Music; filter Genre, Mood, Duration 1-3 min, and tick "Attribution not required"). Library moods are exactly: Angry, Bright, Chill, Dark, Dramatic, Funky, Happy, Love, Sad, Uplifting. The audio folder uses the lowercase mood name (`angry`, `bright`, `chill`, `dark`, `dramatic`, `funky`, `happy`, `love`, `sad`, `uplifting`); never invent other mood names. Genres include Cinematic, Electronic, Ambient, Pop, Hip Hop, Jazz, Classical. Prefer YouTube Audio Library tracks, so Shorts cross-posting is safe; record the source in `used.md`. Never reuse a track early or use an unlogged one.

## Owner touchpoints (only these three)
1. **Kickoff** (one message, at the start, before any work): results screenshots for the last batch (or "skip"); is a guide launching this week (game, date, are the page, sample and checkout live)?; batch start date (default: next Monday); any games wanted or banned; optional: 3–5 reel links that caught their eye. Then work without further questions until stop 2.
2. **Plan approval** (one message): the brief table (day · slot · game · hook · focal object + archetype · link), for each reel game its tag and post count (or "unread: please check in the app"; the owner replies with the counts alongside "ok"; under 50k means the game is swapped before any build), the 7-day Stories plan, and every reel script (format in `references/reels.md`). Build nothing until "ok"; apply edits, then build.
3. **Preview review:** `preview.html` (optional local page: `node .agents/skills/social-studio/build-preview.mjs <batch-dir>`) plus a short list of open caveats. Loop on edits until approved, then write `post-this.md`.

## Steps
1. **Results** → `batches/<prev>/results.md`: a per-post table (views, reach, saves, shares, comments, follows, profile visits; reels add 3-second hold, average watch time, % watched, and a one-line retention-curve reading per `story-craft.md`), follower vs non-follower share, the 2026-12-20 conversion metrics (subs per 1K views, returning viewers, end-card/pinned-link clicks, next-episode views, IG follows and sends per reach), and "what to steer" (3 bullets). Add the post results to `site-gaps.md` rows. Skip if the owner skips.
2. **Trend radar** → `trends.md`: the weekly outlier sheet first (`references/trends.md` §2d), then topics, formats, **hook research, topic demand (YouTube search), competitor channels**. Read `references/trends.md`.
3. **Pick the 4 games** (+ the launch game): trends, ledger, slot fit, enough checkable material, a mix of weights. **Reel games must be famous** (CATAN, Ticket to Ride, Monopoly, Uno, Codenames and similar), chosen by topic demand; the carousel picks from the Google + Bing top-traffic table in `profile.md` (Dune: Imperium, Aeons End, Dominion, Carcassonne, Spirit Island and the like). **Well-known check for reel games:** read each shortlisted reel game's Instagram tag page (`references/trends.md` §7); a game under 50k posts doesn't get a reel. **A tag count the agent can't read is never guessed or judged by recognisability: ask the owner to look it up in the Instagram app (search > Tags) and reply with the number, at the stop-2 message (or earlier, at kickoff, if the shortlist is known).** Log games with expansions but no site page in `site-gaps.md`.
4. **Research** → `research/<game>.md`, every fact linked; guide posts cite the free-chapter page. **Always use Playwright (the Playwright MCP browser, `context.newPage()`) to open sources first**: publisher game pages, rulebook PDF links, Instagram tag pages, YouTube pages; curl, fetch_webpage and r.jina.ai are only a fallback when Playwright can't load the page (they often return HTML instead of the PDF, or a login wall). Rules facts come from the publisher's **official rulebook PDF**, not only Wikipedia: on the game's page read the `a[href*=".pdf"]` links, download the PDF and extract the text with macOS JXA/PDFKit (`ObjC.import('Quartz')`, `PDFDocument`, `page.string`). If Playwright hits a Cloudflare or similar checkbox, ask the owner to approve it in the browser, then continue.
5. **Hooks** → hook sheet in `plan.md`: 8 candidates per post across different mechanisms, claim-first for reels, scored with the reel hook test; the owner sees the top 2 at stop 2. Read `references/hooks.md`.
6. **Concept cards** → `plan.md`, one per post (hook, promise, focal object, game motif, archetype, palette + type, grid check). No archetype or dominant colour repeated. Read `references/design-playbook.md`.
7. **Write** captions, slide text, reel scripts, alt text and Stories → `copy/<slug>.md` (front-matter format at the top of `build-post-this.mjs`; include `yt_title` for each reel (5 options, `references/youtube-pinterest.md`) and `pin_title` for every post) and `copy/stories.md`. **Read `references/story-craft.md` first and pick the story shape for each reel; write at least two drafts and run its script checks (mute-first, cut test, portability, payoff check, 10-second triage).** Read `references/youtube-pinterest.md`, `references/carousels.md`, `references/captions-seo.md`, `references/interactive-and-stories.md`, `references/reels.md` (scripts). Then run `references/writing-rules.md` once on the final text (voice first, scan second). Facts and numbers never change in that pass.
8. **Stop 2: plan approval.**
9. **Build** in parallel subagents (below): carousels per `references/design-playbook.md` + `references/carousels.md`; reels per `references/reels.md` + `references/hyperframes-recipe.md`.
10. **Render and check:** `node .agents/skills/social-studio/render.mjs <batch-dir>` (lint, sameness, `preview.html`). Fix loop: up to 3 redesign rounds per post; the 3rd round rethinks the concept (less text, another archetype) instead of tweaking; still failing → show the owner. Reels also pass the length gate: final mp4 between 40 and 75 s (how-to up to 90 s), with no empty tail (at most about 3 s between the last spoken word and the end, including the end-card; `references/reels.md`). Every voice file also passes the voice glitch check (`references/reels.md`, scratchy clicks/spikes, usually in one spot) before the build and after the mix.
11. **Layout QA loop (once per post, no repeat):** (a) one fresh **inspector** subagent per batch looks at every carousel slide and, for each reel, a snapshot sheet (every 1 s plus each caption change and each beat) and the reel's cover, using the "Layout QA pass" list in `references/design-playbook.md`; it edits nothing and writes `<batch-dir>/layout-qa.md` (per post: time or slide, element, defect, exact fix). (b) A different fresh **fixer** subagent per post applies every listed fix (HyperFrames project or slide HTML), re-renders, re-mixes the reel with the same track and start, views the fixed frames and appends `fixed` or `still open: <why>` to each line. Then stop: no second inspection. Leftovers go to the owner as caveats at stop 3. If a fix needs a creative call, the fixer reports it and the main session decides.
12. **Design critique:** one fresh subagent reviews every post with the playbook's critique list and `preview.html`. It must also rate every cover 1-5 for "would I stop scrolling?" against the thumbnail rules 9-12; any cover under 4 is redesigned before moving on. Apply its fixes, re-render; this does not reopen the layout QA loop.
13. **Final review (the one-time facts loop):** one fresh subagent checks facts against sources, links, safe zones, captions vs spoken words, the value rule and paid-guide content. Fix once, no second review, then **stop 3**. After stop 3 the owner gives feedback and asks for changes one at a time.
14. **Ship:** `node .agents/skills/social-studio/build-post-this.mjs <batch-dir>` (fix every problem it lists), log music in `audio/used.md`, append the games to `games-covered.md`. Remind the owner of the engagement habit (in `post-this.md`).

## Subagents and models
Owner decision 2026-12-06: every subagent uses the **same model as the main session** (do not set a different model when launching one; no Opus/Sonnet split). Try it that way first; if build quality drops, the owner will say which step to move to a stronger model. The main session keeps the owner touchpoints, `plan.md`, hooks, scripts, all final text and decisions. Give every subagent the site path, the exact files to read, one output file, and "return ≤10 lines". Read its files; never trust a summary for facts.

| Work | Who |
|---|---|
| Trend gathering (BGG, Reddit, YouTube, Instagram tag page as text) → `research/trends-raw.md` | 1 subagent |
| Research facts, per 2 games | subagents (or the main session) |
| One carousel: design → render → view every slide at full size → fix | 1 subagent per carousel, given only its Concept card, copy, the kit and the list of archetypes/palettes already taken |
| One reel: voice → transcribe → build → check → render → mix → cover | 1 subagent per reel |
| Layout QA: inspect (read-only) | 1 fresh inspector for the batch (never a builder) |
| Layout QA: fix | 1 fresh fixer per post (never the builder or the inspector) |
| Design critique; final review | 1 fresh subagent each (never the one that built the post) |
| Re-render or fix render errors without changing the design | subagent |

If a subagent hits a creative call (text won't fit, layout breaks, motion needs a new idea) while only re-rendering or fixing, it stops and reports; the main session decides. The main session views every built output before the owner does.

## First run for a new site
Write `sites/<slug>/social/profile.md` (copy the structure of the existing one) and get it approved. Build the brand kit: a fresh trend check, then a palette bank (10–14 colours in 5–6 palettes), a font bank (6–8 pairings), the constants (wordmark, mark, safe zones) and SVG `parts/`, saved to `style-kit/kit.json`. Render a proof sheet of 6 covers that look nothing alike but share the kit; the owner approves. Set up the TTS venv (see `voice.sh`).

## Tools in this folder
- `yt-research.py`: YouTube Data API v3 (key `YOUTUBE_API_KEY` in the repo `.env`, never printed). `python3 .agents/skills/social-studio/yt-research.py search "how to play <game>" --short --days 180 --max 10` lists views, likes, comments, length, channel, date, id and title, sorted by views; `stats <id> ...` checks videos (1 quota unit; a search costs 100 of 10,000 a day). Use it for the hook research, topic demand and competitor steps instead of scraping YouTube pages. Also usable: `yt-dlp` (installed) for captions/metadata of a single video.
- `render.mjs`: carousels → PNGs, lint, sameness, `preview.html` (grid at phone size, every slide, reels). See `README.md`.
- `voice.sh <script.txt> <out-dir> [speed] [gap_s]`: the profile's voice → `voice.wav` (profile speed 1.05; blank lines in the script become `gap_s` pauses, pass 0.4).
- `voice-gemini.sh <script.txt> <out-dir> [speed]`: the Google option, Gemini 3.8 Flash TTS with voice Charon → `voice.wav` (default speed 1.1). One API call for the whole script (steadier pitch than per-block calls), blank lines become `<long pause>` (the model picks the length, so beat gaps are not exact), the end-of-audio noise burst is trimmed by level, quiet hiss runs at the joins are gated, and the last response is cached. Needs internet and `GEMINI_API_KEY`; free tier is about 10 calls a day. Other voice: `GEMINI_TTS_VOICE=Kore`. Helper: `gemini_tts.py`.
- **Which voice engine: ask the owner every time** before any reel's voice step (use AskUserQuestion; the reel subagent can't ask, so the main session asks first and passes the answer): (1) **Gemini · Charon** (`voice-gemini.sh`): steadier voice in one call, internet and a daily quota, approximate pauses; (2) **Ming · UK_George** (`voice.sh`): local, exact 1.0 s beat gaps, no quota. Use one engine per reel; never mix them inside a reel. Check the output's end for glitches and the names for mispronunciations whichever engine is chosen.
- `add-audio.sh <reel.mp4> <voice.wav> <music> [music_start_s]`: voice + music bed (music 0.28, override with `MUSIC_VOL=0.35`), normalised for Instagram.
- `beats.py <track> [start_s] [length_s]`: librosa beat and onset times of a music track, so hook cuts and the payoff land on the beat (install librosa in the TTS venv). Optional: `--snap` snaps scene cuts to the beat (see `references/reels.md`, "Beat sync").
- `build-post-this.mjs <batch-dir>`: the posting sheet (Instagram, YouTube Shorts and Pinterest tables), built from `copy/`.
