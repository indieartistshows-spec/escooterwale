/* automation/lib/bm-crypto.js | encryption for the brand manager page (/brand-manager).
   The data is sealed so only signed-in brand accounts can read it, and nothing secret lives in the repo:
     - each account has a P-256 key pair; its private key is stored encrypted with its password
       (PBKDF2-SHA256, 310,000 rounds, AES-256-GCM) in data/brand-manager/accounts.json
     - each data file is AES-256-GCM encrypted with a fresh random key, and that key is wrapped once
       per account with ECDH (a fresh one-time key pair) + HKDF-SHA256 + AES-256-GCM
   The browser (brand-manager/index.html) does the same steps in reverse with WebCrypto.
   Used by automation/brand-manager.js (GitHub, daily), api/brand-manager.js (Vercel, leads counts)
   and tools/brand-manager-account.js (adding an account or a new password). */
const crypto = require('crypto'), zlib = require('zlib');
const ITER = 310000;
const b64 = b => Buffer.from(b).toString('base64');
const unb64 = s => Buffer.from(s, 'base64');
const gcm = (key, plain) => { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key, iv); return { iv: b64(iv), ct: b64(Buffer.concat([c.update(plain), c.final(), c.getAuthTag()])) }; };
const ungcm = (key, iv, ct) => { const buf = unb64(ct), d = crypto.createDecipheriv('aes-256-gcm', key, unb64(iv)); d.setAuthTag(buf.subarray(-16)); return Buffer.concat([d.update(buf.subarray(0, -16)), d.final()]); };
const kek = (shared, epk, id) => Buffer.from(crypto.hkdfSync('sha256', shared, Buffer.from(epk.x + '.' + epk.y), Buffer.from('escooterwale-bm-v1 ' + id), 32));
const pubJwk = k => { const j = k.export({ format: 'jwk' }); return { kty: 'EC', crv: 'P-256', x: j.x, y: j.y }; };

// a new account record; the password is never stored
function makeAccount(meta, password) {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const salt = crypto.randomBytes(16), key = crypto.pbkdf2Sync(Buffer.from(password, 'utf8'), salt, ITER, 32, 'sha256');
  const w = gcm(key, privateKey.export({ type: 'pkcs8', format: 'der' }));
  return { ...meta, pub: pubJwk(publicKey), salt: b64(salt), iter: ITER, iv: w.iv, priv: w.ct };
}

// seal any JSON-able value for every account
function seal(value, accounts) {
  const data = crypto.randomBytes(32), eph = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' }), epk = pubJwk(eph.publicKey);
  const keys = {};
  for (const a of accounts) {
    const shared = crypto.diffieHellman({ privateKey: eph.privateKey, publicKey: crypto.createPublicKey({ key: a.pub, format: 'jwk' }) });
    keys[a.id] = gcm(kek(shared, epk, a.id), data);
  }
  return { v: 1, alg: 'P256-HKDF-AESGCM+gzip', epk, keys, ...gcm(data, zlib.gzipSync(Buffer.from(JSON.stringify(value)))) };
}

// for tests and tools: open a sealed file with an account's password
function open(env, account, password) {
  const key = crypto.pbkdf2Sync(Buffer.from(password, 'utf8'), unb64(account.salt), account.iter, 32, 'sha256');
  const priv = crypto.createPrivateKey({ key: ungcm(key, account.iv, account.priv), format: 'der', type: 'pkcs8' });
  const shared = crypto.diffieHellman({ privateKey: priv, publicKey: crypto.createPublicKey({ key: env.epk, format: 'jwk' }) });
  const w = env.keys[account.id]; if (!w) throw new Error('not sealed for ' + account.id);
  const data = ungcm(kek(shared, env.epk, account.id), w.iv, w.ct);
  return JSON.parse(zlib.gunzipSync(ungcm(data, env.iv, env.ct)).toString('utf8'));
}

// the calendar day before today in India, as YYYY-MM-DD: no page ever shows today
const yesterdayIST = (now = Date.now()) => new Date(now + 5.5 * 3600e3 - 864e5).toISOString().slice(0, 10);
// first day the page needs: 3 full months before the current one, or 13 weeks of Mondays, whichever is earlier
function firstDay(yday) {
  const [y, m] = yday.split('-').map(Number);
  const month = new Date(Date.UTC(y, m - 1 - 3, 1));
  const d = new Date(yday + 'T00:00:00Z'), dow = (d.getUTCDay() + 6) % 7;
  const week = new Date(d.getTime() - (dow + 12 * 7) * 864e5);
  return (month < week ? month : week).toISOString().slice(0, 10);
}

module.exports = { makeAccount, seal, open, yesterdayIST, firstDay, ITER };
