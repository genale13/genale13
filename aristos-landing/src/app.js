/* Aristos Soluciones landing pages: form, chat assistant, floating effects, tracking.
   No dependencies. Loaded with "defer". Settings come from <script id="lp-cfg"> (built from config.json). */
(function () {
'use strict';

var d = document, w = window;
var cfg = {};
try { cfg = JSON.parse(d.getElementById('lp-cfg').textContent); } catch (e) {}
var P = cfg.price || {};
var MK = cfg.market || {};
var reduce = !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches);
var finePointer = !!(w.matchMedia && w.matchMedia('(pointer: fine)').matches);
var chatOpen = false, formBusy = false;

function $(s, c) { return (c || d).querySelector(s); }
function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
  });
}
var store = {
  get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
  set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
};
function icon(name, cls) {
  return '<svg class="i' + (cls ? ' ' + cls : '') + '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>';
}
var TEL = '<a href="tel:' + esc(cfg.phone) + '" data-where="chat">' + esc(cfg.phoneDisplay) + '</a>';

/* ---------- 1. Attribution: keep the ad click ID and UTM tags with each lead ---------- */
var attr = {};
try { attr = JSON.parse(store.get('lp-attr') || '{}'); } catch (e) {}
var qs = new URLSearchParams(location.search);
['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'kw', 'city'].forEach(function (k) {
  var v = qs.get(k);
  if (v) attr[k] = v.slice(0, 200);
});
attr.landing_page = location.pathname.split('/').pop() || 'index';
store.set('lp-attr', JSON.stringify(attr));

/* ---------- 2. Tracking: dataLayer events always; Google Ads conversions only when set up ---------- */
function track(name, params) {
  var data = { event: name, page_intent: cfg.intent };
  if (params) for (var k in params) data[k] = params[k];
  (w.dataLayer = w.dataLayer || []).push(data);
  if (cfg.adsId && typeof w.gtag === 'function') {
    var label = name === 'generate_lead' ? cfg.labelLead : name === 'phone_click' ? cfg.labelCall : '';
    if (label) w.gtag('event', 'conversion', { send_to: cfg.adsId + '/' + label });
  }
}
d.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href^="tel:"]');
  if (a) track('phone_click', { link_location: a.getAttribute('data-where') || '' });
});

function loadTag() {
  if (!cfg.adsId || loadTag.done) return;
  loadTag.done = true;
  var s = d.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.adsId);
  d.head.appendChild(s);
}
function consentBox() {
  var c = null;
  try { c = localStorage.getItem('lp-consent'); } catch (e) {}
  if (c) return;
  var box = d.createElement('div');
  box.className = 'consent';
  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', 'Cookie choice');
  box.innerHTML = '<p>We use cookies to see which ads bring requests. Accept or refuse: your choice. <a href="' + esc(cfg.privacyUrl) + '">Privacy policy</a></p>' +
    '<div><button class="btn btn-violet" type="button" data-c="yes">Accept</button><button class="btn btn-line on-light" type="button" data-c="no">Refuse</button></div>';
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-c]');
    if (!b) return;
    var yes = b.getAttribute('data-c') === 'yes';
    try { localStorage.setItem('lp-consent', yes ? 'yes' : 'no'); } catch (e2) {}
    if (yes && typeof w.gtag === 'function') {
      w.gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
    }
    box.remove();
  });
  d.body.appendChild(box);
}
if (cfg.adsId) {
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (t) {
    w.addEventListener(t, loadTag, { once: true, passive: true });
  });
  setTimeout(loadTag, 3500);
  setTimeout(consentBox, 1200);
}

