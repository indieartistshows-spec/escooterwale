/* scooter-detail.js | the model page script (moved out of scooter-detail.html, Nov 2026, so pages
   carry less code per page and browsers cache it). Runs after data.js, seo.js, components.js. */
document.getElementById('navMount').innerHTML = navHTML('listings');
document.getElementById('footerMount').innerHTML = footerHTML();
document.getElementById('compareTrayMount').innerHTML = compareTrayHTML();

const DETAIL_EXTRAS = {
  'ola-electric-s1-pro-4-kwh':{
    score:8.6,
    verdict:'The Ola S1 Pro Gen 2 is one of the most feature-complete EV scooters on sale. Best-in-class 181 km range, 7-inch touchscreen, 36L boot — it wins on paper. Real-world range of 140–150 km is still class-leading. Service network in metros has improved; Tier-2 cities remain a concern.',
    faqs:[
      {q:'What is the real-world range of Ola S1 Pro Gen 2?',a:'In real-world city riding in India, expect 130–150 km in Normal mode with a single rider. Eco mode can deliver 155–165 km on flat roads. The IDC-claimed 181 km is achievable in Eco mode with minimal load.'},
      {q:'Does the Ola S1 Pro get the PM E-DRIVE subsidy?',a:'Yes. The S1 Pro is under the ₹1.5 lakh ex-factory cap, so the dealer takes ₹5,000 off the invoice under PM E-DRIVE. A few states add more on top. Our subsidy guide lists what each state actually pays today.'},
      {q:'Ola S1 Pro vs Ather 450X — which should I buy?',a:'Buy the S1 Pro for better range (181 km), larger boot (36L), and more tech features. Buy the Ather 450X for a more refined ride, faster charging (3.3 hrs), and Ather\'s superior service network outside metros.'},
      {q:'What is MoveOS 4 and does it matter?',a:'MoveOS 4 is Ola\'s in-house operating system for the scooter. It powers navigation, music, ride stats, remote diagnostics, and OTA updates. It has matured significantly since launch and receives regular feature updates.'}
    ],
    review:`<p>The Ola S1 Pro Gen 2 is the scooter that truly forced the Indian EV industry to grow up. When it launched, it brought touchscreens, connected features, and class-leading range to a segment that previously made do with basic instrument clusters. Two years and a dozen OTA updates later, it remains the benchmark.</p>
    <p>In city riding with two riders in Normal mode, expect around 140 km per charge. Switch to Eco, and 155–165 km is comfortably achievable with a single rider. These numbers trail the 181 km IDC claim — as every EV scooter does — but they still beat the competition by a meaningful margin.</p>
    <p>The 7-inch touchscreen running MoveOS 4 is genuinely impressive. Google Maps integration works flawlessly, voice commands respond reliably, and the gesture-unlock feature is one of those small details that makes daily use delightful. The 36-litre boot — industry's largest — means you're never scrambling to fit a full-face helmet.</p>
    <p>Performance in Hyper mode is exhilarating: the 0–40 km/h sprint in 2.9 seconds makes urban traffic feel effortless. The ride comfort is acceptable at city speeds but shows its limits on highway undulations where the mono-shock struggles. This is a city scooter at heart.</p>
    <p>The elephant in the room remains service. In Bangalore, Delhi, and Mumbai, Ola's experience centres have improved dramatically. But in Nagpur, Coimbatore, or Lucknow, horror stories of long waits and unavailable parts persist. If you live beyond a Tier-1 city, this should weigh heavily in your decision.</p>`
  },
  'ather-energy-450x-3point7-kwh':{score:8.8,verdict:'The Ather 450X Gen 3 is one of the most refined EV scooters on sale. Not the longest range, not the most tech-packed — but the best balance of ride quality, hardware premium, and service reliability. Ather\'s charging network and dedicated service centres are unmatched.',faqs:[{q:'What is Ather 450X real-world range?',a:'In city conditions, 110–130 km is realistic. In Eco mode with a single rider on flat roads, 140 km is achievable. The 150 km IDC claim requires controlled conditions.'},{q:'How fast does the Ather 450X charge?',a:'With the bundled portable charger, full charge takes 5.45 hours. With Ather\'s fast charger (₹8,999 separately), 80% charge is reached in 3.3 hours. Ather Grid public chargers can be faster.'}],review:`<p>Ather Energy's 450X Gen 3 is what happens when engineers build a product for themselves. Founded by IIT Madras graduates, Ather has always prioritised engineering over marketing — and it shows.</p><p>The 450X feels different the moment you ride it. The suspension tune is more sophisticated, the steering is more precise, and the overall build quality is tighter than anything else in this price range. The tyres are wider and grippier. The braking is more confidence-inspiring. These are hard to quantify in spec sheets but immediately noticeable in daily riding.</p><p>Ather's 130+ experience centres in 100+ cities, combined with its Ather Grid charging network of 1500+ points, give it a real-world advantage that other brands haven't been able to match.</p>`},
  'bgauss-d15i-3point0-kwh':{score:7.0,verdict:"The BGauss D15i is a hidden gem — a Mumbai-built scooter with better build quality than its price suggests. The 4 kWh battery and 165 km claimed range are competitive. Extremely limited service keeps it off most buyers' shortlists, but if you live in its service cities, it's worth a test ride.",faqs:[{q:'Is BGauss a reliable EV brand?',a:'BGauss is backed by RR Global, a Jain family business with diversified industrial operations. Build quality is genuinely above-average for the price. The limitation is their small service footprint — primarily Mumbai, Pune, and a few western India cities.'}],review:`<p>BGauss D15i doesn't get the coverage it deserves. Built in Mumbai with components selected for quality over cost, it delivers a refined riding experience that surprises buyers who try it without preconceptions.</p><p>The 4 kWh battery is large for the price segment, and the real-world 115–130 km range is genuinely useful. At 105 kg kerb weight, it's lighter than most competitors in the same price band. The limited service network is the only legitimate reason not to consider it.</p>`},
  'bounce-infinity-infinity-e1-2point0-kwh':{score:6.2,verdict:"The Bounce E1's 60-second battery swap is its killer feature. If you live near a Bounce swap station, the elimination of charging time is genuinely revolutionary. If you don't — it's just a budget, short-range scooter at ₹69k.",faqs:[{q:'How does Bounce Infinity battery swap work?',a:'The E1 has a removable battery pack that slots into a standardised swap station. At a Bounce swap station, you take out your depleted battery and slot in a full one in under 60 seconds — exactly like swapping a gas cylinder. The swap is free with the subscription model.'}],review:`<p>Bounce Infinity's E1 is either genius or irrelevant depending entirely on where you live. The battery swap model completely eliminates range anxiety and charging time within their swap network — currently active in Bengaluru, Delhi, Hyderabad, and a few other cities.</p><p>For delivery riders, fleet operators, or heavy-use city commuters near Bounce swap stations, the E1 makes more economic sense than any other budget EV. For everyone else, the 85 km claimed range (60–75 km real) and basic features make it a limited proposition.</p>`},
  'pure-ev-epluto-7g-2point0-kwh':{score:6.5,verdict:"The Pure EV ePluto 7G is an IIT Hyderabad-incubated EV with a swappable battery. The concept is solid; the execution is niche. Without a nearby Pure EV swap station, it's just a 65 km/h budget scooter. Worth considering only if swap infrastructure is accessible to you.",faqs:[{q:'Where can I swap Pure EV batteries?',a:'Pure EV swap stations are currently operational in Hyderabad, Chennai, Bengaluru, and select cities in Telangana and Tamil Nadu. The network is expanding but remains limited compared to home-charging EV options.'}],review:`<p>Pure EV represents IIT Hyderabad's entrepreneurial ecosystem at its best — a technically solid startup solving a real problem with swappable batteries. The ePluto 7G demonstrates that swap technology works at scale when supported by the right infrastructure.</p><p>At 90 kg kerb weight, it is one of the lightest electric scooters in India — a genuine usability advantage for riders who need to manoeuvre or park in tight spaces. The 2.5 kWh swappable battery is elegant in concept.</p>`}

};

