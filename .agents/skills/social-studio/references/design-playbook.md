# Design playbook (social-studio)

Read at the Concept card and Design steps. Hooks live in `references/hooks.md`; carousel structure in `references/carousels.md`; reels in `references/reels.md`.

## Lessons from the 2026-11-16 batch

- Every cover shared one dominant colour, envelope and badge: the feed read as one post (the sameness check now flags this).
- Hooks were labels, not gaps. No focal object: a headline plus a bullet list, 50 to 70 words per slide.

## The unit of work is one post, not one template

Every post gets a **Concept card** before any HTML. The kit supplies only constants (below). Layout, palette, type pairing, object and motif are chosen per post.

### Constants (the only things shared across posts)
1. Wordmark `whichexpansion.com`, small, in the same corner family on every post (top-left or bottom-left; on reels keep it out of the bottom 35%).
2. The meeple mark, recoloured per post, optional.
3. Voice: plain, specific, no sales language.
4. Safe zones and size floors (lint-enforced).
5. A **palette bank** of 10 to 14 approved colours and a **font bank** of 6 to 8 approved pairings, both in `style-kit/kit.json`. A post picks one palette (3 to 4 colours) and one pairing. No two posts in a batch use the same palette+pairing.

### Concept card (one per post, 8 lines, goes in `plan.md`)
```
HOOK:        the exact on-image headline (<= 8 words) + the mechanism it uses
PROMISE:     what the stranger gets by tapping/swiping (one sentence, true)
FOCAL OBJECT: the one thing the eye lands on (giant numeral, drawn dice, 3D tile, split duel, diagram...)
GAME MOTIF:  how the design represents this game (its setting, mood, mechanism; own drawn parts, never publisher art)
WORLD:       the backdrop that fills the whole frame: the game's world as a scene, pattern or surface (e.g. a top-down countryside for Kingdomino, a racetrack apron for Heat), with texture and depth
ARCHETYPE:   from the library below (no repeats in a batch unless the content differs; >2 repeats never)
PALETTE+TYPE: bank picks, with the contrast pair for the headline
FEED CHECK:  what it looks like at 130px wide (grid tile), in one sentence
```

## Thumbnail rules (carousel covers and reel covers)

Instagram grid tiles show about 130px wide. Design the thumbnail, then add detail.

1. One focal object, one hook, nothing else competes. Everything else drops to a quiet tier.
2. Hook: at most 8 words (lint), at least 100px on a 1080px cover (lint), bold weight, heavy contrast (black on cream, cream on ink; test in greyscale).
3. A cover carries at most 18 visible words including the wordmark (lint). Detail moves to the following slides.
4. Use the full height. No dead bars, no centred small card on a coloured field.
4a. **No flat backgrounds.** The backdrop is the game's world (the Concept card's WORLD line): a scene, pattern or surface with texture and depth, in the post's palette. A plain single-colour field, or a plain field with a faint border, fails. Keep the world quieter than the focal object (lower contrast, muted or blurred) so text still reads.
4b. **No empty zones.** Safe zones keep key text out of an area; they never leave it blank. The world art runs to every edge, including under Instagram's UI.
5. Contrast between neighbours: adjacent tiles in the feed must differ in dominant colour and composition. Sameness check: max 2 covers per dominant colour bucket.
6. Faces are not needed. The object is the hero (dice, tile, box silhouette, meeple, number).
7. Reel covers: key text inside the centre 3:4 crop (the grid shows reels cropped to 3:4).
8. Covers promise the swipe: hook + arrow or "1 of N" cue, no slow build.
9. **Catchy test (all covers, Instagram + YouTube + Pinterest):** aim for 4 hook words (8 is the lint cap), a curiosity gap or a concrete payoff, never a topic label ("Catan strategy" fails; "Never trade wood again" passes). Hook type at 140px or more where it fits.
10. **One loud object:** the focal object fills at least 40% of the cover, shown big and cropped close, in the highest-contrast colour on the cover. A small object floating in a scene fails.
11. **Colour clash:** hook colour against its backdrop must be a strong pair (for example yellow on deep blue, white on red), and the backdrop must be darker or lighter than the object. Test in greyscale at 130px; the hook and object must both still read.
12. **Make 3 cover options per post** and keep the one that wins a 130px side-by-side with the batch's other covers (it must pop among them, not blend). Record the pick in the Concept card.

