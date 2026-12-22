/* ============================================================
   tools/build-launches.js  ->  launches.html
   New launches and discontinued models, from data/launches.json
   (written by automation/merge.js every week). Entries are never
   removed: this is a running public log.
   Redesign 2026 (boards Launch1 to Launch5, DLaunch): dark page.
   Folds in design order: hero with counts, brand pick and the
   "tell me when it launches" lead box (form key "launches"),
   coming next (data/upcoming.json), launched this year and one
   featured launch (data/launch-features.json), how this list
   works, launch log and dropped. Below them, under their own
   headings, the full upcoming table and every launch's facts and
   links from the old page.
   ============================================================ */
const fs = require('fs');
const G = require('../build-guides.js');
const { BASE, ORG, crumbs, inr, SCOOTERS_DB } = G;
const { writePage, esc, logo, ARROW, CONSENT } = require('./launch-shell.js');
const L = JSON.parse(fs.readFileSync('data/launches.json', 'utf8'));
const S = JSON.parse(fs.readFileSync('data/scooters.json', 'utf8'));
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmt = iso => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MON[m - 1]} ${y}`; };
const fmtDM = iso => { const [, m, d] = iso.split('-').map(Number); return `${d} ${MON[m - 1]}`; };
const ev = L.events || [];
const launches = ev.filter(e => e.type === 'launch'), gone = ev.filter(e => e.type === 'discontinued');
const onSale = S.filter(s => !s.discontinued).length;
const F = JSON.parse(fs.readFileSync('data/launch-features.json', 'utf8')).slides.filter(f => f.img && fs.existsSync('.' + f.img.d) || f.img && fs.existsSync('.' + f.img.m));
const host = u => new URL(u).hostname.replace(/^www\./, '');
const UP = (() => { try { return JSON.parse(fs.readFileSync('data/upcoming.json', 'utf8')); } catch (e) { return { items: [] }; } })();
const UPP = (() => { try { return JSON.parse(fs.readFileSync('data/upcoming-pages.json', 'utf8')).pages; } catch (e) { return []; } })();
const UTM = u => u ? u + (u.includes('?') ? '&' : '?') + 'utm_source=escooterwale&utm_medium=referral&utm_campaign=launches' : '';
const brandName = id => { const b = id && G.SCOOTERS_DB.find(s => s.brandSlug === id); return b ? b.brand : ''; };
// the latest date any of this was checked (no "verified" claims: GK, Dec 2026)
const checkedISO = [UP.checked, ...F.map(f => f.checked)].filter(Boolean).sort().pop();
const wp = (f, w) => { const o = f.replace(/\.jpg$/, w ? `-${w}.webp` : '.webp'); return o !== f && fs.existsSync('.' + o) ? o : null; };
const pic = (f, cls, eager) => {
  const d = fs.existsSync('.' + f.img.d) ? f.img.d : f.img.m, m = fs.existsSync('.' + f.img.m) ? f.img.m : d;
  return `<picture class="${cls}">${wp(m, 0) ? `<source media="(max-width:900px)" type="image/webp" srcset="${wp(m, 0)}"/>` : ''}<source media="(max-width:900px)" srcset="${m}"/>${wp(d, 1280) ? `<source type="image/webp" srcset="${wp(d, 1280)} 1280w, ${wp(d, 1920)} 1920w" sizes="(max-width:1200px) 100vw, 1160px"/>` : ''}<img src="${d}" alt="${esc(f.brand + ' ' + f.model)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" width="1920" height="760"/></picture>`;
};

/* ── fold 1: hero, counts, brand pick and the lead box ── */
const pickBrands = [];
[...UP.items.map(u => [u.brandId || '', u.brand]), ...F.map(f => [f.brandId, f.brand]), ...launches.map(e => [e.brandId, e.brand])]
  .forEach(([id, n]) => { const k = id || n; if (!pickBrands.some(x => (x[0] || x[1]) === k)) pickBrands.push([id, n.replace(/ Electric$| Energy$/, '')]); });
const hero = `<section class="lc-hero"><div class="container">
  <nav class="lc-crumb" aria-label="Breadcrumb"><a href="/">Home</a><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg><span>Launches</span></nav>
  <div class="lc-hero-g">
    <div class="lc-hero-t">
      <h1>Upcoming electric scooters <span>and new launches in India</span></h1>
      <p class="lc-sub">Checked on every brand's own site, weekly. Last checked ${fmt(checkedISO)}.</p>
    </div>
    <dl class="lc-stats">
      <div><dt>${onSale}</dt><dd>on sale right now</dd></div>
      <div><dt>${launches.length}</dt><dd>new models logged</dd></div>
      <div><dt>${gone.length}</dt><dd>quietly dropped</dd></div>
    </dl>
  </div>
  <section class="lead-box lc-lead" id="swOnroadLead" data-cta-location="launches_lead" data-lead-form="launches">
    <div class="cl-box cl-form">
      <div class="lc-pick"><span class="lc-pick-h">Choose a brand</span>
        <div class="lc-pick-row" role="group" aria-label="Choose a brand">${pickBrands.slice(0, 6).map(([id, n], i) => `<button type="button" class="lc-pb${i ? '' : ' lc-pb-on'}" data-brand="${esc(id || n)}" aria-pressed="${!i}">${logo(id, n, 'lc-pb-l')}<span translate="no">${esc(n)}</span></button>`).join('')}</div>
      </div>
      <form id="clForm" novalidate>
        <div class="lc-lead-f">
          <label class="cl-field"><span>Name</span><input id="clName" name="name" autocomplete="name" maxlength="80" placeholder="Name"/></label>
          <label class="cl-field"><span>Mobile number</span><input id="clMobile" name="mobile" type="tel" inputmode="numeric" autocomplete="tel" maxlength="14" placeholder="Mobile, 10 digits"/></label>
          <button class="btn btn-primary" type="submit" id="clSubmit">Tell me when it launches${ARROW}</button>
        </div>
        <div class="cl-hp" aria-hidden="true"><label for="clWeb">Website</label><input id="clWeb" name="website" tabindex="-1" autocomplete="off"/></div>
        <p class="cl-consent" id="clConsentRow"><span id="clConsentText">${CONSENT}</span></p>
        <p class="cl-err" id="clErrName" hidden>Please enter your name.</p>
        <p class="cl-err" id="clErrMobile" hidden>Please enter a valid 10-digit mobile number.</p>
        <p class="cl-err" id="clErrSave" hidden>Could not save right now. Please try again.</p>
      </form>
      <div class="cl-done" id="clDone" hidden>Thanks, we have your details. We will tell you when it launches.</div>
    </div>
  </section>