/* Long-form reviews written per model family. They read current numbers from data.js,
   so price, range and boot changes flow in automatically. */
const FAMILY_REVIEWS = {
  'tvs-motor-iqube-st': s => ({
    verdict:`The TVS ${s.name} is the rational pick for buyers outside the big metros. TVS has thousands of service points across India, which counts for more than a touchscreen once you leave the city limits. Performance and features trail the segment leaders, but reliability and trust are top tier.`,
    faqs:[{q:`What is the real-world range of the TVS ${s.name}?`,a:`In city riding, expect ${s.realRange} per charge. The ${s.range} claimed figure needs Eco mode and a single rider.`}],
    review:`<p>The TVS iQube ST makes its case quietly. It does not have the flashiest tech or the longest range on paper, but it does something Ola and Ather still cannot: it is sold and serviced almost everywhere in India.</p><p>Whether you live in Latur or Ludhiana, there is likely a trained TVS technician nearby. For a lot of buyers that is worth more than any feature on the spec sheet. The ${s.battery} pack gives ${s.realRange} of real range, the ${s.bootSpace} boot takes a full-face helmet, and the ride is calm and predictable rather than sporty.</p>`}),
  'bajaj-chetak': s => ({
    verdict:`The Bajaj ${s.name} is for buyers who want a design icon with a metal body. Range and tech trail some rivals, but Bajaj's dealer reach and the build quality make it a confident long-term buy.`,
    faqs:[{q:`What is the real-world range of the Bajaj ${s.name}?`,a:`Expect ${s.realRange} in normal riding. The ${s.range} claimed figure is an Eco mode number.`}],
    review:`<p>The Chetak is a love letter to Indian scooter history. Its retro design turns heads in a way no other electric scooter does, and the build backs it up: metal body panels, tight fit and finish and a settled, refined ride.</p><p>The ${s.battery} version gives ${s.realRange} of real range and a ${s.bootSpace} boot, with a top speed of ${s.speed}. It suits city riders who want something stylish and well made from a brand with dealers in almost every district.</p>`}),
  'hero-vida': s => ({
    verdict:`The Hero Vida ${s.name} gives strong range for the money and comes with Hero's huge service network behind it. A sensible, no-fuss commuter.`,
    faqs:[{q:`What is the real-world range of the Vida ${s.name}?`,a:`Expect ${s.realRange} in mixed riding. The ${s.range} claimed figure is reachable only in Eco mode on easy roads.`}],
    review:`<p>Hero's electric push through Vida makes a strong value case. The ${s.name} delivers ${s.realRange} of real range from a ${s.battery} pack at ${s.priceDisplay} ex-showroom, which is competitive with scooters that cost noticeably more.</p><p>It is a straightforward commuter that puts range and practicality first. The removable battery helps if you live in a flat without a parking socket, and Hero's service footprint is a genuine advantage once you move beyond the metros.</p>`}),
  'ather-rizta': s => ({
    verdict:`The Ather ${s.name} takes what Ather is known for, solid build, reliable service and good software, and puts it in a practical family body with a ${s.bootSpace} boot and a wide seat. It is the scooter for the Activa upgrader who will not compromise on quality.`,
    faqs:[{q:`What is the real-world range of the Ather ${s.name}?`,a:`In city riding, expect ${s.realRange}. The ${s.range} claimed figure needs Eco mode and a single rider. With regular loads and a pillion, plan for the lower end.`},{q:'How does the Ather Rizta compare to the Ather 450X?',a:'The Rizta is more practical, with a bigger boot and a wider seat, but less sporty, with no Warp mode and a lower top speed. If family commuting is the main job, the Rizta is the better buy at a lower price.'}],
    review:`<p>The Rizta solves a problem Ather used to ignore: the family buyer who needs a practical daily scooter, not a performance machine. The 450 series catered to enthusiasts. The Rizta speaks to the Activa upgrader, and does it very well.</p><p>The ${s.bootSpace} boot is the highlight. It takes a full-face helmet plus groceries or a laptop bag. The wide, flat seat carries two adults comfortably and the suspension is tuned for comfort over cornering. None of this is exciting on a spec sheet, but it is what matters for most Indian riding. The ${s.battery} pack gives ${s.realRange} of real range.</p>`}),
  'ather-konarc': s => ({
    verdict:`The Ather ${s.name} is Ather's new family scooter: steel unibody with metal panels, a ${s.bootSpace} boot and IP67 sealing, at a price well below the Rizta. Top speed is ${s.speed}, so it is built for the city rather than the highway.`,
    faqs:[{q:`What is the real-world range of the Ather ${s.name}?`,a:`Expect ${s.realRange} in normal city riding against the ${s.range} claimed.`},{q:'Konarc or Rizta?',a:'The Rizta is faster (80 km/h) and more refined. The Konarc is cheaper, has a metal body and a slightly smaller boot. For pure city use the Konarc is the better value.'}],
    review:`<p>The Konarc is the first scooter on Ather's new EL platform, and it is aimed squarely at the buyer who has been looking at a Chetak or an iQube for its metal body and lower price. Ather kept the things it does well, the app, OTA updates and Grid fast charging on the bigger variants, and made the rest simpler and tougher.</p><p>The ${s.battery} pack is rated at ${s.range} on the IDC cycle. Charging to 80% takes ${s.charging} on the standard 450 W onboard charger, and adding a second charger roughly halves that. Underseat storage is ${s.bootSpace}. Warranty is 3 years or 30,000 km as standard, extendable to 5 years or 60,000 km on the battery with AtherStack Pro.</p>`}),
  'ampere-magnus-neo': s => ({
    verdict:`The Ampere ${s.name} is a budget city commuter, nothing more and nothing less. Top speed is ${s.speed}, real range is ${s.realRange} and features are basic, but with Greaves' dealer reach it does the job for short urban trips.`,
    faqs:[{q:`Is the Ampere ${s.name} good for a daily commute?`,a:`Yes, for short daily commutes. At ${s.speed} top speed and ${s.realRange} of real range it covers most city errands. For longer rides, look at the Ampere Nexus or other brands.`}],
    review:`<p>The Magnus is Greaves Ampere's volume scooter, and for good reason. At ${s.priceDisplay} it is one of the most affordable full-speed electric scooters you can buy, from a dealer near you in most of the country.</p><p>Do not overthink it. It is a simple, dependable city scooter with enough range for short hops. The ride is smooth at urban speeds and the light body makes it easy to park and manoeuvre.</p>`})
};
function familyKey(id){
  if(/^tvs-motor-iqube-st-/.test(id)) return 'tvs-motor-iqube-st';
  if(/^bajaj-chetak-/.test(id)) return 'bajaj-chetak';
  if(/^hero-vida-/.test(id)) return 'hero-vida';
  if(/^ather-energy-rizta-/.test(id)) return 'ather-rizta';
  if(/^ampere-magnus-neo-/.test(id)) return 'ampere-magnus-neo';
  if(/^ather-energy-konarc-/.test(id)) return 'ather-konarc';
  return null;
}

