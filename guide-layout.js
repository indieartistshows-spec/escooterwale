/* ============================================================
   guide-layout.js  |  the guide page layout (redesign 2026, boards Guide1..7, DGuide)
   Used by build-guides.js page() for every generated guide and brand comparison,
   and once to move the hand-written guides (guide-subsidy, guide-battery-types,
   guide-service-network) to the same markup.
   Mobile: title, short answer card, key facts, "On this page", numbered sections,
   questions as an accordion, then the buyer guides grid above the footer.
   Desktop (901px and up): contents on the left, text in the middle, short answer
   and key facts on the right (DGuide).
   ============================================================ */
const fs = require('fs');

const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  tag: svg('<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>'),
  pin: svg('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
  pulse: svg('<path d="M3 12h4l3-7 4 14 3-7h4"/>'),
  battery: svg('<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M9.5 10v4"/>'),
  rupee: svg('<path d="M6 4h12M6 9h12M6 4h3a5 5 0 0 1 0 10H6l9 7"/>'),
  calc: svg('<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>'),
  star: svg('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
  scooter: svg('<circle cx="5.5" cy="17" r="2.5"/><circle cx="18.5" cy="17" r="2.5"/><path d="M8 17h7l3-7h-3M15 5h2l1 5"/>'),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  calendar: svg('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  doc: svg('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
  list: svg('<path d="M4 6h16M4 12h10M4 18h13"/>'),
  chev: svg('<path d="M9 6l6 6-6 6"/>'),
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  down: svg('<path d="M12 5v14M6 13l6 6 6-6"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  swap: svg('<path d="M7 7h12l-3-3M17 17H5l3 3"/>')
};

/* every guide, for the "Buyer guides" grid at the foot of each guide (board Guide7) */
const HUB = [
  { href: '/guide-subsidy', t: 'Subsidy 2026', s: 'Central and state, what you get', c: 'subsidy', i: 'tag' },
  { href: '/guide-subsidy-deadlines', t: 'Subsidy deadlines', s: 'Dates to watch, by state', c: 'subsidy', i: 'calendar' },
  { href: '/guide-subsidy-eligibility', t: 'Which scooters qualify', s: 'Subsidy model by model', c: 'subsidy', i: 'check' },
  { href: '/guide-subsidy-claim', t: 'How to claim', s: 'The subsidy, step by step', c: 'subsidy', i: 'doc' },
  { href: '/guide-subsidy-history', t: 'Subsidy history', s: 'FAME to PM E-DRIVE', c: 'subsidy', i: 'list' },
  { href: '/guide-real-range', t: 'Real range', s: 'Claimed vs what you get', c: 'range', i: 'pulse' },
  { href: '/guide-battery-types', t: 'Battery types', s: 'LFP or NMC', c: 'range', i: 'battery' },
  { href: '/guide-battery-chemistry', t: 'Battery by model', s: 'Which cells each scooter uses', c: 'range', i: 'battery' },
  { href: '/guide-100-km-daily', t: '100 km a day', s: 'Scooters that can do it', c: 'range', i: 'scooter' },
  { href: '/guide-on-road-price', t: 'On-road price', s: 'What gets added', c: 'price', i: 'rupee' },
  { href: '/guide-emi-down-payment', t: 'EMI and down payment', s: 'What a loan costs', c: 'price', i: 'calc' },
  { href: '/electric-scooter-price', t: 'Price list', s: 'Every model, cheapest first', c: 'price', i: 'rupee' },
  { href: '/demand-mein-hai', t: 'Demand Mein Hai', s: 'Monthly brand ranking', c: 'market', i: 'star' },
  { href: '/guide-service-network', t: 'Service network', s: 'Who reaches your town', c: 'market', i: 'scooter' }
];
const HUB_CATS = [['all', 'All'], ['subsidy', 'Subsidy'], ['range', 'Range and battery'], ['price', 'Price and EMI'], ['market', 'Market']];

function hubHTML(current, extra) {
  const list = HUB.concat((extra || []).filter(g => !HUB.some(h => h.href === g.href)));
  return `<!--rdGuideHub--><section class="rd-g-hub" id="rdGuideHub"><div class="container">
  <div class="rd-hd"><div><h2>Buyer guides</h2></div></div>
  <div class="rd-chips" role="group" aria-label="Guide topics">${HUB_CATS.map(([k, l], i) => `<button type="button" class="rd-chip${i ? '' : ' rd-chip-on'}" data-hub="${k}">${l}</button>`).join('')}</div>
  <div class="rd-g-hubgrid">${list.map(g => `<a class="rd-g-hubc${g.href === current ? ' rd-g-hubc-on' : ''}" href="${g.href}" data-cat="${g.c || 'all'}"${g.href === current ? ' aria-current="page"' : ''}><span class="rd-g-hubi">${ICON[g.i] || ICON.doc}</span><b>${g.t}</b><small>${g.s}</small></a>`).join('')}</div>
</div></section><!--/rdGuideHub-->`;
}
// rewrite the grid in a page that already has it (hand-written guides keep up with new guides this way)
function refreshHub(file, current, extra) {
  if (!fs.existsSync(file)) return;
  const h0 = fs.readFileSync(file, 'utf8');
  const h1 = h0.replace(/<!--rdGuideHub-->[\s\S]*?<!--\/rdGuideHub-->/, () => hubHTML(current, extra));
  if (h1 !== h0) fs.writeFileSync(file, h1);
}

const strip = h => String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/* the first "The short answer" (or "What applies today") call-out leaves the text and becomes the card */
function takeAnswer(body) {
  const re = /<div class="callout-box green">\s*<h4>(The short answer|What applies today)<\/h4>([\s\S]*?)<\/div>\s*/;
  const m = body.match(re);
  if (!m) return { body, answer: null };
  const inner = m[2].replace(/\sstyle="[^"]*"/g, '').trim();
  return { body: body.replace(re, ''), answer: { kicker: m[1], text: inner } };
}

/* numbered sections, ids for the contents list, questions as an accordion */
function rdBody(body) {
  // questions: h3 + answer under a "Common questions" style heading, until the next h2 or box
  body = body.replace(/(<h2[^>]*>[^<]*(?:Common questions|Questions people ask)[^<]*<\/h2>)([\s\S]*?)(?=<h2|<div class="callout-box|<div class="guide-nav|$)/i, (m, h, sec) => {
    const parts = sec.split(/(?=<h3[\s>])/);
    const pre = parts[0].trim().startsWith('<h3') ? '' : parts.shift();
    if (!parts.length) return m;
    return `${h}${pre}\n  <div class="rd-faqs">\n${parts.map((p, i) => {
      const q = p.match(/^<h3[^>]*>([\s\S]*?)<\/h3>/); if (!q) return p;
      return `  <details class="rd-faq"${i ? '' : ' open'}><summary><h3>${q[1]}</h3><i aria-hidden="true"></i></summary><div class="rd-faq-a">${p.slice(q[0].length).trim()}</div></details>`;
    }).join('\n')}\n  </div>\n`;
  });
  const toc = [];
  body = body.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g, (m, attrs, text) => {
    const n = toc.length + 1, id = 's' + n, num = String(n).padStart(2, '0');
    toc.push({ id, num, label: strip(text).replace(/\?$/, '') });
    return `<div class="rd-g-h" id="${id}"><span class="rd-g-n">${num}</span><h2${attrs || ''}>${text}</h2></div>`;
  });
  return { body, toc };
}

function answerHTML(a) {
  if (!a) return '';
  const btn = a.btn ? `<a class="rd-g-ans-btn" href="${a.btn.href || '#'}"${a.btn.attrs ? ' ' + a.btn.attrs : ''}>${a.btn.label}${ICON.arrow}</a>` : '';
  return `<div class="rd-g-ans">
    <span class="rd-g-kick">${a.kicker || 'The short answer'}</span>
    ${a.big ? `<div class="rd-g-big"><b>${a.big}</b>${a.label ? `<span>${a.label}</span>` : ''}</div>` : ''}
    <div class="rd-g-ans-t">${a.text}</div>
    ${btn}
  </div>`;
}
function factsHTML(f) {
  if (!f || !f.length) return '';
  return `<div class="rd-g-factsl">${ICON.down}Key facts</div><div class="rd-g-facts"><div class="rd-g-facts-t">Key facts</div>${f.map(([l, sub, v]) => `<div class="rd-g-fact"><span>${l}${sub ? `<small>${sub}</small>` : ''}</span><b>${v}</b></div>`).join('')}</div>`;
}

/* the whole visible page between <body> and the scripts */
function layout({ crumb, parent, eyebrow, h1, standfirst, meta, answer, facts, body, sidebar, top, current, hubExtra }) {
  const P = parent || { name: 'Guides', url: '/trending' };
  const tk = takeAnswer(body);
  const ans = answer ? Object.assign({ text: tk.answer ? tk.answer.text : '' }, answer) : tk.answer;
  const rb = rdBody(answer && !tk.answer ? body : tk.body);
  const tocHTML = rb.toc.length ? `<nav class="rd-g-toc" id="rdToc" aria-label="On this page">
    <span class="rd-g-toc-t">On this page</span>
${rb.toc.map(t => `    <a href="#${t.id}" data-toc="${t.id}"><span>${t.num}</span><em>${t.label}</em>${ICON.chev}</a>`).join('\n')}
    <span class="rd-g-prog" aria-hidden="true"><i></i></span>
  </nav>` : '';
  return `<div id="navMount"></div>
<div class="page-wrap">
<div class="container rd-g">
  <nav class="rd-g-crumb" aria-label="Breadcrumb"><a href="/">Home</a>${ICON.chev}<a href="${P.url}">${P.name}</a>${ICON.chev}<span>${crumb}</span></nav>
  <div class="rd-g-grid">
  <header class="rd-g-head">
    <div class="rd-g-eye">Guides · ${eyebrow}</div>
    <h1>${h1}</h1>
    <div class="rd-g-meta"><span class="rd-g-ok">${ICON.check}</span><span>${meta}</span></div>
    ${standfirst ? `<p class="rd-g-stand">${standfirst}</p>` : ''}
    ${top || ''}
  </header>
  ${ans || (facts && facts.length) ? `<aside class="rd-g-side">
  ${answerHTML(ans)}
  ${factsHTML(facts)}
  </aside>` : ''}
  ${tocHTML}
  <article class="rd-g-body guide-content">
${rb.body}
  </article>
  ${sidebar && sidebar.trim() ? `<aside class="rd-g-more">
${sidebar}
  </aside>` : ''}
  </div>
</div>
${hubHTML(current, hubExtra)}
<div id="footerMount"></div>
</div>`;
}

module.exports = { ICON, HUB, hubHTML, refreshHub, rdBody, takeAnswer, layout, strip };
