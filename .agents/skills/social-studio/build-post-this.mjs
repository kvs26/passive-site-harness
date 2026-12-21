#!/usr/bin/env node
// Builds <batch>/post-this.md from <batch>/copy/*.md and <batch>/copy/stories.md, so the owner's posting sheet
// is assembled verbatim from approved copy (no retyping). Usage: node build-post-this.mjs <batch-dir>
//
// copy/<slug>.md format (one per post):
//   ---
//   ONE setting per line (two on a line are NOT read):
//   slug: r1-monopoly-landlords
//   kind: reel | longform   (carousels dropped 2026-12-13)
//   slot: trivia | strategy | howto | expansion | launch
//     trivia = Instagram only; strategy/launch = Instagram + YouTube Shorts + Pinterest; howto/expansion (kind longform) = YouTube only
//   date: 2026-11-30
//   link: /guides/catan/   (site path; "/" for the home page)
//   slides: 9   (carousels)
//   music: Track name (mood)
//   alt_summary: 1-3 sentences
//   launch_gate: false   (true = post only after the product is live)
//   pin_title: Pinterest title (all posts, <=100 chars)
//   yt_title: option 1 || option 2 || ... option 5   (strategy/launch reels and longform; <=100 chars each; exactly 5)
//   longform only: playlist: name   thumb: <slug>-thumb.png   (pin_title, alt_summary, music still required; hashtags optional)
//     Sections after Caption (Caption = the 1-2 line video summary): "Description:" (first line = site link text, then body),
//     "Chapters:" (one "0:00 Title" per line, first is 0:00, at least 3), "Pinned comment:", "End screen:"
//   ai_label: false
//   ---
//   Caption:
//   <paragraphs>
//   Hashtags: #a #b #c
//   Alt text:
//   - Slide 1: ...
//   Facts used:
//   - claim — https://source
//
// copy/stories.md: a markdown table `| Date | Sticker | Text |` with one row per day (Date like "Mon 30 Nov").
import { readFile, readdir, writeFile, stat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const BATCH = path.resolve(process.argv[2] || '');
if (!process.argv[2]) { console.error('usage: node build-post-this.mjs <batch-dir>'); process.exit(2); }
const exists = p => stat(p).then(() => true, () => false);
const problems = [];

// site URL from the profile (sites/<slug>/social/profile.md: "- Site: https://...")
const profile = await readFile(path.join(BATCH, '..', '..', 'profile.md'), 'utf8').catch(() => '');
const SITE = (profile.match(/Site:\s*(https?:\/\/[^\s)]+)/) || [])[1]?.replace(/\/$/, '');
if (!SITE) { console.error('no "Site: https://..." line in profile.md'); process.exit(2); }
const UTM = (slug, src = 'instagram') => `utm_source=${src}&utm_medium=social&utm_campaign=social-studio&utm_content=${slug}`;