/* ---------- 3. Lead delivery (Formspree). Preview mode until a form ID is set ---------- */
var preview = !cfg.formspreeId || /YOUR_FORM_ID/.test(cfg.formspreeId);
var warmed = false;
function warm() {
  if (warmed || preview) return;
  warmed = true;
  var l = d.createElement('link');
  l.rel = 'preconnect';
  l.href = 'https://formspree.io';
  l.crossOrigin = 'anonymous';
  d.head.appendChild(l);
}
function sendLead(fd) {
  for (var k in attr) if (!fd.has(k)) fd.append(k, attr[k]);
  var done = function (j) { store.set('lp-sent', '1'); return j; };
  if (preview) {
    if (w.console) console.info('[Aristos] Preview mode: set formspreeId in src/config.json to receive leads.');
    return new Promise(function (res) { setTimeout(res, 650); }).then(done);
  }
  return fetch('https://formspree.io/f/' + encodeURIComponent(cfg.formspreeId), {
    method: 'POST', body: fd, headers: { Accept: 'application/json' }
  }).then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json().catch(function () { return {}; });
  }).then(function (j) {
    if (j && j.ok === false) throw new Error('Rejected');
    return done(j);
  });
}

function phoneDigits(v) {
  var n = String(v || '').replace(/\D/g, '');
  if (n.length === 11 && n.charAt(0) === '1') n = n.slice(1);
  return n;
}
function phoneOk(v) { return /^[2-9]\d{2}[2-9]\d{6}$/.test(phoneDigits(v)); }
function phonePretty(v) {
  var n = phoneDigits(v);
  return n.length === 10 ? '(' + n.slice(0, 3) + ') ' + n.slice(3, 6) + '-' + n.slice(6) : String(v);
}
function siteClean(v) {
  v = String(v || '').trim();
  return v && !/^https?:\/\//i.test(v) ? 'https://' + v : v;
}

/* ---------- 4. Multi-step form: 1 question per step, progress bar, inline errors ---------- */
$$('form.lead').forEach(function (form) {
  var card = form.closest('.form-card');
  var steps = $$('.step', form);
  var cur = 0, pointer = false;
  var progT = $('.prog-t', card), progBar = $('.prog .bar span', card), live = $('.f-live', card);
  var stepErr = $('.step-err', form), alertBox = $('.f-alert', form), submit = $('.f-submit', form);

  function setErr(input, msg) {
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    var box = d.getElementById(input.getAttribute('aria-describedby') || '');
    if (box) box.textContent = msg || '';
  }
  function fieldMsg(input) {
    var v = input.value.trim();
    if (input.name === 'name') return v.length < 2 ? 'Please enter your first name.' : '';
    if (input.name === 'phone') return phoneOk(v) ? '' : 'Please enter a 10-digit phone number, like 613-555-0123.';
    return '';
  }
  function check(i, focus) {
    var s = steps[i], first = null, missing = false;
    $$('input[type=radio][required]', s).forEach(function (r) {
      if (!form.querySelector('input[name="' + r.name + '"]:checked')) { missing = true; first = first || r; }
    });
    if (stepErr) stepErr.textContent = missing ? 'Please choose one option.' : '';
    $$('input[required]:not([type=radio])', s).forEach(function (inp) {
      var m = fieldMsg(inp);
      setErr(inp, m);
      if (m) first = first || inp;
    });
    if (first && focus) first.focus();
    return !first;
  }
  function go(n, focus) {
    cur = Math.max(0, Math.min(n, steps.length - 1));
    steps.forEach(function (s, i) { s.classList.toggle('on', i === cur); });
    form.classList.toggle('at-first', cur === 0);
    form.classList.toggle('at-last', cur === steps.length - 1);
    var label = 'Step ' + (cur + 1) + ' of ' + steps.length;
    if (progT) progT.textContent = label;
    if (progBar) progBar.style.width = ((cur + 1) / steps.length * 100) + '%';
    if (stepErr) stepErr.textContent = '';
    if (focus) {
      if (live) live.textContent = label;
      var first = $('input:checked', steps[cur]) || $('input:not([type=hidden]):not([disabled])', steps[cur]);
      if (first) first.focus({ preventScroll: true });
      var r = card.getBoundingClientRect();
      if (r.top < 0) card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      track('form_step', { step: cur + 1 });
    }
  }

  form.addEventListener('pointerdown', function () { pointer = true; });
  form.addEventListener('keydown', function (e) {
    pointer = false;
    if (e.key === 'Enter' && e.target.type === 'radio') {
      e.preventDefault();
      if (check(cur, true)) go(cur + 1, true);
    }
  });
  form.addEventListener('focusin', function () {
    warm();
    if (!formBusy) { formBusy = true; track('form_start'); }
    var t = $('#cb-teaser');
    if (t) t.hidden = true;
  });
  form.addEventListener('change', function (e) {
    var t = e.target;
    if (t.type === 'radio') {
      if (stepErr) stepErr.textContent = '';
      var hasText = $('input[type=text],input[type=tel]', steps[cur]);
      if (pointer && !hasText && cur < steps.length - 1) {
        setTimeout(function () { if (check(cur, false)) go(cur + 1, true); }, 280);
      }
    }
    if (t.name === 'no_website') {
      var site = $('[name=website]', form);
      site.disabled = t.checked;
      if (t.checked) site.value = '';
    }
  });
  form.addEventListener('input', function (e) {
    if (e.target.getAttribute('aria-invalid') === 'true') setErr(e.target, fieldMsg(e.target));
  });
  $('.f-next', form).addEventListener('click', function () { if (check(cur, true)) go(cur + 1, true); });
  $('.f-back', form).addEventListener('click', function () { go(cur - 1, true); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (cur < steps.length - 1) { if (check(cur, true)) go(cur + 1, true); return; }
    for (var i = 0; i < steps.length; i++) {
      if (!check(i, false)) { go(i, false); check(i, true); return; }
    }
    var hp = form.querySelector('[name=_gotcha]');
    if (hp && hp.value) return;
    var fd = new FormData(form);
    fd.delete('_gotcha');
    fd.set('phone', phonePretty(fd.get('phone')));
    if (fd.get('website')) fd.set('website', siteClean(fd.get('website')));
    var label = submit.innerHTML;
    submit.disabled = true;
    submit.textContent = 'Sending…';
    alertBox.hidden = true;
    sendLead(fd).then(function () {
      $('.done-name', card).textContent = ', ' + fd.get('name');
      $('.done-phone', card).textContent = fd.get('phone');
      if (preview) {
        var b = d.createElement('p');
        b.className = 'demo-badge';
        b.textContent = 'Preview: connect Formspree to receive this request';
        var done = $('.done', card);
        done.insertBefore(b, done.firstChild);
      }
      card.classList.add('sent');
      $('.done h3', card).focus({ preventScroll: true });
      var r = card.getBoundingClientRect();
      if (r.top < 0 || r.top > innerHeight * 0.5) card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      track('generate_lead', { lead_source: 'form', business_type: fd.get('business_type'), area: fd.get('area') });
    }).catch(function () {
      submit.disabled = false;
      submit.innerHTML = label;
      alertBox.innerHTML = 'Sorry, your request did not go through. Please try again, or call us at <a href="tel:' + esc(cfg.phone) + '" data-where="form-error">' + esc(cfg.phoneDisplay) + '</a>.';
      alertBox.hidden = false;
    });
  });
  go(0, false);
});

