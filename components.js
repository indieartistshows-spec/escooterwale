/* ============================================================
   components.js — Shared UI Helpers v6
   EScooterwale · CarWale-inspired · Mobile-first
   ============================================================ */

// ── RENDER HELPERS ─────────────────────────────────────────
function renderStars(r){
  const f=Math.floor(r),h=r%1>=.5?1:0,e=5-f-h;
  return '<span class="stars">'+'★'.repeat(f)+(h?'<span style="opacity:.5">★</span>':'')+'☆'.repeat(e)+'</span>'
}
function fmtViews(n){
  if(n>=100000) return (n/100000).toFixed(1)+'L';
  if(n>=1000)   return (n/1000).toFixed(0)+'K';
  return n.toString()
}
function fmtNum(n){ return n.toLocaleString('en-IN') }

// ── SCOOT-SCORE BADGE ─────────────────────────────────────
function scootScoreBadge(score, size='sm'){
  const s = parseFloat(score)||0;
  const pct = (s/10)*100;
  const color = s>=8.5?'#16c964':s>=7.5?'#22c55e':s>=6.5?'#f59e0b':'#ef4444';
  const label = s>=8.5?'Excellent':s>=7.5?'Great':s>=6.5?'Good':'Fair';
  if(size==='lg'){
    const r=44, circ=2*Math.PI*r, dash=circ*(pct/100);
    return `<div class="scoot-score-lg">
      <svg width="110" height="110" viewBox="0 0 110 110">
        <circle cx="55" cy="55" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="8"/>
        <circle cx="55" cy="55" r="${r}" fill="none" stroke="${color}" stroke-width="8"
          stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}"
          stroke-linecap="round"
          transform="rotate(-90 55 55)"
          style="transition:stroke-dasharray 1s ease"/>
        <text x="55" y="50" text-anchor="middle" fill="#fff" font-size="26" font-weight="900" font-family="'proxima-nova','Nunito Sans',sans-serif">${s.toFixed(1)}</text>
        <text x="55" y="65" text-anchor="middle" fill="rgba(255,255,255,.5)" font-size="10" font-weight="600" font-family="'proxima-nova','Nunito Sans',sans-serif">/10</text>
      </svg>
      <div class="ss-label" style="color:${color}">${label}</div>
      <div class="ss-sub">ScootScore</div>
    </div>`;
  }
  // Small badge for cards
  return `<div class="scoot-score-badge" style="--score-color:${color}" title="ScootScore: ${s}/10 — ${label}">
    <span class="ss-num">${s.toFixed(1)}</span>
    <span class="ss-denom">/10</span>
  </div>`;
}

// ── SCOOTER SVG FALLBACK ────────────────────────────────────
function scooterSVG(color='#16a663', w=180, h=110){
  return `<svg width="${w}" height="${h}" viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="38" cy="88" rx="20" ry="20" stroke="${color}" stroke-width="4" fill="${color}" fill-opacity=".1"/>
    <ellipse cx="38" cy="88" rx="9" ry="9" fill="${color}" opacity=".4"/>
    <ellipse cx="142" cy="88" rx="20" ry="20" stroke="${color}" stroke-width="4" fill="${color}" fill-opacity=".1"/>
    <ellipse cx="142" cy="88" rx="9" ry="9" fill="${color}" opacity=".4"/>
    <path d="M38 68 L60 32 L118 32 L140 68" stroke="${color}" stroke-width="4.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    <rect x="65" y="16" width="42" height="20" rx="6" fill="${color}" opacity=".18"/>
    <rect x="65" y="16" width="42" height="20" rx="6" stroke="${color}" stroke-width="2"/>
    <path d="M86 22 L90 16 L94 22 L90 28Z" fill="${color}"/>
    <line x1="38" y1="68" x2="142" y2="68" stroke="${color}" stroke-width="3" opacity=".3"/>
    <line x1="86" y1="32" x2="86" y2="16" stroke="${color}" stroke-width="2"/>
  </svg>`;
}

// ── BRAND LOGO — local PNGs, SVG fallback for missing ───────
const BRAND_LOGO_DATA = {
  'ola-electric':{accent:'#16a663',short:'OLA',bg:'dark',circle:'#111111',src48:'/images/logos/ola-electric-48.webp',src96:'/images/logos/ola-electric-96.webp'},
  'ather-energy':{accent:'#2563eb',short:'ATH',bg:'dark',circle:'#111111',src48:'/images/logos/ather-energy-48.webp',src96:'/images/logos/ather-energy-96.webp'},
  'tvs-motor':{accent:'#f59e0b',short:'TVS',bg:'dark',circle:'#111111',src48:'/images/logos/tvs-motor-48.webp',src96:'/images/logos/tvs-motor-96.webp'},
  'bajaj-chetak':{accent:'#7c3aed',short:'BAJ',bg:'light',circle:'#ffffff',src48:'/images/logos/bajaj-chetak-48.webp',src96:'/images/logos/bajaj-chetak-96.webp'},
  'hero-vida':{accent:'#dc2626',short:'VDA',bg:'light',circle:'#ffffff',src48:'/images/logos/hero-vida-48.webp',src96:'/images/logos/hero-vida-96.webp'},
  'ampere':{accent:'#f97316',short:'AMP',bg:'light',circle:'#ffffff',src48:'/images/logos/ampere-48.webp',src96:'/images/logos/ampere-96.webp'},
  'bgauss':{accent:'#1e40af',short:'BGS',bg:'light',circle:'#ffffff',src48:'/images/logos/bgauss-48.webp',src96:'/images/logos/bgauss-96.webp'},
  'bounce-infinity':{accent:'#f59e0b',short:'BNC',bg:'light',circle:'#ffffff',src48:'/images/logos/bounce-infinity-48.webp',src96:'/images/logos/bounce-infinity-96.webp'},
  'pure-ev':{accent:'#10b981',short:'PRE',bg:'dark',circle:'#111111',src48:'/images/logos/pure-ev-48.webp',src96:'/images/logos/pure-ev-96.webp'},
  'okinawa':{accent:'#0ea5e9',short:'OKI',bg:'light',circle:'#ffffff',src48:'/images/logos/okinawa-48.webp',src96:'/images/logos/okinawa-96.webp'},
  'simple-energy':{accent:'#a78bfa',short:'SIM',bg:'dark',circle:'#4c1d95',src48:null,src96:null},
  'okaya-ev':      {accent:'#38bdf8',short:'OKY',bg:'dark',circle:'#0c4a6e',src48:null,src96:null},
  'honda':         {accent:'#ef4444',short:'HON',bg:'dark',circle:'#991b1b',src48:null,src96:null},
  'suzuki':        {accent:'#60a5fa',short:'SUZ',bg:'dark',circle:'#1e3a8a',src48:null,src96:null},
  'kinetic-watts-volts':{accent:'#fbbf24',short:'KIN',bg:'dark',circle:'#92400e',src48:null,src96:null},
  'lectrix':       {accent:'#4ade80',short:'LEC',bg:'dark',circle:'#14532d',src48:null,src96:null},
  'vlf':           {accent:'#f87171',short:'VLF',bg:'dark',circle:'#7f1d1d',src48:null,src96:null},
};

/* The visitor's city. There is no default city: prices are national ex-showroom until the
   visitor picks one (scooter page city list, a city page, or the quiz pincode). The pick is
   remembered in this browser and sent to GA as "city_selected" (city, page, how). */
function swGetCity(){ try{ const c=localStorage.getItem('sw_city'); return c&&typeof CITIES_DB!=='undefined'&&CITIES_DB.some(x=>x.id===c)?c:null; }catch(e){ return null; } }
function swSetCity(id, how, quiet){
  if(!id) return;
  const prev=swGetCity();
  try{ localStorage.setItem('sw_city',id); }catch(e){}
  // quiet: the city was set by the page itself (opening a city page), not picked by the visitor,
  // so it is remembered for prices but not counted in GA as a choice
  if(prev!==id && !quiet){
    try{ if(typeof gtag==='function') gtag('event','city_selected',{city:id,previous_city:prev||'none',how:how||'picker',page_path:location.pathname.replace(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/,'')||'/'}); }catch(e){}
  }
  try{ document.dispatchEvent(new CustomEvent('sw-city',{detail:{city:id,how}})); }catch(e){}
}

