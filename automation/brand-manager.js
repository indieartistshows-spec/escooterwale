/* automation/brand-manager.js | daily data for the brand manager page (/brand-manager).
   Runs every morning at 04:00 IST (.github/workflows/brand-manager.yml). Reads, for every day from
   3 full months back (or 13 weeks back, whichever is earlier) up to YESTERDAY in India, never today:
     Google Analytics  scooter views by model and city, match quiz shortlists, clicks to brand sites,
                       test ride and dealer links, on-road price requests, comparison and brand page
                       views, and site sessions by city
     Search Console    clicks and impressions for searches naming each brand, and for each brand's pages
     VAHAN             monthly registrations (data/ev-sales.json, kept month by month in sales-history.json)
   Everything is kept per day so the page can add up any week or month itself. Nothing personal is read.
   Writes data/brand-manager/analytics.enc.json, sealed for the accounts in data/brand-manager/accounts.json
   (automation/lib/bm-crypto.js), and data/brand-manager/sales-history.json (public VAHAN figures).
   Needs GA_SA_KEY and GA_PROPERTY_ID. Search Console works once that same service account is added as a
   user on the Search Console property; until then the page says search data is not connected.
   Usage: node automation/brand-manager.js [--plain out.json]   (--plain also writes the unsealed data, for testing) */
const fs = require('fs'), crypto = require('crypto');
const { viewFilter } = require('./lib/view-events');
const { seal, yesterdayIST, firstDay } = require('./lib/bm-crypto');

const S = JSON.parse(fs.readFileSync('data/scooters.json', 'utf8'));
const B = JSON.parse(fs.readFileSync('data/brands.json', 'utf8'));
const CITIES = JSON.parse(fs.readFileSync('data/cities.json', 'utf8'));
const ACC = JSON.parse(fs.readFileSync('data/brand-manager/accounts.json', 'utf8')).accounts.filter(a => a.status !== 'paused');
const OUT = 'data/brand-manager/analytics.enc.json', HIST = 'data/brand-manager/sales-history.json';

const TO = yesterdayIST(), FROM = firstDay(TO);
const DATES = []; for (let t = Date.parse(FROM + 'T00:00:00Z'); t <= Date.parse(TO + 'T00:00:00Z'); t += 864e5) DATES.push(new Date(t).toISOString().slice(0, 10));
const dIdx = Object.fromEntries(DATES.map((d, i) => [d, i]));
const gaDate = s => dIdx[`${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`];

const brands = B.map(b => ({ id: b.id, name: b.name })), bIdx = Object.fromEntries(B.map((b, i) => [b.id, i]));
const bByName = Object.fromEntries(B.map((b, i) => [b.name.toLowerCase(), i]));
const brandOf = v => { const k = String(v || '').trim(); if (!k || k === '(not set)') return -1; return bIdx[k] ?? bByName[k.toLowerCase()] ?? -1; };
const models = S.map(s => ({ id: s.id, b: bIdx[s.brandSlug] ?? -1, name: s.name, full: s.fullName || `${s.brand} ${s.name}` })), mIdx = Object.fromEntries(S.map((s, i) => [s.id, i]));

// GA city names, joined up the same way as the most-viewed lists (Gurugram and Noida count as Delhi NCR, etc.)
const ALIAS = { bengaluru: 'bangalore', 'new delhi': 'delhi', gurugram: 'delhi', noida: 'delhi', ghaziabad: 'delhi', faridabad: 'delhi', secunderabad: 'hyderabad', 'pimpri-chinchwad': 'pune', thane: 'mumbai', 'navi mumbai': 'mumbai', 'vasai-virar': 'mumbai', howrah: 'kolkata', panchkula: 'chandigarh', 'sahibzada ajit singh nagar': 'chandigarh', mohali: 'chandigarh' };
const ourCity = Object.fromEntries(CITIES.map(c => [c.id, c.name]));
const cities = [], cIdx = {};
const cityOf = raw => {
  const low = String(raw || '').toLowerCase().trim(), id = ALIAS[low] || low;
  const name = !low || low === '(not set)' ? 'Unknown' : ourCity[id] || String(raw).trim();
  if (!(name in cIdx)) { cIdx[name] = cities.length; cities.push(name); }
  return cIdx[name];
};

