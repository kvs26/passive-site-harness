# YouTube Shorts and Pinterest (same content, new titles)

No new content. Reels go to YouTube Shorts unchanged; every reel and carousel goes to Pinterest unchanged. Only titles are new. Captions, hashtags and files come from the Instagram copy.

## YouTube Shorts title (`yt_title` in `copy/<slug>.md`, reels only)
YouTube is a first-class channel (owner decision 2026-12-06): the title matters as much as the hook. Give **5 options** separated by ` || `; the first is the pick, the owner chooses at plan approval. Each one:
- 100 characters or fewer, ideally 40-60 so it is not cut off on a phone.
- Has the search keyword (game name, "how to play/set up/win") in the first 40 characters, and a curiosity or payoff word. Bold clickbait is fine, but the video must deliver exactly what the title promises.
- Built from different templates: "You've Been Playing X Wrong (Setup Mistake)", "How To Play X in 90 Seconds", "X: The Mistake That Loses You The Game", "Can You Spot The Losing Move in X?", "Win X With One Trade Rule", "Nobody Tells You This About X".
- No invented stats, no fake urgency, at most one emoji. Never repeats the cover words word for word (`design-playbook.md` rule 15).
- Passes the stranger test (no unexplained jargon).
How-to reels: the title is the search phrase ("How To Set Up CATAN (Under 2 Minutes)").
Studio settings per upload: set the audience to "not made for kids", add the game name as a tag, put the site link in the first line of the description.

Every YouTube Short (strategy, expansion, launch reels) needs `playlist:` (its series playlist) in the front matter and a `Pinned comment:` section in the copy: it points to an already published long-form (never one that is not up yet) and the series playlist, with a "PASTE ... LINK" placeholder the owner fills. Use the latest one while only a few exist; once there are several, rotate different long-forms across the week's Shorts, preferring the one that matches the Short's game or series. `build-post-this.mjs` fails without both.
Description = the Instagram caption (without "link in bio") plus the site link and `#Shorts`. The posting sheet builds it.

## Pinterest title (`pin_title` in `copy/<slug>.md`, every post)
- 100 characters or fewer; search-style, keyword first ("Catan trading strategy: 5 rules beginners miss").
- Description = the Instagram caption; the link is the post's site page with Pinterest tracking (built by the script).
- Carousels: pin the slides as image pins (or the cover as one pin). Reels: video pin with the reel cover.

## Thumbnails (Instagram cover, YouTube Shorts, Pinterest)
Rules live in `design-playbook.md` (Thumbnail rules). Make the cover once per reel at 1080x1920 with the key text in the centre 3:4 crop; it serves all three. Upload it as the custom thumbnail in YouTube Studio, as the cover on Instagram, and as the video pin cover on Pinterest.
