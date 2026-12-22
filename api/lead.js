/* api/lead.js | Vercel serverless function: saves a lead (the /match quiz, or the name and mobile form on city pages) as a row in the leads Google Sheet.
   Two calls per quiz: name, mobile and pincode are saved as soon as they are given (mid quiz), and
   the shortlist and remaining answers are added to that same row at the end ({ leadId, mobile, ... }).
   Email is optional.
   Env (set in Vercel, never in the repo):
     GOOGLE_SA_KEY   the service account JSON key (the Sheet is shared with its client_email as Editor)
     LEADS_SHEET_ID  the spreadsheet id
   Every lead goes to the "Main Leads" tab (the master list) and a copy goes to its form's own tab:
   "Match quiz", "Homepage form", "City page form", "Scooter page form", "Guide page form", "Best page form"
   or "On-road price button" (the button beside links to brand sites). The quiz's second call
   updates the row in both. Each save also copies any of that form's leads missing from its tab
   (all earlier ones the first time, or one whose copy failed), so the form tabs stay complete.
   The master write must succeed; the copy is best effort and never loses a lead.
   Test submissions ({ test: true }) go to "Tests" and "Tests: <form tab>" instead.
   Nothing personal is ever sent to Google Analytics; the page only fires a "lead_submitted" event. */
const crypto = require('crypto');

// the master tab every real lead goes to (GK renamed it from "Leads" to "Main Leads", 22 Dec 2026)
const TAB = 'Main Leads', TEST_TAB = 'Tests';
// one tab per form, next to the master "Main Leads" tab
const FORM_TABS = { quiz: 'Match quiz', home: 'Homepage form', city: 'City page form', scooter: 'Scooter page form',
  guide: 'Guide page form', best: 'Best page form', onroad: 'On-road price button',
  brand: 'Brand page form', listings: 'All scooters page form',
  emi: 'EMI page form', article: 'Article page form', launches: 'Launches page form', compare: 'Compare page form', price: 'Price list page form', trending: 'Trending page form', demand: 'Demand page form' };
const formKey = f => (FORM_TABS[f] ? f : 'quiz');
const formTab = (f, test) => (test ? TEST_TAB + ': ' : '') + FORM_TABS[formKey(f)];
// which form an existing master row came from, read from the stage note in "Other answers" (column O)
const STAGE_FORM = { 'homepage form': 'home', 'city page form': 'city', 'scooter page form': 'scooter',
  'guide page form': 'guide', 'best page form': 'best', 'on-road price button': 'onroad',
  'brand page form': 'brand', 'all scooters page form': 'listings',
  'emi page form': 'emi', 'article page form': 'article', 'launches page form': 'launches', 'compare page form': 'compare', 'price list page form': 'price', 'trending page form': 'trending', 'demand page form': 'demand' };
const STAGE_OF = { city: 'city page form', scooter: 'scooter page form', home: 'homepage form', guide: 'guide page form', best: 'best page form', onroad: 'on-road price button', brand: 'brand page form', listings: 'all scooters page form', emi: 'emi page form', article: 'article page form', launches: 'launches page form', compare: 'compare page form', price: 'price list page form', trending: 'trending page form', demand: 'demand page form' };
const rowForm = r => { try { return STAGE_FORM[JSON.parse(r[14] || '{}').stage] || 'quiz'; } catch (e) { return 'quiz'; } };
const HEADER = ['Submitted (IST)', 'Name', 'Mobile', 'Email', 'Pincode', 'City', 'State', 'Shortlist', 'Skipped (reason)',
  'Budget', 'Daily km', 'Riders', 'Charging', 'Priority', 'Other answers', 'Consent', 'Consent text', 'Language',
  'Source', 'Page', 'Device', 'Duplicate of earlier lead', 'Lead id'];

// best effort rate limit per warm instance: 5 submissions per 10 minutes per IP
const hits = new Map();
const limited = ip => {
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < 600000);
  list.push(now); hits.set(ip, list);
  return list.length > 5;
};

