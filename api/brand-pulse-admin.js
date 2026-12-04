/* api/brand-pulse-admin.js | the Brand Pulse backend (/brand-pulse-backend): who can sign in to Brand Pulse.
   POST { action: 'login', password }        -> { token } for 12 hours (BP_ADMIN_PASSWORD in Vercel)
   GET  (Bearer token)                        -> users, brands, connection and last update status
   POST (Bearer token) { action, ... }:
     add     { record }            new user; the record is made in the browser, so the password never reaches us
     reset   { record }            new password for an existing user (same login, brand and role)
     pause   { id } / resume { id } stop or restart a user's access (the user is kept, never deleted)
     brand   { id, brandId }       change the brand a user follows
   Every change is saved to data/brand-manager/accounts.json in the repo and starts the "Brand manager data"
   workflow, which seals the analytics for the new list; lead counts follow at once.
   Env (Vercel): BP_ADMIN_PASSWORD, BP_GITHUB_TOKEN (see automation/lib/bp-repo.js). */
const crypto = require('crypto');
const repo = require('../automation/lib/bp-repo');
const B = require('../data/brands.json');
const FILE = 'data/brand-manager/accounts.json';

const secret = () => crypto.createHash('sha256').update('bp-admin|' + (process.env.BP_ADMIN_PASSWORD || '') + '|' + (process.env.BP_GITHUB_TOKEN || '')).digest();
const sign = exp => crypto.createHmac('sha256', secret()).update('bp-admin-session|' + exp).digest('base64url');
const makeToken = () => { const exp = Date.now() + 12 * 3600e3; return exp + '.' + sign(exp); };
const okToken = t => { const [exp, sig] = String(t || '').split('.'); if (!exp || !sig || +exp < Date.now()) return false; const want = sign(exp); return sig.length === want.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want)); };
const same = (a, b) => { const x = crypto.createHash('sha256').update(String(a)).digest(), y = crypto.createHash('sha256').update(String(b)).digest(); return crypto.timingSafeEqual(x, y); };

// best effort: 6 wrong passwords per 15 minutes per IP per warm instance
const tries = new Map();
const blocked = ip => { const now = Date.now(), l = (tries.get(ip) || []).filter(t => now - t < 900e3); tries.set(ip, l); return l.length >= 6; };

const ID = /^[a-z0-9._@+-]{3,80}$/, B64 = /^[A-Za-z0-9+/]+=*$/, B64U = /^[A-Za-z0-9_-]{43}$/;
function checkRecord(r) {
  if (!r || typeof r !== 'object') return 'record missing';
  if (!ID.test(r.id || '')) return 'login must be an email id or 3 to 80 letters, digits, dots or dashes';
  if (!B.some(b => b.id === r.brandId)) return 'unknown brand';
  if (!['brand', 'admin'].includes(r.role)) return 'role';
  const p = r.pub || {};
  if (p.kty !== 'EC' || p.crv !== 'P-256' || !B64U.test(p.x || '') || !B64U.test(p.y || '')) return 'public key';
  try { crypto.createPublicKey({ key: { kty: 'EC', crv: 'P-256', x: p.x, y: p.y }, format: 'jwk' }); } catch (e) { return 'public key'; }
  if (!B64.test(r.salt || '') || !B64.test(r.iv || '') || !B64.test(r.priv || '') || !(r.iter >= 310000)) return 'locked key';
  return null;
}
const clean = (r, extra) => ({ id: r.id, brandId: r.brandId, name: r.role === 'admin' ? 'EScooterwale' : (B.find(b => b.id === r.brandId) || {}).name, role: r.role, ...extra, pub: { kty: 'EC', crv: 'P-256', x: r.pub.x, y: r.pub.y }, salt: r.salt, iter: r.iter, iv: r.iv, priv: r.priv });
const view = a => ({ id: a.id, brandId: a.brandId, brand: (B.find(b => b.id === a.brandId) || {}).name || a.brandId, role: a.role, status: a.status === 'paused' ? 'paused' : 'active', added: a.added || '', passwordSet: a.reset || a.added || '', paused: a.pausedOn || '', email: a.email || (a.id.includes('@') ? a.id : '') });
const today = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);

