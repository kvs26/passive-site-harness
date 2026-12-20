## Destination

A revised `social-studio` skill (SKILL.md + references) that the owner can run next batch, built from evidence on what makes board-game YouTube videos break out. Target: a path to steady subscriber/follower growth (1K subs on YouTube, matching Instagram growth). YouTube and Instagram are both in scope; shared quality (topic, hook, story, visuals) is the common lever. Best YouTube video so far: 1,600 views.

## Notes

- Domain: board-game YouTube/Instagram channel for whichexpansion.com. Skill under change: `.agents/skills/social-studio/`.
- Owner view (16 Dec): improving quality on one platform should lift the other. Caution from our own 2026-12-13 data: trivia worked on Instagram only, the how-to worked on YouTube only, so ticket 05 must test what transfers and what is platform-specific.
- Seed video: https://www.youtube.com/watch?v=oKRJ0kiHHLw (transcript analysed in chat). Its thesis: new channels get matched by *topic* before packaging; copy proven topics/outliers in the niche (weekly one-hour "strategy master sheet" of over-performers), then win on packaging and viewer satisfaction (break niche visual monotony, low cognitive load, unique visuals).
- Consult: `social-studio` references (`story-craft.md`, `trends.md`, `longform.md`), `yt-research.py`, `research` skill for research tickets, `grilling` + `domain-modeling` for HITL tickets.
- Plan, don't do (overridden, owner 20 Dec): tickets decide, and once the last ticket is resolved the skill edits to `social-studio` (SKILL.md, `story-craft.md`, `reels.md`, `longform.md`, `hooks.md`, `trends.md`) are done in the same effort from the Decisions so far, without more tickets.
- Line-by-line analysis means: transcript + timestamps, hook, structure beats, retention devices, packaging, per video.

## Decisions so far

<!-- one line per resolved ticket -->

- [01 Outlier corpus teardown](issues/01-outlier-corpus-teardown.md): 12 YouTube teardowns in `research/01-teardowns/` (see SYNTHESIS.md). Topic beats channel size; specific numbers/completeness in titles; payoff or claim in the first 10 s; repeating mini-format per item; "mistakes"/"ranked" frames. Instagram reel teardowns not done yet.
- [02 Topic demand outliers](issues/02-topic-demand-outliers.md): 30 outliers and 10 patterns in `research/02-topic-outliers.md`. "Tested on N million games" simulations (YouTube only), "you're playing X wrong" Shorts, "N mistakes"/"do NOT buy", expansion tier lists. Best mixes: expansion x "N mistakes"/"do NOT buy", expansion x tier list, famous game x "playing wrong". Instagram data was thin (no dates/followers).
- [03 Own data export](issues/03-own-data-export.md): Our data in `social/own-data/SUMMARY.md`. 6.8K Shorts views but 12 subs and 5 returning viewers; reach is non-follower (Shorts feed 86%, IG 94-97%), conversion is the gap. Search is the second source. UNO "playing wrong" is the one piece with real sends.

- [04 Topic selection system](issues/04-topic-selection-system.md): Proven angle x famous game, angle chosen first from a weekly auto-built outlier sheet (skill runs `yt-research.py`, ~5x subs flag). 5 videos: 1 long (alternates weekly: how-to with proven-angle title, then expansion-led; game can differ), 2 famous-game x angle shorts, 1 expansion-led short, 1 trivia (Instagram only).

- [05 Experience and packaging](issues/05-experience-and-packaging.md): Faceless with series frame (Playing It Wrong, Expansion Verdict, How to Play); Shorts 40-60 s and 100-140 words; repeatable number-led long-form titles with a fixed thumbnail frame; one idea on screen at a time, own drawn art.

- [06 Subscriber conversion](issues/06-subscriber-conversion.md): Shorts end-card with series playlist + next episode (short spoken line ok, no "like and subscribe"); pinned comment links to long-form; long-form end screens; track subs per 1K views (baseline ~1.8); Instagram keeps Rules Court, "Follow for <series>" end-card; hold the 5-video mix for 4 batches.

## Not yet specified

(Nothing left: the mix question was settled by ticket 06, hold 4 batches then judge.)

## Out of scope

- Monetisation/YPP mechanics.
- Paid guide sales funnel and site changes.
