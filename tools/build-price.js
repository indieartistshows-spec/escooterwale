/* ============================================================
   tools/build-price.js  ->  electric-scooter-price.html
   Called from build-guide-pages.js (section 4, price page), which
   passes the price data and the blocks it shares with
   /know-before-you-buy. Redesign 2026 (boards Price1 to Price6,
   DPrice): dark page. Folds in design order: every price today
   (search, ex-showroom / on-road / EMI, the most viewed list and a
   model's detail panel), prices by budget, under ₹1 lakh with the
   lead box (form key "price"), what you actually pay, common
   questions. Below them, under their own headings: the short
   answer, the full list of every model, on-road price by city,
   every model by budget, and the guide links of the old sidebar.
   ============================================================ */
const fs = require('fs');
const { writePage, esc, logo, ARROW, CONSENT } = require('./launch-shell.js');

module.exports = function buildPrice(X) {
  const { G, DD, priceGlanceHTML, SCOOTERS_DB, byPrice, fullSpeed, ineligible, priceRows, band, cityOnroadHTML, under1L, under1LFull, best1L, cheap1L, popular, UPDATED, MONTH_YEAR, SIDEBAR_SUBSIDY, schema } = X;
  const { inr, subsidyFor } = G;
  const N = SCOOTERS_DB.length, lo = byPrice[0], hi = byPrice[byPrice.length - 1];
  const sp = v => String(v || '').replace(/\s*[–—-]\s*/g, ' to ');
  const short = s => s.fullName.replace(/\s[\d.]+\s?kWh$/i, '');
  const ex = s => s.nationalPrice || s.price;
  const MS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const UPD = (d => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${MS[m - 1]} ${y}`; })(DD.SW_CONFIG.dataUpdated);

  /* where each model sits among all on sale: fifths of price, real range, top speed and boot */
  const FIFTH = ['Bottom fifth', 'Lower', 'Middle', 'Upper', 'Top fifth'];
  const val = { price: ex, range: s => parseFloat(String(s.realRange).match(/[\d.]+/) || 0), speed: s => parseFloat(s.speed) || 0, boot: s => parseFloat(s.bootSpace) || 0 };
  const rank = (k, s) => { const v = val[k](s), all = SCOOTERS_DB.map(val[k]).filter(Boolean).sort((a, b) => a - b); if (!v) return -1; const below = all.filter(x => x < v).length; return Math.min(4, Math.floor(below / all.length * 5)); };
  const J = SCOOTERS_DB.map(s => { const sub = subsidyFor(s); return {
    id: s.id, n: s.fullName, sn: short(s), b: s.battery, br: s.brandSlug, ex: ex(s), or: s.onRoad, emi: s.emiFrom, sub: sub.eligible ? sub.amount : 0, rr: sp(s.realRange),
    r: [rank('price', s), rank('range', s), rank('speed', s), rank('boot', s)] }; });

  /* ── fold 1: every price, today ── */
  const cities = DD.CITIES_DB.filter(c => popular.some(s => s.cityPrices && s.cityPrices[c.id]));
  const row = (s, i) => `<a class="pr-row${i === 2 ? ' pr-on' : ''}" href="/scooters/${s.id}" data-id="${s.id}" data-ex="${inr(ex(s))}" data-or="${inr(s.onRoad)}" data-emi="${inr(s.emiFrom)}/mo" data-city='${JSON.stringify(Object.fromEntries(cities.filter(c => s.cityPrices && s.cityPrices[c.id]).map(c => [c.id, inr(s.cityPrices[c.id].onRoad)])))}'>
      <i class="pr-n">${String(i + 1).padStart(2, '0')}</i>${logo(s.brandSlug, s.brand, 'pr-logo')}<span class="pr-nm"><b translate="no">${esc(short(s))}</b><small>${esc(s.battery)} · electric scooter</small></span><span class="pr-val"><b class="pr-v">${inr(ex(s))}</b><small>EMI ${inr(s.emiFrom)}/mo</small></span><span class="pr-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></a>`;
  const sel = popular[2] || popular[0];
  const fold1 = `<section class="pr-top"><div class="container">
  <nav class="lc-crumb" aria-label="Breadcrumb"><a href="/">Home</a><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg><span>Price list</span></nav>
  <div class="pr-head">
    <div>
      <h1 class="pr-kick">EV scooter price in India 2026: all <span data-sw="models">${N}</span> electric scooter and scooty prices</h1>
      <p class="pr-title">Every price, <span>today</span></p>
      <p class="pr-meta">${N} scooters · ${inr(lo.price)} to ${inr(hi.price)} · Updated ${UPD}</p>
    </div>
    <label class="pr-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" id="prQ" placeholder="Search a scooter or brand" aria-label="Search a scooter or brand" autocomplete="off"/></label>
  </div>
  <div class="pr-bar">
    <div class="pr-seg" role="group" aria-label="Price shown"><button type="button" class="pr-seg-on" data-k="ex" aria-pressed="true">Ex-showroom</button><button type="button" data-k="or" aria-pressed="false">On-road</button><button type="button" data-k="emi" aria-pressed="false">EMI</button></div>
    <div class="pr-bar-r"><span class="pr-chip" id="prListH">Most viewed this week</span><label class="pr-chip pr-city"><select id="prCity" aria-label="City"><option value="">All India</option>${cities.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></label></div>
  </div>
  <div class="pr-cols">
    <div class="pr-list">
      <div class="pr-rows" id="prRows">${popular.map(row).join('')}</div>
      <a class="pr-full" href="#prFull">Full list, all ${N} models${ARROW}</a>
    </div>
    <aside class="pr-panel" id="prPanel" aria-label="Scooter price details" data-no-onroad></aside>
  </div>
</div></section>
<div class="pr-sheet" id="prSheet" hidden></div>`;

  /* ── fold 2: prices by budget ── */
  const BANDS = [['Under ₹80,000', 0, 80000], ['₹80,000 to ₹1 lakh', 80000, 100000], ['₹1 lakh to ₹1.25 lakh', 100000, 125000], ['₹1.25 lakh to ₹1.5 lakh', 125000, 150000], ['Above ₹1.5 lakh', 150000, 99999999]];
  const bimg = ['/images/banners/launch-ola-s1-pro-sport-m.webp', '/images/banners/launch-ola-s1-pro-sport-m.jpg'].find(f => fs.existsSync('.' + f));
  const fold2 = `<section class="pr-sec"><div class="container"><div class="pr-budget">
  <div class="pr-bimg">${bimg ? `<img src="${bimg}" alt="" width="780" height="1040" loading="lazy" decoding="async"/>` : ''}<h2>Prices by budget</h2></div>
  <div class="pr-blist"><div class="pr-bh"><span>Budget, ex-showroom</span><span>Models</span></div>
  ${BANDS.map(([l, a, b], i) => `<a class="pr-brow" href="/listings?${a ? `min=${a}&amp;` : ''}${b < 99999999 ? `max=${b - 1}` : ''}" rel="nofollow"><i>(0${i + 1})</i><span>${l}</span><b>${byPrice.filter(s => s.price >= a && s.price < b).length}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>`).join('')}
  </div>
</div></div></section>`;

  /* ── fold 3: under ₹1 lakh and the lead box ── */
  const tops = [[`Best under ₹1 lakh`, best1L[0]], ['Cheapest full-speed', cheap1L], ['Runner-up', best1L[1]]].filter(x => x[1]);
  const fold3 = !best1L.length ? '' : `<section class="pr-sec"><div class="container">
  <div class="pr-u1">
    <div class="pr-u1-t"><h2>Under <span>₹1 lakh</span></h2><p>${under1L.length} scooters cost under ₹1 lakh ex-showroom, ${under1LFull.length} of them full-speed (above 25 km/h).</p><a class="pr-u1-all" href="/best/under-1-lakh">All ${under1L.length} under ₹1 lakh${ARROW}</a></div>
    <div class="pr-u1-c">${tops.map(([k, s], i) => `<a class="pr-u1-card${i ? '' : ' pr-u1-best'}" href="/scooters/${s.id}"><small>${k}</small><b translate="no">${esc(s.fullName)}</b><span>${inr(s.price)}</span></a>`).join('')}</div>
  </div>
  <section class="lead-box pr-lead" id="swOnroadLead" data-cta-location="price_lead" data-lead-form="price">
    <div class="cl-box cl-form">
      <span class="pr-free" aria-hidden="true">Free quote</span>
      <div class="pr-lead-b">
        <h2 class="cl-h">Want the on-road price in your city?</h2>
        <form id="clForm" novalidate>
          <div class="pr-lead-f">
            <label class="cl-field"><span>Name</span><input id="clName" name="name" autocomplete="name" maxlength="80" placeholder="Name"/></label>
            <label class="cl-field"><span>Mobile number</span><input id="clMobile" name="mobile" type="tel" inputmode="numeric" autocomplete="tel" maxlength="14" placeholder="Mobile, 10 digits"/></label>
            <label class="cl-field"><span>City</span><select id="clCity" name="city"><option value="">Select city</option></select></label>
            <button class="btn btn-primary" type="submit" id="clSubmit">Get it</button>
          </div>
          <div class="cl-hp" aria-hidden="true"><label for="clWeb">Website</label><input id="clWeb" name="website" tabindex="-1" autocomplete="off"/></div>
          <p class="cl-consent" id="clConsentRow"><span id="clConsentText">${CONSENT}</span></p>
          <p class="cl-err" id="clErrName" hidden>Please enter your name.</p>
          <p class="cl-err" id="clErrMobile" hidden>Please enter a valid 10-digit mobile number.</p>
          <p class="cl-err" id="clErrSave" hidden>Could not save right now. Please try again.</p>
        </form>
        <div class="cl-done" id="clDone" hidden>Thanks, we have your details. We will be in touch with the best on-road price in your city.</div>
      </div>
    </div>
  </section>
</div></section>`;

  /* ── fold 4: what you actually pay, and common questions ── */
  const pays = [['Ex-showroom', 'the listed price', ''], ['Insurance and handling', 'varies by dealer', '+'], ['Road tax', 'zero in many states', '+'], ['PM E-DRIVE subsidy', 'up to ₹5,000, usually in the price', '−'], ['On-road', 'roughly 8 to 10% more', '=']];
  const QA = [
    ['Which is the cheapest electric scooter in India?', `<p>The <a href="/scooters/${lo.id}">${lo.brand} ${lo.name}</a> at ${inr(lo.price)} ex-showroom, with a ${lo.battery} pack and around ${lo.realRange} of real range. Bear in mind that the cheapest models are often low-speed, which changes what you can legally do with them.</p>`],
    ['Ex-showroom and on-road: what is the difference?', `<p>Ex-showroom includes GST but excludes registration, insurance and local levies. On-road adds those. For EVs the gap is smaller than for petrol because registration fees are waived nationwide and many states waive road tax too.</p>`],
    ['Are electric scooter prices coming down?', `<p>Not obviously. The central subsidy halved in April 2025, which raised effective prices by up to ₹5,000, and several state subsidies have expired. Falling cell costs have mostly gone into bigger batteries rather than lower prices.</p>`],
    ['What is the price of an electric scooter in India?', `<p>From ${inr(lo.price)} to ${inr(hi.price)} ex-showroom across the ${N} models we track. The mainstream band is ₹90,000 to ₹1.5 lakh, where most buyers end up.</p>`],
    ['What is the price of an EV scooty or electric two wheeler?', `<p>The same as an electric scooter: ${inr(lo.price)} to ${inr(hi.price)} ex-showroom. ${SCOOTERS_DB.filter(s => s.price < 100000).length} models cost under ₹1 lakh (<a href="/best/under-1-lakh">best electric scooters under ₹1 lakh</a>) and ${SCOOTERS_DB.filter(s => s.price < 150000).length} under ₹1.5 lakh (<a href="/best/under-1-5l">under ₹1.5 lakh</a>).</p>`],
    ['How much does a charging (battery) scooty cost?', `<p>A battery or charging scooty is just another name for an electric scooter. The price depends mostly on battery size: around ${inr(Math.min(...SCOOTERS_DB.filter(s => parseFloat(s.battery) <= 2).map(s => s.price)))} upward with a pack of 2 kWh or less and ${inr(Math.min(...SCOOTERS_DB.filter(s => parseFloat(s.battery) >= 3.5).map(s => s.price)))} upward for 3.5 kWh or more. A bigger battery buys more real range, not more speed.</p>`]
  ];
  const fold4 = `<section class="pr-sec"><div class="container">
  <div class="pr-hd"><h2>What you actually pay</h2><a href="/guide-on-road-price">Guide ↗</a></div>
  <div class="pr-pay">${pays.map(([a, b, op], i) => `<div class="pr-pay-i${i === pays.length - 1 ? ' pr-pay-sum' : ''}"><i>${op}</i><span>${a}</span><b>${b}</b></div>`).join('')}</div>
  <div class="pr-faq-w">
    <h2>Common questions</h2>
    <div class="pr-faq">${QA.map(([q, a]) => `<details><summary><h3>${q}</h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>${a}</details>`).join('')}</div>
  </div>
</div></section>`;

  /* ── kept from the old page, under their own headings ── */
  const kept = `<section class="pr-sec"><div class="container pr-prose">
  <div class="pr-glance">${priceGlanceHTML()}</div>
  <dl class="pr-range"><div><dt>Cheapest</dt><dd>${inr(lo.price)}</dd></div><div><dt>Most expensive</dt><dd>${inr(hi.price)}</dd></div><div><dt>Models tracked</dt><dd>${N}</dd></div></dl>

  <h2>The short answer</h2>
  <p>The price of every electric scooter (EV scooty) on sale in India: ex-showroom, estimated on-road, EMI, real range and the central subsidy. Prices run from ${inr(lo.price)} to ${inr(hi.price)}.</p>
  <p>EV scooter prices in India run from <strong>${inr(lo.price)}</strong> (${lo.fullName}) to <strong>${inr(hi.price)}</strong> (${hi.fullName}) ex-showroom. The lowest price full-speed electric scooter is the ${fullSpeed[0].fullName} at ${inr(fullSpeed[0].price)}. The mainstream band is ₹90,000 to ₹1.5 lakh. On-road adds roughly 8 to 10%, less than for petrol scooters because registration fees are waived nationwide and many states also waive road tax. Most eligible scooters get <strong>₹5,000 off</strong> via PM E-DRIVE.</p>

  <h2 id="prFull">Full price list, cheapest first</h2>
  <p>All ${N} models we track, with ex-showroom price, the estimated on-road price in the cheapest of our cities (pick a city on any model page for yours), the starting EMI, battery size, real range (worked out from the claimed range) and the central subsidy each attracts.</p>
  <div class="pr-tbl"><table>
    <thead><tr><th>Model</th><th>Ex-showroom</th><th>On-road from (est.)</th><th>EMI from</th><th>Battery</th><th>Real range</th><th>Subsidy</th></tr></thead>
    <tbody>
${priceRows}
    </tbody>
  </table></div>
  <p class="pr-foot">On-road prices are estimates and vary by state depending on road tax and insurance. Real range is worked out from the claimed range and is lower than the manufacturer IDC claim. See the <a href="/guide-real-range">real range guide</a> for how it is worked out.</p>

  <div class="pr-city">${cityOnroadHTML()}</div>

  <h2>Every model by budget</h2>
${band('Under ₹80,000', 0, 80000)}
${band('₹80,000 to ₹1 lakh', 80000, 100000)}
${band('₹1 lakh to ₹1.25 lakh', 100000, 125000)}
${band('₹1.25 lakh to ₹1.5 lakh', 125000, 150000)}
${band('Above ₹1.5 lakh', 150000, 99999999)}

  <h2>The price you pay is not the price advertised</h2>
  <p>Three things move the number between the advertisement and your invoice. <strong>The central subsidy</strong> takes ₹5,000 off most eligible scooters at the point of sale. <strong>State subsidies</strong> can take up to ₹30,000 more off in Delhi, ₹10,000 in Maharashtra, Madhya Pradesh and Bihar, and nothing at all in most other states. <strong>Road tax</strong> is waived in most states, which is why the on-road gap is smaller than for petrol. Our <a href="/guide-subsidy">subsidy guide</a> has the state-by-state position.</p>

  <h2>More guides and budgets</h2>
  <div class="pr-guides">
    <div><h3>Filter by budget</h3><a href="/best/under-1-lakh">Under ₹1 lakh</a><a href="/best/under-1-5l">Under ₹1.5 lakh</a><a href="/best/best-range">Best range</a><a href="/best/daily-commute">Best for commuting</a></div>
    ${SIDEBAR_SUBSIDY.replace(/<div class="sidebar-card"[^>]*>/g, '<div>').replace(/<h4[^>]*>/g, '<h3>').replace(/<\/h4>/g, '</h3>').replace(/ class="toc-link"/g, '').replace(/<a href="\/compare"><button[^>]*>([^<]*)<\/button><\/a>/, '<a href="/compare">$1</a>').replace(/<p [^>]*>([^<]*)<\/p>/, '<p>$1</p>')}
  </div>
  <div class="lc-next">
    <a href="/listings"><small>Browse</small><b>All ${N} scooters with filters</b></a>
    <a href="/emi"><small>Next</small><b>Work out your monthly EMI</b></a>
  </div>
</div></section>`;

  const js = `<script>
/* price page (redesign 2026): search, ex-showroom / on-road / EMI, city, and a model's detail panel */
(function(){
var J=${JSON.stringify(J)},TOTAL=${N},F=${JSON.stringify(FIFTH)};
var inr=function(n){return '\\u20b9'+Number(n).toLocaleString('en-IN')};
var esc=function(v){return String(v).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var rows=document.getElementById('prRows'),init=rows.innerHTML,k='ex',tab='ex',cur='${sel.id}';
var byId={};J.forEach(function(s){byId[s.id]=s});
function city(){return document.getElementById('prCity').value}
function show(){rows.querySelectorAll('.pr-row').forEach(function(r){var v=r.dataset[k];if(k==='or'&&city()){try{var c=JSON.parse(r.dataset.city||'{}')[city()];if(c)v=c}catch(e){}}r.querySelector('.pr-v').textContent=v||''})}
document.querySelectorAll('.pr-seg button').forEach(function(b){b.addEventListener('click',function(){k=b.dataset.k;document.querySelectorAll('.pr-seg button').forEach(function(x){var on=x===b;x.classList.toggle('pr-seg-on',on);x.setAttribute('aria-pressed',on)});show()})});
document.getElementById('prCity').addEventListener('change',function(e){if(e.target.value&&typeof swSetCity==='function')try{swSetCity(e.target.value,'price_list',true)}catch(x){}if(e.target.value&&k==='ex'){var b=document.querySelector('.pr-seg [data-k="or"]');b&&b.click()}else show()});
document.getElementById('prQ').addEventListener('input',function(e){var q=e.target.value.trim().toLowerCase();var h=document.getElementById('prListH');
 if(!q){rows.innerHTML=init;h.textContent=h.dataset.t||h.textContent;mark();show();return}
 h.dataset.t=h.dataset.t||h.textContent;var m=J.filter(function(s){return (s.n+' '+s.br.replace(/-/g,' ')).toLowerCase().indexOf(q)>=0}).sort(function(a,b){return a.ex-b.ex});
 h.textContent=m.length+' found';
 rows.innerHTML=m.length?m.map(function(s,i){return '<a class="pr-row" href="/scooters/'+s.id+'" data-id="'+s.id+'" data-ex="'+inr(s.ex)+'" data-or="'+inr(s.or)+'" data-emi="'+inr(s.emi)+'/mo"><i class="pr-n">'+String(i+1).padStart(2,'0')+'</i><span class="pr-logo"><img src="/images/logos/'+s.br+'-48.webp" alt="" width="34" height="34" loading="lazy" onerror="this.remove()"/></span><span class="pr-nm"><b translate="no">'+esc(s.sn)+'</b><small>'+esc(s.b)+' \\u00b7 electric scooter</small></span><span class="pr-val"><b class="pr-v"></b><small>EMI '+inr(s.emi)+'/mo</small></span><span class="pr-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></a>'}).join(''):'<p class="pr-none">No scooter found. Try a brand name.</p>';
 mark();show()});
function bars(n){var o='';for(var i=0;i<5;i++)o+='<i'+(i<=n?' class="on"':'')+'></i>';return o}
function panel(id){var s=byId[id];if(!s)return '';var T={ex:[inr(s.ex),'Ex-showroom \\u00b7 on-road from '+inr(s.or)+' \\u00b7 EMI '+inr(s.emi)+'/mo'],or:[inr(s.or),'On-road from, in the cheapest of our cities'],emi:[inr(s.emi)+'/mo','EMI from \\u00b7 <a href="/emi">EMI calculator</a>'],sub:[s.sub?inr(s.sub):'None',s.sub?'PM E-DRIVE subsidy, usually in the price':'Above the PM E-DRIVE price cap']}[tab];
 var L=['Price','Real range','Top speed','Boot space'];
 return '<div class="pr-p-hd"><button type="button" class="pr-p-x" aria-label="Close" onclick="prClose()"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><span class="pr-logo pr-p-logo"><img src="/images/logos/'+s.br+'-48.webp" alt="" width="34" height="34" onerror="this.remove()"/></span><b translate="no">'+esc(s.sn)+' \\u00b7 '+esc(s.b)+'</b></div>'
 +'<div class="pr-p-tabs" role="group" aria-label="Show">'+[['ex','Price'],['or','On-road'],['emi','EMI'],['sub','Subsidy']].map(function(t){return '<button type="button" data-t="'+t[0]+'" aria-pressed="'+(t[0]===tab)+'"'+(t[0]===tab?' class="on"':'')+'>'+t[1]+'</button>'}).join('')+'</div>'
 +'<p class="pr-p-big">'+T[0]+'</p><p class="pr-p-meta">'+T[1]+'</p>'
 +'<div class="pr-p-where"><span>Where it sits among the '+TOTAL+' on sale</span>'+L.map(function(l,i){return s.r[i]<0?'':'<div class="pr-p-bar"><span>'+l+'</span><b>'+F[s.r[i]]+'</b><span class="pr-p-b">'+bars(s.r[i])+'</span></div>'}).join('')+'</div>'
 +'<div class="pr-p-act"><button type="button" class="sw-onroad-btn pr-p-go" data-brand="'+s.br+'" data-model="'+s.id+'">Get best price</button><button type="button" class="pr-p-ic pr-p-cmp" aria-label="Add to compare" onclick="addToCompare(\\''+s.id+'\\');this.classList.toggle(\\'on\\',compareList.indexOf(\\''+s.id+'\\')>=0)"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button><a class="pr-p-ic" href="/scooters/'+s.id+'" aria-label="Open scooter page"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></a></div>';
}
var wide=matchMedia('(min-width:901px)');
function render(){var html=panel(cur);var p=document.getElementById('prPanel'),sh=document.getElementById('prSheet');
 if(wide.matches){p.innerHTML=html}else if(!sh.hidden){sh.innerHTML='<div class="pr-panel pr-panel-m">'+html+'</div>'}}
function mark(){rows.querySelectorAll('.pr-row').forEach(function(r){r.classList.toggle('pr-on',r.dataset.id===cur)})}
window.prClose=function(){var sh=document.getElementById('prSheet');sh.hidden=true;document.body.classList.remove('sw-pop-open')};
rows.addEventListener('click',function(e){var r=e.target.closest('.pr-row');if(!r||e.metaKey||e.ctrlKey)return;e.preventDefault();cur=r.dataset.id;mark();
 if(!wide.matches){var sh=document.getElementById('prSheet');sh.hidden=false;document.body.classList.add('sw-pop-open')}render()});
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('.pr-p-tabs button');if(t){tab=t.dataset.t;render()}
 var g=e.target.closest&&e.target.closest('.pr-p-go');var box=document.getElementById('swOnroadLead');if(g&&box){box.dataset.leadModel=g.dataset.model;if(!wide.matches)prClose()}},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')prClose()});
wide.addEventListener&&wide.addEventListener('change',render);
render();
})();
</script>`;

  writePage({
    file: 'electric-scooter-price.html',
    canon: '/electric-scooter-price',
    // search terms (Search Console, Oct and Dec 2026): ev scooter price, electric scooty price, electric scooter price
    // in india, electric two wheeler price, cheapest / lowest price: the month, the count and the starting price in the title
    title: `Electric Scooter Price List ${MONTH_YEAR}: All ${N} Models from ${inr(lo.price)} | EScooterwale`,
    desc: `Electric scooter (EV scooty) price list for India: all ${N} models from ${inr(lo.price)} to ${inr(hi.price)} ex-showroom, with on-road price for your city, EMI, real range and subsidy. Updated every week.`,
    schema, nav: 'price', bodyClass: 'rd-launch rd-price',
    // no dashes in the copy (GK, Dec 2026): ranges read "42 to 50 km", an empty cell reads None
    body: `${fold1}\n${fold2}\n${fold3}\n${fold4}\n${kept}`.replace(/(\d)\s*[–—]\s*(\d)/g, '$1 to $2').replace(/>\s*—\s*</g, '>None<').replace(/\s+—\s+/g, ', ') + '\n' + js
  });
};
