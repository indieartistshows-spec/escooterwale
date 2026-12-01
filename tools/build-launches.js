/* ============================================================
   tools/build-launches.js  ->  launches.html
   New launches and discontinued models, from data/launches.json
   (written by automation/merge.js every week). Entries are never
   removed: this is a running public log.
   ============================================================ */
const fs = require('fs');
const G = require('../build-guides.js');
const { page, BASE, ORG, crumbs, inr } = G;
const L = JSON.parse(fs.readFileSync('data/launches.json', 'utf8'));
const S = JSON.parse(fs.readFileSync('data/scooters.json', 'utf8'));
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmt = iso => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MON[m - 1]} ${y}`; };
const ev = L.events || [];
const launches = ev.filter(e => e.type === 'launch'), gone = ev.filter(e => e.type === 'discontinued');
const onSale = S.filter(s => !s.discontinued).length;
const F = JSON.parse(fs.readFileSync('data/launch-features.json', 'utf8')).slides.filter(f => f.img && fs.existsSync('.' + f.img.d) || f.img && fs.existsSync('.' + f.img.m));
const host = u => new URL(u).hostname.replace(/^www\./, '');
// announced but not yet delivering (data/upcoming.json): what "upcoming electric scooters 2027" searches want
const UP = (() => { try { return JSON.parse(fs.readFileSync('data/upcoming.json', 'utf8')); } catch (e) { return { items: [] }; } })();
const upcomingHTML = !UP.items.length ? '' : `<h2>Upcoming electric scooters in 2027</h2>
  <p>Scooters announced for India that are not delivering yet, with the timing the brand or a reputable report gives. Checked ${fmt(UP.checked)}.</p>
  <div style="overflow-x:auto"><table class="subsidy-table"><thead><tr><th>Scooter</th><th>Expected</th><th>Price</th><th>What we know</th><th>Source</th></tr></thead><tbody>
  ${UP.items.map(u => `<tr><td><strong><span translate="no">${u.brand} ${u.model}</span></strong><br><small>${u.status}</small></td><td>${u.expected}</td><td>${u.price}</td><td>${u.specs}</td><td><a href="${u.url}" target="_blank" rel="noopener" data-out="article">${u.confidence}</a></td></tr>`).join('\n  ')}
  </tbody></table></div>
  <p>More on each: ${(() => { try { return JSON.parse(fs.readFileSync('data/upcoming-pages.json', 'utf8')).pages.map(p => `<a href="/upcoming-${p.slug}">${p.name}</a>`).join(', '); } catch (e) { return ''; } })()}.</p>`;
// WebP copies made by tools/build-banners.js, used when present
const wp = (f, w) => { const o = f.replace(/\.jpg$/, w ? `-${w}.webp` : '.webp'); return o !== f && fs.existsSync('.' + o) ? o : null; };
const fold = (f, k) => {
  const brandUrl = UTM(f.url) + '&utm_content=' + f.id;
  const d = fs.existsSync('.' + f.img.d) ? f.img.d : f.img.m, m = fs.existsSync('.' + f.img.m) ? f.img.m : d;
  const inCat = f.modelId && S.some(x => x.id === f.modelId) && /konarc/i.test(f.model) ? `<a class="lf-btn ghost" href="/scooters/${f.modelId}">Konarc specs and review</a>` : '';
  return `
  <section class="launch-fold">
    <a class="lf-img" href="${brandUrl}" target="_blank" rel="noopener" data-out="brand" data-brand="${f.brandId}" aria-label="${f.brand} ${f.model} on ${host(f.url)}">
      <picture>${wp(m, 0) ? `<source media="(max-width:640px)" type="image/webp" srcset="${wp(m, 0)}"/>` : ''}<source media="(max-width:640px)" srcset="${m}"/>${wp(d, 1280) ? `<source type="image/webp" srcset="${wp(d, 1280)} 1280w, ${wp(d, 1920)} 1920w" sizes="(max-width:1200px) 100vw, 1160px"/>` : ''}<img src="${d}" alt="${f.brand} ${f.model}" ${k ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async" width="1920" height="760"/></picture>
      <span class="lf-tag">${f.status} · ${fmt(f.date)}</span>${f.imageNote ? `<span class="lf-note">${f.imageNote}</span>` : ''}
    </a>
    <div class="lf-body">
      <div class="lf-brand">${f.brand}</div>
      <h2 class="lf-title">${f.headline}</h2>
      <p>${f.summary}</p>
      <ul class="lf-facts">${f.facts.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="lf-actions">
        <a class="lf-btn" href="${brandUrl}" target="_blank" rel="noopener" data-out="brand" data-brand="${f.brandId}">Visit ${host(f.url)} ↗</a>
        <a class="lf-btn ghost" href="${f.article.url}" target="_blank" rel="noopener" data-out="article">Read the ${f.article.source} report ↗</a>
        ${inCat}
      </div>
    </div>
  </section>`;
};
const FOLD_CSS = `<style>
.launch-fold{margin:0 0 32px;border:1px solid var(--line,#e5e7eb);border-radius:18px;overflow:hidden;background:var(--card,#fff)}
.lf-img{position:relative;display:block;aspect-ratio:1920/760;background:#0b0f14}
.lf-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.lf-img::after{content:'';position:absolute;inset:0;background:rgba(0,0,0,.25)}
.lf-tag{position:absolute;left:16px;top:16px;z-index:1;background:rgba(0,0,0,.6);color:#fff;font-size:12px;font-weight:700;padding:6px 12px;border-radius:999px}
.lf-note{position:absolute;right:12px;bottom:10px;z-index:1;color:rgba(255,255,255,.8);font-size:11px;background:rgba(0,0,0,.45);padding:3px 8px;border-radius:6px}
.lf-body{padding:22px 24px 24px}
.lf-brand{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--g,#16a663);margin-bottom:6px}
.lf-title{margin:0 0 10px;font-size:24px;line-height:1.25}
.lf-facts{margin:12px 0 16px;padding-left:18px}
.lf-facts li{margin:4px 0}
.lf-actions{display:flex;flex-wrap:wrap;gap:10px}
.lf-btn{display:inline-flex;align-items:center;padding:10px 16px;border-radius:10px;background:var(--g,#16a663);color:#fff!important;font-weight:700;font-size:14px;text-decoration:none!important}
.lf-btn.ghost{background:transparent;color:var(--ink,#111)!important;border:1px solid var(--line,#d1d5db)}
@media(max-width:640px){.lf-img{aspect-ratio:780/1040;max-height:420px}.lf-title{font-size:20px}.lf-body{padding:18px}}
</style>`;
const UTM = u => u ? u + (u.includes('?') ? '&' : '?') + 'utm_source=escooterwale&utm_medium=referral&utm_campaign=launches' : '';

const row = e => `      <tr>
        <td>${fmt(e.date)}</td>
        <td><strong>${e.brand}</strong></td>
        <td>${e.id ? `<a href="/scooters/${e.id}">${e.name}</a>` : e.name}</td>
        <td>${e.type === 'launch' ? '<span class="amt">New</span>' : 'Discontinued'}</td>
        <td>${e.price ? inr(e.price) : ''}</td>
        <td>${e.url && /^https?:/.test(e.url) ? `<a href="${UTM(e.url)}" target="_blank" rel="noopener" data-out="brand" data-brand="${e.brandId || ''}">Official page ↗</a>` : ''}</td>
      </tr>`;

const table = list => list.length ? `<table class="subsidy-table">
    <thead><tr><th>Spotted</th><th>Brand</th><th>Model</th><th>Status</th><th>Price</th><th>Link</th></tr></thead>
    <tbody>
${list.map(row).join('\n')}
    </tbody>
  </table>` : `<p style="color:var(--ink-3)">Nothing yet. We check every brand's website once a week, and the first entries will appear after the next check.</p>`;

page({
  file: 'launches.html',
  canon: '/launches',
  title: 'Upcoming Electric Scooters in India 2026 and 2027, New Launches | EScooterwale',
  desc: `Upcoming electric scooters and new EV launches in India. Every new electric scooter and battery variant that appears on a brand's official website, and every model that quietly disappears. Checked weekly across ${new Set(S.map(s => s.brandSlug)).size} brands.`,
  eyebrow: 'Launch tracker',
  crumb: 'Launches and discontinued models',
  h1: 'Upcoming electric scooters and new launches in India, plus the ones that quietly disappeared',
  standfirst: `We check the official website of every brand we cover once a week. When a new model or battery option shows up, it goes here. When one is dropped, it goes here too. ${onSale} models are on sale right now.`,
  readTime: 'Updated weekly',
  schema: { '@context': 'https://schema.org', '@graph': [ORG,
    crumbs([{ name: 'Home', url: `${BASE}/` }, { name: 'Launches' }]),
    { '@type': 'ItemList', name: 'New electric scooter launches in India', itemListElement: launches.slice(0, 30).map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: `${e.brand} ${e.name}` })) }] },
  body: `${FOLD_CSS}
  ${upcomingHTML}

  <h2>Latest launches</h2>
  ${F.map(fold).join('')}

  <div class="callout-box green">
    <h4>How this list works</h4>
    <p style="margin:0;font-size:15px">A model counts as <strong>new</strong> once it has appeared on the brand's own website in two weekly checks in a row, so one-off test pages do not sneak in. It counts as <strong>discontinued</strong> after it has been missing for two checks in a row. Entries stay here permanently.</p>
  </div>

  <h2>Launch log</h2>
  <p>New models and battery options we have spotted on brand websites, newest first.</p>
  ${table(launches)}

  <h2>Discontinued models</h2>
  <p>Pages for discontinued models stay up with a label, so you can still look up a scooter you already own.</p>
  ${table(gone)}

  <div class="guide-nav">
    <a href="/listings" class="guide-nav-card"><div class="gnc-label">See all</div><div class="gnc-title">Every electric scooter on sale</div></a>
    <a href="/electric-scooter-price" class="guide-nav-card" style="text-align:right"><div class="gnc-label">Prices</div><div class="gnc-title">Electric scooter price list</div></a>
  </div>`,
  sidebar: `
  <div class="sidebar-card">
    <h4>At a glance</h4>
    <p style="font-size:14px;margin:0">${onSale} models on sale<br>${launches.length} new launches logged<br>${gone.length} discontinued models logged</p>
  </div>`
});
