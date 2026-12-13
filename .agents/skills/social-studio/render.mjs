#!/usr/bin/env node
// Shared social-studio renderer (Instagram only). Usage: node render.mjs <batch-dir> [--only <slug>] [--no-lint]
// See README.md in this folder for the batch layout, slide HTML contract and design lint.
// Design lint (on by default; --no-lint for legacy batches): hook headline present, <=8 words, big enough;
// no visible text below the floor; word budget. Batch checks: sameness + grid preview (carousels and reels).
import { chromium } from 'playwright';
import { readFile, readdir, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SKILL = path.dirname(fileURLToPath(import.meta.url));
const ORIGIN = 'http://studio.local';
const SIZES = { instagram: [1080, 1440] };
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.json': 'application/json',
};

const args = process.argv.slice(2);
const batchArg = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--only');
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;
const LINT = !args.includes('--no-lint');
if (!batchArg) { console.error('usage: node render.mjs <batch-dir> [--only <slug>] [--no-lint]'); process.exit(2); }

// Design-lint limits (see SKILL.md > Design rules). Hook = the element marked data-hook.
const LIMITS = {
  hookMaxWords: 8,
  hookMinPx: 100,           // cover hook font size
  textFloorPx: 26,          // any visible text smaller than this fails unless inside [data-fine]
  wordBudget: { cover: 18, body: 45 },   // visible words per slide; cover = first slide
  coverBucketMax: 2,        // sameness: max covers sharing one dominant-colour bucket
};
const BATCH = path.resolve(batchArg);
const KIT = path.resolve(BATCH, '..', '..', 'style-kit');   // sites/<slug>/social/style-kit

const exists = p => stat(p).then(() => true, () => false);

// ---- discover posts -------------------------------------------------------
// instagram/<slug>.html            -> instagram/<slug>.png          (single)
// instagram/<slug>/slide-NN.html   -> instagram/<slug>/slide-NN.png (carousel)
async function discover() {
  const jobs = [];
  for (const platform of Object.keys(SIZES)) {
    const dir = path.join(BATCH, platform);
    if (!(await exists(dir))) continue;
    for (const e of await readdir(dir, { withFileTypes: true })) {
      if (e.isFile() && e.name.endsWith('.html')) {
        jobs.push({ platform, slug: e.name.slice(0, -5), file: path.join(dir, e.name) });
      } else if (e.isDirectory()) {
        const slides = (await readdir(path.join(dir, e.name))).filter(n => /^slide-\d+\.html$/.test(n)).sort();
        for (const s of slides) jobs.push({ platform, slug: e.name, file: path.join(dir, e.name, s), slide: s });
      }
    }
  }
  return jobs.filter(j => !only || j.slug === only);
}

// ---- static server on a fake origin --------------------------------------
// /node_modules/* -> skill folder   /kit/* -> sites/<slug>/social/style-kit   /batch/* -> batch folder
function resolveUrl(pathname) {
  const p = decodeURIComponent(pathname);
  const map = [['/node_modules/', path.join(SKILL, 'node_modules')], ['/kit/', KIT], ['/batch/', BATCH]];
  for (const [prefix, root] of map) {
    if (p.startsWith(prefix)) {
      const full = path.resolve(root, p.slice(prefix.length));
      return full.startsWith(root + path.sep) ? full : null;   // path-traversal guard
    }
  }
  return null;
}

const FONT_CHECK_NOISE = /GPU stall due to ReadPixels/;

