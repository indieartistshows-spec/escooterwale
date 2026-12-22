/* tools/build-demand.js | builds /demand-mein-hai (GK, Dec 2026 redesign): the full brand ranking behind the
   homepage "Demand Mein Hai" card, month by month. Every number comes from data/ev-sales.json (the latest
   month, refreshed by the weekly update) and data/ev-sales-history.json (past months; this script adds the
   latest month to it when it is new). Writes demand-mein-hai.html. The nav, footer and lead box (key "demand")
   are added in the browser by components.js, like other pages. */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));

const latest = read('data/ev-sales.json');
const histFile = path.join(ROOT, 'data/ev-sales-history.json');
const hist = fs.existsSync(histFile) ? read('data/ev-sales-history.json') : { months: [] };
const at = hist.months.findIndex(m => m.month === latest.month);
if (at < 0) hist.months.push(latest); else hist.months[at] = latest;
hist.months.sort((a, b) => a.month.localeCompare(b.month));
fs.writeFileSync(histFile, JSON.stringify(hist, null, 1) + '\n');

const months = hist.months.slice().reverse(); // newest first
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmt = n => n.toLocaleString('en-IN');
const lakh = n => (n / 100000).toFixed(2).replace(/\.?0+$/, '') + 'L';
const logoOk = id => id && fs.existsSync(path.join(ROOT, 'images/logos', id + '-48.webp'));
const shortLabel = m => m.monthLabel.replace(/ (\d{4})$/, ' $1');

function monthSection(m, i) {
  const prev = months[i + 1];
  const prevRank = {}; if (prev) prev.brands.forEach((b, k) => { prevRank[b.name] = { rank: k + 1, units: b.units }; });
  const max = Math.max(...m.brands.map(b => b.units));
  const listed = m.brands.reduce((a, b) => a + b.units, 0);
  const rows = m.brands.map((b, k) => {
    const pc = (b.units / m.total * 100).toFixed(1) + '%';
    const logo = logoOk(b.brandId)
      ? `<span class="rd-dmh-l dm-logo"><img src="/images/logos/${b.brandId}-48.webp" alt="" width="30" height="30" loading="lazy"></span>`
      : `<span class="rd-dmh-l">${esc(b.name[0])}</span>`;
    let chg = '';
    const p = prevRank[b.name];
    if (p) {
      const d = b.units - p.units, pct = p.units ? (d / p.units * 100).toFixed(1) : null;
      const mv = p.rank - (k + 1);
      chg = `<small class="dm-chg ${d >= 0 ? 'dm-up' : 'dm-down'}">${d >= 0 ? '+' : '−'}${fmt(Math.abs(d))}${pct !== null ? ` (${d >= 0 ? '+' : '−'}${Math.abs(pct)}%)` : ''} vs ${esc(prev.monthLabel.split(' ')[0])}${mv ? `, ${mv > 0 ? 'up' : 'down'} ${Math.abs(mv)}` : ''}</small>`;
    } else if (prev) chg = `<small class="dm-chg">New in the list</small>`;
    const inner = `<span class="rd-dmh-n">${k + 1}</span>${logo}<span class="rd-dmh-m"><span class="rd-dmh-t"><span>${esc(b.name)}</span><small>${fmt(b.units)}</small></span><span class="rd-bar"><span style="width:${(b.units / max * 100).toFixed(1)}%"${k ? '' : ' class="rd-bar-top"'}></span></span>${chg}</span><span class="rd-dmh-p">${pc}</span>`;
    return b.brandId ? `<a class="rd-dmh-row" href="/brands/${b.brandId}">${inner}</a>` : `<div class="rd-dmh-row">${inner}</div>`;
  }).join('\n');
  const others = m.total - listed;
  return `<section class="rd-sec dm-month" id="m-${m.month}" data-month="${m.month}"${i ? ' data-past' : ''}><div class="container">
  <div class="rd-hd"><div><h2>${esc(m.monthLabel)}</h2><p class="rd-sub">${fmt(m.total)} electric two-wheelers registered · top ${m.brands.length} brands</p></div></div>
  <div class="rd-card rd-dmh">
${rows}
  ${others > 0 ? `<div class="rd-dmh-row dm-others"><span class="rd-dmh-n"></span><span class="rd-dmh-l">+</span><span class="rd-dmh-m"><span class="rd-dmh-t"><span>All other brands</span><small>${fmt(others)}</small></span></span><span class="rd-dmh-p">${(others / m.total * 100).toFixed(1)}%</span></div>` : ''}
  </div>
  <p class="dm-src">Source: <a href="${esc(m.sourceUrl)}" target="_blank" rel="noopener" data-out="source">${esc(m.source)}</a>${m.reportUrl ? `, as reported <a href="${esc(m.reportUrl)}" target="_blank" rel="noopener" data-out="source">here</a>` : ''}. ${esc(m.note || '')}</p>
</div></section>`;
}