</div></section>`;

/* ── fold 2: coming next, grouped by when ── */
const QN = { January: 'Jan', February: 'Feb', March: 'Mar', April: 'Apr', May: 'May', June: 'Jun', July: 'Jul', August: 'Aug', September: 'Sep', October: 'Oct', November: 'Nov', December: 'Dec' };
const MI = Object.keys(QN);
const whenOf = u => {
  const m = u.expected.match(/(January|February|March|April|May|June|July|August|September|October|November|December) to (\w+) (\d{4})/);
  if (m) return { key: `${m[3]}-${String(MI.indexOf(m[1])).padStart(2, '0')}b`, label: `${QN[m[1]]} to ${QN[m[2]] || m[2]} ${m[3]}`, k2: 'b' };
  const d = u.expected.match(/(January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})/);
  if (d) return { key: `${d[2]}-${String(MI.indexOf(d[1])).padStart(2, '0')}a`, label: /deliver/i.test(u.expected) ? `${d[1]} ${d[2]} deliveries` : `${d[1]} ${d[2]}` };
  return { key: '9999', label: u.expected };
};
const groups = {};
UP.items.forEach(u => { const w = whenOf(u); (groups[w.key] = groups[w.key] || { label: w.label, items: [] }).items.push(u); });
const upSub = u => { const c = (u.specs.match(/(up to )?[\d,]+ km claimed/i) || [])[0]; return c ? c[0].toUpperCase() + c.slice(1) : u.status.split(',').pop().trim().replace(/^./, c => c.toUpperCase()); };
const upPrice = u => /not announced/i.test(u.price) ? 'Price not out' : u.price.split(/, | indicated/)[0];
const upCard = u => {
  const page = UPP.find(p => { const rest = p.name.split(' ').slice(1).join(' ').toLowerCase(); return rest && (!u.brandId || p.brandId === u.brandId) && u.model.toLowerCase().startsWith(rest); });
  const name = `${u.brand.replace(/ Electric$| Energy$/, '')} ${u.model}`;
  const inner = `${logo(u.brandId, u.brand)}<span class="lc-cn-m"><b translate="no">${esc(name)}</b><small>${esc(upSub(u))}</small></span><span class="lc-cn-r"><i class="${/^confirmed/i.test(u.confidence) ? 'lc-ok' : 'lc-rep'}">${/^confirmed/i.test(u.confidence) ? 'Confirmed' : 'Reported'}</i><b>${esc(upPrice(u))}</b></span>`;
  return page ? `<a class="lc-cn" href="/upcoming-${page.slug}">${inner}</a>` : `<div class="lc-cn">${inner}</div>`;
};
const coming = !UP.items.length ? '' : `<section class="lc-sec"><div class="container">
  <div class="lc-hd"><h2>Coming next</h2><span class="lc-hd-s">Checked ${fmtDM(UP.checked)}</span></div>
  <ol class="lc-tl">${Object.keys(groups).sort().map((k, i) => `<li class="lc-tl-g${i ? '' : ' lc-tl-now'}"><span class="lc-tl-when">${esc(groups[k].label)}</span><div class="lc-tl-items">${groups[k].items.map(upCard).join('')}</div></li>`).join('')}</ol>