const EMI_DEFAULTS = {price:139999,down:20000,tenure:36,rate:9.5};

function calcEMI(price,down,tenure,rate){
  const p=price-down,r=rate/100/12;
  return Math.round(p*r*Math.pow(1+r,tenure)/(Math.pow(1+r,tenure)-1));
}
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const toRange=v=>String(v||'').replace(/\s*[–—-]\s*/,' to ');

/* ── City pricing ───────────────────────────────────────────
   National ex-showroom always has its own line. "On-road price by
   city" lists only cities where we pulled a real city price.
   Picking a city updates every price figure on the page. */
function renderCityPrices(s){
  const box=document.getElementById('cityPriceBox');
  const cities=Object.entries(s.cityPrices||{}).sort((a,b)=>a[1].city.localeCompare(b[1].city));
  let html=`<div class="cp-row cp-national"><span>National ex-showroom</span><strong>${s.nationalPriceDisplay}</strong></div>`;
  if(cities.length){
    const anyCity=cities.some(([,c])=>c.exConfirmed);
    html+=`<div class="cp-head">Select your city for the on-road price</div>`+cities.map(([id,c])=>
      `<button type="button" class="cp-row cp-city" data-city="${id}" onclick="setPriceCity('${id}')"><span>${c.city}</span>${anyCity?`<span>${c.exConfirmed?c.exDisplay:'national'}</span>`:''}<span class="cp-on">on-road ${c.roadTaxKnown?'':'≈ '}${c.onRoadDisplay}</span></button>`).join('')+
      `<div class="cp-foot">On-road is our estimate: ex-showroom plus that city's road tax, first-year insurance and handling.</div>`;
  }
  box.innerHTML=html;
  const pick=typeof swGetCity==='function'?swGetCity():null;
  setPriceCity(pick&&s.cityPrices&&s.cityPrices[pick]?pick:(s.headlinePriceCity||SW_CONFIG.headlineCity||null), true);
}
function setPriceCity(cityId, initial){
  const s=window.__SW_CUR__; if(!s) return;
  const c=cityId&&s.cityPrices?s.cityPrices[cityId]:null;
  const ex=c?c.ex:s.nationalPrice, exD=c?c.exDisplay:s.nationalPriceDisplay;
  const emi=c?c.emi:s.emiFrom, road=c?c.onRoadDisplay:s.onRoadDisplay;
  const set=(id,v)=>{const e=document.getElementById(id); if(e) e.textContent=v;};
  set('buyPriceLabel',c&&c.exConfirmed?`Ex-showroom price in ${c.city}`:'Ex-showroom price');
  set('buyPrice',exD);
  document.getElementById('buyNote').innerHTML=c?`On-road in ${c.city} approx. ${c.onRoadDisplay} · EMI from <span id="buyEMI">${inr(emi)}</span>/mo`:`On-road from ${s.onRoadDisplay}, select your city · EMI from <span id="buyEMI">${inr(emi)}</span>/mo`;
  document.getElementById('emiStrip').innerHTML=`${inr(emi)} <span>/month</span>`;
  set('sdPrice',exD); set('sdSubPrice',exD); set('sbarPrice',exD);
  set('sdPriceNote',c?`ex-showroom · on-road in ${c.city} ${road}`:`ex-showroom · on-road from ${road}`);
  set('sdOrcFrom',c?`In ${c.city}: ${road}`:`From ${road}`);
  const al=document.getElementById('sdAllSpecs'); if(al) al.firstChild.textContent=`All specs, EMI from ${inr(emi)}`;
  document.querySelectorAll('.cp-city').forEach(b=>b.classList.toggle('active',b.dataset.city===cityId));
  if(!initial){ if(typeof swSetCity==='function') swSetCity(cityId,'scooter_page'); if(typeof hydrateEMI==='function') hydrateEMI(Object.assign({},s,{price:ex,priceDisplay:exD})); }
}
window.setPriceCity=setPriceCity;

function hydrateEMI(s){
  document.getElementById('tab-emi').innerHTML=`
  <div id="emiCalc">
    <h3 class="sd-h3">EMI for the ${s.fullName||s.name}</h3>
    <div class="emi-slider-row"><div class="emi-slider-label">Scooter price <span id="ec-price-v">${s.priceDisplay}</span></div><input type="range" min="50000" max="300000" step="5000" value="${s.price}" id="ec-price" oninput="ecCalc()" aria-label="Scooter price"/></div>
    <div class="emi-slider-row"><div class="emi-slider-label">Down payment <span id="ec-down-v">₹20,000</span></div><input type="range" min="0" max="100000" step="5000" value="20000" id="ec-down" oninput="ecCalc()" aria-label="Down payment"/></div>
    <div class="emi-slider-row"><div class="emi-slider-label">Loan tenure <span id="ec-tenure-v">36 months</span></div><input type="range" min="12" max="60" step="6" value="36" id="ec-tenure" oninput="ecCalc()" aria-label="Loan tenure"/></div>
    <div class="emi-slider-row"><div class="emi-slider-label">Interest rate <span id="ec-rate-v">9.5%</span></div><input type="range" min="7" max="18" step="0.5" value="9.5" id="ec-rate" oninput="ecCalc()" aria-label="Interest rate"/></div>
    <div class="emi-result-box">
      <div class="emi-result-amt" id="ec-result"></div>
      <div class="emi-result-note">/month · Total interest: <span id="ec-interest"></span></div>
    </div>
  </div>`;
  ecCalc();
}

