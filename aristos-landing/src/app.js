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
function consentGet() { try { return localStorage.getItem('lp-consent'); } catch (e) { return null; } }
/* Basic consent mode: nothing goes to Google until the visitor accepts. "Cookie choices" in the footer reopens the box. */
function consentBox(opener) {
  var old = $('.consent');
  if (old) old.remove();
  var box = d.createElement('div');
  box.className = 'consent';
  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', 'Cookie choice');
  box.innerHTML = '<p>We use cookies to see which of our ads bring requests. Accept or refuse: your choice. <a href="' + esc(cfg.privacyUrl) + '">Privacy policy</a></p>' +
    '<div><button class="btn btn-violet" type="button" data-c="yes">Accept</button><button class="btn btn-line on-light" type="button" data-c="no">Refuse</button></div>';
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-c]');
    if (!b) return;
    var yes = b.getAttribute('data-c') === 'yes', v = yes ? 'granted' : 'denied';
    try { localStorage.setItem('lp-consent', yes ? 'yes' : 'no'); } catch (e2) {}
    if (typeof w.gtag === 'function') w.gtag('consent', 'update', { ad_storage: v, ad_user_data: v });
    if (yes) loadTag();
    box.remove();
    if (opener) opener.focus();
  });
  box.addEventListener('keydown', function (e) { if (e.key === 'Escape') { box.remove(); if (opener) opener.focus(); } });
  d.body.appendChild(box);
  if (opener) $('button', box).focus();
}
d.addEventListener('keydown', function (e) {
  var box = e.key === 'Escape' && $('.consent');
  if (box && !box.contains(e.target)) box.remove();
});
if (cfg.adsId) {
  if (consentGet() === 'yes') {
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (t) {
      w.addEventListener(t, loadTag, { once: true, passive: true });
    });
    setTimeout(loadTag, 3500);
  } else if (!consentGet()) {
    setTimeout(function () { if (!consentGet() && !$('.consent')) consentBox(); }, 1200);
  }
  d.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-consent-open]');
    if (b) consentBox(b);
  });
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
    $$('input[type=radio]', s).forEach(function (r) {
      r.setAttribute('aria-invalid', missing ? 'true' : 'false');
      if (missing && stepErr) r.setAttribute('aria-describedby', stepErr.id); else r.removeAttribute('aria-describedby');
    });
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
      $$('input[type=radio]', steps[cur]).forEach(function (r) { r.setAttribute('aria-invalid', 'false'); r.removeAttribute('aria-describedby'); });
      var hasText = $('input[type=text],input[type=tel]', steps[cur]);
      if (pointer && !hasText && cur < steps.length - 1) {
        setTimeout(function () { if (check(cur, false)) go(cur + 1, true); }, 280);
      }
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
      $('.done h2', card).focus({ preventScroll: true });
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