</div></section>`;

/* ── fold 3: launched this year, and the two asks ── */
const featured = F.find(f => !/^launched$/i.test(f.status)) || F[F.length - 1];
const cards = F.filter(f => f !== featured);
const fromPrice = f => (f.headline.match(/from (₹[\d,]+)/i) || [])[1] || '';
const launched = !cards.length ? '' : `<section class="lc-sec"><div class="container">
  <div class="lc-hd"><h2>Launched this year</h2><a class="lc-more" href="#lcLog">All${ARROW}</a></div>
  <div class="lc-cards" data-no-onroad>${cards.map((f, i) => `<a class="lc-card" href="${UTM(f.url) + '&utm_content=' + f.id}" target="_blank" rel="noopener" data-out="brand" data-brand="${f.brandId}">
    <span class="lc-card-t"><small>${esc(f.status)} · ${fmt(f.date)}</small><b translate="no">${esc(f.brand + ' ' + f.model)}</b>${fromPrice(f) ? `<span class="lc-from"><small>From</small> ${fromPrice(f)}</span>` : ''}</span>
    ${pic(f, 'lc-card-img', false)}
  </a>`).join('')}</div>
  <div class="lc-asks">
    <div class="lc-ask"><span><b>Want a launch price?</b><small>Dealers near you share their best on-road price. Free.</small></span><button type="button" class="sw-onroad-btn lc-ask-b">Get best price</button></div>
    <div class="lc-ask lc-ask-w"><span><b>Not sure which one?</b><small>Answer a few quick questions and see what suits your ride.</small></span><a class="lc-ask-b" href="/match" data-cta-location="launches-match">Match me</a></div>
  </div>
</div></section>`;

/* ── fold 4: one featured launch, with its numbers as rings ── */
const num = (re, t) => { const m = (featured.facts || []).join(' · ').match(re); return m ? parseFloat(m[1]) : null; };
const fSpeed = num(/(\d+) km\/h top speed/i), fRange = num(/(\d+) km claimed range/i), fBat = num(/([\d.]+) kWh/i);
const maxOf = k => Math.max(...SCOOTERS_DB.map(s => parseFloat(s[k]) || 0));
const ring = (v, max, unit, label) => v == null ? '' : `<div class="lc-ring" style="--p:${Math.min(100, Math.round(v / Math.max(max, v) * 100))}"><span class="lc-ring-c"><b>${v}</b><small>${unit}</small></span><span class="lc-ring-l">${label}</span></div>`;
const fPrice = ((featured.facts || [])[0] || '').match(/(₹[\d.,]+(?: lakh)?)\s*(.*)$/);
const fUrl = UTM(featured.url) + '&utm_content=' + featured.id;
const feat = !featured ? '' : `<section class="lc-sec lc-feat-sec"><div class="container"><div class="lc-feat">
  ${pic(featured, 'lc-feat-img', false)}
  <div class="lc-feat-b">
    <div class="lc-feat-top">
      <span class="lc-feat-tag">${logo(featured.brandId, featured.brand, 'lc-feat-l')}<span>${/deliver/i.test(featured.status) ? 'Delivering since' : esc(featured.status) + ' ·'} ${fmt(featured.date)}</span></span>
      <h2 class="lc-feat-h"><span translate="no">${esc(featured.brand)}</span> <b translate="no">${esc(featured.model)}</b></h2>
      <p>${esc(featured.summary)}</p>
    </div>
    <div class="lc-rings">${ring(fSpeed, maxOf('speed'), 'km/h', 'Top speed')}${ring(fRange, maxOf('range'), 'km', 'Claimed range')}${ring(fBat, maxOf('battery'), 'kWh', 'Battery')}</div>
    <div class="lc-feat-buy">${fPrice ? `<span><small>${esc(fPrice[2].replace(/ price$/, '').replace(/^./, c => c.toUpperCase()) || 'Price')}</small><b>${fPrice[1]}</b></span>` : ''}<button type="button" class="sw-onroad-btn lc-feat-go" data-brand="${featured.brandId}">Get best price${ARROW}</button></div>
  </div>
