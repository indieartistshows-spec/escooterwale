/* ============================================================
   tools/content-guard.js  |  "nothing is ever removed from the site"

   Compares every built page that changed with its last published
   version (git <base>, default HEAD) and lists text that disappeared:
   headings (h1 to h4) and paragraphs, list items, table cells and
   quotes of 8 words or more. Numbers are ignored when comparing, so a
   new price or date is not a removal.

   Language pages (/hi/ ... /or/) mirror the English pages: on them only
   text that turned back into English (an untranslated sentence) fails.
   For each piece of text that left an English page:
   - still on a page this page links to   -> fine (moved, short version + link)
   - still somewhere else on the site     -> warning: add a link to where it lives
   - nowhere on the site any more         -> FAIL: content was removed
   A page file that was deleted outright also FAILS (pages are never deleted;
   a moved page keeps its old address as a redirect in vercel.json).

   node tools/content-guard.js [--base <git ref>] [--restore] [--json <file>]
     --restore  puts each failing page back to its <base> version (the weekly
                update uses this, so a page that lost content keeps last week's copy)
     exit 1 when anything fails and --restore was not given.
   Also used by tools/weekly-guard.js (pages step).
   ============================================================ */
const fs = require('fs'), path = require('path');
const { execSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
// query-string templates fill their text in the browser; their built copies are what is checked
const TEMPLATES = new Set(['scooter-detail.html', 'brand.html', 'city.html', 'best.html', 'article.html', 'compare.html', '404.html']);
const SKIP_DIRS = new Set(['node_modules', '.git', 'shots', 'shots-tmp', 'automation', 'tools', 'i18n', 'data', 'reports', 'brand-pulse-backend', 'min', 'fonts', 'images', '.cache']);
const sh = (c, opts = {}) => execSync(c, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 28, ...opts });

