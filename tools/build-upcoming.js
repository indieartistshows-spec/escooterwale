/* ============================================================
   tools/build-upcoming.js  ->  upcoming-<slug>.html
   One page per upcoming or newly launched model that we do not
   list yet (data/upcoming-pages.json): price, range, launch date,
   what is confirmed and what is only reported, and the scooters
   you can buy today instead. Facts come only from the sources
   listed on each page.
   (Search Console, Nov 2026: "upcoming ... 2027" searches rank 5.7
   with a 4.8% click rate, the best of any topic on the site.)
   ============================================================ */
const fs = require('fs');
const G = require('../build-guides.js');
const { page, BASE, ORG, crumbs, article, inr, SCOOTERS_DB } = G;
const D = JSON.parse(fs.readFileSync('data/upcoming-pages.json', 'utf8'));
const MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const longDate = iso => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MON[m - 1]} ${y}`; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// scooters on sale to suggest instead: a brand's cheapest, a model family, or the nearest prices
function buyNow(b) {
  let list = [];
  if (b.brandId) list = SCOOTERS_DB.filter(s => s.brandSlug === b.brandId).sort((x, y) => x.price - y.price).slice(0, 4);
  else if (b.idPrefix) list = SCOOTERS_DB.filter(s => s.id.startsWith(b.idPrefix)).sort((x, y) => x.price - y.price);
  else {
    const near = p => SCOOTERS_DB.filter(s => parseFloat(s.speed) > 25).sort((x, y) => Math.abs(x.price - p) - Math.abs(y.price - p)).slice(0, 3);
    list = [...(b.include || []).map(id => SCOOTERS_DB.find(s => s.id === id)).filter(Boolean), ...near(b.priceNear), ...(b.priceNear2 ? near(b.priceNear2) : [])];
    list = list.filter((s, i) => list.findIndex(x => x.id === s.id) === i).slice(0, 6);
  }
  if (!list.length) return '';
  return `<h2>${esc(b.title)}</h2>
  <div class="sw-tops">${list.map(s => `<a class="sw-top" href="/scooters/${s.id}"><b>${esc(s.fullName)}</b>${inr(s.price)} ex-showroom, ${esc(s.range)} claimed</a>`).join('')}</div>`;
}

const SIDEBAR = pages => `
  <div class="sidebar-card">
    <h4>Upcoming scooters</h4>
    ${pages.map(p => `<a href="/upcoming-${p.slug}" class="toc-link">${esc(p.name)}</a>`).join('\n    ')}
    <a href="/launches" class="toc-link">All launches and upcoming models</a>
  </div>
  <div class="sidebar-card">
    <h4>Before you buy</h4>
    <a href="/electric-scooter-price" class="toc-link">All ${SCOOTERS_DB.length} scooter prices</a>
    <a href="/guide-subsidy" class="toc-link">EV subsidy 2026</a>
    <a href="/guide-real-range" class="toc-link">Real range test results</a>
  </div>`;

for (const p of D.pages) {
  const path = `/upcoming-${p.slug}`;
  const table = `<div style="overflow-x:auto"><table class="subsidy-table"><thead><tr>${p.tableHead.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>
    ${p.table.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<td><strong>${esc(c)}</strong></td>`).join('')}</tr>`).join('\n    ')}
  </tbody></table></div>`;
  const sections = (p.sections || []).map(s => `<h2>${esc(s.h2)}</h2>
  ${(s.list || []).length ? `<ul>${s.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
  ${(s.paras || []).map(x => `<p>${esc(x)}</p>`).join('\n  ')}`).join('\n\n  ');
  const sources = `<h2>Sources</h2>
  <ul class="up-sources" data-no-onroad>${p.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>${s.official ? ' (official)' : ''}</li>`).join('')}</ul>
  <p style="font-size:13px;color:var(--ink-4)">Checked ${longDate(D.checked)}. Facts marked reported come from news reports, not the brand.</p>`;
  page({
    file: `upcoming-${p.slug}.html`,
    canon: path,
    title: p.title,
    desc: p.desc,
    eyebrow: 'Upcoming scooter',
    crumb: p.name,
    h1: p.h1,
    standfirst: p.standfirst,
    readTime: `Checked ${longDate(D.checked)}`,
    schema: { '@context': 'https://schema.org', '@graph': [ORG,
      crumbs([{ name: 'Home', url: `${BASE}/` }, { name: 'Launches', url: `${BASE}/launches` }, { name: p.name }]),
      Object.assign(article(path, p.h1, p.desc), { datePublished: D.checked, dateModified: D.checked })] },
    body: `<h2>${esc(p.name)} at a glance</h2>
  <p>${esc(p.answer)}</p>
  ${table}

  ${sections}

  ${buyNow(p.buyNow || {})}

  ${sources}`,
    sidebar: SIDEBAR(D.pages)
  });
}
