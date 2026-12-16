# 02 Topic outliers, board-game YouTube (last 90 days) + Instagram

Run 16 Dec 2026. Window: published 18 Sep to 15 Dec 2026. Source: YouTube Data API v3 (about 24 searches, relevance order, English; subs read from the channels API on the day, so a channel's subs at upload time may have been lower). Instagram: logged-out tag page only.

## Method and limits

- Ratio = views / current subscribers. Channel median views is NOT available from the API calls I made (would need per-channel video lists), so ratio is a proxy. Medians: unknown.
- Search is relevance-ordered, not "top by views", so this is a sample, not a census. Wrong-niche hits (chess, GTA, Warhammer 40K, exam shorts) were dropped except where they show a topic pattern.
- Tiny channels (under 50 subs) show huge ratios but one Short being shown to a few thousand people is weak evidence. Treat as "angle accepted by the algorithm", not proof of demand.
- Hidden or unknown fields are marked unknown.

## Outlier table (board-game topics only)

Ratio = views/subs. Format: S = Short, L = long.

| # | Title | Channel | Subs | Views | Published | Topic | Angle | Ratio | URL |
|---|-------|---------|------|-------|-----------|-------|-------|-------|-----|
| 1 | The Best Catan Strategy, Tested on 200 Million Games (L 12m) | Perfect Play | 12.9K | 772,990 | 2026-10-31 | CATAN | simulation / "tested on N million games" | 60x | https://www.youtube.com/watch?v=3XLDKvhrIjk |
| 2 | The Best Monopoly Strategy, Tested on 300 Million Games (L 8m) | Perfect Play | 12.9K | 3,255,965 | 2026-10-13 | Monopoly | simulation | 252x | https://www.youtube.com/watch?v=S_2eVAaw1UM |
| 3 | I Made 13 Ticket to Ride Strategies Fight for 200 Million Games (L 13m) | Perfect Play | 12.9K | 252,801 | 2026-11-07 | Ticket to Ride | simulation, strategies "fight" | 20x | https://www.youtube.com/watch?v=E05MAjOyEaI |
| 4 | Catan Pro Reacts to "Best Catan Strategy..." (L 23m) | DandyDrew - Catan | unknown | 120,925 | 2026-11-04 | CATAN | reaction to the outlier above | unknown | https://www.youtube.com/watch?v=5PTM5PdqyVw |
| 5 | I Solved Every Board Game (L 29m) | Mark Rober | 88.4M | 29,269,931 | 2026-10-24 | many classics | "solved" / maths + spectacle | 0.33x (absolute giant) | https://www.youtube.com/watch?v=26P1KyvrmjI |
| 6 | what is a "strategy" game? (S) | House Rules Games | 37.1K | 2,804,428 | 2026-10-13 | strategy-game definition (NYT list reaction) | hot take / definitional debate | 76x | https://www.youtube.com/watch?v=bx9xNftg8vc |
| 7 | do NOT buy this board game (and what to buy instead) (S 1m40) | House Rules Games | 37.1K | 87,510 | 2026-10-28 | buying advice | "do NOT buy" + alternative | 2.4x | https://www.youtube.com/watch?v=itELPfwO9r0 |
| 8 | number 1 is a bait. I'm SORRY (S) | House Rules Games | 37.1K | 57,273 | 2026-11-24 | ranked list | list with twist ending | 1.5x | https://www.youtube.com/watch?v=ZsHQkxF681M |
| 9 | 10 Mistakes You'll Make Buying Board Games (L 27m) | Actualol | 154K | 384,977 | 2026-09-25 | buying | numbered "mistakes" | 2.5x | https://www.youtube.com/watch?v=cwt6cmT4VLo |
| 10 | DO NOT Make These 5 Mistakes As A New Board Gamer... (L 7m) | Board Game Apothecary | 251 | 34,136 | 2026-11-12 | new-player habits | numbered "DO NOT make these mistakes" | 136x | https://www.youtube.com/watch?v=4-5nGDfKqYI |
| 11 | 10 Board Games That Are Worth Learning (L 23m) | Banter and Boards | 14.8K | 157,286 | 2026-09-17 | recommendations | "worth learning" list | 10.6x | https://www.youtube.com/watch?v=mNE8so40SLc |
| 12 | WORST Board Game Things to cheap out on (Tier List) (L 16m) | Shelfside | 57.2K | 104,192 | 2026-09-28 | accessories/buying | tier list, "worst" | 1.8x | https://www.youtube.com/watch?v=bvfjDC-Emnk |
| 13 | Mr. Dev Card (Mr. Brightside Catan Parody) (S) | Cantina Thirteen | 60.3K | 1,065,840 | 2026-11-12 | CATAN | song parody | 17.7x | https://www.youtube.com/watch?v=_FNwQp6aHek |
| 14 | Playing All The Century Expansions (S) | Cantina Thirteen | 60.3K | 65,211 | 2026-11-13 | expansions (Century) | all expansions in one game | 1.1x | https://www.youtube.com/watch?v=rysVy9HpQ0A |
| 15 | You are Playing Monopoly Wrong and It Ruins the Game (L 1h53) | Fact Quickie | 190K | 73,370 | 2026-11-21 | Monopoly | "playing wrong" | 0.39x (not an outlier) | https://www.youtube.com/watch?v=u9JwsBYBOVc |
| 16 | You're Playing Monopoly Wrong (Pt 2) (S) | Nott4Nothin' Podcast | 34 | 8,385 | 2026-12-08 | Monopoly | "playing wrong" | 247x (tiny channel) | https://www.youtube.com/watch?v=DN2kyPk8DTU |
| 17 | You've Been Playing Uno WRONG, The Real Rules in 60 Seconds (S) | Turn Zero | 10 | 9,536 | 2026-09-30 | Uno | "playing wrong" | 954x (tiny) | https://www.youtube.com/watch?v=FZOxbOtesgk |
| 18 | You play UNO wrong: the official rules (S) | BGameShopper | 8 | 1,741 | 2026-12-04 | Uno | "you play X wrong: 3 official rules"; same template for Catan 1,276, Jenga 1,024, Monopoly 931 views | 218x (tiny) | https://www.youtube.com/watch?v=SutR1qCt32o |
| 19 | Catan expansions tier list (my ranking) (S) | Game Night Guide | 4 | 2,138 | 2026-11-06 | Catan expansions | tier list ranking | 534x (tiny) | https://www.youtube.com/watch?v=KhJuFTjzL40 |
| 20 | three catan expansions on one board: cities and knights, seafarers (S) | Becca Barkhouse | 79 | 3,159 | 2026-12-04 | Catan expansions | combine expansions (visual) | 40x | https://www.youtube.com/watch?v=rv7HBE5sMjg |
| 21 | How Do You Play Ticket to Ride and Win More Games Without Making Beginner Mistakes? (S) | UK Gaming Magazine | 76 | 2,114 | 2026-10-29 | Ticket to Ride | beginner mistakes | 28x | https://www.youtube.com/watch?v=PgKBXEfZm7o |
| 22 | UNO aur UNO Flip kaise khelein? Rules 1 minute mein (S, Hindi) | PiRSquare | 21 | 22,481 | 2026-11-02 | Uno | 1-minute rules, Hindi | 1,070x (tiny, non-English) | https://www.youtube.com/watch?v=cL7PfBDjwc4 |
| 23 | How to Play Codenames? The Rules Made Simple (S) | BG Events | 144 | 2,898 | 2026-11-20 | Codenames | how to play, short | 20x | https://www.youtube.com/watch?v=zx91KwvLQFo |
| 24 | Winning at Wingspan (S) | Cantina Thirteen | 60.3K | 33,006 | 2026-10-17 | Wingspan | strategy short | 0.55x (below its channel) | https://www.youtube.com/watch?v=ZGShf_vnKS8 |
| 25 | Wingspan Pocket Review: Better Than Wingspan? (S) | Meeple AF | 749 | 2,435 | 2026-10-12 | Wingspan | "better than X?" review | 3.3x | https://www.youtube.com/watch?v=G3YELjm7L6o |
| 26 | Catan Rules You're Probably Getting Wrong (L 9m) | Game Night Court | 396 | 1,391 | 2026-11-21 | CATAN | "rules you get wrong" | 3.5x | https://www.youtube.com/watch?v=Ikfau0AL9YM |
| 27 | Twilight Imperium Rules Mistakes 4 (L 48m) | Cardboard Crash Course | 9.48K | 11,761 | 2026-11-03 | Twilight Imperium | rules mistakes (series part 4) | 1.2x | https://www.youtube.com/watch?v=0LYxquVC_O4 |
| 28 | Best Board Game Expansions Coming to Retail in November, 2026 (L 15m) | Grant Lyon | 28.5K | 4,402 | 2026-11-24 | expansions | monthly roundup | 0.15x (monthly series is weak) | https://www.youtube.com/watch?v=YwrXWX_GkVc |
| 29 | Harmonies: Crescendo Review...Is It Worth It? (L 15m) | Liege of Games | 18.3K | 35,911 | 2026-10-05 | expansion review | "is it worth it?" | 2.0x | https://www.youtube.com/watch?v=GPlKEHASSCU |
| 30 | Giant YouTuber Board Game In Real Life! (L 41m) | Ben Azelart | 52.2M | 23,042,471 | 2026-10-18 | giant real-life board game | spectacle challenge | 0.44x (absolute giant) | https://www.youtube.com/watch?v=pj3Y_M94hPM |

Not outliers (checked for contrast): Perfect Play copycats "Best Ticket to Ride Strategy, Tested on 100 Million Games" (Board Odds, 813 views / 518 subs), same for Thanh Nguyen (763 / 225). Catan expansion Shorts and unboxing from other tiny channels sit at 300 to 700 views. "Worth it" Wingspan Shorts from The Honest Buy: 125 to 555 views.

## Patterns (recurring)

1. **Simulation / "tested on N million games" for a famous game.** Perfect Play on Monopoly (3.26M), Catan (773K), Ticket to Ride (253K) from a 12.9K channel. A Catan pro reacting to it got 121K. Copycat simulations from 500-subscriber channels got under 1K, so the idea needs real execution, not just the title. (Rows 1-4.)
2. **"You're playing X wrong" / official rules.** Many tiny channels have 1K to 22K views on Uno, Monopoly, Catan, Jenga Shorts, so the algorithm accepts it for famous games. The one long video by a 190K channel got only 73K. Pattern is Short-shaped, not long. (Rows 15-18.)
3. **Numbered mistakes ("N mistakes", "DO NOT make these").** 385K at 154K subs, 34K at 251 subs, plus 21 and 26 (Ticket to Ride, Catan) in small numbers. Aimed at buyers and new players, not at one game. (Rows 9, 10, 21, 26.)
4. **Hot-take / definitional or "do NOT buy" Shorts.** House Rules Games: 2.8M, 87K, 57K from a 37K channel. Instagram has the same account with the strategy-game reel at 6.4M. (Rows 6-8.)
5. **Tier lists and rankings (accessories, expansions).** Shelfside 104K (1.8x), Game Night Guide expansion tier list 534x on 4 subs. Monthly "best expansions coming to retail" is weak (0.15x). (Rows 12, 19, 28.)
6. **Famous-game humour / music parody.** Catan "Mr. Dev Card" 1.07M at 60K subs. (Row 13.)
7. **"Worth learning / worth it / better than X" list or verdict.** 157K at 14.8K subs for worth-learning list; expansion "is it worth it" reviews are 2x. Single-game "Worth it in 2026" Shorts from a 20-sub channel are under 600. (Rows 11, 25, 29.)
8. **Combine / show all expansions in one visual.** Becca Barkhouse 3 Catan expansions on one board (40x), Cantina Thirteen all Century expansions (65K, 1.1x). Directly relevant to expansion focus; small sample. (Rows 14, 20.)
9. **Giant real-life board game and couple/challenge format (creator spectacle).** Tens of millions of views but from channels of 26M to 88M subs; not a replicable topic for a small channel, listed for completeness. (Rows 5, 30; IG couples challenge below.)
10. **Famous game x single named strategy for a pro audience (Catan ore/wheat setups).** DandyDrew has many 30K to 49K videos in 90 days; subs unknown so ratio unknown.

Weak signals: Codenames and Wingspan strategy/how-to videos were mostly below 3K views (except Cantina Thirteen's parody-like channel 33K). Search for "Catan expansions" returned only small channels, the highest 3,159 views (so expansions are not yet owned by anyone, but also not proven high-demand).

## Candidate mixes (topic x angle)

| Mix | Evidence | Platform |
|-----|----------|----------|
| Famous game x "simulated N million games" (e.g. "best Catan expansion/Seafarers strategy, tested on N games") | Patterns 1; only works if we have the sim | YouTube only (long; 8 to 13 min) |
| Famous game x "you're playing X wrong, 3 official rules" (Catan, Monopoly, Uno, Ticket to Ride, Codenames, Wingspan) | Pattern 2; our own trivia worked on Instagram | Both (Short/Reel, under 60s) |
| Expansions x "N mistakes / do NOT buy these" (e.g. "5 mistakes buying Catan expansions") | Patterns 3 and 4 | Both (Short and long) |
| Expansions x tier list / "which one first" (Catan, Ticket to Ride, Wingspan) | Pattern 5 (534x on a tiny channel, 1.8x Shelfside) | Both |
| Expansions x "combine them all on one board" | Pattern 8, rows 14 and 20 | Both (visual) |
| Hot take x "what counts as X" or "do NOT buy X" | Pattern 4 | Both (House Rules is on both) |
| Famous game x parody/song | Pattern 6, 1 data point | Instagram probably; unverified |
| "Is X expansion worth it?" verdict | Pattern 7 (2x) | YouTube; Instagram unknown |
| Monthly expansions roundup | Pattern 5 (0.15x) | Avoid |

## Instagram (logged-out text read)

Not blocked: https://www.instagram.com/explore/tags/boardgames/ redirects to /popular/boardgames/ and renders. It shows "41M reels", a topic-pill list (boardgame, solo boardgames, boardgame meme, boardgame tavern, boardgame cafes) and about 12 popular reels with view counts. Limits: it is an "all-time popular" list, no dates (post dates unknown, reel IDs not decoded), no follower counts, so no outlier ratios. Views as shown:

| Account | Views | Topic/angle (from caption) | URL |
|---------|-------|----------------------------|-----|
| games.4two | 46.8M | couples challenge "Can We Get From Fire to Cold?!" | https://www.instagram.com/reel/DfdXf_lqoZr/ |
| tiktokboardgames (verified) | 10.5M | sponsored showcase, "A Staccing game like no other" (Uno-like card game) | https://www.instagram.com/reel/DcMsxtgJXco/ |
| houserulesdallas | 6.4M | "what is a 'strategy' game?" (same video as YouTube row 6) | https://www.instagram.com/reel/ (id not captured) |
| tiktokboardgames | 5.4M | sponsored Fire Tower deluxe showcase | https://www.instagram.com/reel/C05kPgcsG7S/ |
| never.bored.gaming | 1.8M | "most BEAUTIFUL version of classic Labyrinth" (visual / edition) | https://www.instagram.com/reel/Dbrl4RGv5Yp/ |
| kovraystudios | 1.8M | lifestyle "game weekend" | https://www.instagram.com/reel/DE7xLa-vdA8/ |
| bettermoodboardgames | 468K | indie Kickstarter "left me speechless" | https://www.instagram.com/reel/DbD6WtiyJhM/ |
| tiktokboardgames | 353K and 79.5K | sponsored showcases; same account ranges 79K to 10.5M, so topic matters | https://www.instagram.com/reel/DgdJVcUpm4M/ |
| boards4stories | 10.9K | Defenders of the Wild + expansion unboxing (low) | https://www.instagram.com/reel/DVgdLxpCENF/ |

Instagram observations: (a) couple/challenge and one-line "game night" reels dominate and match YouTube Shorts (Nate and Casey B 6.4M, Funny Game Challenge 37K); (b) the same hot-take video won on both platforms (House Rules); (c) expansion-specific reel (boards4stories) had 10.9K, an expansion unboxing from Chip Theory on YouTube had 13K; (d) beautiful-edition visuals and "new, surprising game" showcases perform at 1.8M and up when from a large account; (e) no "playing wrong" or simulation reels showed in the popular grid (absence in a top-12 sample, not proof). Hashtag reach was not read beyond "41M reels".

## Quota and process notes

About 24 searches plus channel/stat lookups used (about 2,400 units plus under 100). A first batch run was interrupted mid-way by terminal sharing, so the last query in the second batch ("board game strategy mistakes") returned nothing. Key not printed.
