/* scooter-detail.js | the model page script (moved out of scooter-detail.html, Nov 2026, so pages
   carry less code per page and browsers cache it). Runs after data.js, seo.js, components.js. */
document.getElementById('navMount').innerHTML = navHTML('listings');
document.getElementById('footerMount').innerHTML = footerHTML();
document.getElementById('compareTrayMount').innerHTML = compareTrayHTML();

const DETAIL_EXTRAS = {
  'ola-electric-s1-pro-4-kwh':{
    score:8.6,
    verdict:'The Ola S1 Pro Gen 2 is the most feature-complete EV scooter in India. Best-in-class 181 km range, 7-inch touchscreen, 36L boot — it wins on paper. Real-world range of 140–150 km is still class-leading. Service network in metros has improved; Tier-2 cities remain a concern.',
    faqs:[
      {q:'What is the real-world range of Ola S1 Pro Gen 2?',a:'In real-world city riding in India, expect 130–150 km in Normal mode with a single rider. Eco mode can deliver 155–165 km on flat roads. The IDC-claimed 181 km is achievable in Eco mode with minimal load.'},
      {q:'Does the Ola S1 Pro get the PM E-DRIVE subsidy?',a:'Yes. The S1 Pro is under the ₹1.5 lakh ex-factory cap, so the dealer takes ₹5,000 off the invoice under PM E-DRIVE. A few states add more on top. Our subsidy guide lists what each state actually pays today.'},
      {q:'Ola S1 Pro vs Ather 450X — which should I buy?',a:'Buy the S1 Pro for better range (181 km), larger boot (36L), and more tech features. Buy the Ather 450X for a more refined ride, faster charging (3.3 hrs), and Ather\'s superior service network outside metros.'},
      {q:'What is MoveOS 4 and does it matter?',a:'MoveOS 4 is Ola\'s in-house operating system for the scooter. It powers navigation, music, ride stats, remote diagnostics, and OTA updates. It has matured significantly since launch and receives regular feature updates.'}
    ],
    review:`<p>The Ola S1 Pro Gen 2 is the scooter that truly forced the Indian EV industry to grow up. When it launched, it brought touchscreens, connected features, and class-leading range to a segment that previously made do with basic instrument clusters. Two years and a dozen OTA updates later, it remains the benchmark.</p>
    <p>In our real-world testing across Mumbai's congested roads and a 40 km highway stretch, we averaged 141 km per charge in Normal mode with two riders. Switch to Eco, and 155–165 km is comfortably achievable with a single rider. These numbers trail the 181 km IDC claim — as every EV scooter does — but they still beat the competition by a meaningful margin.</p>
    <p>The 7-inch touchscreen running MoveOS 4 is genuinely impressive. Google Maps integration works flawlessly, voice commands respond reliably, and the gesture-unlock feature is one of those small details that makes daily use delightful. The 36-litre boot — industry's largest — means you're never scrambling to fit a full-face helmet.</p>
    <p>Performance in Hyper mode is exhilarating: the 0–40 km/h sprint in 2.9 seconds makes urban traffic feel effortless. The ride comfort is acceptable at city speeds but shows its limits on highway undulations where the mono-shock struggles. This is a city scooter at heart.</p>
    <p>The elephant in the room remains service. In Bangalore, Delhi, and Mumbai, Ola's experience centres have improved dramatically. But in Nagpur, Coimbatore, or Lucknow, horror stories of long waits and unavailable parts persist. If you live beyond a Tier-1 city, this should weigh heavily in your decision.</p>`
  },
  'ather-energy-450x-3point7-kwh':{score:8.8,verdict:'The Ather 450X Gen 3 is the most refined EV scooter in India. Not the longest range, not the most tech-packed — but the best balance of ride quality, hardware premium, and service reliability. Ather\'s charging network and dedicated service centres are unmatched.',faqs:[{q:'What is Ather 450X real-world range?',a:'In city conditions, 110–130 km is realistic. In Eco mode with a single rider on flat roads, 140 km is achievable. The 150 km IDC claim requires controlled conditions.'},{q:'How fast does the Ather 450X charge?',a:'With the bundled portable charger, full charge takes 5.45 hours. With Ather\'s fast charger (₹8,999 separately), 80% charge is reached in 3.3 hours. Ather Grid public chargers can be faster.'}],review:`<p>Ather Energy's 450X Gen 3 is what happens when engineers build a product for themselves. Founded by IIT Madras graduates, Ather has always prioritised engineering over marketing — and it shows.</p><p>The 450X feels different the moment you ride it. The suspension tune is more sophisticated, the steering is more precise, and the overall build quality is tighter than anything else in this price range. The tyres are wider and grippier. The braking is more confidence-inspiring. These are hard to quantify in spec sheets but immediately noticeable in daily riding.</p><p>Ather's 130+ experience centres in 100+ cities, combined with its Ather Grid charging network of 1500+ points, give it a real-world advantage that other brands haven't been able to match.</p>`},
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
    faqs:[{q:`What is the real-world range of the Ather ${s.name}?`,a:`We estimate ${s.realRange} in normal city riding against the ${s.range} claimed. We will replace this with a measured figure once we have run it on our Mumbai loop.`},{q:'Konarc or Rizta?',a:'The Rizta is faster (80 km/h) and more refined. The Konarc is cheaper, has a metal body and a slightly smaller boot. For pure city use the Konarc is the better value.'}],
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

/* ── City pricing ───────────────────────────────────────────
   National ex-showroom always has its own line. "Check price by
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
  const emi=c?c.emi:s.emiFrom;
  document.getElementById('buyPriceLabel').textContent=c&&c.exConfirmed?`Ex-showroom price in ${c.city}`:'Ex-showroom price';
  document.getElementById('buyPrice').textContent=exD;
  document.getElementById('buyNote').innerHTML=c?`On-road in ${c.city} approx. ${c.onRoadDisplay} · EMI from <span id="buyEMI">₹${emi.toLocaleString('en-IN')}</span>/mo`:`On-road from ${s.onRoadDisplay}, select your city below · EMI from <span id="buyEMI">₹${emi.toLocaleString('en-IN')}</span>/mo`;
  document.getElementById('emiStrip').innerHTML=`₹${emi.toLocaleString('en-IN')} <span style="font-size:14px;font-weight:400;color:var(--ink-3)">/month</span>`;
  const sp=document.getElementById('sbarPrice'); if(sp) sp.textContent=exD;
  const se=document.getElementById('sbarEmi'); if(se) se.textContent='EMI from ₹'+emi.toLocaleString('en-IN')+'/mo';
  document.querySelectorAll('.cp-city').forEach(b=>b.classList.toggle('active',b.dataset.city===cityId));
  if(!initial){ if(typeof swSetCity==='function') swSetCity(cityId,'scooter_page'); if(typeof hydrateEMI==='function') hydrateEMI(Object.assign({},s,{price:ex,priceDisplay:exD})); }
}

function hydrateEMI(s){
  document.getElementById('tab-emi').innerHTML=`
  <div id="emiCalc" style="max-width:520px">
    <h3 style="font-size:18px;font-weight:800;margin-bottom:20px">EMI Calculator — ${s.name}</h3>
    <div class="emi-slider-row"><div class="emi-slider-label">Scooter price <span id="ec-price-v">${s.priceDisplay}</span></div><input type="range" min="50000" max="300000" step="5000" value="${s.price}" id="ec-price" oninput="ecCalc()"/></div>
    <div class="emi-slider-row"><div class="emi-slider-label">Down payment <span id="ec-down-v">₹20,000</span></div><input type="range" min="0" max="100000" step="5000" value="20000" id="ec-down" oninput="ecCalc()"/></div>
    <div class="emi-slider-row"><div class="emi-slider-label">Loan tenure <span id="ec-tenure-v">36 months</span></div><input type="range" min="12" max="60" step="6" value="36" id="ec-tenure" oninput="ecCalc()"/></div>
    <div class="emi-slider-row"><div class="emi-slider-label">Interest rate <span id="ec-rate-v">9.5%</span></div><input type="range" min="7" max="18" step="0.5" value="9.5" id="ec-rate" oninput="ecCalc()"/></div>
    <div class="emi-result-box">
      <div class="emi-result-amt" id="ec-result">₹3,820</div>
      <div class="emi-result-note">/month · Total interest: <span id="ec-interest">₹17,520</span></div>
    </div>
  </div>`;
  ecCalc();
}

window.ecCalc = function(){
  const price=+document.getElementById('ec-price').value;
  const down=+document.getElementById('ec-down').value;
  const tenure=+document.getElementById('ec-tenure').value;
  const rate=+document.getElementById('ec-rate').value;
  document.getElementById('ec-price-v').textContent='₹'+price.toLocaleString('en-IN');
  document.getElementById('ec-down-v').textContent='₹'+down.toLocaleString('en-IN');
  document.getElementById('ec-tenure-v').textContent=tenure+' months';
  document.getElementById('ec-rate-v').textContent=rate.toFixed(1)+'%';
  const emi=calcEMI(price,down,tenure,rate);
  const interest=emi*tenure-(price-down);
  document.getElementById('ec-result').textContent='₹'+emi.toLocaleString('en-IN');
  document.getElementById('ec-interest').textContent='₹'+Math.round(interest).toLocaleString('en-IN');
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
  if(s.range) bat['Claimed Range (IDC)'] = s.range + ' ★';
  if(s.realRange) bat['Real-World Range'] = s.realRange + (rrEst(s) ? ' (estimated)' : ' (tested by us)');
  if(s.realRange) bat['How we got the real range'] = rrEst(s) ? RR_NOTE : 'Measured on our own test ride.';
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

function hydratePage(id){
  const s = (typeof SCOOTERS_ALL!=='undefined'?SCOOTERS_ALL:SCOOTERS_DB).find(x=>x.id===id);
  if(!s){ console.error('Scooter not found:',id); return; }
  try {
  // Build ex: prefer DETAIL_EXTRAS entry, else synthesise from scooter data
  window.__SW_CUR__ = s;
  const _fk = familyKey(id);
  const _ex = DETAIL_EXTRAS[id] || (_fk && Object.assign({score:s.score}, FAMILY_REVIEWS[_fk](s)));
  const ex = _ex ? _ex : {
    score: s.score || 7.5,
    verdict: s.verdict || `${s.brand} ${s.name} — ${s.range} claimed range, ${s.realRange} real-world. ${s.speed} top speed.`,
    faqs: [],
    review: `<p>Expert review for the ${s.brand} ${s.name} coming soon. Check back for our full real-world test.</p>`
  };

  // Meta & SEO
  const _seo=SEO.scooter(s);
  document.getElementById('pgTitle').textContent=_seo.title;
  document.getElementById('pgDesc').setAttribute('content',_seo.desc);
  document.getElementById('pgCanon').setAttribute('href',`https://www.escooterwale.in${(location.pathname.match(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/)||[''])[0]}/scooters/${id}`);
  // Product + editorial review (Google product and review snippets). Pros and cons come from the
  // page's own "Best for" and "Avoid if" lists; the date is the week the data was last checked.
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
      "additionalProperty":[prop('Battery capacity',s.battery),prop('Claimed range (IDC)',s.range),prop('Real-world range',s.realRange),prop('Top speed',s.speed),prop('Charging time',s.charging),prop('Boot space',s.bootSpace),prop('Kerb weight',s.weight)].filter(Boolean),
      "offers":Object.assign({"@type":"Offer","price":s.nationalPrice||s.price,"priceCurrency":"INR","itemCondition":"https://schema.org/NewCondition",
        "availability":s.discontinued?"https://schema.org/Discontinued":"https://schema.org/InStock","url":`${BASE}/scooters/${s.id}`,
        "seller":{"@type":"Organization","name":s.brand}},until?{"priceValidUntil":until}:{}),
      "review":Object.assign({"@type":"Review","name":`${s.fullName} ScootScore review`,"author":{"@type":"Organization","name":"EScooterwale","url":BASE},
        "reviewRating":{"@type":"Rating","ratingValue":s.score,"bestRating":10,"worstRating":0},
        "reviewBody":s.verdict||s.tagline},upd?{"datePublished":upd}:{},notes(s.bestFor)?{"positiveNotes":notes(s.bestFor)}:{},notes(s.avoidIf)?{"negativeNotes":notes(s.avoidIf)}:{})
    };
    document.getElementById('pgSchema').textContent = JSON.stringify(product);
  }

  // Header
  document.getElementById('bcBrand').textContent=s.brand;
  document.getElementById('bcName').textContent=s.name;
  document.getElementById('heroImg').src=s.heroImg;
  document.getElementById('heroImg').alt=`${s.brand} ${s.name} electric scooter`;
  document.getElementById('dBrand').textContent=s.brand;
  document.getElementById('dName').textContent=s.name;
  { const rr=String(s.realRange||'').replace(/\s*[–-]\s*/,' to ');
    document.getElementById('dLede').textContent=`${s.fullName} price is ${s.priceDisplay} ex-showroom, on-road from ${s.onRoadDisplay}. Claimed range ${s.range}, real range ${rr}, top speed ${s.speed}.`; }
  document.getElementById('dRatingRow').innerHTML=`${renderStars(s.score/2)}<span style="font-weight:700;font-size:14px;margin-left:4px">${s.score}/10</span><span style="font-size:13px;color:var(--ink-3);margin-left:4px">ScootScore</span>`;
  document.getElementById('dBadgeStrip').innerHTML=(s.discontinued?`<span class="badge badge-dark">Discontinued</span>`:'')+(s.score>=8.5?`<span class="badge badge-dark">Editor's Pick</span>`:'')+(s.subsidy&&s.subsidy.eligible?`<span class="badge badge-green">PM E-DRIVE eligible</span>`:`<span class="badge badge-amber">No PM E-DRIVE subsidy</span>`)+((s.tags||[]).includes('best-range')?`<span class="badge badge-amber">Long range</span>`:'');

  // Variants
  document.getElementById('variantRow').innerHTML=(s.variants||[]).map((v,i)=>`<div class="variant-pill ${i===s.variants.length-1?'active':''}" onclick="selectVariant(this,'${v.price}','${v.priceDisplay}','${v.range}')">${v.name}<br><small style="font-weight:400;color:inherit;opacity:.8">${v.priceDisplay}</small></div>`).join('');

  // Colours — guard missing colors field
  const colDots = document.getElementById('colourDots');
  if(s.colors && s.colors.length){
    colDots.style.display='flex'; colDots.style.gap='8px';
    s.colors.forEach((c,i)=>{
      const d=document.createElement('div');
      d.className='colour-dot'+(i===0?' active':'');
      d.style.background=c; d.title=(s.colorNames&&s.colorNames[i])||c;
      d.onclick=()=>{
        document.querySelectorAll('.colour-dot').forEach(x=>x.classList.remove('active'));
        d.classList.add('active');
        document.getElementById('colourName').textContent=(s.colorNames&&s.colorNames[i])||c;
      };
      colDots.appendChild(d);
    });
    document.getElementById('colourName').textContent=(s.colorNames&&s.colorNames[0])||s.colors[0];
  } else {
    const colRow = document.querySelector('.colour-row');
    if(colRow) colRow.style.display='none';
  }

  // Gallery thumbs: only distinct photos, hidden when there is just one
  const thumbImgs=[...new Set([s.heroImg,s.cardImg,...(s.gallery||[])].filter(Boolean))];
  const gThumbs=document.getElementById('galleryThumbs');
  gThumbs.style.display=thumbImgs.length<2?'none':'';
  gThumbs.innerHTML=thumbImgs.length<2?'':thumbImgs.map((src,i)=>`
    <div class="gallery-thumb ${i===0?'active':''}" onclick="setHeroImg('${src}',this)">
      <img src="${src}" alt="${s.name} view ${i+1}" loading="lazy"/>
    </div>`).join('');

  // Verdict
  document.getElementById('dVerdict').textContent=ex.verdict;

  // Scoot Score ring animation
  const score = ex.score;
  document.getElementById('dScore').textContent=score;
  const circumference = 251.2;
  const offset = circumference - (score / 10) * circumference;
  setTimeout(()=>{
    const ring = document.getElementById('scoreRingFill');
    if(ring) ring.style.strokeDashoffset = offset;
    // ring color by score
    const col = score>=8.5?'#16a663':score>=7?'#f5a623':'#e04040';
    if(ring) ring.style.stroke = col;
  }, 100);

  // Score bars in hero
  document.getElementById('scoreBarsMini').innerHTML=Object.entries(s.scores||{}).map(([k,v])=>`
    <div class="ssh-bar-row">
      <span class="ssh-bar-label">${k}</span>
      <div class="ssh-bar-track"><div class="ssh-bar-fill" style="width:${v*10}%"></div></div>
      <span class="ssh-bar-val">${v}</span>
    </div>`).join('');

  // Metrics
  document.getElementById('dMetrics').innerHTML=`
    <div class="metric"><div class="metric-val">${s.range}</div><div class="metric-label">Claimed range</div></div>
    <div class="metric"><div class="metric-val">${s.realRange}</div><div class="metric-label">${rrLabel(s)}</div></div>
    <div class="metric"><div class="metric-val">${s.speed}</div><div class="metric-label">Top speed</div></div>
    <div class="metric"><div class="metric-val">${s.charging}</div><div class="metric-label">Fast charge</div></div>
    <div class="metric"><div class="metric-val">${s.bootSpace||'—'}</div><div class="metric-label">Boot space</div></div>
    <div class="metric"><div class="metric-val">${s.weight||'—'}</div><div class="metric-label">Kerb weight</div></div>
    <div class="metric"><div class="metric-val">${s.battery||'—'}</div><div class="metric-label">Battery</div></div>
    <div class="metric"><div class="metric-val">${s.subsidy&&s.subsidy.eligible?'₹'+s.subsidy.amount.toLocaleString('en-IN'):'None'}</div><div class="metric-label">PM E-DRIVE subsidy</div></div>`;

  // Best For / Avoid If — redesigned
  const bestItems = (s.bestFor||[]).map(i=>`<div class="dbox-item"><span class="dbox-item-dot"></span><span>${i}</span></div>`).join('');
  const avoidItems = (s.avoidIf||[]).map(i=>`<div class="dbox-item"><span class="dbox-item-dot"></span><span>${i}</span></div>`).join('');
  document.getElementById('dDecision').innerHTML=`
    <div class="dbox-v2 best">
      <div class="dbox-v2-header">
        <div class="dbox-v2-icon">✓</div>
        <div class="dbox-v2-heading">Best For</div>
      </div>
      ${bestItems}
    </div>
    <div class="dbox-v2 avoid">
      <div class="dbox-v2-header">
        <div class="dbox-v2-icon">✕</div>
        <div class="dbox-v2-heading">Avoid If</div>
      </div>
      ${avoidItems}
    </div>`;

  // Kick off Amazon rating fetch
  // every ready comparison page with this model, so each comparison page is reachable from both models
  { const P=(typeof COMPARE_PAIRS!=='undefined'&&COMPARE_PAIRS)||[], ALL=(typeof SCOOTERS_ALL!=='undefined'?SCOOTERS_ALL:SCOOTERS_DB);
    const items=P.filter(k=>k.startsWith(s.id+'-vs-')||k.endsWith('-vs-'+s.id)).map(k=>{ const o=ALL.find(x=>x.id===(k.startsWith(s.id+'-vs-')?k.slice(s.id.length+4):k.slice(0,k.length-s.id.length-4))); return o?{k,o}:null; }).filter(Boolean);
    const el=document.getElementById('dH2H');
    if(el && items.length){ el.innerHTML=`<div class="h2h-hd">Head-to-head comparisons</div><div class="h2h-row">${items.map(({k,o})=>`<a class="h2h-link" href="/compare/${k}" translate="no">${s.name} vs ${o.fullName}</a>`).join('')}</div>`; el.hidden=false; } }

  renderOwnerVoices(s);

  // Specs — pass full scooter object for comprehensive table
  document.getElementById('specTable').innerHTML=buildSpecTable(s);

  // EMI tab
  hydrateEMI(s);

  // Buy panel (price figures are set by setPriceCity below)
  const em=SUBSIDY.emiModel; document.getElementById('emiStripNote').textContent=`${em.months} mo · ${em.annualRatePct}% · no down payment`;
  document.getElementById('buyBrandText').textContent=`Buy on ${s.brand.split(' ')[0]}`;
  document.getElementById('buyBrandLink').href=s.brandUrl;

  // Sticky bar
  document.getElementById('sbarName').textContent = s.brand + ' ' + s.name;
  renderCityPrices(s);
  const BL=(typeof BRAND_LINKS!=='undefined'&&BRAND_LINKS[s.brandSlug])||{}, br=BRANDS_DB.find(b=>b.id===s.brandSlug)||{};
  document.getElementById('dealerBtn').href=BL.dealer||br.website||s.brandUrl;
  if(BL.testRide){const tr=document.getElementById('testRideBtn'); tr.href=BL.testRide; tr.style.display='';}
  document.getElementById('sbarLink').href = s.brandUrl;
  document.getElementById('sbarLink').innerHTML = `
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
    Buy on ${s.brand.split(' ')[0]}
  `;
  const buyLogoEl=document.getElementById('buyBtnLogo');
  if(buyLogoEl) buyLogoEl.innerHTML=brandLogoHTML(s.brandSlug,26);
  document.getElementById('vsA').textContent=s.name;
  document.getElementById('addCompareBtn').href=`/compare?a=${s.id}`;
  document.getElementById('addCompareBtn').rel='nofollow'; // the compare tool with one model picked is not a page to index

  // Scores
  document.getElementById('scoreRows').innerHTML=Object.entries(s.scores||{}).map(([k,v])=>`
    <div class="score-row">
      <span class="score-label">${k}</span>
      <div class="score-track"><div class="score-fill" style="width:${v*10}%"></div></div>
      <span class="score-val">${v}</span>
    </div>`).join('');

  // Which one should you buy (brands with 3+ models)
  { const lm=document.getElementById('lineupMount'); if(lm&&typeof lineupHTML==='function') lm.innerHTML=lineupHTML(s.brandSlug,id); }
  // Quiz prompt and People also compared
  { const lp=(location.pathname.match(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/)/)||[''])[0];
    document.getElementById('qpModel').textContent=s.fullName||((s.brand||'')+' '+s.name);
    document.getElementById('quizPrompt').href=lp+'/match';
    const P=typeof COMPARE_PAIRS!=='undefined'?COMPARE_PAIRS:[], V={};
    ((typeof MOST_VIEWED!=='undefined'&&MOST_VIEWED.models)||[]).forEach(m=>V[m.id]=m.views);
    const mine=P.filter(k=>k.startsWith(id+'-vs-')||k.endsWith('-vs-'+id)).map(k=>{const o=k.startsWith(id+'-vs-')?k.slice(id.length+4):k.slice(0,k.length-id.length-4);return {k,o:SCOOTERS_DB.find(x=>x.id===o)}}).filter(x=>x.o)
      .sort((a,b)=>(V[b.o.id]||0)-(V[a.o.id]||0)||(b.o.score||0)-(a.o.score||0)).slice(0,4);
    // Marathi, Gujarati and Telugu readers: straight to the on-road prices in their big city
    const LC={'/mr':'pune','/gu':'ahmedabad','/te':'hyderabad'}[lp], cc=LC&&CITIES_DB.find(c=>c.id===LC);
    if(cc){const el=document.getElementById('langCityLink');el.hidden=false;el.href=`${lp}/cities/${cc.id}`;el.innerHTML=`<span>On-road prices in ${cc.name}</span> <span aria-hidden="true">→</span>`;}
    if(mine.length){document.getElementById('alsoComparedWrap').hidden=false;
      document.getElementById('alsoCompared').innerHTML=mine.map(x=>`<a class="also-cmp-link" href="${lp}/compare/${x.k}"><span translate="no">${s.name}</span> <em>vs</em> <span translate="no">${x.o.brand} ${x.o.name}</span><span class="also-cmp-go" aria-hidden="true">→</span></a>`).join('');}
  }

  // Similar
  const others=SCOOTERS_DB.filter(x=>x.id!==id).slice(0,3);
  document.getElementById('similarGrid').innerHTML=others.map(o=>`
    <a href="/scooters/${o.id}" class="sim-card">
      <div class="sim-img"><img src="${o.cardImg}" alt="${o.name}" loading="lazy" onerror="this.parentElement.style.background='var(--surf-3)'"/></div>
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

window.swTab = function(btn,id){
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-'+id).classList.add('active');
};

const id=window.__SW_ID__||new URLSearchParams(location.search).get('id')||'ola-electric-s1-pro-4-kwh';
hydratePage(id);

// Sticky bar scroll logic
(function(){
  const bar = document.getElementById('stickyBuyBar');
  const hero = document.querySelector('.product-hero-card');
  if(!bar || !hero) return;
  const obs = new IntersectionObserver(([e]) => {
    // Show bar when hero image is out of view
    bar.classList.toggle('visible', !e.isIntersecting);
  }, { threshold: 0.1 });
  obs.observe(hero);
})();
