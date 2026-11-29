# Project skills

The skills we wrote for this project live in `.agents/skills/`. Downloaded skills are listed under the skill that uses them. Download sources are recorded in `skills-lock.json`.

## idea-scout
Runs one pass for a single niche and writes 3–5 candidate site ideas to the pipeline. Each idea needs real evidence and must pass hard gates, including a check on existing competitors and on Google AI Overviews.
- Uses no downloaded skills. It hands its candidates to our own `idea-validate`.

## idea-validate
Builds an evidence dossier for one candidate idea, grades six signals, gives a confidence grade and checks the traffic.
- `to-spec` (Matt Pocock): turns a validated idea into a site spec (PRD).
- `research` (Matt Pocock): looks into deeper questions using primary sources.

## build-site
Builds a new site from a PRD using the house template, a real dataset and product links. Also covers the design and the phone/tablet pass.
- `frontend-design` (external): sets the visual direction for the niche.
- `domain-modeling` (Matt Pocock): fixes the terms in `CONTEXT.md` and records decisions in `docs/adr/`.
- `grilling` (Matt Pocock): stress-tests the plan with the owner before building.
- `to-spec` / `to-tickets` (Matt Pocock): splits the PRD into issues in `.scratch/`.
- `tdd` (Matt Pocock): builds features test-first.
- `code-review` (Matt Pocock): reviews the code against the repo's standards and against the spec.
- `research` (Matt Pocock): gathers facts for the dataset.

## board-game-guide
Writes an original four-level learn-to-play and strategy guide as a PDF, plus a free sample chapter for the site.
- `research` (Matt Pocock): sweeps the sources for rules and strategy.
- `handoff` (Matt Pocock): saves progress so a later session can resume a long guide.

## social-studio-insta
Makes a weekly Instagram batch for a live site: 2 carousels and 2 reels with a local voice-over (plus a launch reel in guide-launch weeks) and a daily Stories plan. Carousels render to PNGs, reels to MP4s. Instagram only (Pinterest was dropped 2026-11-27).

The useful parts of these skills are condensed into `references/` inside the skill, so the skill no longer loads them at run time:
- `hook-writer`, `viral-reverse-engineering` → `references/hooks.md`, `references/trends.md`
- `carousel-writer`, `listicle-and-roundup`, `infographic-and-data-viz`, `thumbnail-design` → `references/carousels.md`
- `short-form-video-script`, `reels-script` → `references/reels.md`
- `instagram-seo` → `references/captions-seo.md`
- `interactive-content`, `story-writer` → `references/interactive-and-stories.md`
- `humanizer`, `no-ai-slop` → `references/writing-rules.md`

It still reads `hyperframes` / `hyperframes-cli` / `hyperframes-registry` (HeyGen) directly for reel builds, with a targeted list in `references/hyperframes-recipe.md`. Voice-over: Ming-3.0-tts (MIT licence), run locally through mlx-audio (`voice.sh`). The account's own details live in `sites/<slug>/social/profile.md`.

Since 2026-11: every post gets its own design (no fixed templates); the renderer lints hooks, text size, word count and layout sameness. See `.agents/skills/social-studio-insta/references/design-playbook.md`.

## spread-site
Takes the owner through promoting a site outside Google, one channel at a time (Reddit, forums, directories, Q&A, YouTube), with draft posts written in the owner's voice.
- Uses no downloaded skills.

## expansion-deep-dives
Writes and fact-checks the plain-English "full breakdown" text for every expansion page on the buyer's-guide site, five games at a time. A small script (`scripts/batch.mjs`) keeps a progress file in the site (`.scratch/expansion-deep-dives/progress.json`), picks the next five unfinished games and splits each game's missing pages into writer chunks, so the work can continue across sessions. Per batch: writer subagents, then a rules checker and a fresh-reader subagent per chunk, then fixes and an editor read. All subagents run on Sonnet at high effort.
- Uses no downloaded skills. The text standard lives in the site: `sites/board-game-expansion-buyers-guide/docs/expansion-deep-dive-standard.md`.