function parse(file, text) {
  const fm = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!fm) { problems.push(`${file}: no front matter`); return null; }
  const meta = {};
  for (const line of fm[1].split('\n')) { const m = line.match(/^([a-z_]+):\s*(.*)$/); if (m) meta[m[1]] = m[2].trim(); }
  const missing = ['slug', 'kind', 'date', 'link'].filter(k => !meta[k]);
  if (missing.length) { problems.push(`${file}: front matter missing ${missing.join(', ')} (one "key: value" per line)`); return null; }
  const body = text.slice(fm[0].length);
  const section = (name, until) => {
    const m = body.match(new RegExp(`^${name}:[ \\t]*(.*)$`, 'm'));
    if (!m) return '';
    const start = m.index + m[0].length, rest = body.slice(start);
    const stop = until.map(u => rest.search(new RegExp(`^${u}:`, 'm'))).filter(i => i >= 0);
    return (m[1] + '\n' + rest.slice(0, stop.length ? Math.min(...stop) : undefined)).trim();
  };
  const post = {
    ...meta, file,
    caption: section('Caption', ['Hashtags', 'Alt text', 'Facts used', 'Description', 'Chapters', 'Pinned comment', 'End screen']),
    description: section('Description', ['Chapters', 'Pinned comment', 'End screen', 'Hashtags', 'Alt text', 'Facts used']),
    chapters: section('Chapters', ['Pinned comment', 'End screen', 'Hashtags', 'Alt text', 'Facts used']),
    pinned: section('Pinned comment', ['End screen', 'Hashtags', 'Alt text', 'Facts used']),
    endScreen: section('End screen', ['Hashtags', 'Alt text', 'Facts used']),
    hashtags: (body.match(/^Hashtags:\s*(.*)$/m) || [])[1]?.trim() || '',
  };
  for (const k of ['slug', 'kind', 'slot', 'date', 'link', 'alt_summary', 'music']) if (!post[k]) problems.push(`${file}: missing ${k}`);
  if (!post.caption) problems.push(`${file}: missing Caption`);
  if (post.kind !== 'longform' && post.slot !== 'trivia') {
    if (!post.pin_title) problems.push(`${file}: missing pin_title`);
    else if (post.pin_title.length > 100) problems.push(`${file}: pin_title over 100 chars`);
  }
  if (post.kind === 'carousel') problems.push(`${file}: carousels were dropped on 2026-12-13`);
  else if (!['reel', 'longform'].includes(post.kind)) problems.push(`${file}: kind must be reel or longform`);
  if (post.slot === 'trivia' && post.kind === 'reel') {
    // Instagram only: no YouTube or Pinterest rows are built for it
  } else if (post.kind === 'reel' || post.kind === 'longform') {
    if (post.kind === 'reel') {
      if (!post.playlist) problems.push(`${file}: missing playlist: (series playlist for the Short)`);
      if (!post.pinned) problems.push(`${file}: missing Pinned comment: (link to the latest long-form or playlist)`);
    }
    const opts = (post.yt_title || '').split('||').map(t => t.trim()).filter(Boolean);
    if (opts.length !== 5) problems.push(`${file}: yt_title needs exactly 5 options (found ${opts.length})`);
    for (const t of opts) if (t.length > 100) problems.push(`${file}: a yt_title option is over 100 chars`);
  }
  if (post.kind === 'longform') {
    if (!post.description) problems.push(`${file}: missing Description:`);
    else if (!/https?:\/\//.test(post.description.split('\n')[0])) problems.push(`${file}: Description first line must hold the site link`);
    const ch = post.chapters.split('\n').map(l => l.trim()).filter(Boolean);
    if (ch.length < 3) problems.push(`${file}: Chapters needs at least 3 lines`);
    else if (!/^0:00\s/.test(ch[0])) problems.push(`${file}: first chapter must start at 0:00`);
    if (!post.pinned) problems.push(`${file}: missing Pinned comment:`);
    if (!post.playlist) problems.push(`${file}: missing playlist:`);
    if (!post.thumb) problems.push(`${file}: missing thumb:`);
  } else if (!post.hashtags) problems.push(`${file}: missing Hashtags`);
  else if (post.hashtags.split(/\s+/).length > 5) problems.push(`${file}: more than 5 hashtags`);
  if (!/^Facts used:/m.test(body)) problems.push(`${file}: missing Facts used`);
  return post;
}

const DAY = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
const cell = s => s.replace(/\|/g, '\\|').replace(/\n\s*\n/g, '<br><br>').replace(/\n/g, ' ');
const duration = mp4 => { try { return (+execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).toString()).toFixed(1); } catch { return null; } };

const copyDir = path.join(BATCH, 'copy');
const files = (await readdir(copyDir)).filter(f => f.endsWith('.md') && f !== 'stories.md').sort();
const posts = [];
for (const f of files) { const p = parse(f, await readFile(path.join(copyDir, f), 'utf8')); if (p) posts.push(p); }
posts.sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug));