window.ecCalc = function(){
  const price=+document.getElementById('ec-price').value;
  const down=+document.getElementById('ec-down').value;
  const tenure=+document.getElementById('ec-tenure').value;
  const rate=+document.getElementById('ec-rate').value;
  document.getElementById('ec-price-v').textContent=inr(price);
  document.getElementById('ec-down-v').textContent=inr(down);
  document.getElementById('ec-tenure-v').textContent=tenure+' months';
  document.getElementById('ec-rate-v').textContent=rate.toFixed(1)+'%';
  const emi=calcEMI(price,down,tenure,rate);
  const interest=emi*tenure-(price-down);
  document.getElementById('ec-result').textContent=inr(emi);
  document.getElementById('ec-interest').textContent=inr(interest);
};

function buildSpecTable(s){
  // Build a comprehensive spec table from all available scooter fields
  const sections = [];

  // 1. Performance
  const perf = {};
  if(s.speed) perf['Top Speed'] = s.speed;
  if(s.specs?.performance?.['Acceleration']) perf['0–40 km/h'] = s.specs.performance['Acceleration'];
  if(s.specs?.performance?.['Motor power'] || s.specs?.performance?.['Motor']) perf['Motor Power'] = s.specs.performance['Motor power']||s.specs.performance['Motor'];
  if(s.specs?.performance?.['Torque']) perf['Torque'] = s.specs.performance['Torque'];
  if(s.specs?.performance?.['Ride modes']) perf['Ride Modes'] = s.specs.performance['Ride modes'];
  if(Object.keys(perf).length) sections.push({title:'Performance', rows: perf});

  // 2. Battery & Range
  const bat = {};
  if(s.battery) bat['Battery Capacity'] = s.battery;
  if(s.range) bat['Claimed Range (IDC)'] = s.range;
  if(s.realRange) bat['Real range'] = toRange(s.realRange);
  if(s.charging) bat['Charging Time (0–80%)'] = s.charging;
  if(s.specs?.battery?.['Charge time']||s.specs?.battery?.['Charging time']) bat['Full Charge Time'] = s.specs.battery['Charge time']||s.specs.battery['Charging time'];
  if(s.specs?.battery?.['Charger type']) bat['Charger Type'] = s.specs.battery['Charger type'];
  if(Object.keys(bat).length) sections.push({title:'Battery & Range', rows: bat});

  // 3. Dimensions & Build
  const dim = {};
  if(s.bootSpace) dim['Boot Space'] = s.bootSpace;
  if(s.weight) dim['Kerb Weight'] = s.weight;
  if(s.groundClearance) dim['Ground Clearance'] = s.groundClearance;
  if(s.seatHeight) dim['Seat Height'] = s.seatHeight;
  if(s.specs?.dimensions) Object.assign(dim, s.specs.dimensions);
  if(Object.keys(dim).length) sections.push({title:'Dimensions & Build', rows: dim});

  // 4. Features & Tech (from specs if present)
  const feat = s.specs?.features || s.specs?.technology || s.specs?.['features & tech'] || s.specs?.connectivity;
  if(feat && Object.keys(feat).length) sections.push({title:'Features & Tech', rows: feat});

  // 5. Brakes & Safety
  const brakes = s.specs?.brakes || s.specs?.safety || s.specs?.['brakes & safety'];
  if(brakes && Object.keys(brakes).length) sections.push({title:'Brakes & Safety', rows: brakes});

  // 6. Suspension
  const susp = s.specs?.suspension;
  if(susp && Object.keys(susp).length) sections.push({title:'Suspension', rows: susp});

  // 7. Any other spec groups
  const knownGroups = new Set(['performance','battery','dimensions','features','technology','features & tech','connectivity','brakes','safety','brakes & safety','suspension']);
  if(s.specs) {
    Object.entries(s.specs).forEach(([grp, rows]) => {
      if(!knownGroups.has(grp.toLowerCase())) {
        sections.push({title: grp.charAt(0).toUpperCase()+grp.slice(1), rows});
      }
    });
  }

  if(!sections.length) return '<p style="color:var(--ink-3);font-size:14px">Detailed specs coming soon.</p>';

  return sections.map(sec => `
    <div class="spec-section-title">${sec.title}</div>
    <table class="spec-table-v2">
      ${Object.entries(sec.rows).map(([k,v])=>`
        <tr>
          <td>${k}</td>
          <td>${v}${k.includes('Claimed Range') ? '<span class="spec-highlight">IDC</span>' : ''}</td>
        </tr>`).join('')}
    </table>`).join('');
}


// buildFAQ removed

// ── Amazon Rating Widget ──────────────────────
// Shows a curated CTA linking to Amazon India search.
// Ratings can't be fetched client-side (CORS), so we show
// a clean search link with the scooter name pre-filled.
function renderOwnerVoices(s) {
  const el = document.getElementById('amazonRatingBody');
  const vids = (typeof TRENDING !== 'undefined' ? TRENDING.videos : []).filter(v => v.modelId === s.id && !v.hidden)
    .sort((a, b) => ((b.published || b.added) || '').localeCompare((a.published || a.added) || '')).slice(0, 4);
  const q = encodeURIComponent(s.fullName + ' electric scooter');
  const qOwner = encodeURIComponent(s.fullName + ' ownership review');
  const links = [
    ['▶', 'Owner reviews on YouTube', `https://www.youtube.com/results?search_query=${qOwner}`, 'video'],
    ['', 'Owner threads on Reddit', `https://www.reddit.com/search/?q=${q}`, 'community'],
    ['', 'Ownership reports on Team-BHP', `https://www.team-bhp.com/forum/search.php?do=process&query=${encodeURIComponent(s.fullName)}`, 'community']
  ];
  el.innerHTML = (vids.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-bottom:14px">${vids.map(v => `
      <a href="https://www.youtube.com/watch?v=${v.videoId}" target="_blank" rel="noopener" data-out="video" style="text-decoration:none;color:inherit">
        <img translate="no" src="${v.thumb || 'https://i.ytimg.com/vi/' + v.videoId + '/hqdefault.jpg'}" alt="${v.title}" loading="lazy" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg'"/>
        <div translate="no" style="font-size:12px;font-weight:600;margin-top:6px;line-height:1.35">${v.title}</div>
        ${v.channel ? `<div translate="no" style="font-size:11px;color:var(--ink-3)">${v.channel}</div>` : ''}
      </a>`).join('')}</div>` : '') +
    `<div style="display:flex;flex-direction:column;gap:8px">${links.map(([i, label, url, type]) => `
      <a href="${url}" target="_blank" rel="noopener" data-out="${type}" style="display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border);border-radius:8px;text-decoration:none;color:var(--ink);font-size:13px;font-weight:600">
        <span>${i}</span><span style="flex:1">${label}</span><span style="color:var(--ink-3)">↗</span></a>`).join('')}</div>
    <p style="font-size:11px;color:var(--ink-3);margin:10px 0 0">What real owners say, from outside EScooterwale. New videos are added every week.</p>`;
}

