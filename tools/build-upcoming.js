/* ============================================================
   tools/build-upcoming.js  ->  upcoming-<slug>.html
   One page per upcoming or newly launched model that we do not
   list yet (data/upcoming-pages.json): price, range, launch date,
   what is confirmed and what is only reported, and the scooters
   you can buy today instead. Facts come only from the sources
   listed on each page.
   (Search Console, Nov 2026: "upcoming ... 2027" searches rank 5.7
   with a 4.8% click rate, the best of any topic on the site.)
   Redesign 2026: the dark launches look (tools/launch-shell.js); the old
   sidebar links sit at the foot of the page.
   ============================================================ */
const fs = require('fs');
const G = require('../build-guides.js');
const { BASE, ORG, crumbs, article, inr, SCOOTERS_DB } = G;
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
  <div class="lc-up-buy">${list.map(s => `<a href="/scooters/${s.id}"><b translate="no">${esc(s.fullName)}</b>${inr(s.price)} ex-showroom, ${esc(s.range)} claimed</a>`).join('')}</div>`;
}

const { writePage, ARROW } = require('./launch-shell.js');
// the old sidebar's links, now a block at the foot of each page (redesign 2026)
const MORE = pages => `<section class="lc-sec"><div class="container lc-prose">
  <h2>Upcoming scooters</h2>
  <div class="lc-up-more">${pages.map(p => `<a href="/upcoming-${p.slug}">${esc(p.name)}</a>`).join('')}<a href="/launches">All launches and upcoming models</a></div>
  <h2 style="margin-top:32px">Before you buy</h2>
  <div class="lc-up-more"><a href="/electric-scooter-price">All ${SCOOTERS_DB.length} scooter prices</a><a href="/guide-subsidy">EV subsidy 2026</a><a href="/guide-real-range">Real range guide</a><a href="/compare">Compare scooters</a><a href="/emi">EMI calculator</a></div>
</div></section>`;

for (const p of D.pages) {
  const path = `/upcoming-${p.slug}`;
  const table = `<div class="lc-tbl"><table><thead><tr>${p.tableHead.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>
    ${p.table.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<td><strong>${esc(c)}</strong></td>`).join('')}</tr>`).join('\n    ')}
  </tbody></table></div>`;
  const sections = (p.sections || []).map(s => `<h2>${esc(s.h2)}</h2>
  ${(s.list || []).length ? `<ul>${s.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
  ${(s.paras || []).map(x => `<p>${esc(x)}</p>`).join('\n  ')}`).join('\n\n  ');
  const sources = `<h2>Sources</h2>
  <ul class="up-sources lc-up-src" data-no-onroad>${p.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>${s.official ? ' (official)' : ''}</li>`).join('')}</ul>
  <p style="font-size:13px">Checked ${longDate(D.checked)}. Facts marked reported come from news reports, not the brand.</p>`;
  writePage({
    file: `upcoming-${p.slug}.html`,
    canon: path,
    title: p.title,
    desc: p.desc,
    schema: { '@context': 'https://schema.org', '@graph': [ORG,
      crumbs([{ name: 'Home', url: `${BASE}/` }, { name: 'Launches', url: `${BASE}/launches` }, { name: p.name }]),
      Object.assign(article(path, p.h1, p.desc), { datePublished: D.checked, dateModified: D.checked })] },
    body: `<section class="lc-hero lc-up-hero"><div class="container">
  <nav class="lc-crumb" aria-label="Breadcrumb"><a href="/">Home</a><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg><a href="/launches">Launches</a><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg><span>${esc(p.name)}</span></nav>
  <p class="lc-fact-k">Upcoming scooter · Checked ${longDate(D.checked)}</p>
  <h1 class="lc-up-h1">${esc(p.h1)}</h1>
  <p class="lc-sub">${esc(p.standfirst)}</p>
</div></section>
<section class="lc-sec lc-up-glance"><div class="container lc-prose lc-up-body">
  <h2>${esc(p.name)} at a glance</h2>
  <p>${esc(p.answer)}</p>
  ${table}
  <div id="swLeadMount" data-lead-kind="guide"></div>

  ${sections}

  ${buyNow(p.buyNow || {})}

  ${sources}
</div></section>
${MORE(D.pages)}`
  });
}
