/* api/brand-manager.js | Vercel function behind the brand manager page (/brand-manager).
   GET returns two sealed bundles that only signed-in brand accounts can open (automation/lib/bm-crypto.js):
     analytics  Google Analytics, Search Console and VAHAN, built every morning at 04:00 IST by
                .github/workflows/brand-manager.yml and read here from the repo (data/brand-manager/analytics.enc.json)
     leads      counts from the leads Google Sheet, read live: leads per day and city, and how many of them
                picked each brand (their shortlist or the brand page they came from). Counts only:
                no name, number, email or pincode ever leaves this function. Repeat leads (same mobile
                within 7 days) and test leads are not counted. Days run up to yesterday in India, never today.
   Accounts (data/brand-manager/accounts.json) and the analytics file are read live from the repo (automation/lib/bp-repo.js);
   paused accounts cannot sign in. Env (Vercel): GOOGLE_SA_KEY and LEADS_SHEET_ID, the same ones api/lead.js uses,
   and BP_GITHUB_TOKEN for fresh reads (without it the public raw files are used, which can lag a few minutes). */
const crypto = require('crypto');
const { seal, yesterdayIST, firstDay } = require('../automation/lib/bm-crypto');
const repo = require('../automation/lib/bp-repo');
const S = require('../data/scooters.json'), B = require('../data/brands.json');

const bIdx = Object.fromEntries(B.map((b, i) => [b.id, i]));
const modelBrand = {}; for (const s of S) { const b = bIdx[s.brandSlug]; if (b == null) continue; modelBrand[s.id.toLowerCase()] = b; modelBrand[(s.fullName || `${s.brand} ${s.name}`).toLowerCase()] = b; }
const FORMS = ['quiz', 'home', 'city', 'scooter', 'guide', 'best', 'onroad', 'brand', 'listings'];
const STAGE_FORM = { 'homepage form': 'home', 'city page form': 'city', 'scooter page form': 'scooter', 'guide page form': 'guide', 'best page form': 'best', 'on-road price button': 'onroad', 'brand page form': 'brand', 'all scooters page form': 'listings' };

const b64u = b => Buffer.from(b).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
let tok = null;
async function token() {
  if (tok && tok.exp > Date.now() + 60000) return tok.token;
  const key = JSON.parse(process.env.GOOGLE_SA_KEY), now = Math.floor(Date.now() / 1000);
  const unsigned = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT' })) + '.' + b64u(JSON.stringify({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/spreadsheets.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }));
  const sig = crypto.createSign('RSA-SHA256').update(unsigned).sign(key.private_key);
  const j = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: unsigned + '.' + b64u(sig) }) }).then(r => r.json());
  if (!j.access_token) throw new Error('google auth failed');
  tok = { token: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000 };
  return tok.token;
}
const sheetId = () => { const v = String(process.env.LEADS_SHEET_ID || ''); const m = v.match(/\/d\/([A-Za-z0-9_-]{20,})/) || v.match(/[A-Za-z0-9_-]{20,}/); return m ? (m[1] || m[0]) : ''; };

// leads rows -> counts per day, city, brand and form
function countLeads(rows, from, to) {
  const dates = []; for (let t = Date.parse(from + 'T00:00:00Z'); t <= Date.parse(to + 'T00:00:00Z'); t += 864e5) dates.push(new Date(t).toISOString().slice(0, 10));
  const dI = Object.fromEntries(dates.map((d, i) => [d, i])), cities = [], cI = {};
  const city = (c, st) => { const n = String(c || '').trim() || (String(st || '').trim() ? String(st).trim() + ' (city not given)' : 'Not given'); if (!(n in cI)) { cI[n] = cities.length; cities.push(n); } return cI[n]; };
  const total = new Map(), brand = new Map(), forms = new Map(), inc = (m, k) => m.set(k, (m.get(k) || 0) + 1);
  let skippedDup = 0;
  for (const r of rows) {
    const d = dI[String(r[0] || '').slice(0, 10)]; if (d == null) continue;
    if (String(r[21] || '').trim()) { skippedDup++; continue; }
    const c = city(r[5], r[6]);
    let other = {}; try { other = JSON.parse(r[14] || '{}'); } catch (e) { /* not JSON */ }
    const picked = new Set();
    for (const x of String(r[7] || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean)) if (modelBrand[x] != null) picked.add(modelBrand[x]);
    if (other.brand && bIdx[other.brand] != null) picked.add(bIdx[other.brand]);
    inc(total, d + ',' + c);
    for (const b of picked) inc(brand, d + ',' + b + ',' + c);
    inc(forms, d + ',' + FORMS.indexOf(STAGE_FORM[other.stage] || 'quiz'));
  }
  const rowsOf = m => [...m].map(([k, n]) => [...k.split(',').map(Number), n]);
  return { from, to, dates, cities, forms: FORMS, total: rowsOf(total), brand: rowsOf(brand), byForm: rowsOf(forms), repeatsNotCounted: skippedDup };
}

let cache = null;
module.exports = async (req, res) => {
  if (req.method !== 'GET') return res.status(405).json({ ok: false });
  res.setHeader('x-robots-tag', 'noindex, nofollow');
  const to = yesterdayIST(), from = firstDay(to);
  if (cache && cache.to === to && cache.exp > Date.now() && cache.at > Date.now() - 60e3) { res.setHeader('cache-control', 'private, no-store'); return res.status(200).json(cache.body); }
  // accounts are read live from the repo, so a user added or paused in the backend counts at once
  let ACC;
  try { ACC = repo.active(JSON.parse((await repo.getFile('data/brand-manager/accounts.json')).text).accounts); }
  catch (e) { return res.status(502).json({ ok: false, error: 'accounts: ' + e.message }); }
  const body = { ok: true, accounts: ACC, analytics: null, leads: null, errors: [] };
  await Promise.all([
    repo.getFile('data/brand-manager/analytics.enc.json').then(f => { body.analytics = JSON.parse(f.text); }).catch(e => body.errors.push('analytics: ' + e.message)),
    (async () => {
      if (!process.env.GOOGLE_SA_KEY || !process.env.LEADS_SHEET_ID) throw new Error('not configured');
      const r = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId()}/values/${encodeURIComponent('Main Leads')}!A2:W`, { headers: { authorization: 'Bearer ' + await token() } });
      if (!r.ok) throw new Error('sheet ' + r.status);
      body.leads = seal(countLeads((await r.json()).values || [], from, to), ACC);
    })().catch(e => body.errors.push('leads: ' + e.message))
  ]);
  if (!body.errors.length) cache = { to, at: Date.now(), exp: Date.now() + 15 * 60e3, body };
  res.setHeader('cache-control', 'private, no-store');
  return res.status(200).json(body);
};
module.exports.countLeads = countLeads;
