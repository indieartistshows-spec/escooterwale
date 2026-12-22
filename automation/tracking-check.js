/* automation/tracking-check.js | the release gate for the redesign (GK, Dec 2026): before any redesigned
   page goes live, every lead form, the match quiz, page views and the brand links must still be tracked.
   Loads key pages in a real browser and checks, on each:
     - page view: gtag('config', 'G-NZ5QX4MXYX') runs (dataLayer), and no script errors
     - the shared parts are there: top bar with language, search and Get best price, tab bar, footer, match button
     - lead form: filled and sent like a visitor does; the POST to /api/lead carries the right form key,
       and GA gets form_submit and lead_submitted (stage <form>_form)
     - Get best price in the top bar: onroad_price_open
     - the first link out to a brand: outbound_click and brand_click
     - homepage banner: banner1_view, and Visit site sends banner1_click, outbound_click and brand_click
     - match quiz: quiz_start and quiz_answer on the first answer
   By default /api/lead is answered here (nothing reaches the Sheet). With --live the request goes on to the
   real API marked test:true, so rows land in the Sheet's "Tests" tabs, the same as automation/lead-test.js.
   Usage: node automation/tracking-check.js [base url, default http://127.0.0.1:8877] [--live]
   Writes reports/tracking-check.json and exits 1 if any check fails. */