function brandLogoHTML(slug, sz=28){
  const d = BRAND_LOGO_DATA[slug];
  if(!d){
    return `<span style="display:inline-flex;align-items:center;justify-content:center;width:${sz}px;height:${sz}px;border-radius:50%;background:#e5e7eb;color:#374151;font-size:${Math.round(sz*.33)}px;font-weight:800;flex-shrink:0">EV</span>`;
  }
  const br  = sz >= 40 ? '50%' : '10px';
  const src = sz >= 72 ? d.src96 : d.src48;
  // Shadow: light circles get dark shadow to show on dark bg; dark circles get subtle glow
  const shadow = d.bg==='light'
    ? '0 0 0 1.5px rgba(0,0,0,.12), 0 1px 5px rgba(0,0,0,.18)'
    : '0 0 0 1.5px rgba(255,255,255,.10), 0 1px 5px rgba(0,0,0,.35)';

  if(src){
    return `<span style="display:inline-flex;align-items:center;justify-content:center;width:${sz}px;height:${sz}px;border-radius:${br};overflow:hidden;flex-shrink:0;background:${d.circle};box-shadow:${shadow}">
      <img src="${src}" width="${sz}" height="${sz}" alt="${d.short}" loading="lazy" decoding="async" style="width:${sz}px;height:${sz}px;object-fit:contain;display:block"/>
    </span>`;
  }
  // Text fallback
  return `<span style="display:inline-flex;align-items:center;justify-content:center;width:${sz}px;height:${sz}px;border-radius:${br};background:${d.circle};box-shadow:${shadow};color:${d.accent};font-size:${Math.round(sz*.33)}px;font-weight:900;letter-spacing:-.02em;flex-shrink:0">${d.short}</span>`;
}

// ── SCOOTER CARD HTML (CarWale-style, ScootScore prominent) ──
// Real range: our own test, or an estimate until we test it (data/scooters.json realRangeEstimated)
function rrEst(s){return !!(s&&s.realRangeEstimated)}
function rrLabel(s){return 'Real range'} // no tested or estimated marks (GK, Dec 2026: no claims anywhere)
function rrShort(s){return 'Real range'}
function rrTag(s){return ''}
const RR_NOTE='Worked out from the claimed range.';

function scooterCardHTML(s, opts={}){
  const {showCompare=true, extraClass=''} = opts;
  const score = s.score||0;
  const scoreColor = score>=8.5?'#16c964':score>=7.5?'#22c55e':score>=6.5?'#f59e0b':'#ef4444';
  const badgeMap = {'popular':'Popular','top-rated':'Top Rated','new':'New','trending':'Trending','editor-pick':'Editor Pick'};
  const badgeLabel = s.badge ? (badgeMap[s.badge]||s.badge) : null;

  return `
  <div class="scooter-card ${extraClass}" data-id="${s.id}" onclick="window.location='/scooters/${s.id}'" role="button" tabindex="0" style="cursor:pointer">
    <div class="sc-img-wrap">
      <img src="${s.cardImg}"
           alt="${s.brand} ${s.name} electric scooter price India 2026"
           loading="lazy"
           onerror="this.onerror=null;this.style.display='none';var fb=this.parentElement.querySelector('.sc-img-fb');if(fb){fb.style.display='flex';}"
           class="sc-photo"/>
      <div class="sc-img-fb" style="display:none;background:linear-gradient(135deg,${s.accentColor}22,${s.accentColor}08)">
        ${scooterSVG(s.accentColor, 140, 86)}
      </div>
      ${badgeLabel ? `<div class="sc-badge-pill">${badgeLabel}</div>` : ''}
      <div class="sc-score-corner" style="--sc:${scoreColor}">
        <div class="sc-score-num">${score.toFixed(1)}</div>
        <div class="sc-score-label">Score</div>
      </div>
    </div>
    <div class="sc-body">
      <div class="sc-brand-row">
        ${brandLogoHTML(s.brandSlug, 28)}
        <span class="sc-brand-name">${s.brand}</span>
        <span class="sc-variant-pill">${s.battery||''}</span>
      </div>
      <div class="sc-name">${s.name}</div>
      <div class="sc-tagline">${s.tagline||''}</div>
      <div class="sc-price-row">
        <span class="sc-price">${s.priceDisplay}</span>
        <span class="sc-emi">EMI from ₹${fmtNum(s.emiFrom||Math.round((s.price||0)*.028))}/mo</span>
      </div>
      <div class="sc-specs-grid">
        <div class="sc-spec-item">
          <div class="sc-spec-val">${s.realRange||s.range||'—'}</div>
          <div class="sc-spec-key">${rrShort(s)}</div>
        </div>
        <div class="sc-spec-item">
          <div class="sc-spec-val">${s.speed||'—'}</div>
          <div class="sc-spec-key">Top Speed</div>
        </div>
        <div class="sc-spec-item">
          <div class="sc-spec-val">${s.charging||'—'}</div>
          <div class="sc-spec-key">Charge</div>
        </div>
        <div class="sc-spec-item">
          <div class="sc-spec-val">${s.bootSpace||'—'}</div>
          <div class="sc-spec-key">Boot</div>
        </div>
      </div>
      <div class="sc-verdict-preview">${(s.verdict||'').substring(0,90)}${(s.verdict||'').length>90?'…':''}</div>
      <div class="sc-actions" onclick="event.stopPropagation()">
        <a href="/scooters/${s.id}"><button class="btn btn-outline sc-btn">Full review</button></a>
        <a href="${s.brandUrl}" target="_blank" rel="noopener noreferrer">
          <button class="btn btn-primary sc-btn" style="display:flex;align-items:center;justify-content:center;gap:6px">
            ${brandLogoHTML(s.brandSlug,18)}
            <span>Buy ↗</span>
          </button>
        </a>
      </div>
    </div>
  </div>`;
}

// ── COMPARE TRAY ────────────────────────────────────────────
let compareList = JSON.parse(localStorage.getItem('sw_compare')||'[]');

function saveCompare(){ try{localStorage.setItem('sw_compare',JSON.stringify(compareList))}catch(e){} }

function addToCompare(id, e){
  if(e) e.stopPropagation();
  if(compareList.includes(id)){ compareList=compareList.filter(x=>x!==id); }
  else if(compareList.length>=2){ alert('Max 2 scooters. Remove one first.'); return; }
  else{ compareList.push(id); }
  saveCompare(); updateCompareTray();
}

function removeFromCompare(id){ compareList=compareList.filter(x=>x!==id); saveCompare(); updateCompareTray(); }

function updateCompareTray(){
  const tray=document.getElementById('compareTrayMount');
  if(!tray) return;
  if(!compareList.length){ tray.innerHTML=''; return; }
  const a=compareList[0]||null, b=compareList[1]||null;
  if(typeof SCOOTERS_DB==='undefined') return;
  const ALL=typeof SCOOTERS_ALL!=='undefined'?SCOOTERS_ALL:SCOOTERS_DB;
  const sa=a?ALL.find(x=>x.id===a):null;
  const sb=b?ALL.find(x=>x.id===b):null;
  tray.innerHTML=`<div class="compare-tray">
    <div class="ct-slots">
      <div class="ct-slot ${sa?'filled':''}">
        ${sa?`<img src="${sa.cardImg}" alt="${sa.name}" onerror="this.style.display='none'"/>
              <span>${sa.brand} ${sa.name}</span>
              <button onclick="removeFromCompare('${sa.id}')" aria-label="Remove">✕</button>`
           :'<span style="color:var(--ink-4)">+ Add scooter</span>'}
      </div>
      <div class="ct-vs">VS</div>
      <div class="ct-slot ${sb?'filled':''}">
        ${sb?`<img src="${sb.cardImg}" alt="${sb.name}" onerror="this.style.display='none'"/>
              <span>${sb.brand} ${sb.name}</span>
              <button onclick="removeFromCompare('${sb.id}')" aria-label="Remove">✕</button>`
           :'<span style="color:var(--ink-4)">+ Add scooter</span>'}
      </div>
    </div>
    ${compareList.length===2?`<a href="${swCompareHref(compareList[0],compareList[1])}"><button class="btn btn-primary ct-go">Compare →</button></a>`:''}
    <button class="ct-clear" onclick="compareList=[];saveCompare();updateCompareTray()" aria-label="Clear all">✕</button>
  </div>`;
}

function compareTrayHTML(){ return '<div id="compareTrayInner"></div>'; }

// ── NAV HTML ─────────────────────────────────────────────────
/* Language switcher: English base + 8 Indian languages. Goes to the same page in
   the chosen language. No automatic redirect by browser language. */
const SW_LANGS=[['en','English'],['hi','हिन्दी'],['mr','मराठी'],['ta','தமிழ்'],['te','తెలుగు'],['kn','ಕನ್ನಡ'],['gu','ગુજરાતી'],['bn','বাংলা'],['or','ଓଡ଼ିଆ']];
function langSelectHTML(){
  const cur=window.__SW_LANG__||'en';
  // only languages that are fully translated are offered (SW_CONFIG.langsLive, set at build)
  let live=[];try{live=(typeof SW_CONFIG!=='undefined'&&SW_CONFIG.langsLive)||[]}catch(e){}
  if(cur!=='en'&&!live.includes(cur))live=live.concat(cur);
  if(!live.length)return '';
  const opts=SW_LANGS.filter(([c])=>c==='en'||live.includes(c));
  return `<label class="lang-sel-wrap" translate="no"><select class="lang-sel" aria-label="Language" onchange="swLang(this.value)">${opts.map(([c,n])=>`<option value="${c}"${c===cur?' selected':''}>${n}</option>`).join('')}</select></label>`;
}
function swLang(l){
  const path=location.pathname.replace(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/,'')||'/';
  try{localStorage.setItem('sw_lang',l)}catch(e){}
  location.href=(l==='en'?path:'/'+l+(path==='/'?'':path))+location.hash;
}
/* Redesign 2026: the top bar's language and search buttons open these sheets. The language sheet lists
   the same live languages as the old select (swLang does the switch); search goes to /listings?q=,
   the all-scooters search that already exists. */
