# Trend radar

Find what board-game people care about this week and how winning posts present it. Copy the mechanism, never the post. Fetch as text only: no screenshots of our own, no login, no automation. **Open pages with Playwright first** (the Playwright MCP browser, `context.newPage()`, read the text); curl, fetch_webpage and r.jina.ai are the fallback only. Never dismiss or bypass a login modal; read what loads.

## Who does what
- **Subagent** gathers raw text (lists, titles, counts, links, dates) into `research/trends-raw.md`. No analysis.
- **Main session** does the teardown and writes `trends.md`.

## 1. Topic trends (what)
| Source | How | Take |
|---|---|---|
| BGG The Hotness | https://boardgamegeek.com/xmlapi2/hot?type=boardgame (or /hotness) | rank, name, year |
| r/boardgames top of the week | https://www.reddit.com/r/boardgames/top.json?t=week&limit=25, generic User-Agent | title, score, comments, link |
| Calendar | next 2–3 weeks | holidays and gift dates, conventions (Essen Spiel, Gen Con), releases and reprints, game anniversaries |

## 2. Format trends (how)
1. **Our results first.** From the latest `results.md`, take the top 2 posts by shares and saves. For reels add 3-second hold (or YouTube % stayed to watch), average watch time, % viewed and shares per 1,000 views. Our data outranks anyone else's.
2. **One Instagram read.** Fetch https://www.instagram.com/explore/tags/boardgames/ once, logged out (it redirects to /popular/boardgames/). Take each reel's view count, caption and link.
3. **Owner examples (optional).** 3–5 reel links or screenshots the owner pastes.

## 2a. Hook research (added 2026-12-06)
A subagent gathers, as text, the top 15 board-game Shorts/reels of the last 30 days by views. **Use `yt-research.py`** (YouTube API; `search "board game" --short --days 30`, `search "how to play <game>" --short --days 180`) for YouTube, and the Instagram tag page for Instagram. For each: first spoken or on-screen line, format (claim, mistake, number, challenge, how-to), length, views, channel size. The main session tags the hook type and adds the proven ones to the swipe file with the source link. Also pull the transcript of the top 3 (`yt-dlp --skip-download --write-auto-subs --sub-langs en`) and break each into the story spine from `story-craft.md` (claim, stake, turn, payoff, ending), with length, word count and words per second. No login; never copy a hook word for word.

## 2b. Topic demand (added 2026-12-06)
For each shortlisted reel game, read YouTube search autocomplete and the first results page as text for `how to play <game>`, `<game> setup`, `<game> mistakes`, `<game> rules`. Record the suggestions that appear and the view counts of the top 3 results. How-to and trivia topics are chosen from these, not from taste. Log in `trends.md`.

## 2c. Competitor channels (added 2026-12-06)
List 5–10 board-game channels with a similar size (under about 50k subscribers) or that grew fast, with their best 3 Shorts/reels by views. Record hook, length and thumbnail style (object, text, colour). The main session writes 3 lines: what they share, what we can use, what we won't copy. Refresh monthly; keep the table in `trends/swipe-file.md` under "Competitors".

## 3. Teardown (transcript-only method for a Short or reel)
Work only from what you can see and name what you can't (pacing, edit, audio).
1. **Intake:** the hook line, a timed transcript (`yt-dlp --skip-download --write-auto-subs --sub-langs en`), on-screen text from a few frames, views, likes, comments, channel size, age, length and the top 5 comments. Log the gaps.
2. **Layer notes, one line each:** hook, story spine (claim, stake, turn, payoff), the re-hook if any, the ending or loop, and the share trigger.
3. **Cut test:** delete each beat in turn. Does the claim still pull? Tag each layer DRIVER (cannot lose it), SUPPORTING, INCIDENTAL or CONFOUND.
4. **Comment check:** top comments show the real trigger (arguing, tagging a friend, "I never knew"). With no comments, grade the trigger as unproven.
5. **Confounds:** views per subscriber, age, a trending moment, a channel that always overperforms. Flag it non-replicable if a big channel or a one-off explains it. One example is an anecdote; a mechanism needs 2+ examples or our own result.
6. **Narrator voice:** note sentence length, how facts are introduced, where the humour sits and the specific details. This feeds our voice; it is never a copy.
7. **Mechanism and our version:** one sentence on the lever, then the same lever on our topic with a real sourced fact. If it reads as their post with the names changed, start again.

## 4. Swipe file
`sites/board-game-expansion-buyers-guide/social/trends/swipe-file.md` holds one row per proven mechanism. Each week add or update a few rows and retire stale ones (not seen in 8 weeks, or flopped twice for us). Never start over.

| Mechanism | Evidence | Last seen | Our result when used |
|---|---|---|---|

## 2d. Weekly outlier sheet (owner decision 2026-12-20)
The skill builds this itself each batch, before picking games: run `yt-research.py` for board-game Shorts and long videos (`search "board game" --short --days 30`, plus `search "<game> expansion"`, `"playing <game> wrong"`, `"<game> mistakes"` for shortlisted games) and flag **outliers = views at least about 5x the channel's subscriber count**. Write the sheet into `trends.md`: video, channel size, views, angle, length, link. Pick the **angle first** (proven: "playing X wrong", "N mistakes" / "do NOT buy", expansion tier list, "tested on N million games" for YouTube only), then the famous game. Topic beats channel size; copy the proven topic, win on packaging. Evidence: `.scratch/board-game-channel-growth/research/02-topic-outliers.md`.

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
Reels reach strangers, and strangers only stop for games they have heard of (owner decision 2026-12-06: reels use famous games: CATAN, Ticket to Ride, Monopoly, Uno, Codenames, Exploding Kittens, Carcassonne, Wingspan and similar; the carousel can use a lesser-known game from the site's top-traffic list). For each shortlisted reel game:
1. Fetch `https://www.instagram.com/explore/tags/<gamename>/` once, logged out, as text (e.g. `catan`, `tickettoride`, `wingspan`). Note the post count.
2. **Pass: 50k posts or more.** Under that, don't make a reel for the game: swap it, or use it in a carousel (carousels may use lesser-known games).
3. If the count can't be read (login wall, no number), **ask the owner to look it up in the app (search > Tags) and reply with the number**; mark it "unread" in `plan.md` until then. Don't judge by recognisability and never invent a count.
4. Record game, tag, count and pass/fail in `trends.md`. 50k is a starting threshold; adjust it from `results.md` once reels of different fame have run.

## Rules
- Every fact in a post is real and sourced. A trend is a reason to post, not a source.
- Any board game is fair; a hot game with no site page still gets a post.
- No publisher art, even if the trend post used it.
- Small account: prefer mechanisms that worked for accounts under 10k or for us.
