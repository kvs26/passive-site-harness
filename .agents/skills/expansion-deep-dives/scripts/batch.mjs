#!/usr/bin/env node
/**
 * batch.mjs — progress tracker and batch picker for the expansion deep dives.
 *
 *   node batch.mjs status               overall progress and the next batch
 *   node batch.mjs next [n=1]           the next n unfinished games, with what to write / check per expansion
 *   node batch.mjs catalog <game> [slug ...]   compact catalog records (no null fields) for the game's expansions
 *   node batch.mjs checked <game> [slug ...]   record that the checkers passed (all existing pages of the game, or the named ones)
 *   node batch.mjs done <game>          mark a game finished (needs every page written, valid and checked)
 *   node batch.mjs reopen <game>        take a game back out of "done"
 *
 * Progress lives in <site>/.scratch/expansion-deep-dives/progress.json (tracked in the site repo, so it survives sessions).
 * "Written" is read from the files in <site>/src/data/deep-dives/, never from the progress file, so it cannot drift.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const site = new URL('../../../../sites/board-game-expansion-buyers-guide/', import.meta.url);
const progressUrl = new URL('.scratch/expansion-deep-dives/progress.json', site);
const catalog = JSON.parse(readFileSync(new URL('src/data/catalog.json', site), 'utf8'));
const { lintDeepDive, FULL_TYPES } = await import(new URL('src/lib/deep-dive-lint.mjs', site).href);

const load = () => (existsSync(progressUrl) ? JSON.parse(readFileSync(progressUrl, 'utf8')) : { version: 1, games: {}, checked: [] });
const save = (p) => { mkdirSync(new URL('./', progressUrl), { recursive: true }); writeFileSync(progressUrl, JSON.stringify(p, null, 2) + '\n'); };
const fileFor = (e) => new URL(`src/data/deep-dives/${e.game}/${e.slug}.md`, site);

// Game order: games with up to 12 expansions first (so a batch of five stays a sensible size), the big ones last.
// Inside each group: most expansions rated "buy first" or "worth it" first (those pages get read most), then A-Z.
const BIG = 12;
const score = (g) => catalog.expansions.filter((e) => e.game === g.slug && ['buy_first', 'worth_it'].includes(e.verdict)).length;
const size = (g) => catalog.expansions.filter((e) => e.game === g.slug).length;
const games = [...catalog.games].sort((a, b) => (size(a) > BIG) - (size(b) > BIG) || score(b) - score(a) || a.name.localeCompare(b.name));
const expansionsOf = (slug) => catalog.expansions.filter((e) => e.game === slug);

function pageState(e, progress) {
  const url = fileFor(e);
  if (!existsSync(url)) return { state: 'missing' };
  const { errors } = lintDeepDive({ text: readFileSync(url, 'utf8'), expansion: e });
  if (errors.length) return { state: 'invalid', errors };
  return { state: progress.checked.includes(`${e.game}/${e.slug}`) ? 'checked' : 'written' };
}

function gameReport(g, progress) {
  const pages = expansionsOf(g.slug).map((e) => ({ e, ...pageState(e, progress) }));
  return { g, pages, counts: pages.reduce((m, p) => ((m[p.state] = (m[p.state] || 0) + 1), m), {}) };
}

const [cmd = 'status', ...args] = process.argv.slice(2);
const progress = load();
const pending = () => games.filter((g) => !progress.games[g.slug]);

if (cmd === 'status') {
  const all = catalog.expansions.length;
  const reports = games.map((g) => gameReport(g, progress));
  const sum = (k) => reports.reduce((n, r) => n + (r.counts[k] || 0), 0);
  console.log(`Games done: ${Object.keys(progress.games).length} of ${games.length}`);
  console.log(`Pages: ${sum('checked')} checked, ${sum('written')} written (not yet checked), ${sum('invalid')} failing the lint, ${sum('missing')} missing, of ${all}`);
  const next = pending().slice(0, 5).map((g) => g.slug);
  console.log(`Next batch: ${next.join(', ') || '(none, all games done)'}`);
} else if (cmd === 'next') {
  const n = Number(args[0] || 1);
  const batch = pending().slice(0, n);
  if (!batch.length) { console.log('All games are done.'); process.exit(0); }
  console.log(`Next ${batch.length} game(s). WRITE/REWRITE = needs a page, CHECK = written, not yet self-checked.\n`);
  for (const g of batch) {
    const r = gameReport(g, progress);
    console.log(`## ${g.slug}  (${g.name})  ${r.pages.length} expansions: ${Object.entries(r.counts).map(([k, v]) => `${v} ${k}`).join(', ')}`);
    const todo = r.pages.filter((p) => p.state === 'missing' || p.state === 'invalid');
    for (const p of r.pages) {
      const depth = FULL_TYPES.has(p.e.type) ? 'full' : 'compact-ok';
      const action = { missing: 'WRITE', invalid: 'REWRITE', written: 'CHECK', checked: 'ok' }[p.state];
      console.log(`  ${action.padEnd(7)} ${p.e.slug}  [${p.e.type}, ${depth}, verdict ${p.e.verdict ?? '-'}]${p.errors ? '  lint: ' + p.errors.join('; ') : ''}`);
    }
    console.log('');
  }
} else if (cmd === 'catalog') {
  const [game, ...slugs] = args;
  const list = expansionsOf(game).filter((e) => !slugs.length || slugs.includes(e.slug));
  if (!list.length) { console.error(`No expansions for: ${game}`); process.exit(1); }
  const g = catalog.games.find((x) => x.slug === game);
  console.log(JSON.stringify(g));
  for (const e of list) console.log(JSON.stringify(Object.fromEntries(Object.entries(e).filter(([, v]) => v !== null && v !== '' && !(Array.isArray(v) && !v.length)))));
} else if (cmd === 'checked') {
  const [game, ...slugs] = args;
  const g = games.find((x) => x.slug === game);
  if (!g) { console.error(`Unknown game: ${game}`); process.exit(1); }
  const targets = expansionsOf(game).filter((e) => !slugs.length || slugs.includes(e.slug));
  const bad = [];
  for (const e of targets) {
    const s = pageState(e, progress);
    if (s.state === 'missing' || s.state === 'invalid') { if (slugs.length) bad.push(`${e.slug}: ${s.state}`); continue; }
    const id = `${e.game}/${e.slug}`;
    if (!progress.checked.includes(id)) progress.checked.push(id);
  }
  if (bad.length) { console.error(`Not recorded: ${bad.join(', ')}`); process.exit(1); }
  save(progress);
  console.log(`Recorded as checked: ${targets.filter((e) => progress.checked.includes(`${e.game}/${e.slug}`)).length} page(s) of ${game}.`);
} else if (cmd === 'done') {
  const game = args[0];
  const g = games.find((x) => x.slug === game);
  if (!g) { console.error(`Unknown game: ${game}`); process.exit(1); }
  const r = gameReport(g, progress);
  const notReady = r.pages.filter((p) => p.state !== 'checked');
  if (notReady.length) { console.error(`${game} is not ready. Still to do:\n` + notReady.map((p) => `  ${p.state}: ${p.e.slug}`).join('\n')); process.exit(1); }
  progress.games[game] = { done: new Date().toISOString().slice(0, 10), expansions: r.pages.length };
  save(progress);
  console.log(`${game} marked done (${r.pages.length} pages). ${pending().length} games left.`);
} else if (cmd === 'reopen') {
  delete progress.games[args[0]];
  save(progress);
  console.log(`${args[0]} reopened.`);
} else {
  console.error('Commands: status | next [n] | catalog <game> [slug...] | checked <game> [slug...] | done <game> | reopen <game>');
  process.exit(1);
}
