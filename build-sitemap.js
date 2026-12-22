/* ============================================================
   build-sitemap.js — generates sitemap.xml from data.js
   Run:  node build-sitemap.js
   Re-run whenever data.js changes.
   ============================================================ */
const fs = require('fs');
const { SCOOTERS_ALL: SCOOTERS_DB, BRANDS_DB, CITIES_DB } = require('./data.js'); // discontinued model pages stay in the sitemap

const crypto = require('crypto');
const path = require('path');
const BASE = 'https://www.escooterwale.in';
const TODAY = new Date().toISOString().slice(0, 10);

/* lastmod is real: each URL keeps the date its file content last changed.
   .lastmod.json stores {url: {hash, date}} and is committed with the site. */
const LM_FILE = '.lastmod.json';
let LM = {};
try { LM = JSON.parse(fs.readFileSync(LM_FILE, 'utf8')); } catch (e) {}
function fileFor(loc) {
  const p = loc.replace(BASE, '').replace(/^\//, '');
  if (!p) return 'index.html';
  const candidates = [p + '.html', path.join(p, 'index.html'), p];
  return candidates.find(c => fs.existsSync(c) && fs.statSync(c).isFile());
}
function stableContent(file) {
  // ignore volatile bits (dates of generation) so lastmod only moves when content does
  return fs.readFileSync(file, 'utf8').replace(/"generated":"[^"]*"/g, '');
}
function lastmodFor(loc) {
  const f = fileFor(loc);
  if (!f) return TODAY;
  const hash = crypto.createHash('sha1').update(stableContent(f)).digest('hex');
  const prev = LM[loc];
  if (prev && prev.hash === hash) return prev.date;
  LM[loc] = { hash, date: TODAY };
  return TODAY;
}

const urls = [];
const add = (loc, priority, changefreq) => urls.push({ loc, priority, changefreq });

// Core pages (cleanUrls:true is set in vercel.json, so no .html suffix)
add(`${BASE}/`,                       '1.0', 'daily');
add(`${BASE}/listings`,               '0.9', 'daily');
add(`${BASE}/compare`,                '0.8', 'weekly');
add(`${BASE}/best`,                   '0.8', 'weekly');
add(`${BASE}/trending`,               '0.8', 'daily');
add(`${BASE}/emi`,                    '0.7', 'monthly');
add(`${BASE}/match`,                  '0.8', 'weekly');
add(`${BASE}/launches`,               '0.8', 'weekly');
add(`${BASE}/city`,                   '0.8', 'weekly');
add(`${BASE}/yellow-brother`,         '0.7', 'weekly');

// Guides. The subsidy cluster earns most of the site's search traffic.
add(`${BASE}/guide-subsidy`,             '1.0', 'weekly');
add(`${BASE}/guide-subsidy-deadlines`,   '0.9', 'weekly');
add(`${BASE}/guide-subsidy-eligibility`, '0.9', 'weekly');
add(`${BASE}/guide-subsidy-claim`,       '0.9', 'monthly');
add(`${BASE}/electric-scooter-price`,    '0.9', 'weekly');
add(`${BASE}/know-before-you-buy`,       '0.8', 'weekly');
add(`${BASE}/demand-mein-hai`,           '0.8', 'monthly');
add(`${BASE}/articles`,                  '0.7', 'weekly');
add(`${BASE}/guide-real-range`,          '0.9', 'monthly');
add(`${BASE}/guide-battery-chemistry`,   '0.8', 'monthly');
add(`${BASE}/guide-battery-types`,       '0.7', 'monthly');
add(`${BASE}/guide-service-network`,     '0.7', 'monthly');
// guides written as data (data/guides.json, build-guides-data.js)
try { JSON.parse(fs.readFileSync('data/guides.json', 'utf8')).guides.forEach(g => add(`${BASE}/guide-${g.slug}`, '0.8', 'monthly')); } catch (e) {}

// upcoming model pages (tools/build-upcoming.js)
try { JSON.parse(fs.readFileSync('data/upcoming-pages.json', 'utf8')).pages.forEach(p => add(`${BASE}/upcoming-${p.slug}`, '0.8', 'weekly')); } catch (e) {}

// Brand vs brand pages (tools/build-brand-vs.js)
try { JSON.parse(fs.readFileSync('data/brand-vs.json', 'utf8')).pages.forEach(p => add(`${BASE}/${p}`, '0.8', 'weekly')); } catch (e) {}

// Pre-rendered static pages, one per entity
const BEST_CATS = ['daily-commute','under-1-lakh','under-1-5l','family','best-range','tier2-cities'];
const ARTICLES  = ['ola-s1-pro-review','fame-3-guide','ev-running-costs'];

SCOOTERS_DB.forEach(s => add(`${BASE}/scooters/${s.id}`, '0.9', 'weekly'));
BRANDS_DB.forEach(b   => add(`${BASE}/brands/${b.id}`,   '0.8', 'weekly'));
CITIES_DB.forEach(c   => add(`${BASE}/cities/${c.id}`,   '0.7', 'monthly'));
BEST_CATS.forEach(c   => add(`${BASE}/best/${c}`,        '0.8', 'weekly'));
ARTICLES.forEach(a    => add(`${BASE}/articles/${a}`,    '0.7', 'monthly'));

// Comparison pages, from the pre-render manifest so the two never drift apart
try {
  const manifest = JSON.parse(fs.readFileSync('.prerender-manifest.json', 'utf8'));
  (manifest.compare || []).forEach(slug => add(`${BASE}/compare/${slug}`, '0.8', 'weekly'));
} catch (e) {
  console.warn('  no .prerender-manifest.json found — run node prerender.js first to include comparison pages');
}

// language versions: only for languages that are fully translated (tools/i18n-live.js)
let LIVE = [];
try { LIVE = require('./tools/i18n-live.js').liveLangs(); } catch (e) {}
const enCount = urls.length;
for (const l of LIVE) for (const u of urls.slice(0, enCount)) {
  const p = u.loc.replace(BASE, '');
  urls.push({ loc: BASE + '/' + l + (p === '/' || p === '' ? '' : p), priority: (Math.max(0.1, parseFloat(u.priority) - 0.1)).toFixed(1), changefreq: u.changefreq });
}

const esc = s => s.replace(/&/g, '&amp;');

const xml =
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${esc(u.loc)}</loc>
    <lastmod>${lastmodFor(u.loc)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

fs.writeFileSync('sitemap.xml', xml);
fs.writeFileSync(LM_FILE, JSON.stringify(LM, null, 1));
console.log(`sitemap.xml written: ${urls.length} URLs`);