/* ---------- 5. Floating sticky bar: after the hero, hidden near the form and the final call to action ---------- */
var sticky = $('#sticky');
var seen = { hero: true, audit: false, cta: false };
function updateSticky() {
  if (!sticky) return;
  var on = !seen.hero && !seen.audit && !seen.cta && !chatOpen;
  sticky.classList.toggle('show', on);
  d.body.classList.toggle('st-on', on);
}
if (sticky && 'IntersectionObserver' in w) {
  var watch = [['hero', $('.hero')], ['audit', $('#audit')], ['cta', $('.cta')]];
  var stickyIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      watch.forEach(function (m) { if (m[1] === en.target) seen[m[0]] = en.isIntersecting; });
    });
    updateSticky();
  });
  watch.forEach(function (m) { if (m[1]) stickyIO.observe(m[1]); });
}

/* ---------- 6. Floating effect: cards drift with the pointer (desktop, motion allowed) ---------- */
if (!reduce && finePointer) {
  $$('.hero, .demo').forEach(function (zone) {
    var raf = 0, x = 0, y = 0;
    zone.addEventListener('pointermove', function (e) {
      x = e.clientX; y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var r = zone.getBoundingClientRect();
        zone.style.setProperty('--mx', (((x - r.left) / r.width - 0.5) * 2).toFixed(3));
        zone.style.setProperty('--my', (((y - r.top) / r.height - 0.5) * 2).toFixed(3));
      });
    }, { passive: true });
    zone.addEventListener('pointerleave', function () {
      zone.style.setProperty('--mx', '0');
      zone.style.setProperty('--my', '0');
    });
  });
}

