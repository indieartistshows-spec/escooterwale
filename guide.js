/* ============================================================
   guide.js  |  guide pages (body.rd-guide), redesign 2026
   - "On this page": the open section is marked, with a progress line
     (left column on desktop; a bar under the top bar on phones, board Guide3)
   - buyer guides grid: topic chips filter the cards (board Guide7)
   - "Check my subsidy" sheet (boards Guide1b, DGuideCheck): any element with
     data-rd-check opens it; every figure comes from data.js (SCOOTERS_DB, SUBSIDY)
   - state-wise chips on the subsidy guide (data-rd-tabs)
   ============================================================ */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ev = function (n, p) { try { window.gtag && gtag('event', n, p || {}); } catch (e) {} };
  var page = location.pathname.replace(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/, '') || '/';

  /* ---- contents: active section and progress ---- */
  var toc = $('#rdToc'), links = toc ? $$('a[data-toc]', toc) : [];
  var heads = links.map(function (a) { return document.getElementById(a.dataset.toc); }).filter(Boolean);
  var bar = null;
  if (toc && heads.length) {
    bar = document.createElement('div');
    bar.className = 'rd-g-bar'; bar.hidden = true;
    bar.innerHTML = '<span class="rd-g-bar-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 6h16M4 12h10M4 18h13"/></svg></span><span class="rd-g-bar-t"></span><button type="button" class="rd-g-bar-b">On this page</button><i class="rd-g-bar-p"></i>';
    document.body.appendChild(bar);
    bar.querySelector('button').addEventListener('click', function () {
      toc.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  var body = $('.rd-g-body');
  function onScroll() {
    if (!heads.length) return;
    var y = window.scrollY + 140, cur = -1;
    heads.forEach(function (h, i) { if (h.getBoundingClientRect().top + window.scrollY <= y) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('rd-on', i === cur); });
    var top = body.getBoundingClientRect().top + window.scrollY, h = body.offsetHeight;
    var p = Math.max(0, Math.min(1, (window.scrollY + window.innerHeight * 0.4 - top) / h));
    toc.style.setProperty('--p', (p * 100).toFixed(1) + '%');
    if (bar) {
      var tb = toc.getBoundingClientRect().bottom, past = tb < 0 && body.getBoundingClientRect().bottom > 200;
      bar.hidden = !past || window.innerWidth > 900;
      if (cur >= 0) bar.querySelector('.rd-g-bar-t').textContent = links[cur].querySelector('span').textContent + ' · ' + links[cur].querySelector('em').textContent;
      bar.style.setProperty('--p', (p * 100).toFixed(1) + '%');
    }
  }
  if (heads.length) { window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll); onScroll(); }

  /* ---- buyer guides grid: topic chips ---- */
  $$('#rdGuideHub [data-hub]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.dataset.hub;
      $$('#rdGuideHub [data-hub]').forEach(function (x) { x.classList.toggle('rd-chip-on', x === b); });
      $$('#rdGuideHub [data-cat]').forEach(function (c) { c.hidden = !(k === 'all' || c.dataset.cat === k); });
    });
  });

  /* ---- chips that switch between panels (state-wise subsidy) ---- */
  $$('[data-rd-tabs]').forEach(function (g) {
    var bs = $$('[data-tab]', g);
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        bs.forEach(function (x) { x.classList.toggle('rd-chip-on', x === b); x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
        $$('[data-panel]', g.parentNode).forEach(function (p) { p.hidden = p.dataset.panel !== b.dataset.tab; });
      });
    });
  });

  /* ---- check my subsidy ---- */
  var openers = $$('[data-rd-check]');
  if (!openers.length || typeof SCOOTERS_DB === 'undefined' || typeof SUBSIDY === 'undefined') return;
  var inr = function (n) { return '\u20b9' + Number(n).toLocaleString('en-IN'); };
  var states = Object.keys(SUBSIDY.states).map(function (k) { return [k, SUBSIDY.states[k]]; }).sort(function (a, b) { return a[1].name.localeCompare(b[1].name); });
  var list = SCOOTERS_DB.slice().sort(function (a, b) { return a.fullName.localeCompare(b.fullName); });
  var sh = document.createElement('div');
  sh.className = 'rd-chk'; sh.id = 'rdCheck'; sh.hidden = true;
  sh.innerHTML = '<div class="rd-chk-in" role="dialog" aria-modal="true" aria-labelledby="rdChkT">'
    + '<div class="rd-chk-hd"><h2 id="rdChkT">Check my subsidy</h2><button type="button" class="rd-x" aria-label="Close">\u00d7</button></div>'
    + '<div class="rd-chk-sel"><label><span>Scooter</span><select id="rdChkS">' + list.map(function (s) { return '<option value="' + s.id + '">' + s.fullName + '</option>'; }).join('') + '</select></label>'
    + '<label><span>State</span><select id="rdChkSt">' + states.map(function (x) { return '<option value="' + x[0] + '">' + x[1].name + '</option>'; }).join('') + '</select></label></div>'
    + '<div class="rd-chk-out" id="rdChkOut" aria-live="polite"></div>'
    + '<button type="button" class="rd-btn-green rd-chk-go" id="rdChkGo"></button></div>';
  document.body.appendChild(sh);
  var selS = $('#rdChkS', sh), selSt = $('#rdChkSt', sh);
  try {
    var c = typeof swGetCity === 'function' ? swGetCity() : null, st = c && SUBSIDY.cityState[c];
    if (st && SUBSIDY.states[st]) selSt.value = st;
    var first = list.find(function (s) { return s.subsidy && s.subsidy.eligible; }); if (first) selS.value = first.id;
  } catch (e) {}
  function draw() {
    var s = SCOOTERS_DB.find(function (x) { return x.id === selS.value; }), st = SUBSIDY.states[selSt.value], C = SUBSIDY.central;
    if (!s || !st) return;
    var cen = s.subsidy && s.subsidy.eligible ? s.subsidy.amount : 0;
    var cash = st.cash || {}, amt = cash.amount || 0;
    var cenSub = cen ? inr(C.ratePerKwh) + ' per kWh, capped at ' + inr(C.cap) : 'Not eligible: ex-factory price above ' + inr(C.exFactoryCeiling);
    var stVal = amt ? 'Up to ' + inr(amt) : (cash.amount === null ? 'Not confirmed' : inr(0));
    var scrap = cash.maxWithScrap && cash.maxWithScrap > amt ? cash.maxWithScrap - amt : 0;
    $('#rdChkOut', sh).innerHTML =
      '<div class="rd-chk-row"><span>PM E-DRIVE (central)<small>' + cenSub + '</small></span><b>' + inr(cen) + '</b></div>'
      + '<div class="rd-chk-row"><span>' + st.name + ' state subsidy<small>' + (cash.text || '') + '</small></span><b>' + stVal + '</b></div>'
      + '<div class="rd-chk-tot"><span>You could get</span><b>' + (amt ? 'Up to ' : '') + inr(cen + amt) + '</b>'
      + (scrap ? '<small>+ ' + inr(scrap) + ' more if you scrap an old two-wheeler</small>' : '') + '</div>'
      + '<p class="rd-chk-note">Central subsidy is taken off at the dealer.' + (cash.paidHow ? ' ' + st.name + ': ' + cash.paidHow + '.' : '') + '</p>';
    $('#rdChkGo', sh).textContent = 'Get the on-road price in ' + st.name;
  }
  selS.addEventListener('change', draw); selSt.addEventListener('change', draw);
  function close() { sh.hidden = true; document.body.classList.remove('sw-pop-open'); }
  sh.addEventListener('click', function (e) { if (e.target === sh) close(); });
  $('.rd-x', sh).addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sh.hidden) close(); });
  $('#rdChkGo', sh).addEventListener('click', function () {
    var s = SCOOTERS_DB.find(function (x) { return x.id === selS.value; });
    close();
    if (typeof swOpenLead === 'function') swOpenLead(s ? s.brandSlug : '', s ? s.id : '');
  });
  openers.forEach(function (o) {
    o.addEventListener('click', function (e) {
      e.preventDefault(); draw(); sh.hidden = false; document.body.classList.add('sw-pop-open');
      ev('icon_click', { icon_name: 'subsidy-check', page_path: page });
      setTimeout(function () { try { selS.focus(); } catch (x) {} }, 30);
    });
  });
})();