</div></div></section>`;

/* ── fold 5: how this list works, launch log, dropped ── */
const logRow = e => `<li class="lc-row">${logo(e.brandId, e.brand)}<span class="lc-row-m"><b translate="no">${e.id ? `<a href="/scooters/${e.id}">${esc(e.brand + ' ' + e.name)}</a>` : esc(e.brand + ' ' + e.name)}</b><small>${fmtDM(e.date)} · New</small></span><span class="lc-row-r">${e.price ? `<b>${inr(e.price)}</b>` : ''}${e.url && /^https?:/.test(e.url) ? `<a href="${UTM(e.url)}" target="_blank" rel="noopener" data-out="brand" data-brand="${e.brandId || ''}">Official page ↗</a>` : ''}</span></li>`;
const goneRow = e => `<li class="lc-row lc-gone">${logo(e.brandId, e.brand)}<span class="lc-row-m"><b translate="no">${e.id ? `<a href="/scooters/${e.id}">${esc(e.brand + ' ' + e.name)}</a>` : esc(e.brand + ' ' + e.name)}</b><small>${fmtDM(e.date)} · Dropped</small></span><span class="lc-row-r"><span>Page kept</span></span></li>`;
const none = `<li class="lc-none">Nothing yet. We check every brand's website once a week, and the first entries will appear after the next check.</li>`;
const how = `<section class="lc-sec" id="lcLog"><div class="container">
  <div class="lc-hd"><h2>How this list works</h2></div>
  <ol class="lc-steps">
    <li><i>1</i><b>We check every brand site</b><small>Once a week, every brand we cover</small></li>
    <li><i>2</i><b>Seen twice in a row</b><small>Then it counts as new</small></li>
    <li><i>3</i><b>Missing twice in a row</b><small>Then it counts as dropped</small></li>
    <li><i>4</i><b>Pages stay up</b><small>Look up a scooter you already own</small></li>
  </ol>
  <p class="lc-note">We check the official website of every brand we cover once a week. When a new model or battery option shows up, it goes here. When one is dropped, it goes here too. A model counts as <strong>new</strong> once it has appeared on the brand's own website in two weekly checks in a row, so one-off test pages do not sneak in. It counts as <strong>discontinued</strong> after it has been missing for two checks in a row. Entries stay here permanently.</p>
  <div class="lc-logs">
    <div class="lc-log"><div class="lc-log-h"><h2>Launch log</h2><span>${launches.length}</span></div><p class="lc-log-p">New models and battery options we have spotted on brand websites, newest first.</p><ul>${launches.map(logRow).join('') || none}</ul></div>
    <div class="lc-log"><div class="lc-log-h"><h2>Dropped</h2><span>All ${gone.length}</span></div><p class="lc-log-p">Pages for discontinued models stay up with a label, so you can still look up a scooter you already own.</p><ul>${gone.map(goneRow).join('') || none}</ul></div>
  </div>
</div></section>`;

