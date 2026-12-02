#!/usr/bin/env node
/**
 * getdoc.mjs — fetch sources as plain-text files in /tmp/dd-<game>/ and print ONE short line per source.
 * Use this instead of writing a new curl / PDF / HTML script each session, and read the .txt files with
 * `grep -n -i -C3 <term> /tmp/dd-<game>/<file>.txt | head -80` instead of loading them whole.
 *
 *   node getdoc.mjs <game> <url> [url ...]
 *
 * - .pdf (or application/pdf): saved, then text extracted (PDFKit, Vision OCR for image-only pages; macOS only).
 * - html: scripts/styles/tags stripped. If direct fetch fails or is tiny, falls back to r.jina.ai once.
 * - Shopify product pages: a /products/<handle> URL also tries <url>.json (title, price, description).
 * File name = last URL path segment (or host + path) made safe.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const [game, ...urls] = process.argv.slice(2);
if (!game || !urls.length) { console.error('Usage: node getdoc.mjs <game> <url> [url ...]'); process.exit(1); }
const dir = `/tmp/dd-${game}`;
mkdirSync(dir, { recursive: true });
const pdf2txt = fileURLToPath(new URL('./pdf2txt.js', import.meta.url));
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

const nameOf = (u) => {
  const { hostname, pathname } = new URL(u);
  const last = pathname.split('/').filter(Boolean).pop() || hostname;
  return last.replace(/\.(pdf|html?|json)$/i, '').replace(/[^A-Za-z0-9._-]+/g, '_').slice(0, 60);
};
const get = async (u) => {
  const r = await fetch(u, { headers: { 'user-agent': UA, 'accept-language': 'en-US' }, redirect: 'follow', signal: AbortSignal.timeout(60000) });
  return { status: r.status, type: r.headers.get('content-type') || '', buf: Buffer.from(await r.arrayBuffer()) };
};
const htmlToText = (h) => h
  .replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<\/(p|div|li|h\d|tr|br)>|<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;|&rsquo;/g, "'").replace(/&quot;/g, '"')
  .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();

for (const u of urls) {
  const name = nameOf(u);
  try {
    let { status, type, buf } = await get(u);
    const isPdf = /pdf/i.test(type) || /\.pdf($|\?)/i.test(u) || buf.subarray(0, 5).toString() === '%PDF-';
    if (isPdf && status === 200) {
      const pdf = `${dir}/${name}.pdf`;
      writeFileSync(pdf, buf);
      const out = execFileSync('osascript', ['-l', 'JavaScript', pdf2txt, pdf, `${dir}/${name}.txt`], { encoding: 'utf8' }).trim();
      console.log(`OK   ${name}.txt  ${out}  <- ${u}`);
      continue;
    }
    let text = status === 200 ? htmlToText(buf.toString('utf8')) : '';
    if (text.length < 1500) {
      const j = await get(`https://r.jina.ai/${u}`).catch(() => null);
      if (j && j.status === 200 && j.buf.length > text.length) { text = j.buf.toString('utf8'); status = '200 via r.jina.ai'; }
    }
    if (/\/products\/[^/?#]+$/.test(u)) {
      const j = await get(`${u.split('?')[0]}.json`).catch(() => null);
      if (j && j.status === 200) {
        try {
          const p = JSON.parse(j.buf.toString('utf8')).product;
          text = `TITLE ${p.title}\nPRICE ${p.variants?.[0]?.price}\nSKU ${p.variants?.[0]?.sku}\nPUBLISHED ${p.published_at}\n${htmlToText(p.body_html || '')}\n\n${text}`;
        } catch { /* not a Shopify store */ }
      }
    }
    if (text.length < 300) { console.log(`FAIL ${name}  status ${status}, ${text.length} chars  <- ${u}`); continue; }
    writeFileSync(`${dir}/${name}.txt`, text);
    console.log(`OK   ${name}.txt  chars ${text.length}  (status ${status})  <- ${u}`);
  } catch (e) {
    console.log(`FAIL ${name}  ${String(e.message || e).slice(0, 80)}  <- ${u}`);
  }
}