const SD_IC={
  plug:'<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  battery:'<rect x="3" y="7" width="16" height="10" rx="2.5"/><path d="M21 11v2M7 10.5v3M10.5 10.5v3"/>',
  bag:'<path d="M5 9h14l-1 11H6zM9 9V7a3 3 0 0 1 6 0v2"/>',
  weight:'<path d="M7 8h10l3 12H4zM9.5 8a2.5 2.5 0 1 1 5 0"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  go:'<path d="M7 17L17 7M9 7h8v8"/>',
  cmp:'<path d="M9 6v12M15 6v12"/>'
};
const ic=(k,cls)=>`<svg viewBox="0 0 24 24" aria-hidden="true"${cls?` class="${cls}"`:''}>${SD_IC[k]}</svg>`;
const numOf=v=>parseFloat(String(v||'').replace(/,/g,'').match(/[\d.]+/))||0;
const topOf=v=>{const m=String(v||'').match(/[\d.]+/g);return m?parseFloat(m[m.length-1]):0;};

/* rivals for the "Compare with rivals" fold: models this one is most compared with, then the
   nearest by price, never a discontinued one */
function sdRivals(s){
  const ALL=SCOOTERS_DB.filter(x=>x.id!==s.id&&!x.discontinued), P=(typeof COMPARE_PAIRS!=='undefined'&&COMPARE_PAIRS)||[], V={};
  ((typeof MOST_VIEWED!=='undefined'&&MOST_VIEWED.models)||[]).forEach(m=>V[m.id]=m.views);
  const pair=P.filter(k=>k.startsWith(s.id+'-vs-')||k.endsWith('-vs-'+s.id)).map(k=>k.startsWith(s.id+'-vs-')?k.slice(s.id.length+4):k.slice(0,k.length-s.id.length-4))
    .map(o=>ALL.find(x=>x.id===o)).filter(Boolean).sort((a,b)=>(V[b.id]||0)-(V[a.id]||0));
  const out=[], seenBrand=new Set();
  pair.forEach(o=>{ if(out.length<4&&!out.includes(o)) out.push(o); });
  ALL.filter(o=>o.brandSlug!==s.brandSlug).sort((a,b)=>Math.abs(a.price-s.price)-Math.abs(b.price-s.price)).forEach(o=>{
    if(out.length<4&&!out.includes(o)&&!seenBrand.has(o.brandSlug)){ out.push(o); }
    seenBrand.add(o.brandSlug);
  });
  return out.slice(0,4);
}

function sdShare(){
  const s=window.__SW_CUR__, url=location.origin+location.pathname;
  try{ window.gtag&&gtag('event','share',{method:navigator.share?'native':'copy',content_type:'scooter',item_id:s?s.id:''}); }catch(e){}
  if(navigator.share){ navigator.share({title:document.title,url}).catch(()=>{}); return; }
  try{ navigator.clipboard.writeText(url); document.querySelectorAll('.sd-share').forEach(b=>{b.classList.add('sd-copied');setTimeout(()=>b.classList.remove('sd-copied'),1500);}); }catch(e){}
}
function sdBack(){
  const s=window.__SW_CUR__, lp=(location.pathname.match(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/)/)||[''])[0];
  if(document.referrer&&new URL(document.referrer).host===location.host&&history.length>1) history.back();
  else location.href=lp+(s?`/brands/${s.brandSlug}`:'/listings');
}