const b64u = b => Buffer.from(b).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
let cached = null;
async function token() {
  if (cached && cached.exp > Date.now() + 60000) return cached.token;
  const key = JSON.parse(process.env.GOOGLE_SA_KEY);
  const now = Math.floor(Date.now() / 1000);
  const unsigned = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT' })) + '.' + b64u(JSON.stringify({
    iss: key.client_email, scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600
  }));
  const sig = crypto.createSign('RSA-SHA256').update(unsigned).sign(key.private_key);
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: unsigned + '.' + b64u(sig) })
  });
  const j = await r.json();
  if (!j.access_token) throw new Error('google auth failed: ' + (j.error_description || j.error || r.status));
  cached = { token: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000 };
  return cached.token;
}

const API = 'https://sheets.googleapis.com/v4/spreadsheets/';
// accepts the bare id, or the whole Sheet link, with any stray spaces or quotes around it
const sheetId = () => { const v = String(process.env.LEADS_SHEET_ID || ''); const m = v.match(/\/d\/([A-Za-z0-9_-]{20,})/) || v.match(/[A-Za-z0-9_-]{20,}/); return m ? (m[1] || m[0]) : ''; };
async function sheets(path, opts = {}) {
  const r = await fetch(API + sheetId() + path, {
    ...opts, headers: { authorization: 'Bearer ' + await token(), 'content-type': 'application/json', ...(opts.headers || {}) }
  });
  const txt = await r.text();
  let j = {}; try { j = JSON.parse(txt); } catch (e) { /* not JSON */ }
  if (!r.ok) throw new Error('sheets ' + r.status + ' on ' + (path.split('?')[0].slice(0, 60) || 'spreadsheet') + ' (id length ' + sheetId().length + ', raw length ' + String(process.env.LEADS_SHEET_ID || '').length + '): ' + ((j.error && (j.error.message || j.error.status)) || txt.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').slice(0, 160)));
  return j;
}

// create the tab with a bold, frozen header row the first time it is used; true when it was just made
async function ensureTab(name) {
  const meta = await sheets('?fields=sheets.properties');
  if ((meta.sheets || []).some(s => s.properties.title === name)) return false;
  const add = await sheets(':batchUpdate', { method: 'POST', body: JSON.stringify({ requests: [{ addSheet: { properties: { title: name, gridProperties: { frozenRowCount: 1 } } } }] }) });
  const id = add.replies[0].addSheet.properties.sheetId;
  await sheets(`/values/${encodeURIComponent(name)}!A1:append?valueInputOption=RAW`, { method: 'POST', body: JSON.stringify({ values: [HEADER] }) });
  await sheets(':batchUpdate', { method: 'POST', body: JSON.stringify({ requests: [{ repeatCell: { range: { sheetId: id, startRowIndex: 0, endRowIndex: 1 }, cell: { userEnteredFormat: { textFormat: { bold: true } } }, fields: 'userEnteredFormat.textFormat.bold' } }] }) });
  return true;
}

// bring a form's tab up to date with the master tab: every master row of that form whose lead id
// is not in the form tab yet is appended, in master order. Normally that is just the new lead; the
// first time (or after a failed copy) it also fills in the earlier leads, so the form tab is complete.
async function syncFormTab(master, tab, form) {
  await ensureTab(tab);
  const all = (await sheets(`/values/${encodeURIComponent(master)}!A2:W`)).values || [];
  const have = new Set(((await sheets(`/values/${encodeURIComponent(tab)}!W1:W`)).values || []).map(r => r[0]));
  const rows = all.filter(r => r[22] && !have.has(r[22]) && rowForm(r) === form).map(r => { const x = r.slice(0, 23); while (x.length < 23) x.push(''); return x; });
  if (!rows.length) return { tab, added: 0 };
  const out = await sheets(`/values/${encodeURIComponent(tab)}!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, { method: 'POST', body: JSON.stringify({ values: rows }) });
  return { tab, added: rows.length, range: out.updates && out.updates.updatedRange };
}

const clean = (v, n = 200) => String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
// a value starting with = + - @ would run as a formula in Sheets
const safe = v => /^[=+\-@]/.test(v) ? "'" + v : v;

module.exports = async (req, res) => {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'POST only' });
  const origin = req.headers.origin || '';
  if (origin && !/^https:\/\/([a-z0-9-]+\.)*(escooterwale\.in|vercel\.app)$/.test(origin)) return res.status(403).json({ ok: false, error: 'origin' });
  if (!process.env.GOOGLE_SA_KEY || !process.env.LEADS_SHEET_ID) return res.status(500).json({ ok: false, error: 'not configured' });

  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';

  // bots: hidden field filled in, or the form sent faster than a person can type
  if (b.hp) return res.status(200).json({ ok: true });
  if (!b.test && b.t && Date.now() - Number(b.t) < 3000) return res.status(200).json({ ok: true });
  if (limited(ip)) return res.status(429).json({ ok: false, error: 'Too many tries. Please wait a few minutes.' });

  // second call: add the shortlist and the remaining answers to the row saved earlier
  if (b.leadId) {
    const leadId = clean(b.leadId, 60), mob = clean(b.mobile, 20);
    if (!/^\d{4}-\d\d-\d\dT[\d:.]+Z_[0-9a-f]{6}$/.test(leadId)) return res.status(400).json({ ok: false, error: 'invalid', fields: ['leadId'] });
    try {
      const tab = b.test ? TEST_TAB : TAB;
      const all = await sheets(`/values/${encodeURIComponent(tab)}!A1:W`);
      const rows = all.values || [];
      const i = rows.findIndex(r => r[22] === leadId && r[2] === mob);
      if (i < 1) return res.status(404).json({ ok: false, error: 'lead not found' });
      const a = b.answers || {};
      const vals = [clean((b.shortlist || []).join(', '), 500),
        clean((b.skipped || []).map(s => s.id + (s.reason ? ' (' + s.reason + ')' : '')).join(', '), 800),
        clean(a.budget), clean(a.daily), clean(a.riders), clean(a.charging), clean(a.priority),
        clean(JSON.stringify({ ...Object.fromEntries(Object.entries(a).filter(([k]) => !['budget', 'daily', 'riders', 'charging', 'priority', 'pincode'].includes(k))), stage: 'quiz finished' }), 500)].map(v => safe(String(v)));
      await sheets(`/values/${encodeURIComponent(tab)}!H${i + 1}:O${i + 1}?valueInputOption=RAW`, { method: 'PUT', body: JSON.stringify({ values: [vals] }) });
      // the same row in the form's own tab; if it is not there yet, syncing copies the updated row in
      let copy;
      try {
        const form = rowForm(rows[i]), ftab = formTab(form, b.test);
        await ensureTab(ftab);
        const fall = (await sheets(`/values/${encodeURIComponent(ftab)}!A1:W`)).values || [];
        const j = fall.findIndex(r => r[22] === leadId && r[2] === mob);
        if (j >= 1) {
          await sheets(`/values/${encodeURIComponent(ftab)}!H${j + 1}:O${j + 1}?valueInputOption=RAW`, { method: 'PUT', body: JSON.stringify({ values: [vals] }) });
          copy = { tab: ftab, updated: true };
        } else copy = await syncFormTab(tab, ftab, form);
      } catch (e) { console.error('form tab update failed', e.message); copy = { error: b.test ? e.message : 'failed' }; }
      return res.status(200).json({ ok: true, id: leadId, updated: true, copy: b.test ? copy : undefined });
    } catch (e) {
      console.error('lead update failed', e.message);
      return res.status(502).json({ ok: false, error: 'Could not save right now.', detail: b.test ? e.message : undefined });
    }
  }

  const name = clean(b.name, 80), email = clean(b.email, 120).toLowerCase();
  const mobile = clean(b.mobile, 20).replace(/[\s-]/g, '').replace(/^(\+?91|0)(?=[6-9]\d{9}$)/, '');
  const pincode = clean(b.pincode, 6);
  const bad = [];
  if (name.length < 2) bad.push('name');
  if (!/^[6-9]\d{9}$/.test(mobile)) bad.push('mobile');
  if (email && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) bad.push('email'); // optional
  // the city, scooter and homepage forms ask only for name and mobile; the quiz also asks for a pincode
  // every page form (all keys of STAGE_OF, the 2026 redesign added emi, article, launches, compare, price, trending, demand)
  const cityForm = typeof b.form === 'string' && Object.prototype.hasOwnProperty.call(STAGE_OF, b.form);
  if (!(cityForm && !pincode) && !/^[1-9]\d{5}$/.test(pincode)) bad.push('pincode');
  if (b.consent !== true) bad.push('consent');
  if (bad.length) return res.status(400).json({ ok: false, error: 'invalid', fields: bad });

  try {
    const tab = b.test ? TEST_TAB : TAB;
    await ensureTab(tab);
    // duplicate check: same mobile in the last 7 days
    let dup = '';
    try {
      const prev = await sheets(`/values/${encodeURIComponent(tab)}!A2:W`);
      const week = Date.now() - 7 * 864e5;
      const hit = (prev.values || []).reverse().find(r => r[2] === mobile && Date.parse(r[22] ? r[22].split('_')[0] : '') > week);
      if (hit) dup = hit[22] || 'yes';
    } catch (e) { /* duplicate check is optional */ }

    const a = b.answers || {};
    const ist = new Date(Date.now() + 5.5 * 3600e3).toISOString().replace('T', ' ').slice(0, 19);
    const id = new Date().toISOString() + '_' + crypto.randomBytes(3).toString('hex');
    const ua = String(req.headers['user-agent'] || '');
    const row = [ist, name, mobile, email, pincode, clean(b.city, 60), clean(b.state, 60),
      clean((b.shortlist || []).join(', '), 500),
      clean((b.skipped || []).map(s => s.id + (s.reason ? ' (' + s.reason + ')' : '')).join(', '), 800),
      clean(a.budget), clean(a.daily), clean(a.riders), clean(a.charging), clean(a.priority),
      clean(JSON.stringify({ ...Object.fromEntries(Object.entries(a).filter(([k]) => !['budget', 'daily', 'riders', 'charging', 'priority', 'pincode'].includes(k))), stage: cityForm ? STAGE_OF[b.form] : b.stage === 'contact' ? 'contact given, quiz in progress' : 'quiz finished' }), 500),
      'Yes', clean(b.consentText, 600), clean(b.lang, 5) || 'en', clean(b.source, 300), clean(b.page, 200),
      /mobile|android|iphone/i.test(ua) ? 'Mobile' : 'Desktop', dup, id].map(v => safe(String(v)));
    const out = await sheets(`/values/${encodeURIComponent(tab)}!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, { method: 'POST', body: JSON.stringify({ values: [row] }) });
    // the lead is safe in the master tab now; the form tab copy must not turn that into an error
    let copy;
    try { copy = await syncFormTab(tab, formTab(b.form, b.test), formKey(b.form)); }
    catch (e) { console.error('form tab copy failed', e.message); copy = { error: b.test ? e.message : 'failed' }; }
    return res.status(200).json({ ok: true, id, range: out.updates && out.updates.updatedRange, duplicate: !!dup, copy: b.test ? copy : undefined });
  } catch (e) {
    console.error('lead save failed', e.message);
    return res.status(502).json({ ok: false, error: 'Could not save right now. Please try again.', detail: b.test ? e.message : undefined });
  }
};