13. **Clickbait is allowed, lies are not.** Covers may use a bold curiosity gap, a shock word, a "you're doing it wrong" or "nobody tells you" angle, a big number or an open question, and may withhold the detail until the post. The video or slides must deliver exactly what the cover implies, with the answer inside (value rule). No invented facts, fake urgency or claims the post doesn't back up.
14. **Reaction-thumbnail look (reels; owner decision 2026-12-06):** no face needed. One huge object (die, card, token, tile), a hand-drawn red or yellow arrow or circle on the exact spot of the problem, and 2-4 giant words that ask or accuse ("YOU LOSE HERE", "WRONG?", "7 MISTAKES"). The colours clash on purpose. Clean and polite covers did not stop the scroll; the YouTube Quacks Short got 75% swipe-away and 1.3K views from the feed with a calm cover.
15. **Match the title.** The cover words and the YouTube title are written as a pair: the cover asks or accuses, the title carries the keyword and the promise. They never repeat each other word for word.

## Carousel craft (Instagram)

- 6 to 10 slides. The idea sets the count. Slide 1 = the thumbnail rules above.
- Each slide: one headline (<= 12 words) + at most one support block. Body slides budget: 45 visible words (lint), type >= 38px body, >= 26px for any visible text (lint). Move footnotes and prices into `[data-fine]` elements.
- Information is carried by pictures, not paragraphs: a table of dice pips, a two-column duel, a numbered receipt, a flowchart, a scoresheet, an annotated drawing. If a slide is mostly sentences, split it or draw it.
- Every slide is its own poster: different composition from the one before (same palette and type across one carousel, different layout per slide). Never the same box repeated 8 times.
- Slide numbers "3/8" in one consistent corner; a forward pull on the slide before the payoff.
- Last slide: payoff recap, then one save or send line ("Save this for game night", "Send to whoever owns it"). Link-in-bio.

## Archetype library (compositions, not templates)

Draw each fresh for the post. The point is variety of structure, not reuse.

| # | Archetype | Good for |
|---|---|---|
| 1 | Giant numeral (one number fills the cover) | numbers, odds, price, player counts |
| 2 | Dice or pip chart (bars made of dice faces) | probability, roll odds |
| 3 | Duel (two panels, a visible winner) | this-or-that, which first |
| 4 | Receipt or checklist (tear-off strip) | gift checks, what you need to buy |
| 5 | Annotated overhead table (drawn board scene with callouts) | setup, hosting, compatibility |
| 6 | Flowchart / decision tree | which expansion first, "do you need X" |
| 7 | Rulebook page parody (margin notes, diagram, "see page") | mistakes and fixes |
| 8 | Tier list (S to D rows) | rankings, "if you like X" |
| 9 | Chat or DM screenshot (fake thread, clearly stylised) | identity hooks, "send to your friend who..." |
| 10 | Scoresheet or scorepad | strategy scoring, trivia |
| 11 | Box-stack silhouette (generic boxes, named in text) | order, compatibility, "four boxes total" |
| 12 | Timeline strip | editions, nostalgia, history |
| 13 | Poster / big quote (one line, huge, type-led) | contrarian takes, hot opinions |
| 14 | Sticker sheet or index cards | lists of 6, mini-lessons |
| 15 | 3D object hero (Three.js dice, hex tile, meeple) on a flat field | reach posts, hooks about a physical thing |
| 16 | Stamped label / warning tag | compatibility traps |
| 17 | Map or board diagram | placement, "your first two settlements" |
| 18 | Photo or AI-image hero with a type band | owner's photos, stylised AI scenes |

Rules: the posts in a batch use different archetypes (no repeats); reel covers count too. The archetype and focal object should come from the game (its theme and mechanism), so game motif drives design. A hero object must be drawn in SVG/CSS/Three.js or come from an owner photo or a stylised AI image. Never publisher art.

### Visual vocabulary (build once, reuse as parts, not as layouts)
Generic dice (d6 faces), hex tiles in neutral terrain colours, meeples, cubes, cards (blank backs, rounded), tokens, boxes (plain, with spine text), score pads, rulers, pencils, sticky notes, price tags, tape, stamps, arrows, circles-and-underlines, halftone, grain. Keep them in `style-kit/parts/` as SVG snippets. Parts recur; compositions do not.

