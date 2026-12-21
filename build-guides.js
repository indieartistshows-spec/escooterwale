/* ============================================================
   build-guides.js — generates the new guide pages from the
   shared EScooterwale guide shell (same CSS, same nav/footer).
   Run:  node build-guides.js
   Regenerate whenever data.js or the figures below change.
   ============================================================ */
const fs = require('fs');
const { SCOOTERS_DB } = require('./data.js');

const BASE = 'https://www.escooterwale.in';
// the "Updated" date comes from the subsidy data file, so it moves only when the facts are re-checked
const SUBSIDY_DATA = JSON.parse(fs.readFileSync('data/subsidy.json', 'utf8'));
const VERIFIED = new Date(SUBSIDY_DATA.checked).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const SHELL = fs.readFileSync('guide-shell.template', 'utf8');
const LAYOUT = require('./guide-layout.js');
// guides written as data (data/guides.json) join the buyer guides grid too
const hubExtra = () => { try { return (JSON.parse(fs.readFileSync('data/guides.json', 'utf8')).guides || []).map(g => ({ href: `/guide-${g.slug}`, t: g.crumb, s: g.hubLine || g.eyebrow || 'Buying guide', c: g.hubCat || 'all', i: 'doc' })); } catch (e) { return []; } };

/* ── shared helpers ─────────────────────────────────────── */
const kwh = s => parseFloat(String(s.battery).match(/[\d.]+/)[0]);
const exFactory = s => Math.round(s.price / 1.05);      // EVs carry 5% GST
const inr = n => '₹' + Number(n).toLocaleString('en-IN');

function subsidyFor(s) {
  const k = kwh(s), f = exFactory(s);
  if (f > 150000) return { eligible: false, amount: 0, reason: 'Ex-factory price above ₹1.5 lakh' };
  const amount = Math.min(2500 * k, 5000, 0.15 * f);
  return {
    eligible: true,
    amount: Math.round(amount),
    reason: amount < 5000 ? `Battery is ${k} kWh, so ₹2,500/kWh lands below the ₹5,000 cap` : 'Full cap'
  };
}

// the on-road price lead box sits after the guide's first section, not at the foot of the page
// (GA, Nov 2026: guides had 687 visits and 5 leads; city pages with the box near the top convert at 3.9%)
const LEAD_MOUNT = '<div id="swLeadMount" data-lead-kind="guide"></div>';
function leadAfterFirstSection(body) {
  const first = body.indexOf('<h2'), second = first < 0 ? -1 : body.indexOf('<h2', first + 3);
  return second < 0 ? body + '\n' + LEAD_MOUNT : body.slice(0, second) + LEAD_MOUNT + '\n' + body.slice(second);
}
// pages still on the old shell (launches, upcoming models): unchanged markup
function legacyHTML({ file, title, desc, canon, eyebrow, h1, standfirst, readTime, crumb, body, sidebar, schema }) {
  // the shell already closes </head>; drop it so we can inject schema first
  const openHead = SHELL.replace(/<\/head>\s*$/, '')
    .replace('{{TITLE}}', `<title>${title}</title>`)
    .replace('{{DESC}}', `<meta name="description" content="${desc}"/>`)
    .replace('{{CANON}}', `<link rel="canonical" href="${BASE}${canon}"/>`);
  const html = openHead
    + (schema ? `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>\n` : '')
    + `</head>
<body>
<div id="navMount"></div>
<div class="page-wrap">

<div class="breadcrumb"><div class="container"><div class="breadcrumb-inner">
  <a href="/">Home</a><span class="bc-sep">›</span>
  <a href="/trending">Guides</a><span class="bc-sep">›</span>
  <span>${crumb}</span>
</div></div></div>

<section class="guide-hero">
  <div class="container">
    <div class="guide-hero-inner">
      <div class="guide-eyebrow">${eyebrow}</div>
      <h1>${h1}</h1>
      <p>${standfirst}</p>
      <div class="guide-meta">
        <div class="guide-meta-item">EScooterwale Editorial</div>
        <div class="guide-meta-item">Verified ${VERIFIED}</div>
        <div class="guide-meta-item">${readTime}</div>
      </div>
    </div>
  </div>
</section>

<div class="container">
<div class="guide-layout">

<article class="guide-content">
${leadAfterFirstSection(body)}
</article>

<aside class="guide-sidebar">
${sidebar}
</aside>

</div>
</div>

<div id="footerMount"></div>
</div>

<script src="data.js"></script>
<script src="seo.js"></script>
<script src="outbound.js"></script>
<script src="components.js"></script>
<script>
document.getElementById('navMount').innerHTML=navHTML('news');
document.getElementById('footerMount').innerHTML=footerHTML();
</script>
</body>
</html>
`;
  return html;
}

