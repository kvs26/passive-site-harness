# Trend radar

Find what board-game people care about this week and how winning posts present it. Copy the mechanism, never the post. Fetch as text only: no screenshots of our own, no login, no automation. Never dismiss or bypass a login modal; read what loads.

## Who does what
- **Sonnet subagent** gathers raw text (lists, titles, counts, links, dates) into `research/trends-raw.md`. No analysis.
- **Opus** does the teardown and writes `trends.md`.

## 1. Topic trends (what)
| Source | How | Take |
|---|---|---|
| BGG The Hotness | https://boardgamegeek.com/xmlapi2/hot?type=boardgame (or /hotness) | rank, name, year |
| r/boardgames top of the week | https://www.reddit.com/r/boardgames/top.json?t=week&limit=25, generic User-Agent | title, score, comments, link |
| Calendar | next 2–3 weeks | holidays and gift dates, conventions (Essen Spiel, Gen Con), releases and reprints, game anniversaries |

## 2. Format trends (how)
1. **Our results first.** From the latest `results.md`, take the top 2 posts by shares and saves. For reels add 3-second hold, average watch time and % watched. Our data outranks anyone else's.
2. **One Instagram read.** Fetch https://www.instagram.com/explore/tags/boardgames/ once, logged out (it redirects to /popular/boardgames/). Take each reel's view count, caption and link.
3. **Owner examples (optional).** 3–5 reel links or screenshots the owner pastes.

## 3. Teardown (5 questions per example)
Work only from what you can see. Name what you can't (pacing, audio).
1. **First second:** what does the first frame and line show?
2. **Load-bearing part:** remove each feature in turn. Does it still pop? The 1–2 parts it can't lose are the drivers; the rest is noise.
3. **Share trigger:** why did people send it? Identity, high-arousal emotion (awe, anger, laughter), social currency, practical value, relatability, story. No trigger means views, not shares.
4. **Confounds:** big account, luck, a one-off moment. One example is an anecdote; a mechanism needs 2+ examples or our own result.
5. **Our version:** same mechanism, our topic and a real sourced fact. If it reads as their post with the names changed, start again.

## 4. Swipe file
`sites/board-game-expansion-buyers-guide/social/trends/swipe-file.md` holds one row per proven mechanism. Each week add or update a few rows and retire stale ones (not seen in 8 weeks, or flopped twice for us). Never start over.

| Mechanism | Evidence | Last seen | Our result when used |
|---|---|---|---|

## 5. Weekly output
`sites/board-game-expansion-buyers-guide/social/batches/<id>/trends.md`, one page, about 5 rows. **Every row lands in a post slot or is dropped.**

| Trend | Evidence (link, number) | Why it spreads | Our post (slot · game · hook draft) | Use by |
|---|---|---|---|---|

Hook drafts here are candidates for the hook sheet, not finals.

## 6. Site gaps
A game that comes up with expansions but has no site page goes into `sites/board-game-expansion-buyers-guide/social/site-gaps.md`. Log only; never edit the site.

| Game | Expansions | Why it came up | Post | Post result |
|---|---|---|---|---|

## 7. Well-known check (reel games only)
Reels reach strangers, and strangers only stop for games they have heard of. For each shortlisted reel game:
1. Fetch `https://www.instagram.com/explore/tags/<gamename>/` once, logged out, as text (e.g. `catan`, `tickettoride`, `wingspan`). Note the post count.
2. **Pass: 50k posts or more.** Under that, don't make a reel for the game: swap it, or use it in a carousel (carousels may use lesser-known games).
3. If the count can't be read (login wall, no number), mark it "unread" in `plan.md` and in the stop-2 message so the owner can look it up in the app (search → Tags) and reply with the number; until then judge by plain recognisability (would a non-hobbyist know the name?). Never invent a count.
4. Record game, tag, count and pass/fail in `trends.md`. 50k is a starting threshold; adjust it from `results.md` once reels of different fame have run.

## Rules
- Every fact in a post is real and sourced. A trend is a reason to post, not a source.
- Any board game is fair; a hot game with no site page still gets a post.
- No publisher art, even if the trend post used it.
- Small account: prefer mechanisms that worked for accounts under 10k or for us.