/* ---------- 7. Demo: pick a business type. The search types itself, the ad shows, a call comes in ---------- */
var demoQ = $('[data-demo=q]');
if (demoQ) {
  var EX = [
    { q: 'plumber in kanata', name: 'Your Plumbing Co.', title: 'Plumber in Kanata, Same-Day Service', desc: 'Licensed and insured. Free quotes. Call 7 days a week.', sub: 'Plumbing in Kanata · Open now', btn: 'Request a quote', n: 'New call', where: 'Kanata · just now', sr: 'Example: a customer searches for a plumber in Kanata, sees the sponsored ad on Google, opens the business page, then calls or sends a request.' },
    { q: 'dentist gatineau', name: 'Your Dental Clinic', title: 'Dentist in Gatineau, New Patients Welcome', desc: 'Evening appointments. Direct billing. Book online.', sub: 'Dental clinic in Gatineau · Open now', btn: 'Book a visit', n: 'New booking request', where: 'Gatineau · just now', sr: 'Example: a customer searches for a dentist in Gatineau, sees the sponsored ad on Google, opens the clinic page, then asks for a visit.' },
    { q: 'accountant for small business ottawa', name: 'Your Accounting Firm', title: 'Small Business Accountant in Ottawa', desc: 'Bookkeeping, payroll and taxes. Fixed monthly fees.', sub: 'Accounting in Ottawa · Open now', btn: 'Get a quote', n: 'New request', where: 'Nepean · just now', sr: 'Example: a business owner searches for an accountant in Ottawa, sees the sponsored ad on Google, opens the firm page, then asks for a quote.' },
    { q: 'electrician montreal', name: 'Your Electric Inc.', title: 'Electrician in Montréal, Fast Response', desc: 'Homes and businesses. Free estimates.', sub: 'Electrician in Montréal · Open now', btn: 'Call now', n: 'New call', where: 'Montréal · just now', sr: 'Example: a customer searches for an electrician in Montréal, sees the sponsored ad on Google, opens the business page, then calls.' }
  ];
  var el = function (k) { return $('[data-demo=' + k + ']'); };
  var ad = el('ad'), n1 = el('n1'), bar = el('bar'), timers = [];
  var later = function (fn, ms) { timers.push(setTimeout(fn, ms)); };
  var fillEx = function (ex) {
    el('name').textContent = ex.name;
    el('title').textContent = ex.title;
    el('desc').textContent = ex.desc;
    el('name2').textContent = ex.name;
    el('sub').textContent = ex.sub;
    el('btn').textContent = ex.btn;
    el('n1t').textContent = ex.n;
    el('n1s').textContent = ex.where;
  };
  var play = function (ex) {
    timers.forEach(clearTimeout);
    timers = [];
    if (bar) bar.classList.remove('blink');
    if (reduce) { demoQ.textContent = ex.q; fillEx(ex); return; }
    ad.classList.add('hide');
    n1.style.opacity = '0';
    var i = 0;
    later(function tick() {
      demoQ.textContent = ex.q.slice(0, ++i);
      if (i < ex.q.length) { later(tick, 35 + Math.random() * 35); return; }
      fillEx(ex);
      later(function () { ad.classList.remove('hide'); }, 200);
      later(function () { n1.style.opacity = '1'; if (bar) bar.classList.add('blink'); }, 900);
    }, 250);
  };
  var picks = $$('.demo-try button');
  picks.forEach(function (b) {
    b.addEventListener('click', function () {
      var ex = EX[+b.getAttribute('data-ex')] || EX[0];
      picks.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var live = el('sr');
      if (live) live.textContent = ex.sr;
      play(ex);
      track('demo_pick', { example: ex.q });
    });
  });
  if (!reduce && 'IntersectionObserver' in w) {
    var demoIO = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { demoIO.disconnect(); later(function () { play(EX[0]); }, 400); }
    }, { threshold: 0.6 });
    demoIO.observe(ad);
  }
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
  var m = P.monthly, f = P.firstMonth, a = P.adBudgetMin;
  var logo = $('img', launch).getAttribute('src');
  var badge = $('.badge', launch);
  var PRIV = cfg.privacyUrl ? ' <a href="' + esc(cfg.privacyUrl) + '">Privacy policy</a>' : '';
  var BIZ = ['Trades and home services', 'Health and wellness', 'Professional services', 'Retail or local shop', 'Restaurant or food', 'Other'];
  var A = {
    included: 'For $' + m + ' a month, we improve your ads every week, run remarketing ads and send you a clear report every month. Your first month ($' + f + ') also includes the full setup: the Google Ads account in your name, keyword research, the ads, a landing page, your Google Maps profile, and call and request tracking.',
    cost: 'Our fee: $' + f + ' the first month, with the full setup. Then $' + m + ' a month. Your ad budget is separate: you pay it directly to Google, from $' + a + ' a month. Prices are in Canadian dollars, before tax.',
    notincl: 'Your ad budget is not included. You pay it directly to Google, from $' + a + ' a month. Full websites, online stores and social media ads are separate services.',
    compare: 'An example from a published price guide (DesignRush): one agency charges $' + MK.exampleLow + ' to $' + MK.exampleHigh + ' a month for small accounts, plus a $' + MK.exampleSetup + ' setup fee and a ' + MK.exampleContract + ' minimum contract. The guide does not name the currency. Our launch price: $' + f + ' the first month with setup, then $' + m + ' a month, in Canadian dollars. No contract.' +
      (MK.sourceUrl ? ' <a href="' + esc(MK.sourceUrl) + '" target="_blank" rel="noopener">See the guide</a>' : ''),
    contract: 'No contract. You pay month to month and can stop at any time. The account is in your name, so you keep everything if you stop.',
    speed: 'Your ads can be live within 5 days of your approval. The number of calls depends on your trade, your area and your budget. In the free audit, we estimate it for your business.',
    why: 'It is our launch price for new clients in Ottawa, Gatineau and Montréal. We work only with local small businesses and use one simple setup, so our costs stay low.',
    guarantee: 'No honest agency can guarantee results from Google. What we do guarantee: you own the account. You see every dollar spent. You get a clear report every month.',
    own: 'You do. We create the Google Ads account in your name, or we work in the account you have. The data and the history stay yours.',
    existing: 'Yes. In the free audit, we review your current account. We keep what works and fix what wastes money.',
    budget: 'Your ad budget starts from $' + a + ' a month. You pay it directly to Google, not to us. In the audit, we estimate your clicks and the cost of each request for your trade and city.',
    maps: 'Yes. Your Google Business Profile (your listing on Google Maps) is included. We set it up or improve it, so customers can find you on Maps.',
    page: 'Yes. A landing page for your ads is included. We make it to turn clicks into calls and requests.',
    remarketing: 'Yes, remarketing is included: reminder ads for people who visited your page but did not call yet.',
    report: 'Every month, you get a clear report: calls, requests, the cost of each request, and what we do next.',
    area: 'We work with businesses in Ottawa, Gatineau, Montréal and nearby areas.',
    lang: 'We serve clients in English, French and Spanish. Which language do you prefer for your audit call?',
    human: 'Of course. Call us at ' + TEL + ' (' + esc(cfg.callHours) + '). Or leave your number here, and we call you back.',
    who: 'A person from our team sets up and runs your account. You can call us at ' + TEL + ' (' + esc(cfg.callHours) + ').',
    proof: 'We do not show client reviews on this page. You can judge our work in the free audit, before you pay anything.',
    lock: (cfg.launchDeadline ? 'The launch price is for new clients who start before ' + esc(cfg.launchDeadline) + '. ' : 'Good question. ') + 'We confirm your monthly price with you in the free audit, before you decide.',
    other: 'This page is about Google Ads. For other services, such as websites, online stores or social media ads, ask us in your free audit.',
    privacy: 'We use your name and number to call you about your audit, and to see which of our ads work. Formspree, our form service, stores them in the United States. You can ask us to see, correct or delete them.' + PRIV,
    audit: 'In the free 15-minute audit, we review your ads, website and Google Maps profile. Then we tell you what to fix first. It is by phone, with no obligation.',
    hello: 'Hello! Ask me a question, or book your free 15-minute audit.',
    thanks: 'You are welcome! Can I help with something else?',
    fallback: 'I am a simple assistant, so I cannot answer all questions. A person from our team can answer this in your free 15-minute audit. Do you want to book it?'
  };
  /* Order matters: the first match wins. Specific questions first, greetings last. */
  var INTENTS = [
    ['notincl', /(not included|n'?t included|extra (cost|fee)|hidden (cost|fee)|exclud)/],
    ['other', /\b(seo|facebook|meta|instagram|tiktok|social media|web ?design|online store)\b/],
    ['privacy', /(privacy|personal (data|info)|my (data|information|info)\b|why do you need my|what do you do with my)/],
    ['audit', /^(?!.*\bbook).*((what|how).*\baudit\b|\baudit\b.*(\binclude|cover|\bfree\b|look at|how long))/],
    ['who', /(who (will|would|is going to|does) (manage|run|handle|do)|who are you|account manager)/],
    ['proof', /\b(reviews?|testimonials?|references?|case stud(y|ies)|past clients)\b/],
    ['lock', /(after (the )?launch|go(es)? up|increase|keep (the|this|that) price)/],
    ['lang', /(fran[cç]ais|\bfrench\b|espa[nñ]ol|spanish|language|langue|idioma|parlez|hablas)/],
    ['why', /(why.*(cheap|low|so little|less|afford)|too good|\bcatch\b)/],
    ['contract', /(contract|cancel|commit|lock-?in|\bterms?\b|engagement|contrat|\bquit\b|\bstop\b)/],
    ['budget', /(ad budget|ad spend|\bbudget\b|\bspend\b|google (charge|cost|fee)|cost per click)/],
    ['compare', /(compar|other agenc|competitor|\bvs\b|versus|\bmarket\b|usually|typical|cheaper)/],
    ['cost', /(price|cost|how much|\bfees?\b|\bpay\b|pricing|\$|charge|expensive|afford|\btax|prix|precio|cu[aá]nto|combien)/],
    ['guarantee', /(guarantee|promise|\broi\b|\bresults?\b|does it work|\brisk|garant)/],
    ['own', /(\bown\b|\bowns\b|ownership|\baccess\b|\bdata\b|whose)/],
    ['existing', /(already|current|existing|i have (google )?ads|running ads|my ads)/],
    ['maps', /(\bmaps?\b|business profile|\bgmb\b|google my business|listing)/],
    ['page', /(landing|website|web ?site|\bpage\b)/],
    ['remarketing', /(remarketing|retarget|reminder)/],
    ['report', /(report|track|stats|analytics|measure)/],
    ['speed', /(\bfast\b|quick|how long|\bwhen\b|\bsoon\b|\bdays?\b|go live|start date)/],
    ['included', /(include|what do (i|you) get|deliver|\bservices?\b|what do you do|\boffer|how (can|do|will) you help)/],
    ['area', /(where|\barea\b|\bcity\b|region|ottawa|gatineau|montr|kanata|orl[eé]ans|nepean|laval)/],
    ['human', /(human|person|someone|\btalk\b|phone|number|agent|representative|\breal\b)/],
    ['book', /(\bbook\b|booking|audit|sign ?up|get started|interested|call me|quote|appointment|meeting|\byes\b|\bok\b|\bsure\b|let'?s)/],
    ['thanks', /\b(thanks|thank you|merci|gracias)\b/],
    ['hello', /^(hi|hello|hey|bonjour|salut|hola)\b/]
  ];
  var LABEL = {
    book: 'Book my free audit', included: "What's included?", notincl: "What's not included?", cost: 'Total cost?', compare: 'Compare with other agencies',
    contract: 'Is there a contract?', speed: 'How fast can I start?', why: 'Why so affordable?', guarantee: 'Do you guarantee results?',
    own: 'Who owns the account?', lang: 'Français / Español', human: 'Talk to a person', budget: 'How much for ads?', existing: 'I already run ads'
  };
  var START = cfg.intent === 'smb'
    ? ['book', 'cost', 'included', 'compare', 'contract', 'lang']
    : ['book', 'included', 'cost', 'speed', 'contract', 'lang'];
  var NEXT = ['included', 'cost', 'notincl', 'compare', 'speed', 'contract', 'why', 'guarantee', 'own', 'budget', 'human'];
  var FLOW = [
    { key: 'business_type', ask: "Great, let's book your free 15-minute audit. What type of business do you have?", chips: BIZ },
    { key: 'area', ask: 'Which area do you serve?', chips: ['Ottawa', 'Gatineau', 'Montréal', 'Other area'] },
    { key: 'name', ask: 'What is your first name?', note: 'We use your name and number to call you about your audit. Formspree, our form service, stores them in the United States.' },
    { key: 'phone', ask: 'Thank you! What is the best phone number to reach you?', tel: true }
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
  /* During booking, a question must not be saved as an answer */
  function isQuestion(v, key) {
    if (/\?\s*$/.test(v)) return true;
    if (key === 'name' || key === 'phone') return false;
    return /^(what|how|why|who|when|where|which|do|does|did|can|could|is|are|will|would|should)\b/i.test(v);
  }
  function add(cls, html) {
    var el = d.createElement('div');
    el.className = 'msg ' + cls;
    el.innerHTML = html;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    if (panel.scrollHeight > panel.clientHeight + 1) panel.scrollTop = el.offsetTop - 12;
    return el;
  }
  function user(text) { add('me', '').textContent = text; }
  function setChips(list) {
    if (quick.contains(d.activeElement)) log.focus({ preventScroll: true });
    quick.innerHTML = '';
    requestAnimationFrame(function () { log.scrollTop = log.scrollHeight; });
    list.forEach(function (c) {
      var b = d.createElement('button');
      b.type = 'button';
      if (typeof c === 'string') c = { t: LABEL[c] || c, go: c, main: c === 'book' };
      b.textContent = c.t;
      if (c.lang) b.lang = c.lang;
      if (c.go === 'lang') b.innerHTML = '<span lang="fr">Français</span> / <span lang="es">Español</span>';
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
    input.setAttribute('inputmode', s.tel ? 'tel' : 'text');
    input.setAttribute('autocomplete', s.key === 'name' ? 'given-name' : s.key === 'phone' ? 'tel' : 'off');
    input.placeholder = s.key === 'name' ? 'Your first name' : s.key === 'phone' ? 'Your phone number' : 'Type your answer…';
    bot(esc(s.ask) + (s.note ? '<small class="msg-note">' + esc(s.note) + PRIV + '</small>' : ''), (s.chips || []).map(function (c) { return { t: c, val: c }; }));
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
      return bot('Noted: we will call you in ' + esc(lead.lang_pref) + '. Do you want to book your free audit now?', ['book', 'included']);
    }
    if (topics.indexOf(k) < 0) topics.push(k);
    track('chat_question', { topic: k });
    if (k === 'lang') {
      return bot(A.lang, [{ t: 'English', go: 'setlang:English' }, { t: 'Français', go: 'setlang:French', lang: 'fr' }, { t: 'Español', go: 'setlang:Spanish', lang: 'es' }]);
    }
    if (k === 'human' || k === 'audit') return bot(A[k], ['book']);
    bot(A[k] || A.fallback, follow(k));
  }
  function handle(v) {
    var low = v.toLowerCase(), s = FLOW[step];
    if (s) {
      if (!isQuestion(v, s.key)) return answerStep(v);
      var q = intentOf(low);
      if (q === 'book' || q === 'hello' || q === 'thanks') return ask();
      if (q && topics.indexOf(q) < 0) topics.push(q);
      var reply = q === 'lang' ? 'We serve clients in English, French and Spanish. Tell us your language when we call.' : (q && A[q]) || 'Good question. We will answer it when we call you.';
      return bot(reply, [], ask);
    }
    var k = intentOf(low);
    if (!k) { track('chat_unknown'); return bot(A.fallback, ['book', 'human', 'included']); }
    route(k);
  }

  /* Full-screen chat on phones is a modal dialog: the page behind it is inert and Tab stays inside */
  var fullMQ = w.matchMedia ? w.matchMedia('(max-width: 600px), (max-height: 520px)') : null;
  function layout() {
    var full = chatOpen && (fullMQ ? fullMQ.matches : w.innerWidth <= 600);
    panel.setAttribute('aria-modal', full ? 'true' : 'false');
    d.body.classList.toggle('cb-full', full);
    $$('body > *').forEach(function (el) {
      if (el === panel || el.tagName === 'SCRIPT') return;
      if (full && !el.inert) { el.inert = true; el.setAttribute('data-cb-inert', ''); }
      if (!full && el.hasAttribute('data-cb-inert')) { el.inert = false; el.removeAttribute('data-cb-inert'); }
    });
  }
  function trap(e) {
    if (e.key !== 'Tab' || panel.getAttribute('aria-modal') !== 'true') return;
    var list = $$('button, input, a[href]', panel).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
    if (!list.length) return;
    var first = list[0], last = list[list.length - 1];
    if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function build() {
    built = true;
    panel.innerHTML =
      '<div class="cb-head"><img src="' + esc(logo) + '" width="38" height="38" alt=""><div><b id="cb-title">Aristos assistant</b><small>Automated · replies in seconds</small></div>' +
      '<button class="cb-x" type="button" aria-label="Close chat">' + icon('fermer', 'i-w') + '</button></div>' +
      '<div class="cb-log" role="log" aria-live="polite" aria-label="Conversation" tabindex="0"></div>' +
      '<div class="cb-quick" role="group" aria-label="Suggested replies"></div>' +
      '<form class="cb-form" novalidate><label class="sr" for="cb-in">Your message</label>' +
      '<input id="cb-in" type="text" autocomplete="off" maxlength="300" enterkeyhint="send" placeholder="Type your question…">' +
      '<button class="cb-send" type="submit" aria-label="Send">' + icon('fleche-droite') + '</button></form>' +
      '<p class="cb-foot">Automated replies. A person from our team calls you back.' + PRIV + '</p>';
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
    panel.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close(); else trap(e);
    });
    if (fullMQ && fullMQ.addEventListener) fullMQ.addEventListener('change', function () { if (chatOpen) layout(); });
  }
  function open(src) {
    if (!built) build();
    panel.hidden = false;
    chatOpen = true;
    layout();
    launch.setAttribute('aria-expanded', 'true');
    launch.classList.add('seen');
    hideTeaser(true);
    updateSticky();
    if (!started) {
      started = true;
      var g = store.get('lp-sent')
        ? 'Hi again! Your request is in, and we will call you soon. Can I answer something else?'
        : cfg.intent === 'smb'
          ? 'Hi! I am the Aristos assistant (automated). Comparing prices? Ask me about our launch offer: $' + f + ' the first month, then $' + m + ' a month. Or book your free 15-minute audit.'
          : 'Hi! I am the Aristos assistant (automated). Looking for a Google Ads agency? Ask me a question, or book your free 15-minute audit.';
      bot(esc(g), START);
    }
    if (finePointer) input.focus({ preventScroll: true }); else panel.focus({ preventScroll: true });
    track('chat_open', { trigger: src || 'button' });
  }
  function close() {
    panel.hidden = true;
    chatOpen = false;
    layout();
    launch.setAttribute('aria-expanded', 'false');
    updateSticky();
    launch.focus({ preventScroll: true });
  }
  launch.addEventListener('click', function () { if (panel.hidden) open('button'); else close(); });

  /* The launcher and the teaser step aside while the form or the hero card is on screen */
  if ('IntersectionObserver' in w) {
    var inView = [];
    var zoneIO = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        var i = inView.indexOf(e.target);
        if (e.isIntersecting && i < 0) inView.push(e.target);
        if (!e.isIntersecting && i > -1) inView.splice(i, 1);
      });
      d.body.classList.toggle('cb-off', inView.length > 0);
    });
    $$('#lead-card, .hero .stage').forEach(function (z) { zoneIO.observe(z); });
  }

  /* Teaser bubble: once per visit, after 20 s, at 55% of the page, or when the pointer leaves the page */
  function hideTeaser(keepFocus) {
    if (!teaser || teaser.hidden) return;
    var had = teaser.contains(d.activeElement);
    teaser.hidden = true;
    if (had && !keepFocus) launch.focus({ preventScroll: true });
  }
  function tease(title, text, why) {
    if (!teaser || kbd || chatOpen || formBusy || d.body.classList.contains('cb-off') || store.get('lp-teased') || store.get('lp-sent')) return false;
    store.set('lp-teased', '1');
    $('[data-teaser=t]', teaser).textContent = title;
    $('[data-teaser=s]', teaser).textContent = text;
    teaser.hidden = false;
    if (badge) badge.hidden = false;
    launch.classList.add('ping');
    track('chat_teaser', { trigger: why });
    setTimeout(function () {
      if (!teaser.contains(d.activeElement) && !teaser.matches(':hover')) hideTeaser();
    }, 15000);
    return true;
  }
  var kbd = false;
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    kbd = true;
    if (teaser && !teaser.hidden && !teaser.contains(e.target)) hideTeaser(true);
  }, true);
  d.addEventListener('pointerdown', function () { kbd = false; }, true);
  if (teaser) {
    var first = cfg.intent === 'smb' ? 'Comparing prices?' : 'Questions about price or setup?';
    var line = 'I answer in seconds, day or night.';
    $('.t-open', teaser).addEventListener('click', function () { open('teaser'); });
    $('.t-x', teaser).addEventListener('click', function () { hideTeaser(); });
    var tries = 0;
    (function timer() {
      setTimeout(function () {
        if (!tease(first, line, 'timer') && d.body.classList.contains('cb-off') && ++tries < 4) timer();
      }, tries ? 15000 : 20000);
    })();
    var onScroll = function () {
      if (store.get('lp-teased') || store.get('lp-sent')) return w.removeEventListener('scroll', onScroll);
      var h = d.documentElement;
      if ((h.scrollTop + w.innerHeight) / h.scrollHeight > 0.55 && tease(first, line, 'scroll')) w.removeEventListener('scroll', onScroll);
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