// which brand a Google search names
const Q = {
  'ola-electric': /\bola\b|\bs1 ?(pro|x|air|z)\b/, 'ather-energy': /\bather\b|\brizta\b|\bkonarc\b|\b450 ?(x|s|apex)\b/,
  'tvs-motor': /\btvs\b|\biqube\b|\borbiter\b/, 'bajaj-chetak': /\bchetak\b|\bbajaj\b/, 'hero-vida': /\bvida\b/,
  ampere: /\bampere\b|\bmagnus\b|\bnexus\b|\breo\b/, okinawa: /\bokinawa\b|\bi?praise\b|\bokhi\b/, 'pure-ev': /\bpure ?ev\b|\bepluto\b|\betrance\b|\betron\b/,
  'bounce-infinity': /\bbounce\b/, bgauss: /\bb ?gauss\b|\boowah\b|\bruv ?350\b/, honda: /\bhonda\b|\bqc ?1\b|\bactiva e\b/,
  suzuki: /\bsuzuki\b|\be-? ?access\b/, 'simple-energy': /\bsimple (one|energy|ultra|dot)\b/, 'kinetic-watts-volts': /\bkinetic\b/,
  lectrix: /\blectrix\b|\bnduro\b/, 'okaya-ev': /\bokaya\b|\bfaast\b|\bfreedum\b|\bopg\b/, vlf: /\bvlf\b|\bstrada\b/
};
const pageBrand = url => {
  const p = String(url).replace(/^https?:\/\/[^/]+/, '').replace(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/)/, '').replace(/\/$/, '');
  let m = p.match(/^\/brands\/([^/?#]+)/); if (m) return bIdx[m[1]] ?? -1;
  m = p.match(/^\/scooters\/([^/?#]+)/); if (m && mIdx[m[1]] != null) return models[mIdx[m[1]]].b;
  return -1;
};

function jwt(sa, scope) {
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url'), now = Math.floor(Date.now() / 1000);
  const head = b64({ alg: 'RS256', typ: 'JWT' }), body = b64({ iss: sa.client_email, scope, aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 });
  return `${head}.${body}.${crypto.createSign('RSA-SHA256').update(`${head}.${body}`).sign(sa.private_key, 'base64url')}`;
}
const token = async (sa, scope) => {
  const t = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt(sa, scope) }) }).then(r => r.json());
  if (!t.access_token) throw new Error('Google sign-in failed: ' + (t.error || 'no token'));
  return t.access_token;
};

const notes = [];
async function ga(tok, pid, body, label) {
  const out = [];
  for (let offset = 0; ; offset += 100000) {
    const r = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${pid}:runReport`, { method: 'POST', headers: { authorization: `Bearer ${tok}`, 'content-type': 'application/json' },
      body: JSON.stringify({ dateRanges: [{ startDate: FROM, endDate: TO }], limit: 100000, offset, keepEmptyRows: false, ...body }) }).then(r => r.json());
    if (r.error) { notes.push(`${label}: ${String(r.error.message).slice(0, 140)}`); return null; }
    for (const row of r.rows || []) out.push([...row.dimensionValues.map(d => d.value), ...row.metricValues.map(v => +v.value)]);
    if (offset + 100000 >= (r.rowCount || 0)) break;
  }
  return out;
}
const evFilter = name => ({ filter: { fieldName: 'eventName', stringFilter: { value: name } } });
const dims = (...n) => n.map(name => ({ name }));
const ec = [{ name: 'eventCount' }];

async function gsc(tok) {
  const out = { connected: false, to: null, total: [], query: [], pages: [] };
  const sites = await fetch('https://www.googleapis.com/webmasters/v3/sites', { headers: { authorization: `Bearer ${tok}` } }).then(r => r.json());
  const list = (sites.siteEntry || []).filter(s => /escooterwale/.test(s.siteUrl) && s.permissionLevel !== 'siteUnverifiedUser').map(s => s.siteUrl);
  const site = process.env.GSC_SITE || list.find(s => s.startsWith('sc-domain:')) || list[0];
  if (!site) { out.note = 'Search Console is not connected yet: add the Google Analytics service account as a user on the Search Console property.'; return out; }
  const q = async (dimensions, cb) => {
    for (let startRow = 0; ; startRow += 25000) {
      const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`, { method: 'POST', headers: { authorization: `Bearer ${tok}`, 'content-type': 'application/json' },
        body: JSON.stringify({ startDate: FROM, endDate: TO, dimensions, rowLimit: 25000, startRow, dataState: 'final' }) }).then(r => r.json());
      if (r.error) throw new Error(r.error.message);
      (r.rows || []).forEach(cb);
      if ((r.rows || []).length < 25000) break;
    }
  };
  const add = (map, k, c, i) => { const v = map.get(k) || [0, 0]; v[0] += c; v[1] += i; map.set(k, v); };
  const tot = new Map(), qm = new Map(), pm = new Map();
  await q(['date'], r => { const d = dIdx[r.keys[0]]; if (d != null) add(tot, d, r.clicks, r.impressions); });
  await q(['date', 'query'], r => {
    const d = dIdx[r.keys[0]]; if (d == null) return; const text = r.keys[1].toLowerCase();
    for (const [id, re] of Object.entries(Q)) if (re.test(text)) add(qm, d + ',' + bIdx[id], r.clicks, r.impressions);
  });
  await q(['date', 'page'], r => { const d = dIdx[r.keys[0]], b = pageBrand(r.keys[1]); if (d != null && b >= 0) add(pm, d + ',' + b, r.clicks, r.impressions); });
  out.connected = true; out.site = site.replace(/^sc-domain:/, '');
  out.total = [...tot].map(([d, [c, i]]) => [d, c, i]).sort((a, b) => a[0] - b[0]);
  out.query = [...qm].map(([k, [c, i]]) => [...k.split(',').map(Number), c, i]);
  out.pages = [...pm].map(([k, [c, i]]) => [...k.split(',').map(Number), c, i]);
  out.to = out.total.length ? DATES[out.total[out.total.length - 1][0]] : null;
  return out;
}