async function renderOne(ctx, job) {
  const [W, H] = SIZES[job.platform];
  const rel = path.relative(BATCH, job.file).split(path.sep).join('/');
  const page = await ctx.newPage();
  await page.setViewportSize({ width: W, height: H });
  const problems = [];
  page.on('pageerror', e => problems.push(`pageerror: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error' && !FONT_CHECK_NOISE.test(m.text()) && !/404/.test(m.text())) problems.push(`console: ${m.text()}`); });
  try {
    await page.goto(`${ORIGIN}/batch/${rel}`);
    // image-slot fallback: <img data-slot="/batch/images/x.png" data-fallback="/batch/images/x-fallback.jpg">
    // The slot file wins if it exists; otherwise the fallback is used. Neither -> hard failure.
    const slotErrors = await page.evaluate(async () => {
      const errs = [];
      const load = src => new Promise(res => { const i = new Image(); i.onload = () => res(true); i.onerror = () => res(false); i.src = src; });
      for (const img of document.querySelectorAll('img[data-slot]')) {
        const slot = img.getAttribute('data-slot'), fb = img.getAttribute('data-fallback');
        if (await load(slot)) img.src = slot;
        else if (fb && await load(fb)) img.src = fb;
        else errs.push(`image slot ${slot} missing and no usable fallback`);
      }
      return errs;
    });
    problems.push(...slotErrors);
    // ready-wait: slides with their own script set window.__ready; plain slides are handled here
    const selfManaged = await page.evaluate(() => window.__ready !== undefined);
    if (selfManaged) {
      await page.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
    } else {
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      });
    }
    const info = await page.evaluate(() => ({
      info: window.__info || {},
      hasCanvas: !!document.querySelector('canvas'),
      brokenImgs: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.currentSrc || i.src),
      overflow: [document.documentElement.scrollWidth, document.documentElement.scrollHeight],
    }));
    if (info.info.error) problems.push(`slide error: ${info.info.error}`);
    if (info.hasCanvas && info.info.webgl && info.info.webgl !== 'webgl2') problems.push(`webgl: ${info.info.webgl}`);
    for (const [fontSpec, ok] of info.info.fonts || []) if (!ok) problems.push(`font not loaded: ${fontSpec}`);
    for (const b of info.brokenImgs) problems.push(`broken image: ${b}`);
    if (info.overflow[0] > W || info.overflow[1] > H) problems.push(`content overflows ${W}x${H}: ${info.overflow.join('x')}`);

    if (LINT) {
      const isCover = !job.slide || job.slide === 'slide-01.html';
      const lint = await page.evaluate(({ isCover, L }) => {
        const out = [];
        const words = t => (t.match(/\S+/g) || []).length;
        const visible = el => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05 && r.width > 0 && r.height > 0; };
        const hook = document.querySelector('[data-hook]');
        if (isCover) {
          if (!hook) out.push('no [data-hook] headline on the cover');
          else {
            const w = words(hook.innerText), px = parseFloat(getComputedStyle(hook).fontSize);
            if (w > L.hookMaxWords) out.push(`hook is ${w} words (max ${L.hookMaxWords})`);
            if (px < L.hookMinPx) out.push(`hook font ${Math.round(px)}px (min ${L.hookMinPx})`);
          }
        }
        // walk text nodes
        let total = 0; const small = new Set();
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          const t = n.textContent.trim(); const el = n.parentElement;
          if (!t || !el || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName) || !visible(el)) continue;
          const fine = el.closest('[data-fine]');
          if (!fine) total += words(t);
          const px = parseFloat(getComputedStyle(el).fontSize);
          if (px < L.textFloorPx && !fine) small.add(`${Math.round(px)}px "${t.slice(0, 24)}"`);
        }
        if (small.size) out.push(`text below ${L.textFloorPx}px: ${[...small].slice(0, 3).join(', ')}${small.size > 3 ? ` (+${small.size - 3})` : ''}`);
        const budget = isCover ? L.wordBudget.cover : L.wordBudget.body;
        if (total > budget) out.push(`${total} visible words (budget ${budget}${isCover ? ' on a cover' : ''}; wrap footnotes in [data-fine])`);
        return out;
      }, { isCover, L: LIMITS });
      problems.push(...lint.map(l => `lint: ${l}`));
    }

    const out = job.file.replace(/\.html$/, '.png');
    await page.screenshot({ path: out, type: 'png', animations: 'disabled' });
    const buf = await readFile(out);
    const px = [buf.readUInt32BE(16), buf.readUInt32BE(20)];
    if (px[0] !== W || px[1] !== H) problems.push(`wrong size ${px.join('x')}, expected ${W}x${H}`);
    return { ...job, out, problems };
  } catch (e) {
    problems.push(`render failed: ${e.message}`);
    return { ...job, out: null, problems };
  } finally {
    await page.close();
  }
}

// ---- sameness check -------------------------------------------------------
// Dominant colour bucket per cover (8x8 grid, hue x lightness). Too many in one bucket = the feed looks like one template.
async function sameness(ctx, results) {
  const covers = results.filter(r => r.out && (!r.slide || r.slide === 'slide-01.html'));
  const page = await ctx.newPage();
  await page.goto(`${ORIGIN}/batch/`).catch(() => {});
  const buckets = [];
  for (const r of covers) {
    const b64 = (await readFile(r.out)).toString('base64');
    const bucket = await page.evaluate(async b64 => {
      const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
      const c = document.createElement('canvas'); c.width = c.height = 8;
      const x = c.getContext('2d'); x.drawImage(img, 0, 0, 8, 8);
      const d = x.getImageData(0, 0, 8, 8).data, count = {};
      for (let i = 0; i < d.length; i += 4) {
        const [r, g, b] = [d[i] / 255, d[i + 1] / 255, d[i + 2] / 255];
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, s = mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * l - 1));
        let h = 0; if (mx !== mn) { const dd = mx - mn; h = mx === r ? ((g - b) / dd) % 6 : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4; h = (h * 60 + 360) % 360; }
        const key = (s < 0.15 ? 'grey' : 'h' + Math.floor(h / 40)) + (l < 0.3 ? '-dark' : l < 0.7 ? '-mid' : '-light');
        count[key] = (count[key] || 0) + 1;
      }
      return Object.entries(count).sort((a, b) => b[1] - a[1])[0][0];
    }, b64);
    buckets.push({ r, bucket });
  }
  await page.close();
  const warns = [], by = {};
  for (const { r, bucket } of buckets) (by[bucket] ||= []).push(r.slug);
  for (const [bucket, slugs] of Object.entries(by)) {
    const max = LIMITS.coverBucketMax;
    if (slugs.length > max) warns.push(`${slugs.length} covers share one dominant colour (${bucket}): ${slugs.join(', ')}. Max ${max}. Re-colour or re-compose some.`);
  }
  return { warns, buckets };
}

// ---- preview.html ---------------------------------------------------------
// Grid test at real size (~130px tiles, as on a phone profile), full-size grid mock with carousel strips,
// and reels found at reels/<slug>/<slug>.mp4 (+ <slug>-cover.png) so the owner reviews everything in one page.
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
async function findReels() {
  const dir = path.join(BATCH, 'reels'), out = [];
  if (!(await exists(dir))) return out;
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const mp4 = path.join(dir, e.name, `${e.name}.mp4`), cover = path.join(dir, e.name, `${e.name}-cover.png`);
    if (await exists(mp4)) out.push({ slug: e.name, mp4: `reels/${e.name}/${e.name}.mp4`, cover: (await exists(cover)) ? `reels/${e.name}/${e.name}-cover.png` : null });
  }
  return out.sort((x, y) => x.slug.localeCompare(y.slug));
}
// long-form 16:9 videos: longform/<slug>/<slug>.mp4 (+ <slug>-thumb.png)
async function findLongform() {
  const dir = path.join(BATCH, 'longform'), out = [];
  if (!(await exists(dir))) return out;
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const mp4 = path.join(dir, e.name, `${e.name}.mp4`), thumb = path.join(dir, e.name, `${e.name}-thumb.png`);
    if (await exists(mp4)) out.push({ slug: e.name, mp4: `longform/${e.name}/${e.name}.mp4`, thumb: (await exists(thumb)) ? `longform/${e.name}/${e.name}-thumb.png` : null });
  }
  return out.sort((x, y) => x.slug.localeCompare(y.slug));
}
async function writePreview(results, extraWarns = []) {
  const rel = r => path.relative(BATCH, r.out).split(path.sep).join('/');
  const ok = results.filter(r => r.out);
  const byPost = new Map();
  for (const r of ok) (byPost.get(r.slug) || byPost.set(r.slug, []).get(r.slug)).push(r);
  const reels = await findReels();
  const longs = await findLongform();
  const longCards = longs.map(r => `<figure class="long"><video src="${esc(r.mp4)}" ${r.thumb ? `poster="${esc(r.thumb)}"` : ''} controls preload="metadata"></video><figcaption>${esc(r.slug)}</figcaption></figure>`).join('\n');
  // grid order: posts and reels interleaved alphabetically by slug (slugs carry the day prefix, e.g. c1-, r1-)
  const tiles = [...[...byPost.entries()].map(([slug, slides]) => ({ slug, img: rel(slides[0]), n: slides.length })),
                 ...reels.map(r => ({ slug: r.slug, img: r.cover, reel: true }))].sort((x, y) => x.slug.localeCompare(y.slug));
  const tile = t => `<figure class="ig"><div class="frame">${t.img ? `<img src="${esc(t.img)}" alt="">` : '<span class="nocover">no cover</span>'}${t.reel ? '<span class="badge">reel</span>' : t.n > 1 ? `<span class="badge">1/${t.n}</span>` : ''}</div><figcaption>${esc(t.slug)}</figcaption></figure>`;
  const strips = [...byPost.entries()].filter(([, s]) => s.length > 1).map(([slug, slides]) =>
    `<h3>${esc(slug)} &middot; ${slides.length} slides</h3><div class="strip">${slides.map(s => `<img src="${esc(rel(s))}" alt="">`).join('')}</div>`).join('\n');
  const reelCards = reels.map(r => `<figure class="reel"><video src="${esc(r.mp4)}" ${r.cover ? `poster="${esc(r.cover)}"` : ''} controls preload="metadata"></video><figcaption>${esc(r.slug)}</figcaption></figure>`).join('\n');
  const html = `<!doctype html><meta charset="utf-8"><title>Batch preview</title>
<style>
body{margin:0;padding:32px;background:#161616;color:#eee;font:14px/1.4 system-ui,sans-serif}
h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:32px 0 12px;text-transform:uppercase;letter-spacing:.08em;color:#aaa}h3{font-size:13px;margin:18px 0 6px;color:#ccc}
figcaption{padding:4px 2px;color:#999;font-size:12px}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,300px));gap:4px;max-width:908px}
.phone{display:grid;grid-template-columns:repeat(3,130px);gap:2px;background:#fff;padding:8px;border-radius:18px;width:fit-content}.phone figcaption{display:none}
.ig{margin:0}.frame{position:relative;aspect-ratio:3/4;overflow:hidden;background:#000}.frame img{width:100%;height:100%;object-fit:cover;display:block}
.nocover{position:absolute;inset:0;display:grid;place-items:center;color:#f66}
.badge{position:absolute;top:8px;right:8px;background:#000a;color:#fff;border-radius:10px;padding:2px 8px;font-size:12px}
.phone .badge{top:3px;right:3px;font-size:9px;padding:1px 5px}
.strip{display:flex;gap:4px;overflow-x:auto}.strip img{height:240px;width:auto;flex:none}
.reels{display:flex;gap:16px;flex-wrap:wrap}.reel{margin:0}.reel video{width:270px;aspect-ratio:9/16;background:#000;display:block;border-radius:8px}
.long{margin:0}.long video{width:640px;max-width:100%;aspect-ratio:16/9;background:#000;display:block;border-radius:8px}
.warn{background:#4a1d1d;border:1px solid #a33;padding:8px 12px;border-radius:8px;margin:8px 0}
</style>
<h1>Batch preview</h1><div>${esc(path.basename(BATCH))} &middot; ${byPost.size} carousels &middot; ${reels.length} reels &middot; ${new Date().toISOString().slice(0, 10)}</div>
${results.filter(r => r.problems.length).map(r => `<div class="warn"><b>${esc(path.relative(BATCH, r.file))}</b>: ${esc(r.problems.join('; '))}</div>`).join('')}
${extraWarns.map(w => `<div class="warn"><b>sameness</b>: ${esc(w)}</div>`).join('')}
<h2>Grid test at phone size (130px tiles) &middot; squint: can you read every hook?</h2>
<div class="phone">${tiles.map(tile).join('')}</div>
<h2>Grid mock (first slide / reel cover)</h2><div class="grid">${tiles.map(tile).join('\n')}</div>
<h2>Carousels, every slide</h2>${strips}
<h2>Reels</h2><div class="reels">${reelCards || '<span>No reels rendered yet.</span>'}</div>
<h2>Long-form (16:9)</h2><div class="reels">${longCards || '<span>No long-form video rendered yet.</span>'}</div>`;
  await writeFile(path.join(BATCH, 'preview.html'), html);
}

// ---- main -----------------------------------------------------------------
const jobs = await discover();
if (!jobs.length) {
  // No carousels since 2026-12-13: reels and long-form videos only. Just rebuild the preview.
  await writePreview([], []);
  console.log('no carousels (expected) -> preview.html (reels + long-form videos)');
  process.exit(0);
}

const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
const ctx = await browser.newContext({ deviceScaleFactor: 1 });
await ctx.route(`${ORIGIN}/**`, async route => {
  const file = resolveUrl(new URL(route.request().url()).pathname);
  if (!file) return route.fulfill({ status: 404, body: 'not found' });
  try { await route.fulfill({ body: await readFile(file), contentType: MIME[path.extname(file)] || 'application/octet-stream' }); }
  catch { await route.fulfill({ status: 404, body: 'not found' }); }
});

const results = [];
for (const job of jobs) {
  const r = await renderOne(ctx, job);
  results.push(r);
  console.log(`${r.problems.length ? 'FAIL' : 'ok  '} ${path.relative(BATCH, r.file)}${r.problems.length ? '\n     ' + r.problems.join('\n     ') : ''}`);
}
let sameWarns = [];
if (LINT && !only) { sameWarns = (await sameness(ctx, results)).warns; for (const w of sameWarns) console.log('WARN ' + w); }
await browser.close();
if (!only) await writePreview(results, sameWarns);

const failed = results.filter(r => r.problems.length).length;
console.log(`\n${results.length - failed}/${results.length} rendered clean${only ? '' : ' -> preview.html'}`);
process.exit(failed ? 1 : 0);
