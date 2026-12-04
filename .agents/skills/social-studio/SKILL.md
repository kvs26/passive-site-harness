---
name: social-studio
description: Make a weekly social batch (2 carousels + 2 voiced reels, plus a launch reel in guide-launch weeks, plus daily Story stickers) for a live site's board-game account: trend radar, sourced research, scored hooks, HTML-rendered carousels and HyperFrames reels with a local voice-over, scroll-stopping thumbnails, ending in a ready-to-post sheet with Instagram, YouTube Shorts (catchy titles) and Pinterest (title + link) tables. Use when asked to "run social-studio", make Instagram/YouTube Shorts/Pinterest posts or reels, or a "social batch".
---

# Social Studio

One batch a week for one Instagram account. The same content is reused, unchanged, on **YouTube Shorts** (the reels) and **Pinterest** (reels as video pins, carousel slides as image pins). No new content is made for them; the posting sheet only adds a YouTube table (catchy titles) and a Pinterest table (title + link). **Agent researches, writes, designs and renders; the owner approves and posts.** Quality first: every post teaches or delights with real, sourced facts, and every design is made for that one post.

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
Slugs: `c1-…`, `c2-…` for carousels, `r1-…`, `r2-…` for reels, `l1-…` for the launch reel.

## The week
| Slot | Format | Day |
|---|---|---|
| Expansion | carousel, deep (8–10 slides), links to its site page | Mon |
| Trivia / history | reel, 45–70 s | Wed |
| Interactive | carousel (6–8 slides): guess, this-or-that, rate, spot the mistake | Fri |
| Strategy / fun fact | reel, 60–100 s | Sun |
| Launch (guide-launch weeks only) | promo reel, 25–45 s, free sample chapter only | launch day |

The profile's mix wins if it differs. Four different games, none covered in the last 3 batches (check the ledger). Any board game is fair; only the Expansion slot needs a site page. Stories every day: one text-only interactive sticker; on post days, reshare the post plus a sticker.

