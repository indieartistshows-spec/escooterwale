/* ============================================================
   tools/bake-facts.js  |  live facts written into the page HTML

   Root pages mark counts and dates with data-sw="models", "updated"
   and so on. seo.js fills them in the browser, but the HTML itself
   kept whatever number was typed once ("All 41 electric scooters",
   "October 2026"), which is what crawlers, link previews and readers
   without JavaScript saw. This writes the current values into the
   HTML at build time, with the same rules as SEO.fillFacts in seo.js.
   Run by tools/build-all.js right after data.js is built.
   ============================================================ */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
delete require.cache[require.resolve(path.join(ROOT, 'data.js'))];
const D = require(path.join(ROOT, 'data.js'));
const S = D.SCOOTERS_DB, B = D.BRANDS_DB || [], C = D.SW_CONFIG, SU = D.SUBSIDY;
const num = v => parseFloat(String(v).match(/[\d.]+/)) || 0;
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const facts = {
  models: S.length,
  brands: B.length,
  updated: C && C.dataUpdated ? `${MON[+C.dataUpdated.slice(5, 7) - 1]} ${C.dataUpdated.slice(0, 4)}` : '',
  bestRange: Math.max(...S.map(s => num(s.range))) + ' km',
  fastestCharge: Math.min(...S.map(s => num(s.charging)).filter(x => x > 0)) + ' hrs',
  maxCentral: SU ? inr(SU.central.cap) : '',
  cities: (D.CITIES_DB || []).length || '',
};
let changed = 0;
for (const f of fs.readdirSync(ROOT).filter(f => f.endsWith('.html'))) {
  const file = path.join(ROOT, f), html = fs.readFileSync(file, 'utf8');
  const out = html.replace(/(<[a-z]+\b[^>]*\bdata-sw="([a-zA-Z]+)"[^>]*>)([^<]*)(<\/)/g, (m, open, key, text, close) =>
    facts[key] !== undefined && facts[key] !== '' ? open + facts[key] + close : m);
  if (out !== html) { fs.writeFileSync(file, out); changed++; }
}
console.log(`bake-facts: ${changed} page(s) updated (${facts.models} models, ${facts.brands} brands, updated ${facts.updated})`);