// VAHAN: keep every month we have seen, newest first
function sales() {
  const h = fs.existsSync(HIST) ? JSON.parse(fs.readFileSync(HIST, 'utf8')) : { months: [] };
  const cur = JSON.parse(fs.readFileSync('data/ev-sales.json', 'utf8'));
  const row = { month: cur.month, label: cur.monthLabel, total: cur.total, source: cur.source, sourceUrl: cur.sourceUrl, reportUrl: cur.reportUrl, note: cur.note,
    brands: cur.brands.map(x => ({ name: x.name, brandId: x.brandId || (B.find(b => b.name.toLowerCase() === x.name.toLowerCase()) || {}).id || null, units: x.units })) };
  h.months = [row, ...h.months.filter(m => m.month !== cur.month)].sort((a, b) => b.month.localeCompare(a.month));
  fs.writeFileSync(HIST, JSON.stringify(h, null, 1) + '\n');
  return h.months;
}

(async () => {
  const sa = JSON.parse(process.env.GA_SA_KEY || '{}'), pid = String(process.env.GA_PROPERTY_ID || '').replace(/\D/g, '');
  if (!sa.client_email || !pid) throw new Error('GA_SA_KEY and GA_PROPERTY_ID are needed');
  const tok = await token(sa, 'https://www.googleapis.com/auth/analytics.readonly');
  const [views, swipes, clicks0, onroad, cmp, bpages, traffic] = await Promise.all([
    ga(tok, pid, { dimensions: dims('date', 'customEvent:model', 'city'), metrics: ec, dimensionFilter: viewFilter() }, 'Scooter views'),
    ga(tok, pid, { dimensions: dims('date', 'customEvent:model', 'customEvent:direction', 'city'), metrics: ec, dimensionFilter: evFilter('match_swipe') }, 'Quiz shortlists'),
    ga(tok, pid, { dimensions: dims('date', 'customEvent:brand', 'customEvent:link_type', 'city'), metrics: ec, dimensionFilter: evFilter('brand_click') }, 'Brand clicks'),
    ga(tok, pid, { dimensions: dims('date', 'customEvent:brand', 'city'), metrics: ec, dimensionFilter: evFilter('onroad_price_open') }, 'On-road price requests'),
    ga(tok, pid, { dimensions: dims('date', 'pagePath', 'city'), metrics: [{ name: 'screenPageViews' }], dimensionFilter: { filter: { fieldName: 'pagePath', stringFilter: { matchType: 'CONTAINS', value: '/compare/' } } } }, 'Comparison pages'),
    ga(tok, pid, { dimensions: dims('date', 'pagePath', 'city'), metrics: [{ name: 'screenPageViews' }], dimensionFilter: { filter: { fieldName: 'pagePath', stringFilter: { matchType: 'CONTAINS', value: '/brands/' } } } }, 'Brand pages'),
    ga(tok, pid, { dimensions: dims('date', 'city'), metrics: [{ name: 'sessions' }, { name: 'screenPageViews' }, { name: 'activeUsers' }] }, 'Site traffic')
  ]);
  if (!views) throw new Error('Scooter views could not be read: ' + notes.join(' | '));
  // if link_type is not a registered dimension, read the clicks without it (all count as brand site clicks)
  let clicks = clicks0;
  if (!clicks) { const c = await ga(tok, pid, { dimensions: dims('date', 'customEvent:brand', 'city'), metrics: ec, dimensionFilter: evFilter('brand_click') }, 'Brand clicks without link type'); clicks = (c || []).map(([d, b, city, n]) => [d, b, 'brand', city, n]); }

  // add up into compact rows of indexes: [day, model or brand, city, ...counts]
  const tally = (rows, keyOf, width) => { const m = new Map(); for (const r of rows || []) { const k = keyOf(r); if (!k) continue; const v = m.get(k[0]) || Array(width).fill(0); k[1].forEach((x, i) => v[i] += x); m.set(k[0], v); } return [...m].map(([k, v]) => [...k.split(',').map(Number), ...v]); };
  const out = {
    v: 1, generated: new Date().toISOString(), from: FROM, to: TO, tz: 'Asia/Kolkata', dates: DATES, brands, models, cities: null,
    ga: {
      views: tally(views, ([d, m, c, n]) => mIdx[m] != null && gaDate(d) != null && [`${gaDate(d)},${mIdx[m]},${cityOf(c)}`, [n]], 1),
      swipes: tally(swipes, ([d, m, dir, c, n]) => mIdx[m] != null && gaDate(d) != null && /right|left/.test(dir) && [`${gaDate(d)},${mIdx[m]},${cityOf(c)}`, dir === 'right' ? [n, 0] : [0, n]], 2),
      clicks: tally(clicks, ([d, b, t, c, n]) => brandOf(b) >= 0 && gaDate(d) != null && [`${gaDate(d)},${brandOf(b)},${cityOf(c)}`, /test-ride|dealer/.test(t) ? [0, n] : [n, 0]], 2),
      onroad: tally(onroad, ([d, b, c, n]) => brandOf(b) >= 0 && gaDate(d) != null && [`${gaDate(d)},${brandOf(b)},${cityOf(c)}`, [n]], 1),
      compare: tally(cmp, ([d, p, c, n]) => {
        const k = p.replace(/^\/(hi|mr|ta|te|kn|gu|bn|or)\//, '/').replace(/^\/compare\//, '').replace(/[/?#].*$/, ''), i = k.indexOf('-vs-');
        if (i < 0 || gaDate(d) == null) return null; const a = mIdx[k.slice(0, i)], b = mIdx[k.slice(i + 4)];
        return a != null && b != null && [`${gaDate(d)},${a},${b},${cityOf(c)}`, [n]];
      }, 1),
      brandPages: tally(bpages, ([d, p, c, n]) => { const b = pageBrand(p); return b >= 0 && gaDate(d) != null && [`${gaDate(d)},${b},${cityOf(c)}`, [n]]; }, 1),
      traffic: tally(traffic, ([d, c, s, pv, u]) => gaDate(d) != null && [`${gaDate(d)},${cityOf(c)}`, [s, pv, u]], 3)
    },
    gsc: null, sales: sales(), notes
  };
  try { const st = await token(sa, 'https://www.googleapis.com/auth/webmasters.readonly'); out.gsc = await gsc(st); }
  catch (e) { out.gsc = { connected: false, note: 'Search Console could not be read: ' + String(e.message).slice(0, 140), total: [], query: [], pages: [] }; }
  out.cities = cities;
  if (out.gsc.note) notes.push(out.gsc.note);

  const i = process.argv.indexOf('--plain'); if (i > 0) fs.writeFileSync(process.argv[i + 1], JSON.stringify(out));
  fs.writeFileSync(OUT, JSON.stringify(seal(out, ACC)) + '\n');
  const sum = a => a.reduce((x, r) => x + r[r.length - 1], 0);
  console.log(`Brand manager data ${FROM} to ${TO}: ${sum(out.ga.views)} scooter views, ${cities.length} cities, search ${out.gsc.connected ? 'connected (' + out.gsc.site + ', to ' + out.gsc.to + ')' : 'not connected'}. Sealed for ${ACC.map(a => a.id).join(', ')}.`);
  if (notes.length) console.log('::warning title=Brand manager::' + notes.join(' | '));
  // a short note for the daily GitHub notification (public repo: no brand figures, no logins)
  const fmt = s => { if (!s) return 'not available'; const [y, m, d] = s.split('-').map(Number); return `${d} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${y}`; };
  fs.mkdirSync('automation/out', { recursive: true });
  fs.writeFileSync('automation/out/brand-pulse-note.md', [
    `Brand Pulse updated. Data now runs to **${fmt(TO)}** (yesterday).`, '',
    `- Google Analytics: read, ${fmt(FROM)} to ${fmt(TO)}`,
    `- Search Console: ${out.gsc.connected ? 'read, up to ' + fmt(out.gsc.to) + ' (Google runs 2 to 3 days behind)' : 'not read: ' + (out.gsc.note || 'not connected')}`,
    `- VAHAN: latest month ${out.sales[0] ? out.sales[0].label : 'none'}`,
    `- Sign-ins with access: ${ACC.length}`,
    `- Lead counts are read live from the Leads Sheet when the page opens.`,
    notes.length ? `\nWarnings: ${notes.join('; ')}` : '', '',
    'https://www.escooterwale.in/brand-pulse'
  ].join('\n') + '\n');
})().catch(e => { console.error(e.message); process.exit(1); });