module.exports = async (req, res) => {
  res.setHeader('cache-control', 'no-store'); res.setHeader('x-robots-tag', 'noindex, nofollow');
  const origin = req.headers.origin || '';
  if (origin && !/^https:\/\/([a-z0-9-]+\.)*(escooterwale\.in|vercel\.app)$/.test(origin)) return res.status(403).json({ ok: false, error: 'origin' });
  if (!process.env.BP_ADMIN_PASSWORD) return res.status(503).json({ ok: false, error: 'setup', setup: { adminPassword: false, githubToken: repo.hasToken() } });
  let b = req.body || {}; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }

  if (req.method === 'POST' && b.action === 'login') {
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'x';
    if (blocked(ip)) return res.status(429).json({ ok: false, error: 'Too many tries. Wait 15 minutes.' });
    if (!same(b.password || '', process.env.BP_ADMIN_PASSWORD)) { tries.get(ip).push(Date.now()); return res.status(401).json({ ok: false, error: 'Wrong password.' }); }
    return res.status(200).json({ ok: true, token: makeToken() });
  }
  if (!okToken(String(req.headers.authorization || '').replace(/^Bearer\s+/i, ''))) return res.status(401).json({ ok: false, error: 'signin' });

  try {
    if (req.method === 'GET') {
      const f = await repo.getFile(FILE), doc = JSON.parse(f.text);
      return res.status(200).json({ ok: true, users: doc.accounts.map(view), brands: B.map(x => ({ id: x.id, name: x.name })), canSave: repo.hasToken(), lastUpdate: repo.hasToken() ? await repo.lastRun() : null });
    }
    if (req.method !== 'POST') return res.status(405).json({ ok: false });
    if (!repo.hasToken()) return res.status(503).json({ ok: false, error: 'Saving is not connected yet: BP_GITHUB_TOKEN is missing in Vercel.' });

    // read, change, save; on a clash with another save, read again and retry once
    for (let attempt = 0; attempt < 2; attempt++) {
      const f = await repo.getFile(FILE), doc = JSON.parse(f.text), list = doc.accounts, i = list.findIndex(a => a.id === String(b.id || (b.record && b.record.id) || '').toLowerCase());
      let msg;
      if (b.action === 'add') {
        const r = { ...b.record, id: String((b.record || {}).id || '').toLowerCase() }, bad = checkRecord(r); if (bad) return res.status(400).json({ ok: false, error: bad });
        if (i >= 0) return res.status(409).json({ ok: false, error: 'This login already has access. Use New password instead.' });
        list.push(clean(r, { added: today() })); msg = `Brand Pulse: give access to ${r.id} (${r.brandId})`;
      } else if (b.action === 'reset') {
        if (i < 0) return res.status(404).json({ ok: false, error: 'No such user.' });
        const o = list[i], r = { ...b.record, id: o.id, brandId: o.brandId, role: o.role }, bad = checkRecord(r); if (bad) return res.status(400).json({ ok: false, error: bad });
        list[i] = clean(r, { added: o.added, reset: today(), ...(o.status ? { status: o.status } : {}), ...(o.pausedOn ? { pausedOn: o.pausedOn } : {}) }); msg = `Brand Pulse: new password for ${o.id}`;
      } else if (b.action === 'pause' || b.action === 'resume') {
        if (i < 0) return res.status(404).json({ ok: false, error: 'No such user.' });
        if (b.action === 'pause') { if (list.filter(a => a.role === 'admin' && a.status !== 'paused').length === 1 && list[i].role === 'admin' && list[i].status !== 'paused') return res.status(400).json({ ok: false, error: 'This is the last active admin login.' }); list[i].status = 'paused'; list[i].pausedOn = today(); }
        else { delete list[i].status; delete list[i].pausedOn; }
        msg = `Brand Pulse: ${b.action === 'pause' ? 'pause' : 'resume'} access for ${list[i].id}`;
      } else if (b.action === 'brand') {
        if (i < 0) return res.status(404).json({ ok: false, error: 'No such user.' });
        const br = B.find(x => x.id === b.brandId); if (!br) return res.status(400).json({ ok: false, error: 'unknown brand' });
        list[i].brandId = br.id; if (list[i].role !== 'admin') list[i].name = br.name; msg = `Brand Pulse: ${list[i].id} now follows ${br.name}`;
      } else return res.status(400).json({ ok: false, error: 'action' });

      try { await repo.putFile(FILE, JSON.stringify(doc, null, 1) + '\n', f.sha, msg); }
      catch (e) { if (e.status === 409 && attempt === 0) continue; throw e; }
      let resealed = true; try { await repo.reseal(); } catch (e) { resealed = false; }
      return res.status(200).json({ ok: true, users: doc.accounts.map(view), resealed, startedAt: new Date().toISOString() });
    }
    return res.status(409).json({ ok: false, error: 'Someone else saved at the same moment. Please try again.' });
  } catch (e) {
    console.error('brand pulse admin', e.message);
    return res.status(502).json({ ok: false, error: 'Could not reach the store just now: ' + e.message });
  }
};
