Type: grilling
Status: resolved
Blocked by: 01, 02

## Question

How should the studio pick each video's topic so YouTube can match it to viewers with no history? Decide the rule (outlier-based topic mixing vs game fame vs search demand), the weekly research step, and how it replaces or reshapes the current "pick 4 famous games" step.

## Answer

**Rule: proven angle x famous game (or its expansions).** The angle is chosen first from this week's outliers, then matched to a game.

**Weekly mix (5 videos, shape of the 3 current types changes):**

| Slot | Count | Topic rule | Where |
|---|---|---|---|
| Long, search-led | 1 | Alternate weekly: this week a how-to of a famous game (already in production) with a proven-angle title (e.g. "How to play Catan in 8 minutes (and the 5 mistakes everyone makes)"); next week expansion-led (N mistakes buying X expansions, tier list, is it worth it); then repeat. The game can differ each week | YouTube |
| Famous game x proven angle | 2 | "Playing X wrong", N mistakes, rule fixes, from the outlier sheet | Instagram + Shorts (+ Pinterest) |
| Expansion-led short | 1 | Expansion x tier list / do NOT buy / combine them all | Instagram + Shorts |
| Trivia | 1 | Famous game trivia (worked on Instagram only) | Instagram only |

Expansions lead 2 of 5 videos; a famous game is the hook in the rest.

**Game selection:** match each angle to a game from a famous-with-expansions shortlist. The shortlist (CATAN, Ticket to Ride, Monopoly, Uno, Codenames, Wingspan, Carcassonne, Dominion) is only a starting list, NOT a limit: any well-known game with expansions and checkable rules can be used, and new games enter when the outlier sheet shows an angle working for them. Instagram tag check (50k posts) stays for trivia and "playing wrong" reels, dropped for the search-led long. Skip a game with a video in the last 6 weeks unless the angle is new. Facts must be checkable from the rulebook/sources (existing rule).

**Weekly research (automated by the skill, owner runs nothing manually):** each week the skill runs `yt-research.py` on angle phrases x shortlist games over the last 90 days, flags videos above about 5x channel subs into an outlier sheet, drops angles that stop working, picks that week's 2-3 angles, and logs per video the angle, game and the outlier it was modelled on.

Replaces the "pick 4 famous games" step (SKILL.md step 3).
