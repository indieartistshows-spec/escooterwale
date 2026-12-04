/* tools/brand-manager-account.js | add a brand manager account, or give one a new password.
   Usage:
     node tools/brand-manager-account.js add <login> <brandId> [admin]   new account, prints its password once
     node tools/brand-manager-account.js reset <login>                   new password for an existing account
     node tools/brand-manager-account.js list
   Writes data/brand-manager/accounts.json (public keys and password-locked private keys only).
   The password is shown once and stored nowhere: hand it to the brand directly.
   New accounts can read data sealed after they were added: the next daily run (or a manual run of
   the "Brand manager data" workflow) seals the analytics for them, and leads counts are sealed live. */
const fs = require('fs'), crypto = require('crypto');
const { makeAccount } = require('../automation/lib/bm-crypto');
const F = 'data/brand-manager/accounts.json';
const doc = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, 'utf8')) : { _note: '', accounts: [] };
doc._note = 'Brand manager logins for /brand-manager. Only public keys and password-locked private keys are kept here; passwords are never stored. Manage with tools/brand-manager-account.js.';
const brands = JSON.parse(fs.readFileSync('data/brands.json', 'utf8'));
// 4 groups of 5 from an alphabet without look-alikes (about 100 bits)
const AL = 'abcdefghjkmnpqrstuvwxyz23456789';
const password = () => Array.from({ length: 4 }, () => Array.from({ length: 5 }, () => AL[crypto.randomInt(AL.length)]).join('')).join('-');
const save = () => { fs.mkdirSync('data/brand-manager', { recursive: true }); fs.writeFileSync(F, JSON.stringify(doc, null, 1) + '\n'); };

const [cmd, login0, brandId, role, given] = process.argv.slice(2), login = String(login0 || '').toLowerCase();
if (cmd === 'list') { for (const a of doc.accounts) console.log(a.id, a.brandId, a.role, a.added); process.exit(0); }
if (!/^[a-z0-9._@+-]{3,80}$/.test(login || '')) { console.error('login: 3 to 80 lowercase letters, digits, dashes or an email address'); process.exit(1); }
if (cmd === 'add') {
  if (doc.accounts.some(a => a.id === login)) { console.error('already exists, use reset'); process.exit(1); }
  const b = brands.find(x => x.id === brandId); if (!b) { console.error('unknown brandId; one of: ' + brands.map(x => x.id).join(', ')); process.exit(1); }
  const pw = given || password();
  doc.accounts.push(makeAccount({ id: login, brandId, name: b.name, role: role === 'admin' ? 'admin' : 'brand', added: new Date().toISOString().slice(0, 10) }, pw));
  save(); console.log(`Added ${login} (${b.name}). Password: ${pw}`);
} else if (cmd === 'reset') {
  const i = doc.accounts.findIndex(a => a.id === login); if (i < 0) { console.error('no such login'); process.exit(1); }
  const pw = password(), a = doc.accounts[i];
  doc.accounts[i] = makeAccount({ id: a.id, brandId: a.brandId, name: a.name, role: a.role, added: a.added, reset: new Date().toISOString().slice(0, 10) }, pw);
  save(); console.log(`New password for ${login}: ${pw}`);
} else { console.error('add | reset | list'); process.exit(1); }