// redesign 2026: guides, the price list and brand comparisons (guide-*, <a>-vs-<b>; electric-scooter-price is another template)
const RD_FILE = f => /^(guide-[a-z0-9-]+|[a-z]+-vs-[a-z]+)\.html$/.test(f);
function page({ file, title, desc, canon, eyebrow, h1, standfirst, readTime, crumb, body, sidebar, schema, answer, facts, top, parent, meta }) {
  if (!RD_FILE(file)) return writePage(file, legacyHTML({ file, title, desc, canon, eyebrow, h1, standfirst, readTime, crumb, body, sidebar, schema }));
  // the shell already closes </head>; drop it so we can inject schema first (the old guide styles stay out)
  const openHead = SHELL.replace(/<\/head>\s*$/, '').replace(/<style>[\s\S]*?<\/style>\n?/, '')
    .replace('{{TITLE}}', `<title>${title}</title>`)
    .replace('{{DESC}}', `<meta name="description" content="${desc}"/>`)
    .replace('{{CANON}}', `<link rel="canonical" href="${BASE}${canon}"/>`);
  // redesign 2026 (boards Guide1..7, DGuide): guide-layout.js builds the page, guide.js runs it
  const html = openHead
    + (schema ? `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>\n` : '')
    + `</head>
<body class="rd-guide">
${LAYOUT.layout({ crumb, parent, eyebrow, h1, standfirst, meta: meta || `EScooterwale Editorial · Updated ${VERIFIED} · ${readTime}`,
    answer, facts, top, sidebar, current: canon, hubExtra: hubExtra(), body: leadAfterFirstSection(body) })}

<script src="data.js"></script>
<script src="seo.js"></script>
<script src="outbound.js"></script>
<script src="components.js"></script>
<script>
document.getElementById('navMount').innerHTML=navHTML('news');
document.getElementById('footerMount').innerHTML=footerHTML();
</script>
<script src="guide.js"></script>
</body>
</html>
`;
  writePage(file, html);
}
function writePage(file, html) {
  const heads = (html.match(/<\/head>/g) || []).length;
  if (heads !== 1) throw new Error(`${file}: expected exactly one </head>, found ${heads}`);
  fs.writeFileSync(file, html);
  console.log('built', file, '(' + Math.round(html.length / 1024) + ' KB)');
}

const ORG = { '@type': 'Organization', '@id': `${BASE}/#organization`, name: 'EScooterwale', url: `${BASE}/` };
const crumbs = items => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, ...(it.url ? { item: it.url } : {}) }))
});
const article = (path, headline, description) => ({
  '@type': ['Article', 'TechArticle'],
  '@id': `${BASE}${path}#article`,
  headline, description,
  url: `${BASE}${path}`,
  datePublished: '2026-08-24', dateModified: '2026-08-24',
  author: { '@type': 'Organization', name: 'EScooterwale Editorial', url: `${BASE}/` },
  publisher: { '@id': `${BASE}/#organization` },
  inLanguage: 'en-IN'
});
const faq = (path, qs) => ({
  '@type': 'FAQPage', '@id': `${BASE}${path}#faq`,
  mainEntity: qs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } }))
});

const SIDEBAR_SUBSIDY = `
  <div class="sidebar-card">
    <h4>Subsidy guides</h4>
    <a href="/guide-subsidy" class="toc-link">EV subsidy 2026, full guide</a>
    <a href="/guide-subsidy-deadlines" class="toc-link">Subsidy deadlines 2026</a>
    <a href="/guide-subsidy-eligibility" class="toc-link">Which scooters qualify</a>
    <a href="/guide-subsidy-claim" class="toc-link">How to claim, step by step</a>
    <a href="/guide-subsidy-history" class="toc-link">Subsidy history, FAME to PM E-DRIVE</a>
  </div>
  <div class="sidebar-card">
    <h4>Other guides</h4>
    <a href="/guide-real-range" class="toc-link">Real range, claimed vs what you get</a>
    <a href="/guide-battery-types" class="toc-link">LFP vs NMC battery</a>
    <a href="/guide-service-network" class="toc-link">Service network guide</a>
    <a href="/electric-scooter-price" class="toc-link">All ${SCOOTERS_DB.length} scooter prices</a>
  </div>
  <div class="sidebar-card" style="text-align:center">
    
    <h4 class="mb-8">Compare scooters</h4>
    <p style="font-size:13px;color:var(--ink-3);margin-bottom:12px">See which subsidised scooter gives the best value after discounts.</p>
    <a href="/compare"><button class="btn btn-primary btn-full">Compare now →</button></a>
  </div>`;

// real range tested by us or estimated (same markup as components.js rrTag)
const rrTag = s => ''; // no tested or estimated marks (GK, Dec 2026)
module.exports = { LAYOUT, rrTag, page, SHELL, BASE, VERIFIED, kwh, exFactory, inr, subsidyFor, ORG, crumbs, article, faq, SIDEBAR_SUBSIDY, SCOOTERS_DB };

if (require.main === module) {
  require('./build-guide-pages.js');
}
