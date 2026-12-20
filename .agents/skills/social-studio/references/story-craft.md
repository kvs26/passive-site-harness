# Story craft (reels and Shorts)

Read at step 7 (write), before any script. A reel is a short story with one question and one answer, told in plain words by a dry, curious narrator. The facts stay sourced; story craft only decides what we say first, what we hold back, and what we cut.

## Evidence this is built on (checked 2026-12-08)
Four top board-game/trivia Shorts (transcripts via yt-dlp, views via YouTube API): Monopoly strategy 10.6M views (37 s, 97 words, 2.7 w/s), cheat codes 9.6M (38 s, 94 words), chess games 4.9M (59 s, 139 words, 2.4 w/s), easiest board game 2.3M (38 s, 136 words, 3.6 w/s). Shared shape: the first sentence is a claim or a question; one escalation or one turn; the payoff is the last line; three of four have no CTA; none opens with a game introduction. Instagram data (Socialinsider, 9.77M Reels, Jan-Jun 2026): length matters little from 30 to 180 s; under 30 s did worst. Kurzgesagt says its scripts are rewritten many times and the picture is chosen to fit the word. These are four examples, not a law: treat them as the target shape and test it with our own `results.md`.

## The spine (every reel has these five, in this order)
1. **Claim or question** (first sentence, 0-3 s). A surprising, specific, checkable claim, or a question the viewer answers wrongly in their head. Plain words; stranger-proof.
2. **Stake.** What this costs or wins the viewer, in one beat.
3. **The turn.** One twist, escalation or wrong guess that makes the viewer lean in. One turn per reel; a second only if the reel runs past 60 s.
4. **Payoff.** Exactly what the hook promised, with the number or rule, in the **last line**. It must be sourced.
5. **Loop line.** The last line also works as an answer to the first line, so a replay makes sense.

Everything else is support. If a beat is not one of the five or a worked example that serves the turn, cut it.

## Pick the story shape (one per reel)
| Shape | Use for | Beats |
|---|---|---|
| Escalation | trivia, numbers | claim, bigger, bigger, the biggest (chess: you, a friend, everyone, every atom) |
| Mistake and fix | strategy | the tempting move, why it fails, the move that wins, the proof |
| Guess and reveal | trivia, rules | two wrong guesses the viewer shares, denial, the true answer last |
| Cause, consequence, payoff | history | why it was done, what it left behind, the fun result |
| Steps (how-to) | how-to only | promise, numbered steps, the one common mistake, recap |

## Rules
1. **Mine the hook from the facts.** If no fact is surprising, specific or high-stakes, drop the idea.
2. **Name every line's job** in the beat table: grab, teach or set up the payoff. A line with no job is cut.
3. **One open loop, closed last.** Ask early, answer in the last line. Do not withhold so long that the viewer gives up: show progress (a second guess, a number counting up).
4. **Specific beats general.** "Only 32 houses exist, so the bank can run out" beats "houses are limited". A line that would fit any game ("it rewards planning") is rewritten with a number, a name or a consequence.
5. **Show the consequence, not the importance.** Cut "this matters" and "here's the key"; say what it costs ("that is four points").
6. **Picture per sentence.** Each spoken sentence has its own visual change; the visual shows the object in the sentence.
7. **Rhythm.** Mix sentence lengths on purpose. A short line carries a new fact, never a flourish. Active subjects ("the robber blocks your ore").
8. **The narrator has a voice:** dry, curious, a little amused, specific. Keep an odd detail or a dry aside if it earns its place; do not smooth it away in the editing pass. Real hedges ("I think", "probably") stay when the doubt is real.
9. **Context only when the story needs it.** A stranger must follow the story. Name the game in the on-screen kicker from frame 0. Add one short spoken line saying what the game is only after the first payoff, and only if the rest wouldn't make sense without it. No "<Game> is a <kind> game" opener.
10. **Re-hook once** in the middle of a reel over about 55 s, only before a real turn ("Here's where it gets strange"). Shorter reels need none.
11. **The ending is the payoff, then a series end-card (owner decision 2026-12-20, replaces the old "no CTA" rule).** The payoff stays the last story beat. After it comes an end-card of about 1.5 s showing the series name, our own playlist and the next named episode ("Playing It Wrong: Catan, next week"). One short spoken series line is allowed, at most one sentence ("Next: Catan"). Instagram only: the card may say "Follow for <series>". Never "like and subscribe", never a bait comment ask, no sign-off speech. A specific question or send line in the caption is still allowed ("Who at your table does this?"). Reason: 6.8K Shorts views gave 12 subscribers and 5 returning viewers, so conversion is the gap, not reach.
12. **Rewrite before approval.** Draft, read aloud at the narrator's pace, cut every stumble, then run the checks below. Plan at least two drafts.

## Script checks (before stop 2)
1. **Mute-first:** read only the on-screen text. Does the arc (claim, turn, payoff) still show?
2. **Stranger test:** every game term is plain or shown in the picture.
3. **Cut test:** delete each line in turn; if the reel still works, it goes.
4. **Portability:** a line that fits any game gets a fact or goes.
5. **Payoff check:** every number in the payoff equals its source in `copy/<slug>.md`.
6. **Sends test:** one concrete person and reason (optional line, not a CTA).
7. **10-second triage:** read the first 10 seconds cold as a stranger. Would you keep watching? If not, rewrite the hook or the turn.

## Reading the retention curve (add to `results.md` per reel)
A dip in the first 2 s is a weak first frame or claim. A cliff mid-reel is dead air or a missing turn. A flat curve with an end spike is a loop that works. Write one line per reel and feed it into the next hook sheet.
