#!/usr/bin/env node
// Optional: writes <batch>/preview.html, one self-contained local page (relative file links, no network)
// showing every post in copy/*.md: slides or reel video, caption, hashtags, alt text, pin/YouTube titles.
// Usage: node build-preview.mjs <batch-dir>
// Front matter rules match build-post-this.mjs (ONE "key: value" per line).
import { readFile, readdir, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';

if (!process.argv[2]) { console.error('usage: node build-preview.mjs <batch-dir>'); process.exit(2); }
const BATCH = path.resolve(process.argv[2]);
const exists = p => stat(p).then(() => true, () => false);
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const rel = p => encodeURI(path.relative(BATCH, p).split(path.sep).join('/'));
const nl = s => esc(s).replace(/\n/g, '<br>');

function parse(text) {
  const fm = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!fm) return null;
  const meta = {};
  for (const line of fm[1].split('\n')) { const m = line.match(/^([a-z_]+):\s*(.*)$/); if (m) meta[m[1]] = m[2].trim(); }
  const body = text.slice(fm[0].length);
  const section = (name, until) => {
    const m = body.match(new RegExp(`^${name}:[ \\t]*(.*)$`, 'm'));
    if (!m) return '';
    const rest = body.slice(m.index + m[0].length);
    const stop = until.map(u => rest.search(new RegExp(`^${u}:`, 'm'))).filter(i => i >= 0);
    return (m[1] + '\n' + rest.slice(0, stop.length ? Math.min(...stop) : undefined)).trim();
  };
  return {
    ...meta,
    caption: section('Caption', ['Hashtags', 'Alt text', 'Facts used']),
    hashtags: (body.match(/^Hashtags:\s*(.*)$/m) || [])[1]?.trim() || '',
    alt: section('Alt text', ['Facts used']),
  };
}

const copyDir = path.join(BATCH, 'copy');
const files = (await readdir(copyDir)).filter(f => f.endsWith('.md') && f !== 'stories.md').sort();
const posts = [];
for (const f of files) { const p = parse(await readFile(path.join(copyDir, f), 'utf8')); if (p?.slug) posts.push(p); else console.warn(`skipped ${f}: no front matter or slug`); }
posts.sort((a, b) => (a.date || '').localeCompare(b.date || '') || a.slug.localeCompare(b.slug));

const cards = [];
for (const p of posts) {
  let media = '<p class="miss">No rendered files found.</p>';
  if (p.kind === 'reel') {
    const dir = path.join(BATCH, 'reels', p.slug), mp4 = path.join(dir, `${p.slug}.mp4`), cover = path.join(dir, `${p.slug}-cover.png`);
    if (await exists(mp4)) media = `<video controls preload="metadata" ${await exists(cover) ? `poster="${rel(cover)}"` : ''} src="${rel(mp4)}"></video>`;
  } else {
    const dir = path.join(BATCH, 'instagram', p.slug);
    const slides = (await exists(dir)) ? (await readdir(dir)).filter(x => /^slide-\d+\.(png|jpe?g)$/i.test(x)).sort() : [];
    if (slides.length) media = `<div class="strip">${slides.map((s, i) => `<img loading="lazy" alt="Slide ${i + 1}" src="${rel(path.join(dir, s))}">`).join('')}</div>`;
  }
  const yt = (p.yt_title || '').split('||').map(t => t.trim()).filter(Boolean);
  cards.push(`<article>
<h2>${esc(p.slug)}</h2>
<p class="meta"><b>kind</b> ${esc(p.kind)} · <b>slot</b> ${esc(p.slot)} · <b>date</b> ${esc(p.date)}${p.launch_gate === 'true' ? ' · <b>launch gate</b>' : ''}</p>
${media}
<h3>Caption</h3><p>${nl(p.caption)}</p>
<h3>Hashtags</h3><p>${esc(p.hashtags)}</p>
<h3>Alt text</h3><p>${nl(p.alt || p.alt_summary)}</p>
<h3>Pin title</h3><p>${esc(p.pin_title)}</p>
${yt.length ? `<h3>YouTube titles</h3><ol>${yt.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
</article>`);
}

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Preview — ${esc(path.basename(BATCH))}</title>
<style>
body{font:15px/1.5 system-ui,sans-serif;margin:0;padding:24px;background:#f4f4f6;color:#111}
h1{margin:0 0 16px}article{background:#fff;border-radius:10px;padding:16px 20px;margin:0 0 24px;max-width:1100px}
h2{margin:0}h3{margin:14px 0 2px;font-size:13px;text-transform:uppercase;letter-spacing:.05em;color:#555}
.meta{color:#444;margin:4px 0 12px}.strip{display:flex;gap:8px;overflow-x:auto;padding-bottom:8px}
.strip img{height:420px;width:auto;border:1px solid #ddd;border-radius:6px}video{max-height:560px;max-width:100%;background:#000}
.miss{color:#a00}p{margin:2px 0}
</style></head><body>
<h1>Batch ${esc(path.basename(BATCH))} — ${posts.length} posts</h1>
${cards.join('\n')}
</body></html>
`;
await writeFile(path.join(BATCH, 'preview.html'), html);
console.log(`preview.html written: ${posts.length} posts`);
