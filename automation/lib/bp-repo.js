/* automation/lib/bp-repo.js | GitHub access for Brand Pulse (Vercel functions).
   Accounts and the sealed analytics live in the repo (data/brand-manager/). The functions read them live,
   so adding or pausing a user needs no site deploy. Writing (the Brand Pulse backend) needs
   BP_GITHUB_TOKEN in Vercel: a fine-grained token for this repository only, with
   Contents: read and write, and Actions: read and write. Without it, reads fall back to the public raw files. */
const OWNER = 'indieartistshows-spec', REPO = 'escooterwale', BRANCH = 'main';
const API = `https://api.github.com/repos/${OWNER}/${REPO}`;
const tok = () => process.env.BP_GITHUB_TOKEN || '';
const H = extra => ({ authorization: 'Bearer ' + tok(), 'x-github-api-version': '2022-11-28', 'user-agent': 'escooterwale-brand-pulse', ...extra });

// a file's text (and its sha, needed to change it)
async function getFile(path) {
  if (tok()) {
    const r = await fetch(`${API}/contents/${path}?ref=${BRANCH}`, { headers: H({ accept: 'application/vnd.github+json' }), cache: 'no-store' });
    if (!r.ok) throw new Error(`read ${path}: ${r.status}`);
    const j = await r.json();
    let text = j.content ? Buffer.from(j.content, 'base64').toString('utf8') : null;
    if (text == null) { // over 1 MB: ask for the raw body
      const rr = await fetch(`${API}/contents/${path}?ref=${BRANCH}`, { headers: H({ accept: 'application/vnd.github.raw' }), cache: 'no-store' });
      if (!rr.ok) throw new Error(`read ${path}: ${rr.status}`);
      text = await rr.text();
    }
    return { text, sha: j.sha };
  }
  const r = await fetch(`https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}/${path}`, { cache: 'no-store' });
  if (!r.ok) throw new Error(`read ${path}: ${r.status}`);
  return { text: await r.text(), sha: null };
}
async function putFile(path, text, sha, message) {
  const r = await fetch(`${API}/contents/${path}`, { method: 'PUT', headers: H({ accept: 'application/vnd.github+json', 'content-type': 'application/json' }),
    body: JSON.stringify({ message, content: Buffer.from(text, 'utf8').toString('base64'), sha, branch: BRANCH, committer: { name: 'escooterwale-bot', email: 'bot@escooterwale.in' } }) });
  if (!r.ok) { const e = new Error(`save ${path}: ${r.status}`); e.status = r.status; throw e; }
  return (await r.json()).commit.sha;
}
// re-seal the analytics for the current accounts (.github/workflows/brand-manager.yml)
async function reseal() {
  const r = await fetch(`${API}/actions/workflows/brand-manager.yml/dispatches`, { method: 'POST', headers: H({ accept: 'application/vnd.github+json', 'content-type': 'application/json' }), body: JSON.stringify({ ref: BRANCH }) });
  if (r.status !== 204) throw new Error('start update: ' + r.status);
}
async function lastRun() {
  const r = await fetch(`${API}/actions/workflows/brand-manager.yml/runs?per_page=1`, { headers: H({ accept: 'application/vnd.github+json' }), cache: 'no-store' });
  if (!r.ok) return null;
  const x = ((await r.json()).workflow_runs || [])[0];
  return x ? { status: x.status, conclusion: x.conclusion, started: x.run_started_at || x.created_at, event: x.event } : null;
}
// accounts that can sign in (paused ones are kept in the file but not sealed for)
const active = list => (list || []).filter(a => a.status !== 'paused');

module.exports = { getFile, putFile, reseal, lastRun, active, hasToken: () => !!tok() };
