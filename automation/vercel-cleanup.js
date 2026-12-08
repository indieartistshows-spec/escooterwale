/* ============================================================
   automation/vercel-cleanup.js
   Deletes old Vercel production deployments once the newest one
   is live, so old copies of the site stop filling Deployment Storage.

   Run by .github/workflows/vercel-cleanup.yml after every successful
   "Weekly update" run, or by hand (Actions > Vercel cleanup).

   SAFETY
   - Waits until the deployment for the latest commit on main has
     finished (up to WAIT_MIN minutes). If it is still building or it
     failed, nothing is deleted.
   - Keeps the newest KEEP ready production deployments (default 3),
     plus whatever deployment is serving production right now, even if
     someone rolled back to an older one in Vercel.
   - Only production deployments are touched. Previews are left alone.
   - DRY_RUN=true lists what would go and deletes nothing.

   ENV: VERCEL_TOKEN, VERCEL_PROJECT_ID, optional VERCEL_TEAM_ID,
        KEEP (3), WAIT_MIN (20), DRY_RUN, MAIN_SHA (commit to wait for)
   ============================================================ */
const API = 'https://api.vercel.com';
const { VERCEL_TOKEN: token, VERCEL_PROJECT_ID: project, VERCEL_TEAM_ID: team } = process.env;
const KEEP = Math.max(2, parseInt(process.env.KEEP || '3', 10));
const WAIT_MIN = parseInt(process.env.WAIT_MIN || '20', 10);
const DRY = /^(1|true|yes)$/i.test(process.env.DRY_RUN || '');
const SHA = process.env.MAIN_SHA || '';
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function api(method, path, query = {}) {
  const q = new URLSearchParams({ ...query, ...(team ? { teamId: team } : {}) });
  for (let i = 0; ; i++) {
    const res = await fetch(`${API}${path}?${q}`, { method, headers: { Authorization: `Bearer ${token}` } });
    if (res.status === 429 && i < 5) { await sleep(Number(res.headers.get('retry-after') || 10) * 1000); continue; }
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(`${method} ${path}: ${res.status} ${(body.error && body.error.message) || ''}`);
    return body;
  }
}

async function productionDeployments() {
  const all = []; let until;
  for (let page = 0; page < 50; page++) {
    const r = await api('GET', '/v6/deployments', { projectId: project, target: 'production', limit: '100', ...(until ? { until: String(until) } : {}) });
    all.push(...(r.deployments || []));
    until = r.pagination && r.pagination.next;
    if (!until) break;
  }
  return all.map(d => ({ id: d.uid, url: d.url, created: d.created || d.createdAt, state: d.state || d.readyState, sha: (d.meta || {}).githubCommitSha || '' }))
    .sort((a, b) => b.created - a.created);
}

// Pure decision, exported for the test: which deployments to delete.
function plan(deps, { keep, liveId }) {
  const ready = deps.filter(d => d.state === 'READY');
  const keepIds = new Set(ready.slice(0, keep).map(d => d.id));
  if (liveId) keepIds.add(liveId);
  const newestKept = ready[0] ? ready[0].created : 0;
  // never delete anything newer than the newest ready one (still building or just queued)
  return deps.filter(d => !keepIds.has(d.id) && d.created < newestKept && ['READY', 'ERROR', 'CANCELED'].includes(d.state));
}

async function main() {
  if (!token || !project) { console.log('VERCEL_TOKEN or VERCEL_PROJECT_ID not set: nothing to do.'); return; }
  // 1. wait for the latest commit's production deployment to finish
  let deps, mine;
  for (const end = Date.now() + WAIT_MIN * 60e3; ;) {
    deps = await productionDeployments();
    mine = SHA ? deps.find(d => d.sha === SHA) : deps[0];
    const busy = deps.some(d => ['BUILDING', 'QUEUED', 'INITIALIZING'].includes(d.state));
    if (mine && !busy && mine.state !== 'BUILDING') break;
    if (!mine && SHA && Date.now() > end - (WAIT_MIN - 5) * 60e3) {
      // Vercel skips data-only commits (tools/vercel-ignore.sh); after 5 minutes treat a missing one as skipped
      if (!busy) { console.log(`No deployment for ${SHA.slice(0, 7)} (skipped by Vercel). Using the newest one.`); mine = deps[0]; break; }
    }
    if (Date.now() > end) { console.log('::warning title=Vercel cleanup::Latest deployment still not finished, nothing deleted this time.'); return; }
    await sleep(30e3);
  }
  if (!mine || mine.state !== 'READY') {
    console.log(`::warning title=Vercel cleanup::Latest deployment is ${mine ? mine.state : 'missing'}, nothing deleted.`); return;
  }
  // 2. what is serving production now (kept even after a Vercel rollback)
  let liveId = null;
  try { const p = await api('GET', `/v9/projects/${project}`); liveId = p.targets && p.targets.production && p.targets.production.id || null; } catch (e) { console.log('Could not read the live deployment id: ' + e.message); }
  const gone = plan(deps, { keep: KEEP, liveId });
  console.log(`${deps.length} production deployments. Live: ${liveId || 'unknown'}. Keeping the newest ${KEEP} ready ones${liveId ? ' and the live one' : ''}. ${DRY ? 'Would delete' : 'Deleting'} ${gone.length}.`);
  let n = 0;
  for (const d of gone) {
    const when = new Date(d.created).toISOString().slice(0, 10);
    if (DRY) { console.log(`  would delete ${d.id} ${when} ${d.state} ${d.sha.slice(0, 7)}`); continue; }
    try { await api('DELETE', `/v13/deployments/${d.id}`); n++; console.log(`  deleted ${d.id} ${when} ${d.state} ${d.sha.slice(0, 7)}`); }
    catch (e) { console.log(`::warning title=Vercel cleanup::${e.message}`); }
    await sleep(300);
  }
  if (!DRY) console.log(`Deleted ${n} of ${gone.length}.`);
}

if (require.main === module) main().catch(e => { console.log(`::error title=Vercel cleanup::${e.message}`); process.exit(1); });
module.exports = { plan };