const L = months[0];
const top = L.brands[0];
const title = `Demand Mein Hai: Electric Scooter Sales by Brand, ${L.monthLabel}`;
const desc = `Electric two-wheeler sales in India by brand for ${L.monthLabel}: ${fmt(L.total)} registered on VAHAN. ${top.name} leads with ${fmt(top.units)}. Full ranking and past months.`;
const chips = months.map((m, i) => `<a class="rd-chip${i ? '' : ' rd-chip-on'}" href="#m-${m.month}" data-dm="${m.month}">${esc(shortLabel(m))}</a>`).join('');

// shares of the top brands across the months on file, a small table for a quick read
const names = L.brands.slice(0, 6).map(b => b.name);
const trendRows = names.map(n => `<tr><th scope="row">${esc(n)}</th>${hist.months.map(m => { const b = m.brands.find(x => x.name === n); return `<td>${b ? (b.units / m.total * 100).toFixed(1) + '%' : 'Not listed'}</td>`; }).join('')}</tr>`).join('');

const tpl = fs.readFileSync(path.join(ROOT, 'know-before-you-buy.html'), 'utf8');
const head = tpl.slice(0, tpl.indexOf('<!-- SEO -->'));
const tracking = tpl.slice(tpl.indexOf('<!-- Microsoft Clarity -->'), tpl.indexOf('<link rel="stylesheet" href="/min/styles.css'));
const scripts = (tpl.match(/<script src="\/min\/(data|seo|outbound|components)\.js[^"]*"><\/script>/g) || []).join('\n');

const html = `${head}<!-- SEO -->
<title>${esc(title)}</title>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="https://www.escooterwale.in/demand-mein-hai">
<meta name="robots" content="index, follow">
<link rel="icon" href="favicon.ico">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:site_name" content="EScooterwale">
<meta property="og:locale" content="en_IN">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="https://www.escooterwale.in/demand-mein-hai">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">

${tracking}<link rel="stylesheet" href="/min/styles.css"/>
<style>
body.rd-demand{font-family:var(--rd-f);background:var(--surf-2)}
.dm-top{padding:28px 0 0}
.dm-top h1{font:600 30px/1.12 var(--rd-f);letter-spacing:-.02em;color:var(--ink);margin:0 0 8px}
.dm-top p{color:var(--ink-3);font-size:15px;line-height:1.5;margin:0 0 16px;max-width:640px}
.dm-logo{background:#fff;overflow:hidden}.dm-logo img{width:30px;height:30px;object-fit:contain;border-radius:15px}
.dm-chg{font-size:12px;color:var(--ink-3)}.dm-chg.dm-up{color:var(--g-dim)}
.dm-others{opacity:.8}
.dm-src{font-size:13px;color:var(--ink-3);line-height:1.5;margin:12px 4px 0}.dm-src a{color:var(--g-dim)}
.dm-trend{overflow-x:auto}
.dm-trend table{width:100%;border-collapse:collapse;font-size:14px;min-width:420px}
.dm-trend th,.dm-trend td{padding:10px 8px;border-bottom:1px solid var(--surf-3);text-align:right}
.dm-trend th[scope=row],.dm-trend thead th:first-child{text-align:left;font-weight:500}
.dm-trend thead th{font-weight:600;color:var(--ink-3);font-size:12px}
.dm-links{display:flex;flex-wrap:wrap;gap:8px}
.dm-text p{color:var(--ink-2);line-height:1.6;margin:0 0 10px}
@media(min-width:901px){
 .dm-top{padding:44px 0 0}.dm-top h1{font-size:42px}
 body.rd-demand .rd-dmh-row{grid-template-columns:28px 44px minmax(0,1fr) 70px}
}
</style>
</head>
<body class="rd-demand">
<div id="navMount"></div>
<div class="page-wrap">
<section class="dm-top"><div class="container dm-wrap">
  <h1>Demand Mein Hai: electric scooter sales by brand</h1>
  <p>Which electric two-wheeler brands India is buying, ranked by registrations on VAHAN. ${esc(L.monthLabel)}: ${fmt(L.total)} registered (${lakh(L.total)}), ${esc(top.name)} on top.</p>
  <div class="rd-chips">${chips}</div>
</div></section>
<div class="dm-wrap container" style="padding:0">${monthSection(L, 0)}</div>
<section class="rd-sec"><div class="container dm-wrap"><div id="swLeadMount" data-lead-kind="demand"></div></div></section>
${months.length > 1 ? `<section class="rd-sec"><div class="container dm-wrap">
  <div class="rd-hd"><div><h2>Share of sales, month by month</h2><p class="rd-sub">Top brands, share of all electric two-wheelers registered</p></div></div>
  <div class="rd-card dm-trend"><table><thead><tr><th>Brand</th>${hist.months.map(m => `<th>${esc(m.monthLabel)}</th>`).join('')}</tr></thead><tbody>${trendRows}</tbody></table></div>
</div></section>` : ''}
${months.slice(1).map((m, i) => `<div class="dm-wrap container" style="padding:0">${monthSection(m, i + 1)}</div>`).join('\n')}
<section class="rd-sec"><div class="container dm-wrap dm-text">
  <div class="rd-hd"><div><h2>What these numbers mean</h2></div></div>
  <div class="rd-card">
    <p>These are registrations, the count of new electric two-wheelers given a number plate in the month. They are the closest public figure to sales. Telangana registers outside VAHAN, so its scooters are not in these totals.</p>
    <p>A brand high on this list sells a lot, which usually means more dealers and service centres near you. It does not mean it is the right scooter for your ride. Compare models on price, real range and service before you buy.</p>
  </div>
</div></section>
<section class="rd-sec" style="padding-bottom:48px"><div class="container dm-wrap">
  <div class="rd-hd"><div><h2>Keep going</h2></div></div>
  <div class="dm-links">
    <a class="rd-chip" href="/listings">All scooters</a>
    <a class="rd-chip" href="/compare">Compare</a>
    <a class="rd-chip" href="/best">Best for you</a>
    <a class="rd-chip" href="/electric-scooter-price">Price list</a>
    <a class="rd-chip" href="/city">Prices by city</a>
    <a class="rd-chip" href="/trending">Trending</a>
  </div>
</div></section>
</div>
<div id="footerMount"></div>
<div id="compareTrayMount"></div>

${scripts}
<script>
document.getElementById('navMount').innerHTML=navHTML('demand');
document.getElementById('footerMount').innerHTML=footerHTML();
document.querySelectorAll('[data-dm]').forEach(c=>c.addEventListener('click',()=>{
  document.querySelectorAll('[data-dm]').forEach(x=>x.classList.toggle('rd-chip-on',x===c));
}));
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(ROOT, 'demand-mein-hai.html'), html);
console.log(`build-demand: demand-mein-hai.html, ${months.length} month(s), latest ${L.month}`);