for (const p of posts) {
  if (p.kind === 'reel') {
    const mp4 = path.join(BATCH, 'reels', p.slug, `${p.slug}.mp4`);
    if (!(await exists(mp4))) problems.push(`${p.slug}: ${path.relative(BATCH, mp4)} not rendered`);
    p.len = (await exists(mp4)) ? duration(mp4) : null;
    p.files = `reels/${p.slug}/${p.slug}.mp4 (cover: ${p.slug}-cover.png)`;
    p.label = `${p.slug} (reel${p.len ? `, ${p.len} s` : ''})`;
  } else if (p.kind === 'longform') {
    const mp4 = path.join(BATCH, 'longform', p.slug, `${p.slug}.mp4`);
    if (!(await exists(mp4))) problems.push(`${p.slug}: ${path.relative(BATCH, mp4)} not rendered`);
    if (p.thumb && !(await exists(path.join(BATCH, 'longform', p.slug, p.thumb)))) problems.push(`${p.slug}: thumbnail longform/${p.slug}/${p.thumb} missing`);
    p.len = (await exists(mp4)) ? duration(mp4) : null;
    if (p.len && (+p.len < 300 || +p.len > 600)) problems.push(`${p.slug}: ${p.len} s is outside the 300-600 s long-form band`);
    p.files = `longform/${p.slug}/${p.slug}.mp4`;
    p.label = `${p.slug} (long-form${p.len ? `, ${p.len} s` : ''})`;
  }
  p.url = `${SITE}${p.link.startsWith('/') ? p.link : '/' + p.link}?${UTM(p.slug)}`;
  p.urlYt = `${SITE}${p.link.startsWith('/') ? p.link : '/' + p.link}?${UTM(p.slug, 'youtube')}`;
  p.urlPin = `${SITE}${p.link.startsWith('/') ? p.link : '/' + p.link}?${UTM(p.slug, 'pinterest')}`;
}

// stories
const storiesText = await readFile(path.join(copyDir, 'stories.md'), 'utf8').catch(() => '');
const stories = storiesText.split('\n').filter(l => /^\|/.test(l) && !/^\|\s*-/.test(l) && !/^\|\s*Date\s*\|/i.test(l))
  .map(l => l.split('|').slice(1, -1).map(c => c.trim())).filter(r => r.length >= 3)
  .map(([date, sticker, ...text]) => ({ date, sticker, text: text.join(' | ') }));
if (!stories.length) problems.push('copy/stories.md: no Stories rows');