/* ── kept from the old page: the full upcoming table and each launch's facts and links ── */
const upTable = !UP.items.length ? '' : `<section class="lc-sec"><div class="container lc-prose">
  <h2>Upcoming electric scooters in 2027</h2>
  <p>Scooters announced for India that are not delivering yet, with the timing the brand or a reputable report gives. Checked ${fmt(UP.checked)}.</p>
  <div class="lc-tbl"><table><thead><tr><th>Scooter</th><th>Expected</th><th>Price</th><th>What we know</th><th>Source</th></tr></thead><tbody>
  ${UP.items.map(u => `<tr><td><strong><span translate="no">${esc(u.brand + ' ' + u.model)}</span></strong><br><small>${esc(u.status)}</small></td><td>${esc(u.expected)}</td><td>${esc(u.price)}</td><td>${esc(u.specs)}</td><td><a href="${esc(u.url)}" target="_blank" rel="noopener" data-out="article">${esc(u.confidence)}</a></td></tr>`).join('\n  ')}
  </tbody></table></div>
  ${UPP.length ? `<p>More on each: ${UPP.map(p => `<a href="/upcoming-${p.slug}">${esc(p.name)}</a>`).join(', ')}.</p>` : ''}
</div></section>`;
const details = `<section class="lc-sec"><div class="container lc-prose">
  <h2>Latest launches</h2>
  <div class="lc-facts">${F.map(f => {
    const inCat = f.modelId && S.some(x => x.id === f.modelId) && /konarc/i.test(f.model) ? `<a class="lc-btn lc-btn-g" href="/scooters/${f.modelId}">Konarc specs and review</a>` : '';
    return `<article class="lc-fact">
    <p class="lc-fact-k"><span translate="no">${esc(f.brand)}</span> · ${esc(f.status)} · ${fmt(f.date)}</p>
    <h3>${esc(f.headline)}</h3>
    <p>${esc(f.summary)}</p>
    <ul>${f.facts.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${f.imageNote ? `<p class="lc-fact-n">${esc(f.imageNote)}</p>` : ''}
    <div class="lc-fact-a"><a class="lc-btn" href="${UTM(f.url) + '&utm_content=' + f.id}" target="_blank" rel="noopener" data-out="brand" data-brand="${f.brandId}">Visit ${host(f.url)} ↗</a><a class="lc-btn lc-btn-g" href="${f.article.url}" target="_blank" rel="noopener" data-out="article">Read the ${esc(f.article.source)} report ↗</a>${inCat}</div>
  </article>`; }).join('')}</div>
  <div class="lc-next">
    <a href="/listings"><small>See all</small><b>Every electric scooter on sale</b></a>
    <a href="/electric-scooter-price"><small>Prices</small><b>Electric scooter price list</b></a>
    <a href="/compare"><small>Compare</small><b>Compare any two scooters</b></a>
    <a href="/best"><small>Best for</small><b>Best scooter for you</b></a>
  </div>
</div></section>`;

const pickJS = `<script>
/* the brand picked above goes with the lead (answers.brand) */
(function(){var box=document.getElementById('swOnroadLead');if(!box)return;var bs=box.querySelectorAll('.lc-pb');
function pick(b){bs.forEach(function(x){var on=x===b;x.classList.toggle('lc-pb-on',on);x.setAttribute('aria-pressed',on)});box.dataset.leadBrand=b.dataset.brand;}
bs.forEach(function(b){b.addEventListener('click',function(){pick(b)})});if(bs[0])pick(bs[0]);})();
</script>`;

writePage({
  file: 'launches.html',
  canon: '/launches',
  title: 'Upcoming Electric Scooters in India 2026 and 2027, New Launches | EScooterwale',
  desc: `Upcoming electric scooters and new EV launches in India. Every new electric scooter and battery variant that appears on a brand's official website, and every model that quietly disappears. Checked weekly across ${new Set(S.map(s => s.brandSlug)).size} brands.`,
  schema: { '@context': 'https://schema.org', '@graph': [ORG,
    crumbs([{ name: 'Home', url: `${BASE}/` }, { name: 'Launches' }]),
    { '@type': 'ItemList', name: 'New electric scooter launches in India', itemListElement: launches.slice(0, 30).map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: `${e.brand} ${e.name}` })) }] },
  body: `${hero}
${coming}
${launched}
${feat}
${how}
${upTable}
${details}
${pickJS}`
});
