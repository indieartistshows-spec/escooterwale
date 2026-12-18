/* ============================================================
   tools/bake-listings.js  |  listings.html ships its first page of cards

   listings.html fills its scooter grid, result count and pagination
   with JavaScript, so its HTML used to say "Showing 0 electric
   scooters" to anything that does not run scripts (some crawlers,
   link previews, AI tools). This renders the page in a browser and
   writes the first page of cards, the real count and the pagination
   into listings.html between <!--baked--> markers. The page script
   still renders on load and replaces them with the same markup.
   Redesign 2026: cards are the page's own rlCard markup and "Show 20 more"
   replaces the page numbers; the lead box is left out of the baked grid.
   Run by tools/build-all.js while its local server (port 8877) is up.
   ============================================================ */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..'), FILE = path.join(ROOT, 'listings.html');
const ORIGIN = process.env.BAKE_ORIGIN || 'http://127.0.0.1:8877';

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.route(u => !u.href.startsWith(ORIGIN), r => r.abort());
  const page = await ctx.newPage();
  await page.addInitScript(() => { try { localStorage.clear(); sessionStorage.clear(); } catch (e) {} });
  await page.goto(ORIGIN + '/listings.html', { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForTimeout(700);
  const got = await page.evaluate(() => ({
    // the lead box and ads are moved in among the cards by the page script: bake the cards only
    grid: (() => { const g = document.getElementById('listingsGrid').cloneNode(true); g.querySelectorAll('#rlLead,.sw-feed-ad').forEach(e => e.remove()); return g.innerHTML.replace(/<!--\/?baked-->/g, '').trim(); })(),
    count: document.getElementById('resultCount').textContent.trim(),
    glance: document.getElementById('rlGlance').innerHTML.trim(),
    pag: document.getElementById('pagination').innerHTML.replace(/<!--\/?baked-->/g, '').trim(),
    cards: document.querySelectorAll('#listingsGrid a[href^="/scooters/"]').length
  }));
  await browser.close();
  if (!/^\d+$/.test(got.count) || +got.count === 0 || !got.cards) throw new Error(`bake-listings: page rendered no scooters (count "${got.count}"), listings.html left as it was`);

  let html = fs.readFileSync(FILE, 'utf8');
  const swap = (re, to, what) => { if (!re.test(html)) throw new Error(`bake-listings: ${what} not found in listings.html`); html = html.replace(re, to); };
  swap(/(<div class="[^"]*" id="listingsGrid">)(?:<!--baked-->[\s\S]*?<!--\/baked-->)?(<\/div>)/, `$1<!--baked-->${got.grid}<!--/baked-->$2`, 'grid');
  swap(/(id="resultCount">)[^<]*(<)/, `$1${got.count}$2`, 'result count');
  swap(/(<div class="pagination" id="pagination">)(?:<!--baked-->[\s\S]*?<!--\/baked-->)?(<\/div>)/, `$1<!--baked-->${got.pag}<!--/baked-->$2`, 'pagination');
  swap(/(<div class="rl-glance" id="rlGlance">)[\s\S]*?(<\/div>\n<\/div><\/section>)/, `$1${got.glance}$2`, 'table at a glance');
  fs.writeFileSync(FILE, html);
  console.log(`listings.html: baked ${got.cards} cards, count ${got.count}`);
})().catch(e => { console.error(e.message); process.exit(1); });