function hydratePage(id){
  const s = (typeof SCOOTERS_ALL!=='undefined'?SCOOTERS_ALL:SCOOTERS_DB).find(x=>x.id===id);
  if(!s){ console.error('Scooter not found:',id); return; }
  try {
  window.__SW_CUR__ = s;
  const $=x=>document.getElementById(x);
  const lp=(location.pathname.match(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/)/)||[''])[0];
  // Build ex: prefer DETAIL_EXTRAS entry, else synthesise from scooter data
  const _fk = familyKey(id);
  const _ex = DETAIL_EXTRAS[id] || (_fk && Object.assign({score:s.score}, FAMILY_REVIEWS[_fk](s)));
  const ex = _ex ? _ex : {
    score: s.score || 7.5,
    verdict: s.verdict || `${s.brand} ${s.name}: ${s.range} claimed range, ${toRange(s.realRange)} real range, ${s.speed} top speed.`,
    faqs: [], review: ''
  };

  // Meta & SEO
  const _seo=SEO.scooter(s);
  $('pgTitle').textContent=_seo.title;
  $('pgDesc').setAttribute('content',_seo.desc);
  $('pgCanon').setAttribute('href',`https://www.escooterwale.in${(location.pathname.match(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/)||[''])[0]}/scooters/${id}`);
  // Product + editorial review (Google product and review snippets). Pros and cons come from the
  // page's own "Best for" and "Skip if" lists; the date is the week the data was last checked.
  { const BASE='https://www.escooterwale.in', upd=(typeof SW_CONFIG!=='undefined'&&/^\d{4}-\d{2}-\d{2}$/.test(SW_CONFIG.dataUpdated||''))?SW_CONFIG.dataUpdated:null;
    const until=upd?(d=>{d.setUTCMonth(d.getUTCMonth()+2,0);return d.toISOString().slice(0,10);})(new Date(upd+'T00:00:00Z')):null;
    const notes=a=>(Array.isArray(a)&&a.length)?{"@type":"ItemList","itemListElement":a.map((t,i)=>({"@type":"ListItem","position":i+1,"name":t}))}:undefined;
    const prop=(n,v)=>v&&!/not published/i.test(v)?{"@type":"PropertyValue","name":n,"value":v}:null;
    const product={
      "@context":"https://schema.org","@type":"Product",
      "name":s.fullName,"brand":{"@type":"Brand","name":s.brand},"category":"Electric scooter",
      "image":[s.heroImg,s.cardImg].filter(Boolean).map(u=>new URL(u,BASE).href.replace(/\?.*$/,'')).filter((u,i,a)=>a.indexOf(u)===i),
      "url":`${BASE}/scooters/${s.id}`,
      "description":s.verdict||s.tagline,
      "additionalProperty":[prop('Battery capacity',s.battery),prop('Claimed range (IDC)',s.range),prop('Real range',s.realRange),prop('Top speed',s.speed),prop('Charging time',s.charging),prop('Boot space',s.bootSpace),prop('Kerb weight',s.weight)].filter(Boolean),
      "offers":Object.assign({"@type":"Offer","price":s.nationalPrice||s.price,"priceCurrency":"INR","itemCondition":"https://schema.org/NewCondition",
        "availability":s.discontinued?"https://schema.org/Discontinued":"https://schema.org/InStock","url":`${BASE}/scooters/${s.id}`,
        "seller":{"@type":"Organization","name":s.brand}},until?{"priceValidUntil":until}:{}),
      "review":Object.assign({"@type":"Review","name":`${s.fullName} ScootScore review`,"author":{"@type":"Organization","name":"EScooterwale","url":BASE},
        "reviewRating":{"@type":"Rating","ratingValue":s.score,"bestRating":10,"worstRating":0},
        "reviewBody":s.verdict||s.tagline},upd?{"datePublished":upd}:{},notes(s.bestFor)?{"positiveNotes":notes(s.bestFor)}:{},notes(s.avoidIf)?{"negativeNotes":notes(s.avoidIf)}:{})
    };
    $('pgSchema').textContent = JSON.stringify(product);
  }

  const full=s.fullName||((s.shortBrand||s.brand)+' '+s.name);
  const short=s.shortBrand||s.brand.split(' ')[0];
  const rr=toRange(s.realRange);

  // ── Fold 1 ──
  $('bcBrand').textContent=s.brand; $('bcBrand').href=`${lp}/brands/${s.brandSlug}`;
  $('bcName').textContent=s.name;
  $('heroImg').src=s.heroImg; $('heroImg').alt=`${s.brand} ${s.name} electric scooter`;
  $('dBrand').textContent=s.battery?`${s.brand} · ${s.battery}`:s.brand;
  $('dRatingRow').innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.3L12 17.5 6.5 20.4l1-6.3L3 9.7l6.2-.9z"/></svg><b>${ex.score}</b><span>/10 ScootScore</span>`;
  { // H1: the full name, the battery size (or last word) in green, as "Ather 450 Apex" in the design
    const m=full.match(/^(.*\S)\s+(\d+(?:\.\d+)?\s*kWh)$/i)||full.match(/^(.*\S)\s+(\S+)$/);
    $('dName').innerHTML=m?`${m[1]} <span>${m[2]}</span>`:full;
    const w=(s.name.replace(/\s*\d+(\.\d+)?\s*kWh$/i,'').split(/\s+/).pop()||'').toUpperCase();
    $('sdWord').textContent=w; $('sdOrcWord').textContent=w;
  }
  { const v=String(ex.verdict||s.verdict||''), first=(v.match(/^.+?[.!?](?=\s|$)/)||[v])[0];
    // short line under the name: the verdict's first sentence without the model name, then the score
    // only when the subject is the model's own name (capitalised words, numbers, brackets)
    const line=first.replace(/^The\s+((?:\S*[A-Z0-9]\S*\s+){1,7}?)(is|gives|takes|gets)\s+/,(a,subj,vb)=>vb==='is'?'':vb+' ').replace(/\s*[—–]\s*/g,', ').replace(/^./,c=>c.toUpperCase());
    $('sdShort').innerHTML=`${line} Our score <b>${ex.score}</b>`; }
  $('dLede').textContent=`${full} price is ${s.priceDisplay} ex-showroom, on-road from ${s.onRoadDisplay}. Claimed range ${s.range}, real range ${rr}, top speed ${s.speed}.`;
  { const u=x=>{const m=String(x||'').match(/^([\d.,\s to–-]+?)\s*([a-zA-Z/]+)$/);return m?`${toRange(m[1])}<small> ${m[2]}</small>`:(x||'Not published');};
    $('sdStats').innerHTML=[[rrLabel(s),s.realRange],['Top speed',s.speed],['Charge',s.charging],['Battery',s.battery]]
      .map(([l,v])=>`<div><span>${l}</span><b>${u(v)}</b></div>`).join(''); }
  // gallery dots: one per distinct photo, hidden when there is just one
  const thumbImgs=[...new Set([s.heroImg,s.cardImg,...(s.gallery||[])].filter(Boolean))];
  const gThumbs=$('galleryThumbs');
  gThumbs.innerHTML=thumbImgs.map((src,i)=>`<button type="button" class="gallery-thumb${i===0?' active':''}" aria-label="Photo ${i+1}" onclick="setHeroImg('${src}',this)"></button>`).join('');
  gThumbs.hidden=thumbImgs.length<2;

  // lead box: the shared one (swLeadBoxHTML), early on the page as in the design. The "find your match"
  // half moves further down the page. Pre-rendered pages already carry it, so only build it once.
  if(!document.getElementById('clForm')&&typeof swLeadBoxHTML==='function'){
    $('sdLeadMount').innerHTML=swLeadBoxHTML('scooter');
    const sec=$('sdLeadMount').querySelector('[data-lead-form]'); if(sec) sec.dataset.ctaLocation='model_lead';
  }
  { const m=document.querySelector('#sdLeadMount .cl-match'); if(m) $('sdMatchMount').appendChild(m); }

  // ── Sub bar, on-road card ──
  $('sdSubName').textContent=full; $('sdSubName2').textContent=full; $('sdMoreName').textContent=full; $('sdEndName').textContent=full;
  $('sdOrcImg').src=s.cardImg||s.heroImg; $('sdOrcImg').alt='';

  // ── Specs fold ──
  $('sdTiles').innerHTML=[['plug','Charge time',s.charging],['battery','Battery',s.battery],['bag','Boot space',s.bootSpace],['weight','Weight',s.weight]]
    .map(([k,l,v])=>`<div class="sd-tile"><span class="sd-tile-ic">${ic(k)}</span><span><small>${l}</small><b>${v||'Not published'}</b></span></div>`).join('');

  // ── Range fold ──
  { const cl=numOf(s.range), rt=topOf(s.realRange);
    $('sdClaimL').textContent=`Claimed by ${short}`; $('sdClaimV').textContent=s.range;
    $('sdRealV').textContent=rr;
    $('sdClaimBar').style.width=cl?'100%':'0';
    $('sdRealBar').style.width=cl&&rt?Math.min(100,Math.round(rt/cl*100))+'%':'0';
    $('sdRangeNote').textContent=RR_NOTE; }
  const li=(k,t)=>`<li><span class="sd-fit-ic">${ic(k)}</span><span>${t}</span></li>`;
  $('dDecision').innerHTML=`
    <div class="sd-card sd-fit sd-fit-best"><h3><span class="sd-fit-ic">${ic('check')}</span>Best for</h3><ul>${(s.bestFor||[]).map(t=>li('check',t)).join('')}</ul></div>
    <div class="sd-card sd-fit sd-fit-skip"><h3><span class="sd-fit-ic">${ic('x')}</span>Skip if</h3><ul>${(s.avoidIf||[]).map(t=>li('x',t)).join('')}</ul></div>`;

  // ── Rivals fold ──
  $('sdRivalGrid').innerHTML=sdRivals(s).map(o=>`
    <div class="sd-rival">
      <a class="sd-rival-a" href="${lp}/scooters/${o.id}">
        <span class="sd-rival-img"><img src="${o.cardImg}" alt="${o.brand} ${o.name}" loading="lazy"/></span>
        <span class="sd-rival-b"><span class="sd-rival-br">${o.shortBrand||o.brand}</span><span class="sd-rival-n" translate="no">${o.name}</span>
        <span class="sd-rival-p"><b>${o.priceDisplay}</b><small>${toRange(o.realRange)}</small></span></span>
      </a>
      <button type="button" class="sd-rival-cmp" aria-label="Add ${o.brand} ${o.name} to compare" onclick="addToCompare('${o.id}',event)">${ic('cmp')}</button>
    </div>`).join('');

  // ── More about this scooter ──
  $('dVerdict').textContent=String(ex.verdict||'').replace(/\s*[—–]\s*/g,', ');
  const score = ex.score;
  $('dScore').textContent=score;
  setTimeout(()=>{ const ring=$('scoreRingFill'); if(ring){ ring.style.strokeDashoffset=251.2-(score/10)*251.2; ring.style.stroke=score>=7?'#16a663':'#8c959f'; } }, 100);
  $('scoreBarsMini').innerHTML=Object.entries(s.scores||{}).map(([k,v])=>`
    <div class="ssh-bar-row"><span class="ssh-bar-label">${k}</span><div class="ssh-bar-track"><div class="ssh-bar-fill" style="width:${v*10}%"></div></div><span class="ssh-bar-val">${v}</span></div>`).join('');
  $('dBadgeStrip').innerHTML=(s.discontinued?`<span class="badge badge-dark">Discontinued</span>`:'')+(s.score>=8.5?`<span class="badge badge-dark">Editor's Pick</span>`:'')+(s.subsidy&&s.subsidy.eligible?`<span class="badge badge-green">PM E-DRIVE eligible</span>`:`<span class="badge badge-amber">No PM E-DRIVE subsidy</span>`)+((s.tags||[]).includes('best-range')?`<span class="badge badge-green">Long range</span>`:'');

  // Variants and colours
  $('variantRow').innerHTML=(s.variants||[]).map((v,i)=>`<button type="button" class="variant-pill ${i===s.variants.length-1?'active':''}" onclick="selectVariant(this,'${v.price}','${v.priceDisplay}','${v.range}')">${v.name}<small>${v.priceDisplay}</small></button>`).join('');
  const colDots=$('colourDots'); colDots.innerHTML='';
  if(s.colors && s.colors.length){
    s.colors.forEach((c,i)=>{
      const d=document.createElement('button'); d.type='button';
      d.className='colour-dot'+(i===0?' active':'');
      d.style.background=c; d.title=(s.colorNames&&s.colorNames[i])||c; d.setAttribute('aria-label',d.title);
      d.onclick=()=>{ document.querySelectorAll('.colour-dot').forEach(x=>x.classList.remove('active')); d.classList.add('active'); $('colourName').textContent=d.title; };
      colDots.appendChild(d);
    });
    $('colourName').textContent=(s.colorNames&&s.colorNames[0])||s.colors[0];
  } else { const r=document.querySelector('.colour-row'); if(r) r.style.display='none'; }
  if(!(s.variants||[]).length){ const r=$('variantRow').previousElementSibling; if(r) r.style.display='none'; }

  // Key numbers
  $('dMetrics').innerHTML=[[s.range,'Claimed range'],[rr,rrLabel(s)],[s.speed,'Top speed'],[s.charging,'Fast charge'],[s.bootSpace||'Not published','Boot space'],[s.weight||'Not published','Kerb weight'],[s.battery||'Not published','Battery'],[s.subsidy&&s.subsidy.eligible?inr(s.subsidy.amount):'None','PM E-DRIVE subsidy']]
    .map(([v,l])=>`<div class="metric"><div class="metric-val">${v}</div><div class="metric-label">${l}</div></div>`).join('');

  // every ready comparison page with this model, so each comparison page is reachable from both models
  { const P=(typeof COMPARE_PAIRS!=='undefined'&&COMPARE_PAIRS)||[], ALL=(typeof SCOOTERS_ALL!=='undefined'?SCOOTERS_ALL:SCOOTERS_DB);
    const items=P.filter(k=>k.startsWith(s.id+'-vs-')||k.endsWith('-vs-'+s.id)).map(k=>{ const o=ALL.find(x=>x.id===(k.startsWith(s.id+'-vs-')?k.slice(s.id.length+4):k.slice(0,k.length-s.id.length-4))); return o?{k,o}:null; }).filter(Boolean);
    const el=$('dH2H');
    if(el && items.length){ el.innerHTML=`<h3 class="sd-h3">Head-to-head comparisons</h3><div class="h2h-row">${items.map(({k,o})=>`<a class="h2h-link" href="/compare/${k}" translate="no">${s.name} vs ${o.fullName}</a>`).join('')}</div>`; el.hidden=false; } }

  renderOwnerVoices(s);
  $('specTable').innerHTML=buildSpecTable(s);
  hydrateEMI(s);

  // Buy links (price figures are set by setPriceCity below)
  const em=SUBSIDY.emiModel; $('emiStripNote').textContent=`${em.months} mo · ${em.annualRatePct}% · no down payment`;
  $('buyBrandText').textContent=`Visit ${short} website`;
  $('buyBrandLink').href=s.brandUrl;
  $('sbarName').textContent=full;
  renderCityPrices(s);
  const BL=(typeof BRAND_LINKS!=='undefined'&&BRAND_LINKS[s.brandSlug])||{}, br=BRANDS_DB.find(b=>b.id===s.brandSlug)||{};
  $('dealerBtn').href=BL.dealer||br.website||s.brandUrl;
  $('sbarLink').href=BL.dealer||br.website||s.brandUrl;
  if(BL.testRide){const tr=$('testRideBtn'); tr.href=BL.testRide; tr.style.display='';}
  const buyLogoEl=$('buyBtnLogo'); if(buyLogoEl) buyLogoEl.innerHTML=brandLogoHTML(s.brandSlug,26);
  $('vsA').textContent=s.name;
  $('addCompareBtn').href=`/compare?a=${s.id}`;
  $('addCompareBtn').rel='nofollow'; // the compare tool with one model picked is not a page to index

  // Which one should you buy (brands with 3+ models)
  { const lm=$('lineupMount'); if(lm&&typeof lineupHTML==='function') { lm.innerHTML=lineupHTML(s.brandSlug,id); lm.hidden=!lm.innerHTML; } }
  // Quiz prompt and People also compared
  { $('qpModel').textContent=full;
    $('quizPrompt').href=lp+'/match';
    const P=typeof COMPARE_PAIRS!=='undefined'?COMPARE_PAIRS:[], V={};
    ((typeof MOST_VIEWED!=='undefined'&&MOST_VIEWED.models)||[]).forEach(m=>V[m.id]=m.views);
    const mine=P.filter(k=>k.startsWith(id+'-vs-')||k.endsWith('-vs-'+id)).map(k=>{const o=k.startsWith(id+'-vs-')?k.slice(id.length+4):k.slice(0,k.length-id.length-4);return {k,o:SCOOTERS_DB.find(x=>x.id===o)}}).filter(x=>x.o)
      .sort((a,b)=>(V[b.o.id]||0)-(V[a.o.id]||0)||(b.o.score||0)-(a.o.score||0)).slice(0,4);
    // Marathi, Gujarati and Telugu readers: straight to the on-road prices in their big city
    const LC={'/mr':'pune','/gu':'ahmedabad','/te':'hyderabad'}[lp], cc=LC&&CITIES_DB.find(c=>c.id===LC);
    if(cc){const el=$('langCityLink');el.hidden=false;el.href=`${lp}/cities/${cc.id}`;el.innerHTML=`<span>On-road prices in ${cc.name}</span> <span aria-hidden="true">→</span>`;}
    if(mine.length){$('alsoComparedWrap').hidden=false;
      $('alsoCompared').innerHTML=mine.map(x=>`<a class="also-cmp-link" href="${lp}/compare/${x.k}"><span translate="no">${s.name}</span> <em>vs</em> <span translate="no">${x.o.brand} ${x.o.name}</span><span class="also-cmp-go" aria-hidden="true">→</span></a>`).join('');}
  }

  // Similar
  // the three nearest by price that are not already in "Compare with rivals"
  const shown=new Set(sdRivals(s).map(o=>o.id));
  const others=SCOOTERS_DB.filter(x=>x.id!==id&&!x.discontinued&&!shown.has(x.id)).sort((a,b)=>Math.abs(a.price-s.price)-Math.abs(b.price-s.price)).slice(0,3);
  $('similarGrid').innerHTML=others.map(o=>`
    <a href="${lp}/scooters/${o.id}" class="sim-card">
      <div class="sim-img"><img src="${o.cardImg}" alt="${o.name}" loading="lazy"/></div>
      <div class="sim-brand">${o.brand}</div>
      <div class="sim-name">${o.name}</div>
      <div class="sim-price">${o.priceDisplay}</div>
      <div class="sim-range">${o.range} range · ${o.speed}</div>
    </a>`).join('');
  } catch(err){ console.error('hydratePage error:', err, err.stack); }
}