## Hard rules
- **Owner posts** on Instagram, YouTube and Pinterest. No bots, posting APIs or third-party schedulers. The agent never logs in to any of them; only light, logged-out, text-only reads.
- **Real facts only.** Every claim on a slide, in a caption or in the voice-over has a source link in `copy/<slug>.md`. No invented facts, stats, quotes, poll results or urgency.
- **Images:** no publisher art (box covers, card art, logos) as an image; names in text are fine. Text lives in HTML, never in AI images. Stock only with a commercial licence, recorded.
- **Paid guides stay paid:** only the free sample chapter, public facts and free site pages.
- **One game per post; the design looks like that game** (its setting, mood and mechanism, drawn with our own parts).
- **No repeated layout** in a batch. Shared parts are fine; shared composition is not. Lint failures are design bugs: redesign, never loosen `LIMITS`.
- **Hook and Concept card before any HTML.**
- **Stranger-proof:** every hook passes the stranger test (no game jargon a newcomer can't read, unless the picture shows it), and every post has a context line saying what the game is: right after the promise on a reel, slide 2 on a carousel (`references/hooks.md`, `reels.md`, `carousels.md`).
- **Catchy thumbnails:** every carousel cover and reel cover follows the thumbnail rules in `references/design-playbook.md` (curiosity or payoff in at most 4 big words, one huge focal object, bold colour clash, readable at 130 px). The reel cover is made once at 1080×1920 and reused as the YouTube Shorts and Pinterest cover.
- **Value rule:** every post leaves the viewer with something usable or shareable without clicking. Never withhold the answer to sell.
- **Music:** Meta Sound Collection tracks only (from `style-kit/audio/`), logged in `used.md`, no reuse within 3 batches, no seasonal tracks out of season.

## Owner touchpoints (only these three)
1. **Kickoff** (one message, at the start, before any work): results screenshots for the last batch (or "skip"); is a guide launching this week (game, date, are the page, sample and checkout live)?; batch start date (default: next Monday); any games wanted or banned; optional: 3–5 reel links that caught their eye. Then work without further questions until stop 2.
2. **Plan approval** (one message): the brief table (day · slot · game · hook · focal object + archetype · link), for each reel game its tag and post count (or "unread: please check in the app"; the owner replies with the counts alongside "ok"; under 50k means the game is swapped before any build), the 7-day Stories plan, and every reel script (format in `references/reels.md`). Build nothing until "ok"; apply edits, then build.
3. **Preview review:** `preview.html` plus a short list of open caveats. Loop on edits until approved, then write `post-this.md`.

## Steps
1. **Results** → `batches/<prev>/results.md`: a per-post table (views, reach, saves, shares, comments, follows, profile visits; reels add 3-second hold, average watch time, % watched), follower vs non-follower share, and "what to steer" (3 bullets). Add the post results to `site-gaps.md` rows. Skip if the owner skips.
2. **Trend radar** → `trends.md`. Read `references/trends.md`.
3. **Pick the 4 games** (+ the launch game): trends, ledger, slot fit, enough checkable material, a mix of weights (family, party, strategy, co-op). **Well-known check for reel games:** read each shortlisted reel game's Instagram tag page (`references/trends.md` §7); a game under 50k posts doesn't get a reel (swap it, or use it for a carousel). A count the agent can't read goes to the owner at stop 2. Log games with expansions but no site page in `site-gaps.md`.
4. **Research** → `research/<game>.md`, every fact linked; guide posts cite the free-chapter page.
5. **Hooks** → hook sheet in `plan.md`: 8 candidates per post across different mechanisms, scored; keep the winner and runner-up. Read `references/hooks.md`.
6. **Concept cards** → `plan.md`, one per post (hook, promise, focal object, game motif, archetype, palette + type, grid check). No archetype or dominant colour repeated. Read `references/design-playbook.md`.
7. **Write** captions, slide text, reel scripts, alt text and Stories → `copy/<slug>.md` (front-matter format at the top of `build-post-this.mjs`; include `yt_title` for each reel (3 catchy options, `references/youtube-pinterest.md`) and `pin_title` for every post) and `copy/stories.md`. Read `references/youtube-pinterest.md`, `references/carousels.md`, `references/captions-seo.md`, `references/interactive-and-stories.md`, `references/reels.md` (scripts). Then run `references/writing-rules.md` once on the final text. Facts and numbers never change in that pass.
8. **Stop 2: plan approval.**
9. **Build** in parallel subagents (below): carousels per `references/design-playbook.md` + `references/carousels.md`; reels per `references/reels.md` + `references/hyperframes-recipe.md`.
10. **Render and check:** `node .agents/skills/social-studio/render.mjs <batch-dir>` (lint, sameness, `preview.html`). Fix loop: up to 3 redesign rounds per post; the 3rd round rethinks the concept (less text, another archetype) instead of tweaking; still failing → show the owner.
11. **Design critique:** one fresh Opus subagent reviews every post with the playbook's critique list and `preview.html`. It must also rate every cover 1-5 for "would I stop scrolling?" against the thumbnail rules 9-12; any cover under 4 is redesigned before moving on. Apply its fixes, re-render.
12. **Final review:** one fresh Opus subagent checks facts against sources, links, safe zones, captions vs spoken words, the value rule and paid-guide content. Fix, then **stop 3**.
13. **Ship:** `node .agents/skills/social-studio/build-post-this.mjs <batch-dir>` (fix every problem it lists), log music in `audio/used.md`, append the games to `games-covered.md`. Remind the owner of the engagement habit (in `post-this.md`).

## Subagents and models
The main session (Opus) keeps the owner touchpoints, `plan.md`, hooks, scripts, all final text and decisions. Give every subagent the site path, the exact files to read, one output file, and "return ≤10 lines". Read its files; never trust a summary for facts.

| Work | Who |
|---|---|
| Trend gathering (BGG, Reddit, Instagram tag page as text) → `research/trends-raw.md` | 1 Sonnet subagent |
| Research facts, per 2 games | Opus subagents (or the main session) |
| One carousel: design → render → view every slide at full size → fix | 1 Opus subagent per carousel, given only its Concept card, copy, the kit and the list of archetypes/palettes already taken |
| One reel: voice → transcribe → build → check → render → mix → cover | 1 Opus subagent per reel |
| Design critique; final review | 1 fresh Opus subagent each |
| Re-render or fix render errors without changing the design | Sonnet subagent |

If a Sonnet subagent hits a creative call (text won't fit, layout breaks, motion needs a new idea), it stops and reports; Opus decides. Opus views every Sonnet-built output before the owner does.

## First run for a new site
Write `sites/<slug>/social/profile.md` (copy the structure of the existing one) and get it approved. Build the brand kit: a fresh trend check, then a palette bank (10–14 colours in 5–6 palettes), a font bank (6–8 pairings), the constants (wordmark, mark, safe zones) and SVG `parts/`, saved to `style-kit/kit.json`. Render a proof sheet of 6 covers that look nothing alike but share the kit; the owner approves. Set up the TTS venv (see `voice.sh`).

## Tools in this folder
- `render.mjs`: carousels → PNGs, lint, sameness, `preview.html` (grid at phone size, every slide, reels). See `README.md`.
- `voice.sh <script.txt> <out-dir> [speed] [gap_s]`: the profile's voice → `voice.wav` (default speed 0.95; blank lines in the script become `gap_s` pauses, default 1.0 s).
- `voice-gemini.sh <script.txt> <out-dir> [speed]`: the Google option, Gemini 3.8 Flash TTS with voice Charon → `voice.wav` (default speed 1.0). One API call for the whole script (steadier pitch than per-block calls), blank lines become `<long pause>` (the model picks the length, so beat gaps are not exact), the end-of-audio noise burst is cut, and the last response is cached. Needs internet and `GEMINI_API_KEY`; free tier is about 10 calls a day. Other voice: `GEMINI_TTS_VOICE=Kore`. Helper: `gemini_tts.py`.
- **Which voice engine: ask the owner every time** before any reel's voice step (use AskUserQuestion; the reel subagent can't ask, so the main session asks first and passes the answer): (1) **Gemini · Charon** (`voice-gemini.sh`): steadier voice in one call, internet and a daily quota, approximate pauses; (2) **Ming · UK_George** (`voice.sh`): local, exact 1.0 s beat gaps, no quota. Use one engine per reel; never mix them inside a reel. Check the output's end for glitches and the names for mispronunciations whichever engine is chosen.
- `add-audio.sh <reel.mp4> <voice.wav> <music> [music_start_s]`: voice + music bed, normalised for Instagram.
- `build-post-this.mjs <batch-dir>`: the posting sheet (Instagram, YouTube Shorts and Pinterest tables), built from `copy/`.