const fs = require('fs');
const { chromium } = require('playwright');
const BASE = (process.argv.find(a => /^https?:\/\//.test(a)) || 'http://127.0.0.1:8877').replace(/\/$/, '');
const LIVE = process.argv.includes('--live');
const GA_ID = 'G-NZ5QX4MXYX';
// page, the lead form key it should send (null: no form on the page), whether it has brand links
const PAGES = [
  ['/', 'home', true], ['/cities/delhi', 'city', true], ['/scooters/ather-energy-450x-3point7-kwh', 'scooter', true],
  ['/brands/ather-energy', 'brand', true], ['/listings', 'listings', false], ['/best/tier2-cities', 'best', false],
  ['/guide-subsidy', 'guide', false], ['/emi', 'emi', false], ['/trending', null, false], ['/compare', 'compare', false],
  ['/launches', 'launches', false], ['/electric-scooter-price', 'price', false], ['/hi', 'home', true],
  ['/articles/ev-running-costs', 'article', false], ['/articles', null, false], ['/demand-mein-hai', 'demand', false],
  ['/know-before-you-buy', null, false], ['/city', null, false], ['/best', 'best', false]
];

(async () => {
  const b = await chromium.launch();
  const report = { base: BASE, live: LIVE, ranAt: new Date().toISOString(), pages: {}, failures: [] };
  const fail = (page, what) => report.failures.push(page + ': ' + what);
  const newPage = async () => {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
    // the match button is not added for automated browsers; this check wants to see it
    await ctx.addInitScript(() => { try { Object.defineProperty(navigator, 'webdriver', { get: () => false }); } catch (e) {} });
    const leads = [];
    await ctx.route('**/api/lead', async route => {
      const body = JSON.parse(route.request().postData() || '{}'); leads.push(body);
      if (LIVE) { body.test = true; const r = await route.fetch({ postData: JSON.stringify(body) }); return route.fulfill({ response: r }); }
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, id: 'check-' + leads.length }) });
    });
    // never leave the site, and keep GA, ads and Clarity out (the events are read from dataLayer)
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1|localhost|[^/]*escooterwale\.in|[^/]*vercel\.app)/, r => r.abort());
    const p = await ctx.newPage(); const errors = []; p.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
    return { ctx, p, leads, errors };
  };
  const events = p => p.evaluate(() => (window.dataLayer || []).map(a => Array.from(a)).filter(a => a[0] === 'event' || a[0] === 'config').map(a => [a[0], a[1], a[2] || {}]));
  const has = (ev, name, pred) => ev.some(e => e[0] === 'event' && e[1] === name && (!pred || pred(e[2])));

  for (const [path, form, brandLinks] of PAGES) {
    const r = report.pages[path] = {};
    let s;
    try {
      s = await newPage(); const { p } = s;
      await p.goto(BASE + path, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(2500);
      let ev = await events(p);
      r.pageView = ev.some(e => e[0] === 'config' && e[1] === GA_ID); if (!r.pageView) fail(path, 'no GA page view (config ' + GA_ID + ')');
      r.shared = await p.evaluate(() => ({ nav: !!document.querySelector('nav.nav'), lang: !!document.getElementById('rdLangBtn'), search: !!document.getElementById('rdSearchBtn'),
        price: !!document.querySelector('.nav-price'), tabs: !!document.querySelector('.mob-tab-bar'), footer: !!document.querySelector('footer.footer'), fab: !!document.getElementById('swMatchFab') }));
      for (const [k, v] of Object.entries(r.shared)) if (!v) fail(path, 'missing shared part: ' + k);
      if (form) {
        r.form = await p.$('#clForm') !== null; if (!r.form) fail(path, 'lead form #clForm not on the page');
        else {
          await p.evaluate(() => document.getElementById('clForm').scrollIntoView());
          await p.fill('#clName', 'Tracking Check'); await p.fill('#clMobile', '9999999996');
          if (await p.$('#clCity') && await p.isVisible('#clCity')) { const o = await p.$$eval('#clCity option', os => os.map(x => x.value).filter(Boolean)); if (o[0]) await p.selectOption('#clCity', o[0]); }
          await p.waitForTimeout(3300); // the API ignores forms sent faster than a person types
          await p.click('#clSubmit'); await p.waitForTimeout(2500);
          const sent = s.leads[s.leads.length - 1]; r.leadSent = sent ? { form: sent.form, page: sent.page, lang: sent.lang } : null;
          if (!sent) fail(path, 'lead form sent nothing to /api/lead');
          else if (sent.form !== form) fail(path, `lead form key is ${sent.form}, expected ${form}`);
          r.thanks = await p.isVisible('#clDone'); if (!r.thanks) fail(path, 'no thank-you after the lead form');
          ev = await events(p);
          if (!has(ev, 'lead_submitted', x => x.stage === form + '_form')) fail(path, 'no lead_submitted (stage ' + form + '_form)');
          if (!has(ev, 'form_submit')) fail(path, 'no form_submit');
        }
      }
      // Get best price in the top bar
      if (await p.isVisible('.nav-price')) {
        await p.click('.nav-price'); await p.waitForTimeout(600); ev = await events(p);
        r.navPrice = has(ev, 'onroad_price_open'); if (!r.navPrice) fail(path, 'Get best price sent no onroad_price_open');
        await p.keyboard.press('Escape');
      }
      if (brandLinks) {
        const a = await p.$('main a[data-out="brand"]:visible, .page-wrap a[data-out="brand"]:visible:not(.hero-slide)');
        if (!a) fail(path, 'no visible brand link found');
        else {
          await p.evaluate(() => window.addEventListener('click', e => e.preventDefault())); await a.click({ noWaitAfter: true }).catch(() => {}); await p.waitForTimeout(500);
          ev = await events(p);
          r.brandClick = has(ev, 'outbound_click') && has(ev, 'brand_click'); if (!r.brandClick) fail(path, 'brand link sent no outbound_click and brand_click');
        }
      }
      if (path === '/') {
        await p.goto(BASE + '/', { waitUntil: 'load' }); await p.waitForTimeout(2500);
        ev = await events(p); r.bannerView = has(ev, 'banner1_view'); if (!r.bannerView) fail(path, 'no banner1_view');
        const v = await p.$('#rdBannerVisit');
        if (!v || !(await v.isVisible())) fail(path, 'Visit site under the banner is missing');
        else {
          await p.evaluate(() => window.addEventListener('click', e => e.preventDefault())); await v.click({ noWaitAfter: true }).catch(() => {}); await p.waitForTimeout(500); ev = await events(p);
          r.visitSite = has(ev, 'banner1_click') && has(ev, 'brand_click') && has(ev, 'outbound_click');
          if (!r.visitSite) fail(path, 'Visit site sent ' + ev.filter(e => e[0] === 'event').map(e => e[1]).slice(-6).join(','));
        }
      }
      r.errors = s.errors; if (s.errors.length) fail(path, 'script errors: ' + s.errors.join(' | '));
    } catch (e) { r.error = String(e.message || e).slice(0, 200); fail(path, 'check crashed: ' + r.error); }
    finally { if (s) await s.ctx.close(); }
  }

  // match quiz: first answer
  {
    const r = report.pages['/match'] = {}; const s = await newPage(); const { p } = s;
    try {
      await p.goto(BASE + '/match', { waitUntil: 'load' }); await p.waitForTimeout(2000);
      const start = await p.$('#mtStart, [data-start], .mt-start'); if (start && await start.isVisible()) { await start.click(); await p.waitForTimeout(500); }
      const opt = await p.$('[data-v]:visible'); if (opt) { await opt.click(); await p.waitForTimeout(500); }
      const ev = await events(p);
      r.pageView = ev.some(e => e[0] === 'config' && e[1] === GA_ID);
      r.quizStart = has(ev, 'quiz_start'); r.quizAnswer = has(ev, 'quiz_answer');
      if (!r.pageView) fail('/match', 'no GA page view'); if (!r.quizStart) fail('/match', 'no quiz_start'); if (!r.quizAnswer) fail('/match', 'no quiz_answer');
      r.errors = s.errors; if (s.errors.length) fail('/match', 'script errors: ' + s.errors.join(' | '));
    } catch (e) { fail('/match', 'check crashed: ' + String(e.message || e).slice(0, 200)); }
    await s.ctx.close();
  }
  await b.close();
  fs.mkdirSync('reports', { recursive: true });
  fs.writeFileSync('reports/tracking-check.json', JSON.stringify(report, null, 1));
  console.log(report.failures.length ? 'FAILED:\n- ' + report.failures.join('\n- ') : 'All tracking checks passed on ' + Object.keys(report.pages).length + ' pages.');
  process.exit(report.failures.length ? 1 : 0);
})();