// every day from first to last post/story date
const dates = posts.map(p => p.date).sort();
const days = [];
if (dates.length) for (let d = new Date(dates[0] + 'T12:00:00Z'); d <= new Date(dates.at(-1) + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) days.push(d.toISOString().slice(0, 10));
for (const s of stories) if (!days.some(d => DAY(d) === s.date)) problems.push(`stories.md: "${s.date}" is outside the post dates or not formatted like "${DAY(dates[0] || '2026-01-01')}"`);
for (const d of days) if (!stories.some(s => s.date === DAY(d))) problems.push(`stories.md: no Story for ${DAY(d)}`);

const id = path.basename(BATCH);
const reels = posts.filter(p => p.kind === 'reel'), longs = posts.filter(p => p.kind === 'longform');
const ytReels = reels.filter(p => p.slot !== 'trivia'), pinPosts = ytReels;
const gated = posts.filter(p => p.launch_gate === 'true');
const ai = posts.filter(p => p.ai_label === 'true');
const out = [];
out.push(`# Post this — batch ${id} (${DAY(days[0])} – ${DAY(days.at(-1))})`, '',
  'Open `preview.html` to see every reel and the long-form video. Nothing is posted or scheduled yet.', '',
  '- **Dates only.** No posting times are set by the agent. Defaults from your own data: Instagram 7:30 pm; YouTube Shorts in the daytime (see profile.md, Posting times). Keep testing.',
  `- **AI-label:** ${ai.length ? `add Meta's AI label to ${ai.map(p => p.slug).join(', ')} (marked ai_label: true).` : 'none (owner decision: graphics are HTML/CSS/SVG and reels are animated, not AI video).'}`,
  `- **Reels have voice and music built in.** Post the MP4 as is; don't add music in the app. ${reels.map(p => `${p.slug.split('-')[0]} ${p.music}`).join(' · ')}`,
  '- **Platforms:** trivia reels = Instagram only. Strategy and launch reels = Instagram + YouTube Shorts + Pinterest. Long-form = YouTube only.',
  `- **Long-form music** (YouTube Audio Library): ${longs.map(p => `${p.slug.split('-')[0]} ${p.music}`).join(' · ') || 'none this batch'}`);
if (gated.length) out.push(`- **Launch gate:** ${gated.map(p => p.slug).join(', ')} say the guide is out. Post them only after the product is live and the guide page shows the buy button. If launch slips, hold them and post a countdown Story instead.`);
out.push('- Prices are list/MSRP as written in each caption. Picks are our picks, labelled as such.',
  '- **Bio link:** set it on each post day from the "Bio link" column (captions say "link in bio").', '');

out.push('## Schedule', '', '| Date | Posts | Stories |', '|---|---|---|');
for (const d of days) {
  const todays = posts.filter(p => p.date === d).map(p => `${p.slug} (${p.kind === 'longform' ? 'YouTube long-form' : p.slot === 'trivia' ? 'reel, IG only' : 'reel, IG + Shorts + Pinterest'})${p.launch_gate === 'true' ? ' — launch gate' : ''}`).join(' + ') || '—';
  const st = stories.filter(s => s.date === DAY(d)).map(s => `${s.sticker}: ${s.text}`).join('; ') || '—';
  out.push(`| ${DAY(d)} | ${cell(todays)} | ${cell(st)} |`);
}
out.push('', `## Instagram (${reels.length} reels)`, '',
  '| Date | Post | File(s) | Caption | Hashtags | Bio link | Alt text |', '|---|---|---|---|---|---|---|');
for (const p of reels) out.push(`| ${DAY(p.date)} | ${cell(p.label)}${p.launch_gate === 'true' ? ' — launch gate' : ''} | ${cell(p.files)} | ${cell(p.caption)} | ${cell(p.hashtags)} | ${p.url} | ${cell(p.alt_summary)} |`);
out.push('', '**How to post a reel (Meta Business Suite):** Create reel (not Create post, which rejects 9:16) → upload the MP4 → paste caption + hashtags → Thumbnail → Upload image (the `-cover.png`) → leave "Search for audio" empty → Schedule. Phone app: More options → Schedule this reel. Reels have no alt-text field.', '');
out.push('## YouTube Shorts (strategy and launch reels only; trivia stays on Instagram)', '',
  'Upload the same MP4 as a Short. Pick the first title (the others are backups to test). Description = caption + link + #Shorts. Cover: upload the `-cover.png` as the custom thumbnail in YouTube Studio.', '',
  '| Date | Reel | File | Playlist | Title options (first = pick) | Description | Link in description | Cover |', '|---|---|---|---|---|---|---|---|');
for (const p of ytReels) {
  const titles = (p.yt_title || '').split('||').map(t => t.trim()).filter(Boolean).map((t, i) => `${i + 1}. ${t}`).join('<br>');
  const desc = `${p.caption.replace(/\blink in bio\b\.?/gi, '').trim()}\n\n${p.urlYt}\n\n${p.hashtags} #Shorts`;
  out.push(`| ${DAY(p.date)} | ${cell(p.label)} | reels/${p.slug}/${p.slug}.mp4 | ${cell(p.playlist || 'MISSING')} | ${titles.replace(/\|/g, '\\|')} | ${cell(desc)} | ${p.urlYt} | ${p.slug}-cover.png |`);
}
out.push('', '**Playlist and pinned comment per Short (add the Short to the playlist in Studio; post the comment as the channel, then pin it; paste the real link where it says PASTE):**', '');
for (const p of ytReels) out.push(`- **${p.slug}** — playlist: ${p.playlist || 'MISSING'}`, '', '  ```', `  ${(p.pinned || 'MISSING').replace(/\n/g, '\n  ')}`, '  ```', '');
out.push('', '## YouTube long-form (16:9, YouTube only)', '');
if (!longs.length) out.push('No long-form video this batch.', '');
for (const p of longs) {
  const titles = p.yt_title.split('||').map(t => t.trim()).filter(Boolean).map((t, i) => `${i + 1}. ${t}`);
  out.push(`### ${DAY(p.date)} — ${p.label}`, '',
    `- **File:** \`${p.files}\``, `- **Thumbnail:** \`longform/${p.slug}/${p.thumb}\` (upload in Studio as the custom thumbnail)`,
    '- **Title options (first = pick; test the others if it stalls):**', ...titles.map(t => `  ${t}`),
    `- **Playlist:** ${p.playlist}`, `- **Link in first line:** ${p.urlYt}`, '',
    '**Description (paste as is; the first line carries the link):**', '', '```',
    p.description.replace(/https?:\/\/\S+/, m => m.startsWith(SITE) ? p.urlYt : m), '', p.chapters, '```', '',
    '**Pinned comment (post it as the channel, then pin):**', '', '```', p.pinned, '```', '');
  if (p.endScreen) out.push(`**End screen:** ${p.endScreen.replace(/\n/g, ' ')}`, '');
  out.push('**Studio checks:** answer the synthetic-media question honestly; add the affiliate disclosure if the description has affiliate links; use YouTube Audio Library music only.', '');
}
out.push('## Pinterest (strategy and launch reels only; title + link)', '',
  'Video pin with the reel cover. Description = the Instagram caption. Pick a board that matches the game or topic.', '',
  '| Date | Post | File(s) | Pin title | Description | Destination link |', '|---|---|---|---|---|---|');
for (const p of pinPosts) out.push(`| ${DAY(p.date)} | ${cell(p.label)}${p.launch_gate === 'true' ? ' — launch gate' : ''} | ${cell(p.files)} | ${cell(p.pin_title || '')} | ${cell(p.caption.replace(/\blink in bio\b\.?/gi, '').trim())} | ${p.urlPin} |`);
out.push('');
out.push('## Stories', '', 'Text only. Add the sticker natively in the Instagram app; reply to answers by DM the same day.', '');
for (const s of stories) out.push(`- **${s.date}** — ${s.sticker}: ${s.text}`);
out.push('', '## Engagement habit', '', '- Reply to every comment the same day.', '- 10 minutes a day of real comments on other board-game accounts.', '- Skip mass follow requests: they add followers who never save or share.', '',
  '## Grab these numbers before the next batch', '',
  '- Instagram Content insights screenshots, sorted by Views, Viewers, Interactions, Saves, Shares, Profile visits, External link taps.',
  '- For each reel: 3-second hold rate, average watch time and % watched (open the reel → View insights).',
  '- Account insights overview (followers gained, reach, non-follower share).',
  '- YouTube Studio, per Short and per long-form video: views, impressions, CTR, average view duration and %, "stayed to watch", returning viewers, subscribers gained, search-term share, retention curve.', '',
  '## Checks done', '',
  '- [ ] Facts checked against the sources in `copy/<slug>.md` and `plan.md`',
  '- [ ] Every reel: voice matches captions, audio present, duration as planned',
  '- [ ] Audio logged in `style-kit/audio/used.md`',
  '- [ ] Games ledger (`games-covered.md`) and `site-gaps.md` updated',
  '- [ ] Nothing posted or scheduled by the agent', '');

await writeFile(path.join(BATCH, 'post-this.md'), out.join('\n'));
if (problems.length) { console.log('post-this.md written with problems:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`post-this.md written: ${posts.length} posts, ${stories.length} Stories, ${days.length} days`);