/* ---------- 7. Demo: a customer search types itself, the ad shows, a call comes in ---------- */
var demoQ = $('[data-demo=q]');
if (demoQ && !reduce && 'IntersectionObserver' in w) {
  var EX = [
    { q: 'plumber in kanata', name: 'Your Plumbing Co.', title: 'Plumber in Kanata, Same-Day Service', desc: 'Licensed and insured. Free quotes. Call 7 days a week.', sub: 'Plumbing in Kanata · Open now', btn: 'Request a quote', n: 'New call', where: 'Kanata · just now' },
    { q: 'dentist gatineau', name: 'Your Dental Clinic', title: 'Dentist in Gatineau, New Patients Welcome', desc: 'Evening appointments. Direct billing. Book online.', sub: 'Dental clinic in Gatineau · Open now', btn: 'Book a visit', n: 'New booking request', where: 'Gatineau · just now' },
    { q: 'accountant for small business ottawa', name: 'Your Accounting Firm', title: 'Small Business Accountant in Ottawa', desc: 'Bookkeeping, payroll and taxes. Fixed monthly fees.', sub: 'Accounting in Ottawa · Open now', btn: 'Get a quote', n: 'New request', where: 'Nepean · just now' },
    { q: 'electrician montreal', name: 'Your Electric Inc.', title: 'Electrician in Montréal, Fast Response', desc: 'Homes and businesses. Free estimates.', sub: 'Electrician in Montréal · Open now', btn: 'Call now', n: 'New call', where: 'Montréal · just now' }
  ];
  var el = function (k) { return $('[data-demo=' + k + ']'); };
  var ad = el('ad'), n1 = el('n1'), idx = 0, timers = [], running = false;
  var later = function (fn, ms) { timers.push(setTimeout(fn, ms)); };
  var stop = function () { running = false; timers.forEach(clearTimeout); timers = []; };
  var type = function (text, done) {
    var i = 0;
    (function tick() {
      demoQ.textContent = text.slice(0, ++i);
      if (i < text.length) later(tick, 45 + Math.random() * 55); else done();
    })();
  };
  var cycle = function () {
    if (!running) return;
    idx = (idx + 1) % EX.length;
    var ex = EX[idx];
    ad.classList.add('hide');
    n1.style.opacity = '0';
    later(function () {
      type(ex.q, function () {
        el('name').textContent = ex.name;
        el('title').textContent = ex.title;
        el('desc').textContent = ex.desc;
        el('name2').textContent = ex.name;
        el('sub').textContent = ex.sub;
        el('btn').textContent = ex.btn;
        el('n1t').textContent = ex.n;
        el('n1s').textContent = ex.where;
        later(function () { ad.classList.remove('hide'); }, 250);
        later(function () { n1.style.opacity = '1'; }, 1100);
        later(cycle, 5200);
      });
    }, 450);
  };
  new IntersectionObserver(function (en) {
    if (en[0].isIntersecting) {
      if (!running) { running = true; later(cycle, 2600); }
    } else {
      stop();
      ad.classList.remove('hide');
      n1.style.opacity = '1';
    }
  }, { threshold: 0.35 }).observe(ad.closest('.demo'));
}

/* ---------- 8. Price bars grow when seen ---------- */
$$('.bars').forEach(function (b) {
  if (reduce || !('IntersectionObserver' in w)) { b.classList.add('in'); return; }
  var o = new IntersectionObserver(function (en) {
    if (en[0].isIntersecting) { setTimeout(function () { b.classList.add('in'); }, 250); o.disconnect(); }
  }, { threshold: 0.4 });
  o.observe(b);
});

/* ---------- 9. Chat assistant: scripted, instant, private. Same lead delivery as the form ---------- */
var launch = $('#cb-launch'), panel = $('#cb'), teaser = $('#cb-teaser');
if (launch && panel) chat();