window.selectVariant = function(el,price,disp,range){
  document.querySelectorAll('.variant-pill').forEach(p=>p.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('buyPrice').textContent=disp;
};

window.setHeroImg = function(src,thumb){
  document.getElementById('heroImg').src=src;
  document.querySelectorAll('.gallery-thumb').forEach(t=>t.classList.remove('active'));
  thumb.classList.add('active');
};

const id=window.__SW_ID__||new URLSearchParams(location.search).get('id')||'ola-electric-s1-pro-4-kwh';
hydratePage(id);

// buttons, tabs and scroll
(function(){
  const $=x=>document.getElementById(x);
  document.querySelectorAll('.sd-share').forEach(b=>b.addEventListener('click',sdShare));
  ['sdBack','sdBack2'].forEach(x=>{const b=$(x); if(b) b.addEventListener('click',sdBack);});
  document.querySelectorAll('.sd-cmp-btn').forEach(b=>b.addEventListener('click',e=>{ const s=window.__SW_CUR__; if(s&&typeof addToCompare==='function'){ addToCompare(s.id,e); b.classList.toggle('sd-on',compareList.includes(s.id)); } }));
  { const s=window.__SW_CUR__; if(s&&typeof compareList!=='undefined') document.querySelectorAll('.sd-cmp-btn').forEach(b=>b.classList.toggle('sd-on',compareList.includes(s.id))); }
  const top=$('sdTop'); if(top) top.addEventListener('click',e=>{e.preventDefault(); window.scrollTo({top:0,behavior:'smooth'});});
  // tabs: jump to the fold below the sticky bars, and light up the fold in view
  const tabs=[...document.querySelectorAll('.sd-tabs a')], sub=$('sdSub');
  const off=()=>{ const nav=document.querySelector('.nav'); return (nav?nav.offsetHeight:0)+(sub?sub.offsetHeight:0)+8; };
  tabs.forEach(a=>a.addEventListener('click',e=>{ const t=$(a.dataset.tab); if(!t) return; e.preventDefault();
    window.scrollTo({top:a.dataset.tab==='sdOverview'?0:t.getBoundingClientRect().top+scrollY-off(),behavior:'smooth'});
    try{ window.gtag&&gtag('event','scooter_tab',{tab:a.dataset.tab.slice(2).toLowerCase()}); }catch(e){} }));
  let tick=false;
  const spy=()=>{ tick=false; let cur='sdOverview'; const y=off()+40;
    ['sdSpecs','sdRange','sdRivals'].forEach(k=>{ const el=$(k); if(el&&el.getBoundingClientRect().top<=y) cur=k; });
    tabs.forEach(a=>a.classList.toggle('sd-tab-on',a.dataset.tab===cur));
    if(sub){ const d=document.querySelector('.sd-dark'); sub.classList.toggle('sd-stuck',!!d&&d.getBoundingClientRect().top<=(document.querySelector('.nav')||{offsetHeight:0}).offsetHeight+1); } };
  addEventListener('scroll',()=>{ if(!tick){ tick=true; requestAnimationFrame(spy); } },{passive:true}); spy();
})();
