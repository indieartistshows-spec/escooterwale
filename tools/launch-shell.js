/* ============================================================
   tools/launch-shell.js  |  page shell for the redesigned launch
   pages (redesign 2026, boards Launch1 to Launch5 and DLaunch):
   /launches and the /upcoming-<slug> pages. Same <head> as the
   guide shell (build-guides.js SHELL), dark page body
   (body.rd-launch in styles.css), shared nav and footer.
   ============================================================ */
const fs = require('fs');
const { SHELL, BASE } = require('../build-guides.js');

function writePage({ file, title, desc, canon, schema, body, nav = 'launches', bodyClass = 'rd-launch' }) {
  const head = SHELL.replace(/<\/head>\s*$/, '')
    .replace('{{TITLE}}', `<title>${title}</title>`)
    .replace('{{DESC}}', `<meta name="description" content="${desc}"/>`)
    .replace('{{CANON}}', `<link rel="canonical" href="${BASE}${canon}"/>`);
  const html = head
    + (schema ? `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>\n` : '')
    + `</head>
<body class="${bodyClass}">
<div id="navMount"></div>
<div class="page-wrap">
${body}
<div id="footerMount"></div>
</div>

<script src="data.js"></script>
<script src="seo.js"></script>
<script src="outbound.js"></script>
<script src="components.js"></script>
<script>
document.getElementById('navMount').innerHTML=navHTML('${nav}');
document.getElementById('footerMount').innerHTML=footerHTML();
</script>
</body>
</html>
`;
  if ((html.match(/<\/head>/g) || []).length !== 1) throw new Error(`${file}: expected exactly one </head>`);
  fs.writeFileSync(file, html);
  console.log('built', file, '(' + Math.round(html.length / 1024) + ' KB)');
}

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// brand logo circle: the 48px logo when we have one, else the brand's first letter
const logo = (brandId, name, cls = 'lc-logo') => {
  const f = brandId && `/images/logos/${brandId}-48.webp`;
  return f && fs.existsSync('.' + f)
    ? `<span class="${cls}"><img src="${f}" alt="" width="34" height="34" loading="lazy" decoding="async"/></span>`
    : `<span class="${cls}"><b>${esc(String(name || '?').trim()[0])}</b></span>`;
};
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const CONSENT = 'By submitting, I agree that EScooterwale and its partner scooter brands and dealers may contact me about on-road prices, test rides, offers and the EScooterwale newsletter. I can unsubscribe any time.';

module.exports = { writePage, esc, logo, ARROW, CONSENT };
