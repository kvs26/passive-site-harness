#!/usr/bin/env node
// Builds <batch>/post-this.md from <batch>/copy/*.md and <batch>/copy/stories.md, so the owner's posting sheet
// is assembled verbatim from approved copy (no retyping). Usage: node build-post-this.mjs <batch-dir>
//
// copy/<slug>.md format (one per post):
//   ---
//   ONE setting per line (two on a line are NOT read):
//   slug: r1-monopoly-landlords
//   kind: reel | carousel
//   slot: trivia | strategy | expansion | interactive | launch
//   date: 2026-11-30
//   link: /guides/catan/   (site path; "/" for the home page)
//   slides: 9   (carousels)
//   music: Track name (mood)
//   alt_summary: 1-3 sentences
//   launch_gate: false   (true = post only after the product is live)
//   pin_title: Pinterest title (all posts, <=100 chars)
//   yt_title: option 1 || option 2 || ... option 5   (reels only; catchy YouTube Shorts titles, <=100 chars each)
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
    caption: section('Caption', ['Hashtags', 'Alt text', 'Facts used']),
    hashtags: (body.match(/^Hashtags:\s*(.*)$/m) || [])[1]?.trim() || '',
  };
  for (const k of ['slug', 'kind', 'slot', 'date', 'link', 'alt_summary', 'music']) if (!post[k]) problems.push(`${file}: missing ${k}`);
  if (!post.caption) problems.push(`${file}: missing Caption`);
  if (!post.pin_title) problems.push(`${file}: missing pin_title`);
  else if (post.pin_title.length > 100) problems.push(`${file}: pin_title over 100 chars`);
  if (post.kind === 'reel') {
    if (!post.yt_title) problems.push(`${file}: missing yt_title`);
    else for (const t of post.yt_title.split('||')) if (t.trim().length > 100) problems.push(`${file}: a yt_title option is over 100 chars`);
  }
  if (!post.hashtags) problems.push(`${file}: missing Hashtags`);
  else if (post.hashtags.split(/\s+/).length > 5) problems.push(`${file}: more than 5 hashtags`);
  if (!/^Alt text:/m.test(body) && post.kind === 'carousel') problems.push(`${file}: missing per-slide Alt text`);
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
  } else {
    const dir = path.join(BATCH, 'instagram', p.slug);
    const n = (await exists(dir)) ? (await readdir(dir)).filter(x => /^slide-\d+\.png$/.test(x)).length : 0;
    if (!n) problems.push(`${p.slug}: no rendered slides in instagram/${p.slug}/`);
    if (p.slides && n && +p.slides !== n) problems.push(`${p.slug}: front matter says ${p.slides} slides, found ${n} PNGs`);
    p.files = `instagram/${p.slug}/slide-01..${String(n).padStart(2, '0')}.png`;
    p.label = `${p.slug} (carousel, ${n} slides)`;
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
const reels = posts.filter(p => p.kind === 'reel'), carousels = posts.filter(p => p.kind === 'carousel');
const gated = posts.filter(p => p.launch_gate === 'true');
const ai = posts.filter(p => p.ai_label === 'true');
const out = [];
out.push(`# Post this — batch ${id} (${DAY(days[0])} – ${DAY(days.at(-1))})`, '',
  'Open `preview.html` to see every carousel and reel. Nothing is posted or scheduled yet.', '',
  '- **Dates only.** No posting times are set; you pick and test times.',
  `- **AI-label:** ${ai.length ? `add Meta's AI label to ${ai.map(p => p.slug).join(', ')} (marked ai_label: true).` : 'none (owner decision: graphics are HTML/CSS/SVG and reels are animated, not AI video).'}`,
  `- **Reels have voice and music built in.** Post the MP4 as is; don't add music in the app. ${reels.map(p => `${p.slug.split('-')[0]} ${p.music}`).join(' · ')}`,
  `- **Carousels: add music in the app.** Tap Add music, search the track, keep the volume low; fallback "any calm instrumental". ${carousels.map(p => `${p.slug.split('-')[0]} (${DAY(p.date)}) ${p.music}`).join(' · ')}`);
if (gated.length) out.push(`- **Launch gate:** ${gated.map(p => p.slug).join(', ')} say the guide is out. Post them only after the product is live and the guide page shows the buy button. If launch slips, hold them and post a countdown Story instead.`);
out.push('- Prices are list/MSRP as written in each caption. Picks are our picks, labelled as such.',
  '- **Bio link:** set it on each post day from the "Bio link" column (captions say "link in bio").', '');

out.push('## Schedule', '', '| Date | Instagram | Stories |', '|---|---|---|');
for (const d of days) {
  const todays = posts.filter(p => p.date === d).map(p => `${p.slug} (${p.kind})${p.launch_gate === 'true' ? ' — launch gate' : ''}`).join(' + ') || '—';
  const st = stories.filter(s => s.date === DAY(d)).map(s => `${s.sticker}: ${s.text}`).join('; ') || '—';
  out.push(`| ${DAY(d)} | ${cell(todays)} | ${cell(st)} |`);
}
out.push('', `## Instagram (${reels.length} reels, ${carousels.length} carousels)`, '',
  '| Date | Post | File(s) | Caption | Hashtags | Bio link | Alt text |', '|---|---|---|---|---|---|---|');
for (const p of posts) out.push(`| ${DAY(p.date)} | ${cell(p.label)}${p.launch_gate === 'true' ? ' — launch gate' : ''} | ${cell(p.files)} | ${cell(p.caption)} | ${cell(p.hashtags)} | ${p.url} | ${cell(p.alt_summary)} |`);
out.push('', 'Per-slide alt text for each carousel is in `copy/<slug>.md`.', '',
  '**How to post a reel (Meta Business Suite):** Create reel (not Create post, which rejects 9:16) → upload the MP4 → paste caption + hashtags → Thumbnail → Upload image (the `-cover.png`) → leave "Search for audio" empty → Schedule. Phone app: More options → Schedule this reel. Reels have no alt-text field.',
  '', '**How to post a carousel:** upload the slide PNGs in order → paste caption + hashtags → Advanced settings → Alt text per slide from `copy/<slug>.md` → add the named music in the app → Schedule.', '');
out.push('## YouTube Shorts (same reels, no new content)', '',
  'Upload the same MP4 as a Short. Pick the first title (the others are backups to test). Description = caption + link + #Shorts. Cover: upload the `-cover.png` as the custom thumbnail in YouTube Studio.', '',
  '| Date | Reel | File | Title options (first = pick) | Description | Link in description | Cover |', '|---|---|---|---|---|---|---|');
for (const p of reels) {
  const titles = (p.yt_title || '').split('||').map(t => t.trim()).filter(Boolean).map((t, i) => `${i + 1}. ${t}`).join('<br>');
  const desc = `${p.caption.replace(/\blink in bio\b\.?/gi, '').trim()}\n\n${p.urlYt}\n\n${p.hashtags} #Shorts`;
  out.push(`| ${DAY(p.date)} | ${cell(p.label)} | reels/${p.slug}/${p.slug}.mp4 | ${titles.replace(/\|/g, '\\|')} | ${cell(desc)} | ${p.urlYt} | ${p.slug}-cover.png |`);
}
out.push('', '## Pinterest (same content, title + link only)', '',
  'Reels: video pin with the reel cover. Carousels: image pins from the slides (cover first). Description = the Instagram caption. Pick a board that matches the game or topic.', '',
  '| Date | Post | File(s) | Pin title | Description | Destination link |', '|---|---|---|---|---|---|');
for (const p of posts) out.push(`| ${DAY(p.date)} | ${cell(p.label)}${p.launch_gate === 'true' ? ' — launch gate' : ''} | ${cell(p.files)} | ${cell(p.pin_title || '')} | ${cell(p.caption.replace(/\blink in bio\b\.?/gi, '').trim())} | ${p.urlPin} |`);
out.push('');
out.push('## Stories', '', 'Text only. Add the sticker natively in the Instagram app; reply to answers by DM the same day.', '');
for (const s of stories) out.push(`- **${s.date}** — ${s.sticker}: ${s.text}`);
out.push('', '## Engagement habit', '', '- Reply to every comment the same day.', '- 10 minutes a day of real comments on other board-game accounts.', '- Skip mass follow requests: they add followers who never save or share.', '',
  '## Grab these numbers before the next batch', '',
  '- Instagram Content insights screenshots, sorted by Views, Viewers, Interactions, Saves, Shares, Profile visits, External link taps.',
  '- For each reel: 3-second hold rate, average watch time and % watched (open the reel → View insights).',
  '- Account insights overview (followers gained, reach, non-follower share).', '',
  '## Checks done', '',
  '- [ ] Facts checked against the sources in `copy/<slug>.md` and `plan.md`',
  '- [ ] Every reel: voice matches captions, audio present, duration as planned',
  '- [ ] Audio logged in `style-kit/audio/used.md`',
  '- [ ] Games ledger (`games-covered.md`) and `site-gaps.md` updated',
  '- [ ] Nothing posted or scheduled by the agent', '');

await writeFile(path.join(BATCH, 'post-this.md'), out.join('\n'));
if (problems.length) { console.log('post-this.md written with problems:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`post-this.md written: ${posts.length} posts, ${stories.length} Stories, ${days.length} days`);