function chat() {
  var built = false, started = false, busy = false, log, quick, input;
  var lead = {}, step = -1, topics = [];
  var m = P.monthly, f = P.firstMonth, a = P.adBudgetMin, day = P.perDay;
  var logo = $('img', launch).getAttribute('src');
  var BIZ = ['Trades and home services', 'Health and wellness', 'Professional services', 'Retail or local shop', 'Restaurant or food', 'Other'];
  var A = {
    included: 'For $' + m + ' a month we run your ads every week, add remarketing ads and send you a plain-language report each month. Your first month ($' + f + ') also covers the full setup: the Google Ads account in your name, keyword research, ads written for you, a landing page, your Google Maps profile, and call and request tracking.',
    cost: 'Our work: $' + f + ' the first month with setup, then $' + m + ' a month. That is about $' + day + ' a day. Your ad budget is separate and goes directly to Google, from $' + a + ' a month. Prices are in Canadian dollars, before tax.',
    compare: 'A 2026 survey (DesignRush) found that agencies usually charge US$' + MK.typicalLow + ' to US$' + MK.typicalHigh + ' a month for small accounts, plus a setup fee of about US$' + MK.typicalSetup + ' and a ' + MK.typicalContract + ' minimum. Our launch price is $' + m + ' a month, setup included, with no contract.',
    contract: 'No contract. You pay month to month and can stop at any time. The account is in your name, so you keep everything if you leave.',
    speed: 'Your ads can be live within 5 days of your go-ahead. How many calls you get depends on your trade, your area and your budget. In the free audit, we estimate it for your business.',
    why: 'It is our launch price for new clients in Ottawa, Gatineau and Montréal. We work with local small businesses and a simple, proven structure, so we can keep the fee low and fixed.',
    guarantee: 'No honest agency can promise results from Google. What we do promise: you own the account, you see every dollar spent, and you get a clear report every month.',
    own: 'You do. We create the Google Ads account in your name, or work in the one you have. You keep the data and the history, always.',
    existing: 'Yes. In the free audit we review your current account. We keep what works and fix what wastes money.',
    budget: 'Ads start from $' + a + ' a month, paid directly to Google, not to us. In the audit, we estimate clicks and cost per request for your trade and city.',
    maps: 'Yes. Your Google Maps profile (Google Business Profile) is included. We set it up or improve it, so you can show up on Maps.',
    page: 'Yes. A landing page for your ads is included. It is made to turn clicks into calls and requests.',
    remarketing: 'Yes, remarketing is included: reminder ads for people who visited your page but did not call yet.',
    report: 'Every month you get a plain-language report: calls, requests, cost per request, and what we will do next.',
    area: 'We work with businesses in Ottawa, Gatineau, Montréal and nearby areas.',
    lang: 'We serve clients in English, French and Spanish. Which language do you prefer for your audit call?',
    human: 'Of course. Call us at ' + TEL + ' (' + esc(cfg.callHours) + '). Or leave your number here, and we will call you back.',
    hello: 'Hello! Ask me anything, or book your free 15-minute audit.',
    thanks: 'You are welcome! Anything else I can help with?',
    fallback: 'I am a simple assistant, so I may miss some questions. A person from our team can answer this in your free 15-minute audit. Want to book it?'
  };
  var INTENTS = [
    ['thanks', /\b(thanks|thank you|merci|gracias)\b/],
    ['hello', /^(hi|hello|hey|bonjour|salut|hola)\b/],
    ['lang', /(fran[cç]ais|french|espa[nñ]ol|spanish|language|langue|idioma|parlez|hablas)/],
    ['why', /(why.*(cheap|low|so little|less)|too good|catch|how can you)/],
    ['budget', /(ad budget|ad spend|budget|spend|minimum|google (charge|cost|fee)|cost per click)/],
    ['compare', /(compar|other agenc|competitor|\bvs\b|versus|market|usually|typical|cheaper)/],
    ['cost', /(price|cost|how much|fee|pay|pricing|\$|charge|expensive|afford|tax|prix|precio|cu[aá]nto|combien)/],
    ['contract', /(contract|cancel|commit|lock|term|engagement|contrat|quit|stop)/],
    ['guarantee', /(guarantee|promise|\broi\b|results?|does it work|risk|garant)/],
    ['own', /(own|ownership|my account|access|\bdata\b|whose)/],
    ['existing', /(already|current|existing|i have (google )?ads|running ads|my ads)/],
    ['maps', /(\bmaps?\b|business profile|gmb|google my business|listing)/],
    ['page', /(landing|website|web ?site|\bpage\b)/],
    ['remarketing', /(remarketing|retarget|reminder)/],
    ['report', /(report|track|stats|analytics|measure)/],
    ['speed', /(fast|quick|how long|when|soon|\bdays?\b|go live|start date)/],
    ['included', /(include|what do (i|you) get|deliver|service|what do you do|offer)/],
    ['area', /(where|area|city|region|ottawa|gatineau|montr|kanata|orl[eé]ans|nepean|laval)/],
    ['human', /(human|person|someone|talk|phone|number|agent|representative|\breal\b)/],
    ['book', /(book|audit|sign ?up|get started|interested|call me|quote|appointment|meeting|\byes\b|\bok\b|\bsure\b|let'?s)/]
  ];
  var LABEL = {
    book: 'Book my free audit', included: "What's included?", cost: 'Total cost?', compare: 'Compare with other agencies',
    contract: 'Is there a contract?', speed: 'How fast can I start?', why: 'Why so affordable?', guarantee: 'Do you guarantee results?',
    own: 'Who owns the account?', lang: 'Français / Español', human: 'Talk to a person', budget: 'How much for ads?', existing: 'I already run ads'
  };
  var START = cfg.intent === 'smb'
    ? ['book', 'cost', 'included', 'compare', 'contract', 'lang']
    : ['book', 'included', 'cost', 'speed', 'contract', 'lang'];
  var NEXT = ['included', 'cost', 'compare', 'speed', 'contract', 'why', 'guarantee', 'own', 'budget', 'human'];
  var FLOW = [
    { key: 'business_type', ask: "Great, let's book your free 15-minute audit. What type of business do you have?", chips: BIZ },
    { key: 'area', ask: 'Which area do you serve?', chips: ['Ottawa', 'Gatineau', 'Montréal', 'Other area'] },
    { key: 'website', ask: 'Do you have a website? Type the address, or tap "No website yet".', chips: ['No website yet'], text: true },
    { key: 'name', ask: 'What is your first name?', text: true },
    { key: 'phone', ask: 'Thank you! What is the best phone number to reach you?', text: true, tel: true }
  ];

  function follow(after) {
    var list = ['book'];
    NEXT.forEach(function (k) { if (list.length < 4 && k !== after && topics.indexOf(k) < 0) list.push(k); });
    return list;
  }
  function intentOf(t) {
    for (var i = 0; i < INTENTS.length; i++) if (INTENTS[i][1].test(t)) return INTENTS[i][0];
    return null;
  }
  function add(cls, html) {
    var el = d.createElement('div');
    el.className = 'msg ' + cls;
    el.innerHTML = html;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }
  function user(text) { add('me', '').textContent = text; }
  function setChips(list) {
    quick.innerHTML = '';
    requestAnimationFrame(function () { log.scrollTop = log.scrollHeight; });
    list.forEach(function (c) {
      var b = d.createElement('button');
      b.type = 'button';
      if (typeof c === 'string') c = { t: LABEL[c] || c, go: c, main: c === 'book' };
      b.textContent = c.t;
      if (c.val != null) b.setAttribute('data-val', c.val);
      if (c.go) b.setAttribute('data-go', c.go);
      if (c.main) b.className = 'main';
      quick.appendChild(b);
    });
  }
  function bot(html, chips, then) {
    busy = true;
    setChips([]);
    var t = add('bot typing', '<i></i><i></i><i></i>');
    t.setAttribute('aria-hidden', 'true');
    setTimeout(function () {
      t.remove();
      add('bot', html);
      setChips(chips || []);
      busy = false;
      if (then) then();
    }, reduce ? 120 : Math.min(1300, 380 + html.length * 5));
  }
  function resetInput() {
    input.type = 'text';
    input.setAttribute('inputmode', 'text');
    input.setAttribute('autocomplete', 'off');
    input.placeholder = 'Type your question…';
  }
  function ask() {
    var s = FLOW[step];
    input.type = s.tel ? 'tel' : 'text';
    input.setAttribute('inputmode', s.tel ? 'tel' : s.key === 'website' ? 'url' : 'text');
    input.setAttribute('autocomplete', s.key === 'name' ? 'given-name' : s.key === 'phone' ? 'tel' : 'off');
    input.placeholder = s.key === 'name' ? 'Your first name' : s.key === 'phone' ? 'Your phone number' : s.key === 'website' ? 'yourbusiness.ca' : 'Type your answer…';
    bot(esc(s.ask), (s.chips || []).map(function (c) { return { t: c, val: c }; }));
  }
  function answerStep(v) {
    var s = FLOW[step];
    if (!s) return route('book');
    v = String(v).trim();
    if (s.key === 'name' && v.length < 2) return bot('Could you type your first name?', []);
    if (s.key === 'phone') {
      if (!phoneOk(v)) return bot('Hmm, that does not look like a 10-digit phone number. Could you check it? Example: 613-555-0123.', []);
      v = phonePretty(v);
    }
    if (s.key === 'website') v = /^no\b/i.test(v) ? 'No website yet' : siteClean(v);
    lead[s.key] = v.slice(0, 200);
    step++;
    if (step < FLOW.length) ask(); else finish();
  }
  function finish() {
    step = -1;
    resetInput();
    busy = true;
    setChips([]);
    var t = add('bot typing', '<i></i><i></i><i></i>');
    t.setAttribute('aria-hidden', 'true');
    var fd = new FormData();
    fd.append('_subject', (cfg.subject || 'New audit request') + ' (chat)');
    fd.append('page', cfg.adGroup || '');
    fd.append('source', 'chat');
    Object.keys(lead).forEach(function (k) { fd.append(k, lead[k]); });
    if (topics.length) fd.append('chat_topics', topics.join(', '));
    sendLead(fd).then(function () {
      t.remove();
      busy = false;
      add('bot ok', '<b>Done!</b> ' + esc(lead.name) + ', we will call you at <b>' + esc(lead.phone) + '</b> to book your free 15-minute audit (' + esc(cfg.callHours) + ').' +
        (cfg.bookingUrl ? ' <a href="' + esc(cfg.bookingUrl) + '" target="_blank" rel="noopener">Prefer to pick a time now?</a>' : '') +
        (preview ? '<br><small>Preview: connect Formspree to receive this request.</small>' : ''));
      setChips(['included', 'human']);
      track('generate_lead', { lead_source: 'chat', business_type: lead.business_type, area: lead.area });
    }).catch(function () {
      t.remove();
      busy = false;
      add('bot', 'Sorry, the request did not go through. Please call us at ' + TEL + ', or try again.');
      setChips([{ t: 'Try again', go: 'retry', main: true }]);
    });
  }
  function route(k) {
    if (k === 'book') { step = 0; track('chat_book_start'); return ask(); }
    if (k === 'retry') return finish();
    if (k.indexOf('setlang:') === 0) {
      lead.lang_pref = k.slice(8);
      return bot('Noted: we will call you in ' + esc(lead.lang_pref) + '. Want to book your free audit now?', ['book', 'included']);
    }
    if (topics.indexOf(k) < 0) topics.push(k);
    track('chat_question', { topic: k });
    if (k === 'lang') {
      return bot(A.lang, [{ t: 'English', go: 'setlang:English' }, { t: 'Français', go: 'setlang:French' }, { t: 'Español', go: 'setlang:Spanish' }]);
    }
    if (k === 'human') return bot(A.human, ['book']);
    bot(A[k] || A.fallback, follow(k));
  }
  function handle(v) {
    var low = v.toLowerCase();
    if (FLOW[step]) {
      if (/\?\s*$/.test(v)) {
        var q = intentOf(low);
        if (q && q !== 'book' && A[q]) return bot(A[q], [], ask);
      }
      return answerStep(v);
    }
    var k = intentOf(low);
    if (!k) { track('chat_unknown'); return bot(A.fallback, ['book', 'human', 'included']); }
    route(k);
  }
  function build() {
    built = true;
    panel.innerHTML =
      '<div class="cb-head"><img src="' + esc(logo) + '" width="38" height="38" alt=""><div><b id="cb-title">Aristos assistant</b><small>Automated · replies in seconds</small></div>' +
      '<button class="cb-x" type="button" aria-label="Close chat">' + icon('fermer', 'i-w') + '</button></div>' +
      '<div class="cb-log" role="log" aria-live="polite"></div>' +
      '<div class="cb-quick" role="group" aria-label="Suggested replies"></div>' +
      '<form class="cb-form" novalidate><label class="sr" for="cb-in">Your message</label>' +
      '<input id="cb-in" type="text" autocomplete="off" maxlength="300" enterkeyhint="send" placeholder="Type your question…">' +
      '<button class="cb-send" type="submit" aria-label="Send">' + icon('fleche-droite') + '</button></form>' +
      '<p class="cb-foot">Automated replies. A person from our team calls you back.</p>';
    log = $('.cb-log', panel);
    quick = $('.cb-quick', panel);
    input = $('#cb-in', panel);
    $('.cb-x', panel).addEventListener('click', close);
    $('.cb-form', panel).addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v || busy) return;
      input.value = '';
      user(v);
      handle(v);
    });
    quick.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b || busy) return;
      user(b.textContent);
      if (b.hasAttribute('data-val')) answerStep(b.getAttribute('data-val')); else route(b.getAttribute('data-go'));
    });
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }
  function open(src) {
    if (!built) build();
    var full = w.innerWidth <= 600;
    panel.hidden = false;
    panel.setAttribute('aria-modal', full ? 'true' : 'false');
    chatOpen = true;
    launch.setAttribute('aria-expanded', 'true');
    launch.classList.add('seen');
    if (teaser) teaser.hidden = true;
    d.body.classList.toggle('cb-full', full);
    updateSticky();
    if (!started) {
      started = true;
      var g = store.get('lp-sent')
        ? 'Hi again! Your request is in, and we will call you soon. Anything else I can answer?'
        : cfg.intent === 'smb'
          ? 'Hi! I am the Aristos assistant (automated). Comparing prices? Ask me about our $' + m + '/month launch offer, or book your free 15-minute audit.'
          : 'Hi! I am the Aristos assistant (automated). Looking for a Google Ads agency? Ask me anything, or book your free 15-minute audit.';
      bot(esc(g), START);
    }
    if (finePointer) input.focus({ preventScroll: true }); else panel.focus({ preventScroll: true });
    track('chat_open', { trigger: src || 'button' });
  }
  function close() {
    panel.hidden = true;
    chatOpen = false;
    launch.setAttribute('aria-expanded', 'false');
    d.body.classList.remove('cb-full');
    updateSticky();
    launch.focus({ preventScroll: true });
  }
  launch.addEventListener('click', function () { if (panel.hidden) open('button'); else close(); });

  /* Teaser bubble: once per visit, after 20 s, at 55% of the page, or when the pointer leaves the page */
  function tease(title, text, why) {
    if (!teaser || chatOpen || formBusy || store.get('lp-teased') || store.get('lp-sent')) return;
    store.set('lp-teased', '1');
    $('[data-teaser=t]', teaser).textContent = title;
    $('[data-teaser=s]', teaser).textContent = text;
    teaser.hidden = false;
    track('chat_teaser', { trigger: why });
    setTimeout(function () { teaser.hidden = true; }, 15000);
  }
  if (teaser) {
    var first = cfg.intent === 'smb' ? 'Comparing prices?' : 'Questions about price or setup?';
    $('.t-open', teaser).addEventListener('click', function () { open('teaser'); });
    $('.t-x', teaser).addEventListener('click', function () { teaser.hidden = true; });
    setTimeout(function () { tease(first, 'I answer in seconds, day or night.', 'timer'); }, 20000);
    var onScroll = function () {
      var h = d.documentElement;
      if ((h.scrollTop + w.innerHeight) / h.scrollHeight > 0.55) {
        w.removeEventListener('scroll', onScroll);
        tease(first, 'I answer in seconds, day or night.', 'scroll');
      }
    };
    w.addEventListener('scroll', onScroll, { passive: true });
    if (finePointer) {
      d.addEventListener('mouseout', function (e) {
        if (!e.relatedTarget && e.clientY <= 0) tease('Before you go', 'Want a free 15-minute audit? I can book it in about a minute.', 'exit');
      });
    }
  }
}
})();
