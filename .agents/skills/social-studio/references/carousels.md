# Carousels

What the slides say, and in what order, for the Expansion and Interactive slots. Layout, archetypes and imagery: design-playbook.md. Size and word limits: the `render.mjs` lint.

## 1. Lock one idea and one goal
- One idea, stated in one sentence. Two ideas make two posts.
- One goal: **saves** (worth keeping), **comments** (a question people want to answer), **sends** ("this is so you") or **follows** (the carousel is a chapter of something worth following). It picks the structure and CTA.
- Write the spine first: "cover promises X → one slide per Y → payoff → CTA". No spine, no carousel.
- One fact on its own is a reel, not a carousel.

## 2. Cover = hook + promise
- The hook stops the scroll. The promise says what the swipe pays: "3 Wingspan expansions, ranked by table time →".
- One focal point. It must read in under 1 s at ~130 px grid width. Squint at it, then check it in greyscale: the hook still pops.
- High contrast between hook and background. Allow 0–4 punchy words beyond the hook (a number, a label). Nothing else competes.
- Keep the cover's promise. No bait.
- **Stranger-proof:** the hook passes the stranger test (`hooks.md`): no game jargon unless the cover's picture shows it.
- **Game kicker:** a small line naming the game and its kind ("Kingdomino · family board game", ≤5 words, ≥26 px, quiet tier). It counts toward the cover's 18-word limit.

## 2a. Slide 2 = context line (required)
- The first swipe tells a stranger what the game is before any content: 1–2 sentences (15–25 words) and a picture (a mini board, a piece, a hand of cards). The first sentence names the game and its kind ("Kingdomino is a family board game."). Strategy and expansion posts say how it plays (what you build or race for, and the pieces the later slides name). Interactive posts say what the game is in one line, then the rules of the quiz.
- Every game term on later slides is defined here or shown in a picture before it's used.
- This slide still gives something on its own; it isn't filler. Count it in the slide total (8–10 deep, 6–8 light). (Owner decision 2026-11-28.)

## 3. Pick a structure
| Structure | Shape | Suits |
|---|---|---|
| How-to | one step per slide → result | Expansion (setup, buy order) |
| List / ranking | one entry per slide | Expansion |
| Myth-bust | one myth flipped per slide | Expansion; Interactive (spot the mistake) |
| Before → after | base game, then what the expansion changes | Expansion |
| Duel / this or that | A vs B on stated criteria → verdict | Expansion (vs); Interactive |
| Story | beats with tension (claim, stake, turn, payoff per `story-craft.md`) → lesson | trivia and history carousels; Interactive |
| Framework | name a model, one part per slide | Expansion ("who it's for") |
| Quiz / guess | clue → clue → reveal | Interactive |

## 4. Slide rules
- One idea per slide: headline ≤12 words plus at most one support block. Put the point in the headline.
- Let a picture carry the information: a diagram, a count, a side-by-side, a mini board. If a slide needs a paragraph, split it into two slides.
- Same palette and type on every slide, a different composition on each (design-playbook.md). All text is HTML, never in an image.
- Pull forward before the payoff ("the last one is the one most tables skip →"), and plant a pull-forward line on slides 2 and 3 as well. Every slide still gives something on its own. No filler slides.
- The idea sets the slide count: 8–10 for a deep one, 6–8 for a light one. Never pad to a number.

## 5. Payoff and CTA
- Second-to-last slide: the payoff (verdict, summary or answer).
- Last slide: one ask only, matched to the goal and to this post's content ("Send this to the person who always wins Catan", not a generic line), taken from profile.md where it fits, plus the handle. For a follow goal, give a real reason ("next week: the rule that decides Ticket to Ride"). The link lives in the bio.

## 6. Lists and rankings
- The number follows the good entries. A tight 5 beats a padded 10, because the weakest entry sets the quality of the whole list.
- Rank by criteria you state on the cover or slide 2 ("ranked by how much it changes a 4-player game").
- Put the best or most surprising entry first.
- Each entry has the same shape: what it is, why it matters, and one specific detail (player count, play time, a named mechanic, a number).
- Our rankings are opinions. Label them "our picks" and give the reason. Never invent a ranking, review or price; prices are MSRP with a date in `data-fine`.

## 7. Data and numbers
- The headline states the takeaway ("A 7 comes up once every 6 rolls"), not a label ("Dice odds").
- One chart, one message. Bars start at zero. No 3D, no cropped axis, no cherry-picked range.
- For one or two numbers, show a big number instead of a chart.
- Label bars directly. Use a colour-blind-safe palette and never colour alone: add labels, position or pattern.
- Put the source and date on the slide in `data-fine`. Use real data only. If the honest chart is dull, ship the honest chart.

## 8. Interactive carousels
- The ask does a job for the viewer: it tests what they know, settles a real table argument, or teaches something through the answer. Cut asks like "which colour do you like?".
- Tell them what to do on the cover: "Comment your answer before you swipe."
- Reveal the answer on a later slide, or in the comments if the caption says so.
- Wrong answers are fun, not punishing: the reveal explains why the common guess is common.
- Options are real and clearly different. Every clue and fact is true and sourced (rules: cite the rulebook page).
- Formats: **guess the game** (clues get easier slide by slide), **this or that** (two real options, then our pick and why), **rate the setup** (a drawn setup, rated 1–10 in comments), **spot the mistake** (a rule commonly played wrong, then the reveal with the rule reference). Draw boards and pieces in HTML/SVG, never with publisher art.