const norm = s => s.replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;|&lsquo;|’/g, "'").replace(/&quot;|“|”/g, '"')
  .replace(/&[a-z#0-9]+;/gi, ' ').replace(/[\d][\d,.]*/g, '#').replace(/\s+/g, ' ').trim().toLowerCase();

// pieces of text a reader would miss, normalised
function blocks(html) {
  const body = html.replace(/<(script|style|noscript|template|svg)[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ');
  const out = new Set();
  const re = /<(h[1-4]|p|li|td|dd|blockquote|figcaption)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let m;
  while ((m = re.exec(body))) {
    const t = norm(m[2].replace(/<[^>]+>/g, ' '));
    if (!t) continue;
    const words = t.split(' ').length;
    if (/^h/i.test(m[1]) ? words >= 1 && t.length >= 4 : words >= 8) out.add(t);
  }
  return out;
}

const SIM = +(process.env.CG_SIM || 0.5);
const toks = s => new Set(s.split(/[\s,.;:()!?'"]+/).filter(Boolean));
// share of words in common (Jaccard); 0.5 and up counts as the same piece, reworded
function similar(a, b) { let n = 0; for (const t of a) if (b.has(t)) n++; return n / (a.size + b.size - n) >= SIM; }

// internal links of a page -> built files they point to
function linkedFiles(html, file) {
  const out = new Set(), dir = path.posix.dirname(file);
  for (const m of html.matchAll(/href="([^"#?]*)[^"]*"/g)) {
    let h = m[1];
    if (!h || /^(https?:|mailto:|tel:|javascript:)/i.test(h)) {
      const abs = h && h.match(/^https?:\/\/(www\.)?escooterwale\.in(\/[^"#?]*)?/i);
      if (!abs) continue; h = abs[2] || '/';
    }
    const p = h.startsWith('/') ? h.slice(1) : path.posix.normalize(path.posix.join(dir, h));
    const clean = p.replace(/\/$/, '');
    for (const c of [clean ? clean + '.html' : 'index.html', path.posix.join(clean, 'index.html'), clean]) if (c.endsWith('.html')) out.add(c);
  }
  return out;
}

function allPages(dir = '', acc = []) {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    if (e.name.startsWith('.') && e.name !== '.') continue;
    const rel = dir ? `${dir}/${e.name}` : e.name;
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) allPages(rel, acc); }
    else if (e.name.endsWith('.html')) acc.push(rel);
  }
  return acc;
}

function redirected(file) {
  let cfg = {}; try { cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8')); } catch (e) {}
  const url = '/' + file.replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
  return (cfg.redirects || []).some(r => r.source === url || r.source === url.replace(/\/$/, '') || r.source === '/' + file);
}

function check({ base = 'HEAD', files = null } = {}) {
  // working tree against <base>: modified and deleted pages (new pages have nothing to lose)
  const diff = sh(`git diff --name-status --no-renames ${base} -- "*.html"`).split('\n').filter(Boolean).map(l => l.split('\t'));
  const changed = files || diff.map(([st, f]) => ({ file: f, deleted: st.startsWith('D') }))
    .filter(({ file: f }) => !TEMPLATES.has(path.basename(f)) && !f.split('/').some(p => SKIP_DIRS.has(p)));
  const result = { checked: 0, failed: [], warned: [], deletedPages: [] };
  if (!changed.length) return result;

  // where every piece of text lives on the new site
  const where = new Map();
  const cache = new Map();
  const readNow = f => { if (!cache.has(f)) { try { cache.set(f, fs.readFileSync(path.join(ROOT, f), 'utf8')); } catch (e) { cache.set(f, null); } } return cache.get(f); };
  for (const f of allPages()) { const h = readNow(f); if (!h) continue; for (const b of blocks(h)) { if (!where.has(b)) where.set(b, []); where.get(b).push(f); } }

  for (const { file, deleted } of changed) {
    let prev = null; try { prev = sh(`git show ${base}:"${file}"`); } catch (e) { continue; }   // new page: nothing to lose
    result.checked++;
    if (deleted || !fs.existsSync(path.join(ROOT, file))) {
      if (!redirected(file)) result.deletedPages.push(file);
      continue;
    }
    const now = readNow(file), nowB = blocks(now), links = linkedFiles(now, file);
    const prevB = blocks(prev);
    // a sentence rebuilt from new data (another month, model or price) keeps most of its words:
    // that is an update, not a removal
    const added = [...nowB].filter(b => !prevB.has(b)).map(toks);
    // on a language page, a sentence that was half English last time (untranslated) and is now
    // translated is an improvement, not a removal
    const lang = /^(hi|mr|ta|te|kn|gu|bn|or)\//.test(file);
    // mostly English words (a quote or a brand name inside a translated sentence is fine)
    const untranslated = b => { if (!lang) return false; const w = b.split(' '), en = w.filter(x => /^[a-z][a-z'.,:;()-]*$/.test(x)).length;
      return en >= 5 && en / w.length > 0.6; };
    // Language pages mirror the English ones, whose own check covers removals; translations get
    // reworded when the data changes, so on them only flag text that turned back into English.
    const missing = lang
      ? [...nowB].filter(b => !prevB.has(b) && untranslated(b) && !/^https?:/.test(b)).map(b => 'now in English: ' + b)
      : [...prevB].filter(b => !nowB.has(b) && !added.some(a => similar(toks(b), a)));
    const lost = [], unlinked = [];
    for (const b of missing) {
      const homes = where.get(b) || [];
      if (!homes.length) lost.push(b);
      else if (!homes.some(h => links.has(h))) unlinked.push({ text: b, livesOn: homes.slice(0, 3) });
    }
    if (lost.length) result.failed.push({ file, lost: lost.slice(0, 20), lostCount: lost.length });
    if (unlinked.length) result.warned.push({ file, unlinked: unlinked.slice(0, 10), count: unlinked.length });
  }
  return result;
}

module.exports = { check, blocks };

if (require.main === module) {
  const args = process.argv.slice(2), opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
  const base = opt('--base') || 'HEAD', doRestore = args.includes('--restore'), jsonOut = opt('--json');
  const r = check({ base });
  for (const f of r.failed) {
    console.log(`REMOVED  ${f.file}: ${f.lostCount} piece(s) of text are no longer anywhere on the site`);
    for (const t of f.lost.slice(0, 5)) console.log(`         - "${t.slice(0, 140)}"`);
    if (doRestore) { sh(`git checkout ${base} -- "${f.file}"`); console.log(`         put back to ${base}`); }
  }
  for (const d of r.deletedPages) {
    console.log(`DELETED  ${d}: page removed with no redirect`);
    if (doRestore) { sh(`git checkout ${base} -- "${d}"`); console.log(`         put back to ${base}`); }
  }
  for (const w of r.warned) {
    console.log(`UNLINKED ${w.file}: ${w.count} piece(s) moved to other pages this page does not link to`);
    for (const u of w.unlinked.slice(0, 3)) console.log(`         - "${u.text.slice(0, 100)}" lives on ${u.livesOn.join(', ')}`);
  }
  console.log(`content guard: ${r.checked} changed pages checked, ${r.failed.length + r.deletedPages.length} failed, ${r.warned.length} with unlinked moves`);
  if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(r, null, 1));
  if ((r.failed.length || r.deletedPages.length) && !doRestore) process.exit(1);
}