## Imagery policy

- Text lives in HTML. Always.
- Stylised AI imagery is allowed for backgrounds and hero objects (generic dice on a table, hex terrain, blurred game-night lighting). Prompts follow the existing image-slot rules; the owner generates in Gemini or ChatGPT; every slot has a CSS/SVG fallback so renders never break.
- Three.js 3D (dice, tiles, meeples, boxes) renders in the existing headless pipeline. Use it for about 1 in 4 posts, never on info slides.
- Owner photos of real tables are the strongest asset. Ask once per batch for 5 to 8 photos; use them as hero images with a type band.
- No publisher art, no card art, no box covers as heroes.

## Instagram specifics

- Captions, keywords, hashtags and alt text: see `references/captions-seo.md`.
- Reels: the first frame is the thumbnail. Design the cover frame with the thumbnail rules; the cover must stand alone in the grid.
- Sends beat likes: at least 2 of the 4 posts are built to be sent (identity callout, "send to whoever owns X", a debate).
- Stories every day, one sticker each: see `references/interactive-and-stories.md`.

## Layout QA pass (once per post, inspector then fixer)

The inspector (fresh subagent, edits nothing) views each carousel slide at full size and each reel at a snapshot every 1 s plus every caption change and beat (`npx hyperframes@0.9.52 snapshot --at t1,t2,...` writes `contact-sheet-N.jpg`; view each at full size). For every defect it records `post · slide or time · element · defect · exact fix` in `<batch-dir>/layout-qa.md`. Look for:
1. **Collisions:** text on text, text on a focal object or label, a label covering the thing it names, captions overlapping on-screen text or the game kicker.
2. **Clipping:** any text, shape or board cut by an edge, a card, or a neighbour's `overflow`; a headline that wrapped to a line the box hides.
3. **Margins:** at least 60 px from the left and right edges for key text; equal left and right margins on centred blocks; no block touching another (gap of at least 24 px).
4. **Alignment:** left edges of stacked text share one x; centred things share one centre line; baseline of a row of items matches; spacing between repeated items is equal; numbers or icons sit on the same line as their text.
5. **Safe zones:** key text inside the 80% title-safe box and above y = 1248 on reels; nothing important under the Instagram UI.
6. **Scale:** text not under the size floor; a focal object not tiny or lost in empty space; no empty band at the top or bottom.
7. **Timing:** two elements that should never share a frame (an exiting caption group and the next one, a label and the move that hides it) overlapping in the same frame.
8. **Contrast:** any text that disappears on its background at phone size.

The fixer (a different fresh subagent) applies every item, re-renders, re-mixes a reel with the same music track and start, views the fixed frames, and marks each line `fixed` or `still open: <why>`. It never redesigns; a defect that needs a new layout is reported, not invented. The loop runs once.

## Design critique pass (fresh subagent, before the owner sees it)

For every post, answer yes/no with one line of evidence, and list fixes:
1. Squint test at 130px (grid tile): can you read the hook and name the focal object?
2. Does the hook open a gap a stranger would need to close, and does the post pay it off truthfully?
3. Is the layout different from both neighbours in the feed (composition, dominant colour, type)?
4. Is there more than one focal point?
5. Is any text smaller than the floor, or any slide mostly sentences?
6. Does the caption first line add to the hook instead of repeating it?
7. Reels: is anything critical in the bottom 35%, do captions match the spoken words, is every hold long enough to follow?
7a. Is the background the game's world (no flat colour), and does the frame read full, with no blank band at the top or bottom and the focal object centred in the usable area?
7b. Stranger test: does the hook (first 2 s of a reel, carousel cover) make sense with no game knowledge, and does the context line (right after a reel's promise, carousel slide 2) let someone who has never played follow the rest?
8. Is every claim on a slide or in the voice-over backed by a source in `copy/<slug>.md`?
Also view the phone-size grid test in `preview.html`; if it reads as one campaign template, fail the batch.

## Measuring what changed (so the next batch steers)

`results.md` per post adds three columns: hook mechanism, archetype, dominant colour bucket. At 28+ days, compare saves/sends per mechanism and per archetype, not per post alone. Reels also log 3-second hold, average watch time and % watched, plus length; compare by reel type and length band. A single winner is noise; look for repeat patterns across 3 batches.