function swLangLive(){
  const cur=window.__SW_LANG__||'en';
  let live=[];try{live=(typeof SW_CONFIG!=='undefined'&&SW_CONFIG.langsLive)||[]}catch(e){}
  if(cur!=='en'&&!live.includes(cur))live=live.concat(cur);
  return SW_LANGS.filter(([c])=>c==='en'||live.includes(c));
}
const SW_LANG_EN={en:'English',hi:'Hindi',mr:'Marathi',ta:'Tamil',te:'Telugu',kn:'Kannada',gu:'Gujarati',bn:'Bengali',or:'Odia'};
function rdSheetsHTML(){
  const cur=window.__SW_LANG__||'en', langs=swLangLive();
  const lp=cur==='en'?'':'/'+cur;
  return `${langs.length>1?`<div class="rd-sheet" id="rdLangSheet" hidden onclick="if(event.target===this)rdClose(this.id)"><div class="rd-sheet-in" role="dialog" aria-modal="true" aria-labelledby="rdLangH">
      <div class="rd-sheet-hd"><div><p class="rd-sheet-t" id="rdLangH">Choose your language</p><p>The whole site switches. Prices and specs stay the same.</p></div><button type="button" class="rd-x" aria-label="Close" onclick="rdClose('rdLangSheet')">×</button></div>
      <div class="rd-langs" translate="no">${langs.map(([c,n])=>`<button type="button" class="rd-lang" lang="${c}" aria-current="${c===cur}" onclick="swLang('${c}')">${n}<small>${SW_LANG_EN[c]}</small></button>`).join('')}</div>
    </div></div>`:''}
    <div class="rd-sheet" id="rdSearchSheet" hidden onclick="if(event.target===this)rdClose(this.id)"><div class="rd-sheet-in" role="dialog" aria-modal="true" aria-labelledby="rdSearchH">
      <div class="rd-sheet-hd"><div><p class="rd-sheet-t" id="rdSearchH">Search scooters</p><p>A model, a brand, or what you need, like family or best range.</p></div><button type="button" class="rd-x" aria-label="Close" onclick="rdClose('rdSearchSheet')">×</button></div>
      <form class="rd-search" action="${lp}/listings" method="get" role="search"><input type="search" name="q" id="rdSearchQ" aria-label="Search a scooter or brand" placeholder="Search a scooter or brand" autocomplete="off"/><button type="submit">Search</button></form>
    </div></div>`;
}
function rdOpen(id){
  const s=document.getElementById(id); if(!s) return; s.hidden=false; document.body.classList.add('sw-pop-open');
  const f=s.querySelector('input,button.rd-lang[aria-current="true"],button'); if(f) setTimeout(()=>{try{f.focus()}catch(e){}},30);
  try{window.gtag&&gtag('event','icon_click',{icon_name:id==='rdLangSheet'?'nav-language':'nav-search',page_path:location.pathname.replace(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/,'')||'/'});}catch(e){}
}
function rdClose(id){ const s=document.getElementById(id); if(s) s.hidden=true; document.body.classList.remove('sw-pop-open'); }
document.addEventListener('keydown',e=>{ if(e.key==='Escape') document.querySelectorAll('.rd-sheet:not([hidden])').forEach(s=>rdClose(s.id)); });
function navHTML(active='home'){
  const links=[
    {id:'home',label:'Home',href:'/'},
    {id:'listings',label:'All Scooters',href:'/listings'},
    {id:'compare',label:'Compare',href:'/compare'},
    {id:'best',label:'Best For',href:'/best'},
    {id:'trending',label:'Trending',href:'/trending'},
    {id:'launches',label:'Launches',href:'/launches'},
    {id:'emi',label:'EMI Calc',href:'/emi'},
  ];
  return `<nav class="nav" role="navigation" aria-label="Main navigation">
    <div class="container nav-inner">
      <a href="/" class="nav-logo" aria-label="EScooterwale home">
        <img src="/images/escooterwale_logo-72.webp" alt="EScooterwale logo" class="nav-logo-img" width="36" height="36" />
        <span class="nav-logo-text"><strong>EScooter</strong><em>wale</em></span>
      </a>
      <div class="nav-links" role="list">
        ${links.map(l=>`<a href="${l.href}" class="nav-link${l.id===active?' active':''}" role="listitem">${l.label}</a>`).join('')}
      </div>
      ${langSelectHTML()}
      <div class="nav-tools">
        ${swLangLive().length>1?`<button type="button" class="nav-ic" id="rdLangBtn" aria-label="Language: ${(SW_LANGS.find(([c])=>c===(window.__SW_LANG__||'en'))||['','English'])[1]}" aria-haspopup="dialog" onclick="rdOpen('rdLangSheet')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg><span translate="no">${(window.__SW_LANG__||'en').toUpperCase()}</span></button>`:''}
        <button type="button" class="nav-ic" id="rdSearchBtn" aria-label="Search" aria-haspopup="dialog" onclick="rdOpen('rdSearchSheet')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></button>
        <button type="button" class="nav-price sw-onroad-btn" data-cta-location="nav-price">Get best price</button>
      </div>
      <button class="hamburger" id="navToggle" onclick="toggleMenu()" aria-label="Menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
    <div class="mobile-menu" id="mobileMenu" role="navigation" aria-label="Mobile navigation">
      ${links.map(l=>`<a href="${l.href}" class="mob-link${l.id===active?' active':''}">${l.label}</a>`).join('')}
    </div>
  </nav>
  ${rdSheetsHTML()}
  <nav class="mob-tab-bar" aria-label="Mobile tab navigation">
    <a href="/" class="mob-tab${active==='home'?' mob-tab--active':''}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"/><path d="M9 21V12h6v9"/></svg>
      <span>Home</span>
    </a>
    <a href="/listings" class="mob-tab${active==='listings'?' mob-tab--active':''}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="7" cy="17" rx="2.5" ry="2.5"/><ellipse cx="17" cy="17" rx="2.5" ry="2.5"/><path d="M4.5 17H3V9l3-5h9l2 3h1.5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H19.5"/><path d="M9.5 17h5"/><path d="M6 9h12"/></svg>
      <span>Scooters</span>
    </a>
    <a href="/compare" class="mob-tab${active==='compare'?' mob-tab--active':''}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
      <span>Compare</span>
    </a>
    <a href="/trending" class="mob-tab${active==='trending'?' mob-tab--active':''}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
      <span>Trending</span>
    </a>
    <a href="/emi" class="mob-tab${active==='emi'?' mob-tab--active':''}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/><path d="M7 8h.01M7 12h.01M7 16h.01"/></svg>
      <span>EMI</span>
    </a>
  </nav>`;
}

function toggleMenu(){
  const m=document.getElementById('mobileMenu');
  const b=document.getElementById('navToggle');
  if(!m||!b) return;
  const open=m.classList.toggle('open');
  b.setAttribute('aria-expanded', open);
}

// ── SEO LINK DIRECTORY (below the footer) ────────────────────
// Every model, grouped by brand: buy from the brand, on BikeDekho, on BikeWale,
// compare on EVIndia and on EScooterwale. Links come from data/aggregator-links.json,
// which the weekly job checks; a model without a checked page uses the site's brand page.
function seoLinksHTML(){
  if(typeof SCOOTERS_DB==='undefined')return '';
  const L=(typeof AGG_LINKS!=='undefined'&&AGG_LINKS.families)||{};
  const brands=(typeof BRANDS_DB!=='undefined'?BRANDS_DB:[]);
  const fam=new Map();
  SCOOTERS_DB.forEach(s=>{const base=s.name.replace(/\s*[\d.]+\s*kWh$/i,'').trim(),k=s.brandSlug+'|'+base;if(!fam.has(k))fam.set(k,{k,brand:s.brandSlug,base,first:s});});
  const utm=(u,c)=>{try{const x=new URL(u);x.searchParams.set('utm_source','escooterwale');x.searchParams.set('utm_medium','referral');x.searchParams.set('utm_campaign','footer_directory');x.searchParams.set('utm_content',c);return x.toString()}catch(e){return u}};
  const ext=(u,t,type,brand)=>`<a href="${u}" target="_blank" rel="noopener" data-out="${type}"${brand?` data-brand="${brand}"`:''}>${t}</a>`;
  const groups={};fam.forEach(f=>{(groups[f.brand]=groups[f.brand]||[]).push(f)});
  const body=Object.entries(groups).map(([bid,list])=>{
    const b=brands.find(x=>x.id===bid)||{},bname=b.shortName||b.name||list[0].first.brand;
    const rows=list.map(f=>{
      const s=f.first,l=L[f.k]||{},last=bname.split(' ').pop(),nm=f.base.toLowerCase().startsWith(last.toLowerCase())?`${bname.split(' ').slice(0,-1).join(' ')} ${f.base}`.trim():`${bname} ${f.base}`;
      const bw=(l.bikewale&&l.bikewale.url)||'https://www.bikewale.com/electric-bikes/';
      const bd=(l.bikedekho&&l.bikedekho.url)||'https://www.bikedekho.com/electric-bikes';
      const ev=(l.evindia&&l.evindia.url)||'https://evindia.online/';
      return `<li><a class="sl-model" translate="no" href="/scooters/${s.id}">${nm}</a>: `+
        (s.brandUrl?ext(utm(s.brandUrl,s.id),'Buy from '+bname,'brand',bid)+' · ':'')+
        ext(bd,'Buy on BikeDekho','aggregator')+' · '+ext(bw,'Buy on BikeWale','aggregator')+' · '+
        ext(ev,'Compare on EVIndia','aggregator')+' · '+(h=>`<a href="${h}"${h.includes('?')?' rel="nofollow"':''}>Compare on EScooterwale</a></li>`)(swCompareFor(s.id));
    }).join('');
    return `<div class="sl-brand"><h4><a href="/brands/${bid}">${bname} electric scooters</a></h4><ul>${rows}</ul></div>`;
  }).join('');
  return `<section class="seo-links" aria-label="Where to buy and compare every electric scooter"><div class="container"><h3>Buy and compare every electric scooter in India</h3><div class="sl-grid">${body}</div></div></section>`;
}

// ── FOOTER HTML ──────────────────────────────────────────────
function footerHTML(){
  return `<footer class="footer">
    <div class="container">
      <div class="footer-grid">

        <!-- Brand column -->
        <div class="footer-brand">
          <div class="footer-logo">
            <img src="/images/escooterwale_logo-72.webp" alt="EScooterwale" class="footer-logo-img" loading="lazy" width="32" height="32" />
            <span><strong>EScooter</strong><em>wale</em></span>
          </div>
          <p style="font-size:13px;line-height:1.7;color:rgba(255,255,255,.55);max-width:260px;margin:10px 0 12px">Compare electric scooter prices, range and specs across India, and get the on-road price from dealers near you.</p>
        </div>

        <!-- Explore -->
        <div class="footer-col">
          <h3>Explore</h3>
          <a href="/listings">All Scooters</a>
          <a href="/compare">Compare Models</a>
          <a href="/best">Best For You</a>
          <a href="/trending">Trending Now</a>
          <a href="/electric-scooter-price">EV Scooter Price List</a>
          <a href="/best/under-1-lakh">Electric Scooter Under 1 Lakh</a>
          <a href="/launches">Upcoming Launches</a>
          <a href="/city">Prices by City</a>
        </div>

        <!-- Tools & Guides -->
        <div class="footer-col">
          <h3>Tools & Guides</h3>
          <a href="/emi">EMI Calculator</a>
          <a href="/guide-real-range">Real Range Guide</a>
          <a href="/guide-battery-types">Battery Types</a>
          <a href="/guide-subsidy">Subsidy Guide</a>
          <a href="/guide-service-network">Service Network</a>
          <a href="/guide-100-km-daily">Best for 100 km a Day</a>
          <a href="/guide-emi-down-payment">EMI and Down Payment</a>
          <a href="/guide-on-road-price">On-Road Price Explained</a>
        </div>

        <!-- Top Brands -->
        <div class="footer-col">
          <h3>Top Brands</h3>
          <a href="/brands/ola-electric">Ola Electric</a>
          <a href="/brands/ather-energy">Ather Energy</a>
          <a href="/brands/tvs-motor">TVS iQube</a>
          <a href="/brands/bajaj-chetak">Bajaj Chetak</a>
          <a href="/brands/hero-vida">Hero Vida</a>
          <a href="/brands/ampere">Ampere</a>
        </div>

        <!-- Community -->
        <div class="footer-col">
          <h3>Community</h3>
          <a href="/yellow-brother" class="footer-yb-link">Yellow Brother</a>
          <a href="/trending#socials">Brand Socials</a>
          <a href="/trending#videos">YouTube Reviews</a>
          <a href="/trending#read">Read Before You Buy</a>
        </div>

      </div>

      ${(()=>{const l=swLangLive(),cur=window.__SW_LANG__||'en';return l.length>1?`<div class="rd-foot-langs" translate="no" role="group" aria-label="Language">${l.map(([c,n])=>`<a href="#" role="button" lang="${c}" aria-current="${c===cur}" onclick="swLang('${c}');return false">${n}</a>`).join('')}</div>`:''})()}
      <div class="footer-bottom">
        <span>© 2026 EScooterwale. Prices are ex-showroom<span data-sw="priceCityIn"></span>. Data updated <span data-sw="updated">October 2026</span>.</span>
        <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
          <span>Not affiliated with any EV manufacturer.</span>
          <a href="/terms" style="color:rgba(255,255,255,.6);font-size:12px">Terms</a>
          <a href="/privacy" style="color:rgba(255,255,255,.6);font-size:12px">Privacy</a>
          <a href="/yellow-brother" style="color:var(--amber);font-weight:700;font-size:12px;text-decoration:none">Yellow Brother Blog</a>
        </div>
      </div>
    </div>
  </footer>`+seoLinksHTML();
}

// ── LAZY IMAGE OBSERVER ──────────────────────────────────────
function initLazyImages(){
  if('IntersectionObserver' in window){
    const obs=new IntersectionObserver((entries)=>{
      entries.forEach(en=>{
        if(en.isIntersecting){
          const img=en.target;
          if(img.dataset.src){ img.src=img.dataset.src; }
          img.classList.add('loaded');
          obs.unobserve(img);
        }
      });
    },{rootMargin:'200px'});
    document.querySelectorAll('img.lazy').forEach(i=>obs.observe(i));
  } else {
    document.querySelectorAll('img.lazy').forEach(i=>i.classList.add('loaded'));
  }
}

/* "Most viewed this week": top 5 scooters by real views last week (data/most-viewed.json,
   refreshed every Monday from Google Analytics). Pages add <div data-most-viewed></div>. */
function mostViewedHTML(n=5){
  const mv=(typeof MOST_VIEWED!=='undefined'&&MOST_VIEWED.models)||[];
  const list=mv.map(m=>SCOOTERS_DB.find(s=>s.id===m.id&&!s.discontinued)).filter(Boolean).slice(0,n);
  if(!list.length) return '';
  const lp=(location.pathname.match(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/)||[''])[0];
  return `<div class="mv-strip"><div class="mv-hd"><div><div class="eyebrow">Most viewed last week</div><div class="mv-sub">What buyers opened most on EScooterwale last week</div></div></div>
    <div class="mv-row">${list.map((s,i)=>`<a class="mv-card" href="${lp}/scooters/${s.id}"><span class="mv-rank">${i+1}</span><img src="${s.cardImg||s.heroImg}" alt="${s.fullName||s.name}" loading="lazy" width="120" height="120"/><span class="mv-brand" translate="no">${s.shortBrand||s.brand}</span><span class="mv-name" translate="no">${s.name}</span><span class="mv-price">${s.priceDisplay||''}</span></a>`).join('')}</div></div>`;
}
function initMostViewed(){ document.querySelectorAll('[data-most-viewed]').forEach(el=>{ if(!el.innerHTML.trim()) el.innerHTML=mostViewedHTML(+el.dataset.mostViewed||5); }); }

/* "Which one should you buy?": every model of a brand side by side with quick picks, worked
   out from the data, plus short family notes and FAQs from data/model-notes.json.
   Used on brand pages and on model pages of brands with 3 or more models. */
function lineupHTML(brandSlug, currentId){
  const ms=SCOOTERS_DB.filter(s=>s.brandSlug===brandSlug&&!s.discontinued).sort((a,b)=>a.price-b.price);
  if(ms.length<3) return '';
  const N=(typeof MODEL_NOTES!=='undefined'&&MODEL_NOTES[brandSlug])||{};
  const lp=(location.pathname.match(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/)||[''])[0];
  const num=v=>parseFloat(String(v||'').match(/[\d.]+/))||0, lo=s=>num(s.realRange)||num(s.range)*0.75;
  const bn=(typeof BRANDS_DB!=='undefined'&&(BRANDS_DB.find(b=>b.id===brandSlug)||{}).shortName)||ms[0].brand;
  const link=s=>`<a href="${lp}/scooters/${s.id}" translate="no">${s.name}</a>`;
  const best=(f,dir=1)=>ms.reduce((a,b)=>(f(b)-f(a))*dir>0?b:a);
  const picks=[['Lowest price',best(s=>s.price,-1)],['Longest real range',best(lo)],['Fastest',best(s=>num(s.speed))],['Biggest boot',best(s=>num(s.bootSpace))]];
  if(ms[0].mp) picks.push(['Best value for money',best(s=>s.mp?s.mp.value:0)]);
  const seen=new Set(), quick=picks.filter(([l,s])=>{const k=l+s.id;if(seen.has(k))return false;seen.add(k);return true});
  for(const d of [30,60,90]){const s=ms.find(x=>lo(x)>=d*1.1);if(s) quick.push([`For rides up to ${d} km a day`,s]);}
  const fam=(N.families||[]).filter(f=>ms.some(s=>s.id.includes(f.match)));
  return `<section class="lu"><h2 class="lu-h">Which ${bn} should you buy?</h2><p class="lu-sub">Every model side by side, with real range figures. Pick by the way you ride.</p>
  <div class="lu-scroll"><table class="lu-t"><thead><tr><th>Model</th><th>Ex-showroom</th><th>Real range</th><th>Top speed</th><th>Boot</th></tr></thead><tbody>
  ${ms.map(s=>`<tr${s.id===currentId?' class="lu-cur"':''}><td>${link(s)}</td><td>${s.priceDisplay}</td><td>${(s.realRange||'').replace(/\s*[–—-]\s*/,' to ')} ${rrTag(s)}</td><td>${s.speed}</td><td>${s.bootSpace}</td></tr>`).join('')}
  </tbody></table></div>
  <div class="lu-picks">${quick.map(([l,s])=>`<div class="lu-pick"><span>${l}</span>${link(s)}</div>`).join('')}</div>
  ${fam.length?`<div class="lu-fam">${fam.map(f=>`<div class="lu-fam-i"><b translate="no">${f.name}</b><span>${f.text}</span></div>`).join('')}</div>`:''}
  ${(N.faq||[]).length?`<div class="lu-faq">${N.faq.map(x=>`<details><summary>${x.q}</summary><p>${x.a}</p></details>`).join('')}</div>`:''}
  </section>`;
}

/* Search-intent helpers (SEO, Oct 2026): a visible FAQ block plus matching FAQPage schema,
   and the brand price list with the top and cheapest model. Search Console showed people
   searching "<brand> electric scooter price", "<brand> top model price", "all model price". */
function seoFaqHTML(items, title){
  if(!items||!items.length) return '';
  return `<section class="seo-faq"><h2>${title||'Common questions'}</h2>${items.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`;
}
function seoInjectFaq(items, id){
  try{
    const strip=t=>String(t).replace(/<[^>]+>/g,'');
    let el=document.getElementById(id||'swFaqSchema');
    if(!el){ el=document.createElement('script'); el.type='application/ld+json'; el.id=id||'swFaqSchema'; document.head.appendChild(el); }
    el.textContent=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(([q,a])=>({'@type':'Question',name:strip(q),acceptedAnswer:{'@type':'Answer',text:strip(a)}}))});
  }catch(e){}
}
// the brand name people type ("chetak price", Search Console Nov 2026); the short name elsewhere
function swBrandSearchName(brand){ return ({'bajaj-chetak':'Bajaj Chetak'})[brand.id] || brand.shortName || brand.name; }
/* Brand page top (Search Console, Nov 2026: English brand pages rank on page 3 while the big sites
   own page 1): an honest "is it worth buying" verdict from our scores, the brand's own figure for its
   sales and service network (data/brand-network.json, with source), on-road prices by city and the
   PM E-DRIVE subsidy per model. Built from fixed phrases so translations stay few. */
const SW_SCORE_LABEL={Range:'real-world range',Value:'value for money',Service:'service network',Ride:'ride and build quality'};
const SW_SKIP_IF={Range:'you ride more than 50 km a day',Value:'you want the most scooter for your money',Service:'you live outside a big city, where service is thin',Ride:'you want a premium feel'};
function brandVerdictHTML(brand, models){
  const ms=models.filter(s=>!s.discontinued); if(!ms.length) return '';
  const lp=(location.pathname.match(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/)||[''])[0];
  const short=swBrandSearchName(brand);
  const avg=k=>ms.reduce((a,s)=>a+((s.scores||{})[k]||0),0)/ms.length;
  const ss=ms.reduce((a,s)=>a+(s.score||0),0)/ms.length;
  const keys=Object.keys(SW_SCORE_LABEL), sc=keys.map(k=>({k,v:avg(k)})).sort((a,b)=>b.v-a.v);
  const strong=sc.filter(x=>x.v>=8), weak=sc.filter(x=>x.v<=5.5);
  const line=ss>=8?'Yes, for most buyers.':ss>=7.3?'Yes, it is a safe choice.':ss>=6.8?'Worth it for the right buyer.':'Only if one of its models fits exactly what you need.';
  const best=ms.slice().sort((a,b)=>(b.score||0)-(a.score||0)||a.price-b.price)[0];
  const skip=(weak[0]||sc[sc.length-1]).k;
  const net=(typeof BRAND_NETWORK!=='undefined'&&BRAND_NETWORK[brand.id])||null;
  const fmtD=d=>{try{return new Date(d).toLocaleDateString('en-GB',{month:'long',year:'numeric'});}catch(e){return d;}};
  return `<section class="sw-answer sw-verdict" id="brandVerdict">
    <h2><span translate="no">${short}</span>: is it worth buying?</h2>
    <p class="sw-v-line"><strong>${line}</strong> <span>Average ScootScore ${ss.toFixed(1)}/10 across ${ms.length} models.</span></p>
    <ul class="sw-v-list">
      ${(strong.length?strong:sc.slice(0,1)).map(x=>`<li><b>Strong:</b> <span>${SW_SCORE_LABEL[x.k]}</span></li>`).join('')}
      ${weak.map(x=>`<li><b>Weak:</b> <span>${SW_SCORE_LABEL[x.k]}</span></li>`).join('')}
      <li><b>Skip it if</b> <span>${SW_SKIP_IF[skip]}</span></li>
      <li><b>Best pick:</b> <a href="${lp}/scooters/${best.id}" translate="no">${best.name}</a> <span>ScootScore ${best.score}/10 at ${best.nationalPriceDisplay||best.priceDisplay}</span></li>
    </ul>
    <p class="sw-v-net"><b>Sales and service network:</b> ${net?`<span>${net.text}</span> <small>(<a href="${net.source}" target="_blank" rel="noopener" data-out="source" translate="no">${net.sourceTitle}</a>, ${fmtD(net.date)})</small>`:'<span>Not published by the brand.</span>'} <a href="${lp}/guide-service-network">How service networks compare</a></p>
  </section>`;
}
function brandCityOnroadHTML(models){
  const ms=models.filter(s=>!s.discontinued).sort((a,b)=>a.price-b.price), lo=ms[0];
  if(!lo||!lo.cityPrices||typeof CITIES_DB==='undefined') return '';
  const lp=(location.pathname.match(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/)||[''])[0];
  const ids=['delhi','mumbai','bangalore','hyderabad','chennai','pune','ahmedabad','kolkata','jaipur','lucknow'].filter(id=>lo.cityPrices[id]);
  if(ids.length<3) return '';
  return `<div class="sw-city-onroad"><h3>On-road price by city</h3><p><span>For the cheapest model,</span> <a href="${lp}/scooters/${lo.id}" translate="no">${lo.name}</a><span>. Includes road tax, insurance and handling.</span></p>
    <div class="lu-scroll"><table class="lu-t"><thead><tr><th>City</th><th>On-road price</th></tr></thead><tbody>
    ${ids.map(id=>{const c=CITIES_DB.find(x=>x.id===id); return `<tr><td><a href="${lp}/cities/${id}">${c?c.name:id}</a></td><td>${lo.cityPrices[id].onRoadDisplay}</td></tr>`;}).join('')}
    </tbody></table></div></div>`;
}
function brandPriceHTML(brand, models){
  const ms=models.filter(s=>!s.discontinued).sort((a,b)=>a.price-b.price);
  if(!ms.length) return '';
  const lp=(location.pathname.match(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/)||[''])[0];
  const short=swBrandSearchName(brand), lo=ms[0], hi=ms[ms.length-1];
  const link=s=>`<a href="${lp}/scooters/${s.id}" translate="no">${s.name}</a>`;
  const span=v=>String(v||'').replace(/\s*[–—-]\s*/,' to ');
  return brandVerdictHTML(brand, models)+`<section class="sw-answer" id="brandPrice">
    <h2>${short} electric scooter price list 2026</h2>
    <p>${ms.length>1?`${short} sells ${ms.length} electric scooters in India, priced from <strong>${lo.nationalPriceDisplay||lo.priceDisplay}</strong> to <strong>${hi.nationalPriceDisplay||hi.priceDisplay}</strong> ex-showroom.`:`${short} sells one electric scooter in India, priced at <strong>${lo.nationalPriceDisplay||lo.priceDisplay}</strong> ex-showroom.`} On-road prices start around ${lo.onRoadDisplay}, depending on your state's road tax.</p>
    ${ms.length>1?`<div class="sw-tops"><div class="sw-top"><span>Top model</span>${link(hi)}<b>${hi.nationalPriceDisplay||hi.priceDisplay}</b></div><div class="sw-top"><span>Cheapest model</span>${link(lo)}<b>${lo.nationalPriceDisplay||lo.priceDisplay}</b></div><div class="sw-top"><span>Longest claimed range</span>${link(ms.reduce((a,b)=>parseFloat(b.range)>parseFloat(a.range)?b:a))}<b>${ms.reduce((a,b)=>parseFloat(b.range)>parseFloat(a.range)?b:a).range}</b></div></div>`:''}
    <div class="lu-scroll" style="margin-top:14px"><table class="lu-t"><thead><tr><th>Model</th><th>Ex-showroom</th><th>On-road from</th><th>Battery</th><th>Claimed range</th><th>Real range</th><th>Top speed</th><th>PM E-DRIVE subsidy</th></tr></thead><tbody>
    ${ms.slice().reverse().map(s=>`<tr><td>${link(s)}</td><td>${s.nationalPriceDisplay||s.priceDisplay}</td><td>${s.onRoadDisplay}</td><td>${s.battery}</td><td>${s.range}</td><td>${span(s.realRange)} ${rrTag(s)}</td><td>${s.speed}</td><td>${s.subsidy&&s.subsidy.eligible?'₹'+Number(s.subsidy.amount).toLocaleString('en-IN'):'None'}</td></tr>`).join('')}
    </tbody></table></div>
    ${brandCityOnroadHTML(models)}
    <p style="margin-top:12px">Compare ${short} with every other <a href="${lp}/electric-scooter-price">electric scooter price</a> in India, or see the <a href="${lp}/best/under-1-lakh">best electric scooters under ₹1 lakh</a>.</p>
  </section>`;
}
function brandFaqItems(brand, models){
  const ms=models.filter(s=>!s.discontinued).sort((a,b)=>a.price-b.price);
  if(!ms.length) return [];
  const short=swBrandSearchName(brand), lo=ms[0], hi=ms[ms.length-1];
  const p=s=>s.nationalPriceDisplay||s.priceDisplay, longest=ms.reduce((a,b)=>parseFloat(b.range)>parseFloat(a.range)?b:a);
  const items=[[`What is the price of the ${short} electric scooter?`, ms.length>1?`${short} electric scooters cost ${p(lo)} to ${p(hi)} ex-showroom in India in 2026. The cheapest is the ${lo.name} and the top model is the ${hi.name}. On-road prices start around ${lo.onRoadDisplay}.`:`The ${short} ${lo.name} costs ${p(lo)} ex-showroom, about ${lo.onRoadDisplay} on-road.`]];
  // on-road and EMI: what "<brand> on road price" and "<brand> emi" searches ask (Search Console, Nov 2026)
  const cp=lo.cityPrices||{}, metro=['delhi','mumbai','bangalore','hyderabad'].filter(c=>cp[c]&&cp[c].onRoadDisplay);
  if(metro.length===4) items.push([`What is the on-road price of the ${short} electric scooter?`,`On-road prices for the ${lo.name} start at ${cp.delhi.onRoadDisplay} in Delhi, ${cp.mumbai.onRoadDisplay} in Mumbai, ${cp.bangalore.onRoadDisplay} in Bengaluru and ${cp.hyderabad.onRoadDisplay} in Hyderabad, including road tax, insurance and handling. Pick your city on a model page for your exact on-road price.`]);
  if(ms.length>1){
    items.push([`Which is the top model of ${short} and what is its price?`,`The top ${short} model is the ${hi.name} at ${p(hi)} ex-showroom, with a ${hi.battery} battery, ${hi.range} claimed range and ${hi.speed} top speed.${ms.length>2?` The second most expensive is the ${ms[ms.length-2].name} at ${p(ms[ms.length-2])}.`:''}`]);
    items.push([`Which is the cheapest ${short} electric scooter?`,`The ${lo.name} at ${p(lo)} ex-showroom, with a ${lo.battery} battery and ${lo.range} claimed range.`]);
  }
  const em=(typeof SUBSIDY!=='undefined'&&SUBSIDY.emiModel)||{months:48,annualRatePct:12};
  if(lo.emiFrom) items.push([`What is the EMI for the ${short} electric scooter?`,`EMI starts at about ₹${Number(lo.emiFrom).toLocaleString('en-IN')} a month for the ${lo.name}, over ${em.months} months at ${em.annualRatePct}% interest with no down payment. Our EMI calculator works it out for your own down payment and tenure.`]);
  items.push([`What is the range of ${short} electric scooters?`,`Claimed range runs from ${ms.reduce((a,b)=>parseFloat(b.range)<parseFloat(a.range)?b:a).range} to ${longest.range} (${longest.name}). In real use expect roughly 20 to 30% less; our real range figures are on each model page.`]);
  return items;
}
/* "Electric scooter price by brand": links with the words people search ("<brand> electric scooter
   price") to every brand page, on the homepage and city pages (Search Console, Nov 2026: brand price
   searches rank on page 2 to 4). Fills any element with id swBrandPriceLinks. */
function swBrandPriceLinksHTML(){
  if(typeof BRANDS_DB==='undefined'||typeof SCOOTERS_DB==='undefined') return '';
  const lp=(location.pathname.match(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/)||[''])[0];
  const rows=BRANDS_DB.map(b=>{ const ms=SCOOTERS_DB.filter(s=>s.brandSlug===b.id); return ms.length?{b,n:ms.length,lo:Math.min(...ms.map(s=>s.nationalPrice||s.price))}:null; }).filter(Boolean).sort((x,y)=>y.n-x.n);
  if(!rows.length) return '';
  return `<section class="sw-brand-prices"><h2>Electric scooter price by brand</h2><div class="sw-bp-row">${rows.map(r=>`<a class="sw-bp" href="${lp}/brands/${r.b.id}"><b>${swBrandSearchName(r.b)} electric scooter price</b><span>from ₹${Math.round(r.lo).toLocaleString('en-IN')}</span></a>`).join('')}</div></section>`;
}
function swMountBrandPriceLinks(){ const el=document.getElementById('swBrandPriceLinks'); if(el&&!el.innerHTML.trim()) el.innerHTML=swBrandPriceLinksHTML(); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',swMountBrandPriceLinks); else swMountBrandPriceLinks();

/* Chat-style quiz button: round, bottom right, on every page except the quiz itself.
   A small white label beside it always reads "Match with your dream scooter".
   Not added in the build's own browser, so it never gets baked into pages. */
function initMatchFab(){
  if(navigator.webdriver||document.getElementById('swMatchFab')) return;
  const lp=(location.pathname.match(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/)||[''])[0];
  if(/^\/(?:(?:hi|mr|ta|te|kn|gu|bn|or)\/)?match(?:\.html)?\/?$/.test(location.pathname)) return;
  const a=document.createElement('a');
  a.id='swMatchFab';a.className='sw-fab';a.href=lp+'/match';a.dataset.ctaLocation='match-fab';
  a.setAttribute('aria-label','Match with your dream scooter');
  // a permanent label beside the icon: visitors did not know what the round icon was for (GK, Oct 2026)
  a.innerHTML='<span class="sw-fab-label" aria-hidden="true">Match with your dream scooter</span><span class="sw-fab-ic" aria-hidden="true"><img src="/images/icon-scooter-white.png" width="38" height="38" alt="" decoding="async"></span>';
  document.body.appendChild(a);
  // GA event for this button: icon_click (the general cta_click still fires too)
  a.addEventListener('click',()=>{try{if(typeof gtag==='function'){const p=location.pathname.replace(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/,'')||'/';gtag('event','icon_click',{icon_name:'match-fab',link_url:a.getAttribute('href'),page_path:p,lang:lp?lp.slice(1):'en'});}}catch(e){}});
  // keep clear of the compare tray when it is open
  const tray=document.querySelector('.compare-tray');
  if(tray){const up=()=>a.classList.toggle('lift',tray.classList.contains('visible'));up();new MutationObserver(up).observe(tray,{attributes:true,attributeFilter:['class']});}
}

document.addEventListener('DOMContentLoaded', ()=>{
  initLazyImages();
  initMostViewed();
  initMatchFab();
  updateCompareTray();
  document.querySelectorAll('img').forEach(img=>{
    img.addEventListener('error',function(){
      if(!this.dataset.errored){
        this.dataset.errored='1';
        this.style.display='none';
        const fb=this.parentElement.querySelector('.sc-img-fb');
        if(fb) fb.style.display='flex';
      }
    });
  });
});

/* Consent: no tick box. The consent line under the button is shown to everyone and saved with the lead (consentText); pressing submit is the agreement.
   Lead box (city pages, scooter pages): name + mobile go to /api/lead, the same Leads sheet as the
   quiz. The section's data-lead-form says which page it is on ("city" or "scooter"); a scooter page
   sends its model as the shortlist. Nothing personal goes to GA: form_submit and lead_submitted on save, icon_click on the match button. */
function swInitLeadBox(){
  const $=id=>document.getElementById(id), form=$('clForm'); if(!form||form._swReady) return;
  form._swReady=true; // a property, not an attribute: pre-rendered pages must not carry it
  const box=form.closest('[data-lead-form]'), kind0=(box&&box.dataset.leadForm)||'city';
  // the on-road price button next to brand links can switch the box to its own kind (form_tab "On-road price button")
  const kindNow=()=>(box&&box.dataset.leadKindNow)||kind0;
  const kind=kind0;
  // city picker (guide, best and on-road price boxes): the city the visitor chose before, if any
  const sel=$('clCity');
  if(sel&&typeof CITIES_DB!=='undefined'){
    if(sel.options.length<2) CITIES_DB.forEach(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.name;sel.appendChild(o);});
    const cur=(typeof swGetCity==='function')?swGetCity():null; if(cur) sel.value=cur;
    sel.addEventListener('change',()=>{ if(sel.value&&typeof swSetCity==='function') try{swSetCity(sel.value,'lead_form',true);}catch(e){} });
  }
  const ev=(n,p)=>{try{window.gtag&&gtag('event',n,p||{})}catch(e){}};
  const LANG=(location.pathname.match(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/)||[])[1]||'en';
  const page=()=>location.pathname.replace(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/,'')||'/';
  let shownAt=Date.now(), busy=false;
  // form_start and form_submit are sent by GA's enhanced measurement on its own, as on the quiz form
  // (form_id clForm). The match button sends icon_click like the floating match button, named by place.
  const mb=$('clMatchBtn');
  if(mb) mb.addEventListener('click',()=>ev('icon_click',{icon_name:'match-'+kind,link_url:mb.getAttribute('href'),page_path:page(),lang:LANG}));
  form.addEventListener('submit',async e=>{
    e.preventDefault(); if(busy) return;
    ['clErrName','clErrMobile','clErrSave'].forEach(id=>$(id).hidden=true);
    const name=$('clName').value.trim();
    const mobile=$('clMobile').value.replace(/[\s-]/g,'').replace(/^(\+?91|0)(?=[6-9]\d{9}$)/,'');
    const badName=name.length<2, badMob=!/^[6-9]\d{9}$/.test(mobile);
    $('clName').classList.toggle('bad',badName); $('clMobile').classList.toggle('bad',badMob);
    if(badName){ $('clErrName').hidden=false; $('clName').focus(); return; }
    if(badMob){ $('clErrMobile').hidden=false; $('clMobile').focus(); return; }
    const cid=window.__SW_CITY__||(sel&&sel.value)||((typeof swGetCity==='function')?swGetCity():null);
    const c=cid&&typeof CITIES_DB!=='undefined'&&CITIES_DB.find(x=>x.id===cid), st=c&&SUBSIDY.states[SUBSIDY.cityState[c.id]];
    const model=kind==='scooter'&&window.__SW_CUR__?window.__SW_CUR__.id:(box&&box.dataset.leadModel)||null;
    const qs=new URLSearchParams(location.search);
    const source=['utm_source','utm_medium','utm_campaign'].map(k=>qs.get(k)).filter(Boolean).join(' / ')||document.referrer||'direct';
    busy=true; $('clSubmit').disabled=true;
    try{
      const r=await fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({
        form:kindNow(),name,mobile,city:c?c.name:'',state:st?st.name:(c?c.state||'':''),shortlist:model?[model]:[],answers:box&&box.dataset.leadBrand?{brand:box.dataset.leadBrand}:{},consent:true,
        consentText:$('clConsentText').textContent.trim(),lang:LANG,source,page:location.pathname,hp:$('clWeb').value,t:shownAt})});
      const j=await r.json().catch(()=>({}));
      if(!r.ok||!j.ok) throw new Error(j.error||'save failed');
      form.hidden=true; $('clDone').hidden=false;
      // same key event as the quiz (stage contact / final there): stage city_form or scooter_form here
      // GA's automatic form tracking does not see this form (it is sent by script), so say it ourselves
      ev('form_submit',{form_id:'clForm',form_name:kindNow()+'_lead',page_path:page(),lang:LANG});
      ev('lead_submitted',{stage:kindNow()+'_form',lang:LANG});
    }catch(err){ $('clErrSave').hidden=false; }
    finally{ busy=false; $('clSubmit').disabled=false; }
  });
}
/* "Get the on-road price in your city" box (Search Console and GA, Nov 2026: guide and best pages bring
   visits but almost no leads; city pages, which ask for details, bring two thirds of all leads).
   swLeadBoxHTML builds the same name and mobile box as the city pages, with a city picker. It is
   mounted into any <div id="swLeadMount" data-lead-kind="guide|best"> (guides, best pages), and,
   on pages without a lead box, kept hidden as a pop-up for the on-road price buttons below.
   Built in the build's browser too, so its words are translated with the page. */
function swLeadBoxHTML(kind, popup){
  return `<section class="lead-box lead-box-onroad${popup?' lead-pop-box':''}" id="swOnroadLead" data-cta-location="${kind}_lead" data-lead-form="${kind}">
      <div class="cl-box cl-form">
        <div class="eyebrow">On-road price</div>
        <h2 class="cl-h">Get the on-road price in your city</h2>
        <p class="cl-sub">Leave your number and we will help you get the best on-road price and offers from dealers in your city.</p>
        <form id="clForm" novalidate>
          <div class="cl-fields cl-fields-3">
            <label class="cl-field"><span>Name</span><input id="clName" name="name" autocomplete="name" maxlength="80" placeholder="Your name"/></label>
            <label class="cl-field"><span>Mobile number</span><input id="clMobile" name="mobile" type="tel" inputmode="numeric" autocomplete="tel" maxlength="14" placeholder="10-digit mobile number"/></label>
            <label class="cl-field"><span>City</span><select id="clCity" name="city"><option value="">Select your city</option></select></label>
          </div>
          <div class="cl-hp" aria-hidden="true"><label for="clWeb">Website</label><input id="clWeb" name="website" tabindex="-1" autocomplete="off"/></div>
          <button class="btn btn-primary" type="submit" id="clSubmit">Get on-road price</button>
          <p class="cl-consent" id="clConsentRow"><span id="clConsentText">By submitting, I agree that EScooterwale and its partner scooter brands and dealers may contact me about on-road prices, test rides, offers and the EScooterwale newsletter. I can unsubscribe any time.</span></p>
          <p class="cl-err" id="clErrName" hidden>Please enter your name.</p>
          <p class="cl-err" id="clErrMobile" hidden>Please enter a valid 10-digit mobile number.</p>
          <p class="cl-err" id="clErrSave" hidden>Could not save right now. Please try again.</p>
        </form>
        <div class="cl-done" id="clDone" hidden>Thanks, we have your details. We will be in touch with the best on-road price in your city.</div>
      </div>
      <div class="cl-box cl-match">
        <div class="eyebrow">Not sure which scooter?</div>
        <h2 class="cl-h">Find your perfect match</h2>
        <p class="cl-sub">Answer a few quick questions about your budget and daily ride, and see the scooters that suit you best.</p>
        <a class="btn btn-primary cl-match-btn" href="/match" id="clMatchBtn">Match with your dream scooter</a>
      </div>
    </section>`;
}
function swMountLeadBox(){
  const m=document.getElementById('swLeadMount');
  if(m&&!m.querySelector('#clForm')&&!document.getElementById('clForm')) m.innerHTML='<div class="lead-box-wrap">'+swLeadBoxHTML(m.dataset.leadKind||'guide')+'</div>';
  // a brand page passes its brand on to the lead
  const sec=m&&m.querySelector('[data-lead-form]'); if(sec&&m.dataset.leadBrand) sec.dataset.leadBrand=m.dataset.leadBrand;
}
/* "Get the best on-road price" button beside every link out to a brand site (GA, Nov 2026: 138 clicks
   to brand sites in 19 days, each one a buyer who left without asking us for a price). Opens the
   page's own lead box, or the pop-up one, with the brand and model passed on to the lead. */
function swOnroadButtons(root){
  if(/^\/(?:(?:hi|mr|ta|te|kn|gu|bn|or)\/)?match(?:\.html)?\/?$/.test(location.pathname)) return; // the quiz has its own form
  (root||document).querySelectorAll('a[data-out="brand"],a[data-out="test-ride"],a[data-out="dealer"],#brandWebsiteLink').forEach(a=>{
    if(a.closest('.hero-slide,.lf-img,.lead-box,.sw-fab,footer,.footer,.seo-links,nav,.nav,.mobile-menu,[data-no-onroad]')||a.classList.contains('lf-img')||a.classList.contains('hero-slide')) return;
    if(a.style.display==='none') return; // hidden until the page fills it (scooter page test ride)
    const nx=a.nextElementSibling; if(nx&&nx.classList.contains('sw-onroad-btn')) return;
    if(a.parentElement&&a.parentElement.querySelector(':scope > .sw-onroad-btn')) return;
    const b=document.createElement('button');
    b.type='button'; b.className='sw-onroad-btn'; b.textContent='Get the best on-road price';
    if(a.dataset.brand) b.dataset.brand=a.dataset.brand;
    // one button per group of brand links, after the last of them (city dealer cards have three)
    const grp=a.parentElement?[...a.parentElement.children].filter(x=>x.matches&&x.matches('a[data-out]')):[a];
    (grp[grp.length-1]||a).insertAdjacentElement('afterend',b);
  });
}
function swOpenLead(brand, model){
  let form=document.getElementById('clForm');
  if(!form){ swEnsureLeadPopup(); form=document.getElementById('clForm'); }
  if(!form) return;
  const box=form.closest('[data-lead-form]');
  if(box){ if(model) box.dataset.leadModel=model; if(brand) box.dataset.leadBrand=brand; box.dataset.leadKindNow=box.classList.contains('lead-pop-box')?'onroad':box.dataset.leadForm; }
  const pop=document.getElementById('swLeadPop');
  if(pop&&pop.contains(form)){ pop.hidden=false; document.body.classList.add('sw-pop-open'); }
  else (box||form).scrollIntoView({behavior:'smooth',block:'center'});
  setTimeout(()=>{ const n=document.getElementById('clName'); if(n) try{n.focus({preventScroll:true});}catch(e){} },350);
  try{window.gtag&&gtag('event','onroad_price_open',{brand:brand||'',model:model||'',page_path:location.pathname.replace(/^\/(hi|mr|ta|te|kn|gu|bn|or)(?=\/|$)/,'')||'/'});}catch(e){}
}
function swEnsureLeadPopup(){
  if(document.getElementById('clForm')||document.getElementById('swLeadPop')) return;
  const d=document.createElement('div');
  d.id='swLeadPop'; d.className='sw-lead-pop'; d.hidden=true;
  d.innerHTML='<div class="sw-lead-pop-in" role="dialog" aria-modal="true" aria-label="Get the on-road price in your city"><button type="button" class="sw-lead-pop-x" aria-label="Close">×</button>'+swLeadBoxHTML('onroad',true)+'</div>';
  document.body.appendChild(d);
  swInitLeadBox();
}
function swLeadSetup(){
  swMountLeadBox();
  swOnroadButtons();
  // pages without a lead box keep a hidden one ready, so the button works and its words get translated
  if(document.querySelector('.sw-onroad-btn')) swEnsureLeadPopup();
  swInitLeadBox();
  // brand links added later by page scripts (city dealer list, scooter page buttons)
  if(!window.__swOnroadObs&&typeof MutationObserver!=='undefined'){
    window.__swOnroadObs=new MutationObserver(ms=>{ if(ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&(n.matches('a[data-out]')||n.querySelector&&n.querySelector('a[data-out]'))))) { swOnroadButtons(); if(document.querySelector('.sw-onroad-btn')) swEnsureLeadPopup(); } });
    window.__swOnroadObs.observe(document.body,{childList:true,subtree:true});
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('.sw-onroad-btn');
  if(b){ e.preventDefault(); const m=(location.pathname.match(/\/scooters\/([^/?#]+)/)||[])[1]||(window.__SW_CUR__&&window.__SW_CUR__.id)||''; swOpenLead(b.dataset.brand||'', m); return; }
  const pop=document.getElementById('swLeadPop');
  if(pop&&!pop.hidden&&(e.target===pop||(e.target.closest&&e.target.closest('.sw-lead-pop-x')))){ pop.hidden=true; document.body.classList.remove('sw-pop-open'); }
});
document.addEventListener('keydown',e=>{ const pop=document.getElementById('swLeadPop'); if(e.key==='Escape'&&pop&&!pop.hidden){ pop.hidden=true; document.body.classList.remove('sw-pop-open'); } });
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',swLeadSetup); else swLeadSetup();

/* Link to a head-to-head: the clean /compare/<a>-vs-<b> page when it exists (no redirect hop for
   visitors or crawlers), else the compare tool with both picked. */
function swCompareHref(a, b){
  if(!b) return `/compare?a=${a}`;
  const P=(typeof COMPARE_PAIRS!=='undefined'&&COMPARE_PAIRS)||[];
  if(P.includes(a+'-vs-'+b)) return `/compare/${a}-vs-${b}`;
  if(P.includes(b+'-vs-'+a)) return `/compare/${b}-vs-${a}`;
  return `/compare?a=${a}&b=${b}`;
}

/* AdSense in-feed ads (GK, Nov 2026): one native ad between items of a list, never above the
   first item and never after the last. Lists: all scooters, trending videos and posts, city and
   brand model cards, homepage picks. Each entry: [list selector, ad after every N items, most ads].
   Added in the browser only (not while the build renders pages), and put back whenever a list is
   re-rendered (filters, "load more"). */
const SW_FEED_ADS = [['#listingsGrid', 6, 4], ['#ytGrid', 6, 3], ['#redditList', 5, 3], ['#brandModelsGrid', 3, 1]];
// short lists (3 picks, a brand with 3 or fewer models): one ad right after the list instead,
// between it and the next section. [list, only when it has at most this many items]
const SW_AFTER_ADS = [['#picksGrid', 99], ['#cityPicksGrid', 99], ['#brandModelsGrid', 3]];
function swFeedAdHTML(){
  return '<div class="sw-feed-ad" aria-label="Advertisement" style="grid-column:1/-1;min-width:0;width:100%"><ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="+1n+rx+1+2-3" data-ad-client="ca-pub-2946997043388287" data-ad-slot="6950598216"></ins></div>';
}
function swPlaceFeedAds(el, every, max){
  const items=[...el.children].filter(c=>!c.classList.contains('sw-feed-ad'));
  let n=el.querySelectorAll(':scope > .sw-feed-ad').length;
  for(let k=every; k<items.length && n<max; k+=every){
    const after=items[k-1], next=after.nextElementSibling;
    if(next && next.classList.contains('sw-feed-ad')) continue;
    after.insertAdjacentHTML('afterend', swFeedAdHTML()); n++;
    try{ (window.adsbygoogle=window.adsbygoogle||[]).push({}); }catch(e){}
  }
}
function swPlaceAfterAd(el, maxItems){
  const items=[...el.children].filter(c=>!c.classList.contains('sw-feed-ad')).length;
  const next=el.nextElementSibling, has=next && next.classList.contains('sw-feed-ad');
  if(!items || items>maxItems || has) return;
  el.insertAdjacentHTML('afterend', swFeedAdHTML().replace('class="sw-feed-ad"','class="sw-feed-ad sw-after-ad"').replace('style="grid-column:1/-1;','style="margin:24px 0;'));
  try{ (window.adsbygoogle=window.adsbygoogle||[]).push({}); }catch(e){}
}
function swInitFeedAds(){
  if(navigator.webdriver) return;
  for(const [sel,maxItems] of SW_AFTER_ADS){
    const el=document.querySelector(sel); if(!el || el._swAfterAd) continue;
    el._swAfterAd=true;
    let t=null; const run=()=>{ clearTimeout(t); t=setTimeout(()=>swPlaceAfterAd(el,maxItems),150); };
    new MutationObserver(run).observe(el,{childList:true});
    run();
  }
  for(const [sel,every,max] of SW_FEED_ADS){
    const el=document.querySelector(sel); if(!el || el._swAds) continue;
    el._swAds=true;
    let t=null; const run=()=>{ clearTimeout(t); t=setTimeout(()=>swPlaceFeedAds(el,every,max),150); };
    new MutationObserver(run).observe(el,{childList:true});
    run();
  }
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',swInitFeedAds); else swInitFeedAds();

/* A model's best comparison link for crawlable footers: one of our ready comparison pages that
   includes it (a real page with its own text), else the compare tool with the model picked. */
function swCompareFor(id){
  const P=(typeof COMPARE_PAIRS!=='undefined'&&COMPARE_PAIRS)||[];
  const hit=P.find(k=>k.startsWith(id+'-vs-'))||P.find(k=>k.endsWith('-vs-'+id));
  return hit?`/compare/${hit}`:`/compare?a=${id}`;
}
