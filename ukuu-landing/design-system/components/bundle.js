/* @ds-bundle: {"format":4,"namespace":"UKUU","components":[{"name":"Icon"},{"name":"IconChip"},{"name":"AlineaSeal"},{"name":"Ticker"},{"name":"Button"},{"name":"QuickChip"},{"name":"Pill"},{"name":"Tag"},{"name":"TrustPill"},{"name":"Guarantees"},{"name":"Fact"},{"name":"FormProgress"},{"name":"Field"},{"name":"SelectorOption"},{"name":"ResultCard"},{"name":"ProcessPath"},{"name":"FaqItem"},{"name":"InsightBridge"},{"name":"CtaBand"},{"name":"Logo"}]} */
(function () {
  var R = window.React, h = R.createElement, useState = R.useState, useEffect = R.useEffect, useRef = R.useRef;
  var ICONS = {"icf": "<circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"M8.6 13.9 7 21l5-2.6 5 2.6-1.6-7.1\"/><circle class=\"f\" cx=\"12\" cy=\"9\" r=\"2.2\"/>", "meet": "<rect x=\"2.8\" y=\"6.5\" width=\"12.5\" height=\"11\" rx=\"2.4\"/><path d=\"m15.3 10.4 5.9-3.2v9.6l-5.9-3.2\"/><circle class=\"f\" cx=\"9\" cy=\"12\" r=\"2.1\"/>", "calendly": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2.6\"/><path d=\"M3.5 9.6h17M8 3v4M16 3v4\"/><path class=\"a\" d=\"m8.6 14.6 2.4 2.4 4.6-4.6\"/>", "shield": "<path d=\"M12 3 19 5.8v5.6c0 4.4-2.9 7.9-7 9.6-4.1-1.7-7-5.2-7-9.6V5.8Z\"/><path class=\"a\" d=\"m9 12 2.2 2.2L15.2 10\"/>", "cal-spark": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2.6\"/><path d=\"M3.5 9.6h17M8 3v4M16 3v4\"/><circle class=\"cf\" cx=\"12\" cy=\"15\" r=\"2.3\"/>", "compass": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path class=\"f\" d=\"m15.4 8.6-1.9 4.9-4.9 1.9 1.9-4.9Z\"/>", "clock": "<circle cx=\"12\" cy=\"13.5\" r=\"7.5\"/><path d=\"M9.8 2.8h4.4M12 2.8V6M18.3 7.2l1.4-1.4\"/><path class=\"a\" d=\"M12 13.5V9.6\"/>", "path": "<path d=\"M4.5 20.5c5 0 5.2-4.6 8.6-5.6 3.2-.9 4.3-3.3 2.9-5.6\"/><circle class=\"f\" cx=\"17.6\" cy=\"5.8\" r=\"2.6\"/>", "award": "<path d=\"m12 3 2.6 5.5 6 .7-4.5 4.1 1.2 5.9L12 16.3l-5.3 2.9 1.2-5.9-4.5-4.1 6-.7Z\"/><circle class=\"f\" cx=\"12\" cy=\"11.6\" r=\"1.8\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18\"/><path class=\"a\" d=\"M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z\"/>", "bolt": "<path d=\"M13.2 2.8 5.2 13.6h6.3l-1 7.6 8.2-11h-6.4Z\"/>", "puzzle": "<circle cx=\"9\" cy=\"10.5\" r=\"5.6\"/><circle class=\"a\" cx=\"15\" cy=\"13.5\" r=\"5.6\"/>", "crossroads": "<path d=\"M12 21v-7.5L6.4 6.6\"/><path d=\"M6 10.2V6h4.2\"/><path class=\"a\" d=\"M12 13.5 17.6 6.6M13.8 6H18v4.2\"/>", "hourglass": "<path d=\"M6.5 3h11M6.5 21h11\"/><path d=\"M8 3c0 4.6 4 6.2 4 9s-4 4.4-4 9M16 3c0 4.6-4 6.2-4 9s4 4.4 4 9\"/><path class=\"f\" d=\"M9.6 19.6 12 17l2.4 2.6Z\"/>", "sunrise": "<path d=\"M3 18.5h18\"/><path class=\"f\" d=\"M7 18.5a5 5 0 0 1 10 0Z\"/><path class=\"a\" d=\"M12 5v3M5.6 8.6l1.9 1.9M18.4 8.6l-1.9 1.9M2.8 13.8h2M19.2 13.8h2\"/>", "blueprint": "<path d=\"M12 3.5 20.5 8 12 12.5 3.5 8Z\"/><path class=\"a\" d=\"m3.5 12 8.5 4.5 8.5-4.5\"/><path d=\"m3.5 16 8.5 4.5 8.5-4.5\"/>", "workbook": "<path d=\"M12 6.6C9.8 5 6.9 4.5 3.5 5v13.6c3.4-.5 6.3 0 8.5 1.6 2.2-1.6 5.1-2.1 8.5-1.6V5c-3.4-.5-6.3 0-8.5 1.6Z\"/><path d=\"M12 6.6v13.6\"/><path class=\"g\" d=\"M6.2 9.4h3.2M6.2 12.6h3.2M14.6 9.4h3.2\"/>", "pen": "<path d=\"M15 4.6 19.4 9 9.2 19.2H4.8v-4.4Z\"/><path d=\"m12.8 6.8 4.4 4.4\"/><path class=\"g\" d=\"M13.5 20h6.5\"/>", "diamond": "<path d=\"M7 4h10l4 5.6-9 11-9-11Z\"/><path d=\"M3 9.6h18\"/><path class=\"g\" d=\"M9.6 4 8.2 9.6 12 20.6l3.8-11L14.4 4\"/>", "plan": "<path d=\"M6 3h8.6L19 7.4V21H6Z\"/><path d=\"M14.6 3v4.4H19\"/><path d=\"M9 11.5h7M9 14.8h4\"/><path class=\"g\" d=\"m12.6 18.2 1.6 1.4 2.8-2.9\"/>", "sprout": "<path d=\"M12 21v-9.5\"/><path d=\"M12 13.6C12 10 9.4 8 5.2 8c0 3.8 2.7 5.6 6.8 5.6Z\"/><path class=\"a\" d=\"M12 11.5c0-3.8 2.6-6.2 6.8-6.2 0 3.9-2.6 6.2-6.8 6.2Z\"/>", "exec": "<circle cx=\"9.5\" cy=\"7.5\" r=\"3.4\"/><path d=\"M3.5 20c0-4.3 2.7-6.8 6-6.8 1.9 0 3.6.8 4.7 2.2\"/><path class=\"a\" d=\"m15.8 20.2 5-5M17.6 15.2h3.2v3.2\"/>", "linkedin": "<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"3.4\"/><path d=\"M8 10.5V16M8 7.8v.01M11.6 16v-5.5M11.6 13c0-1.6 1-2.6 2.4-2.6s2.2 1 2.2 2.6v3\"/>", "instagram": "<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"3.8\"/><circle class=\"cf\" cx=\"16.9\" cy=\"7.1\" r=\"1\"/>", "whatsapp": "<path d=\"M4.2 19.8 5.3 16A8.2 8.2 0 1 1 8.2 18.8Z\"/><path d=\"M9.3 8.6c.3 2.9 2.6 5.5 5.6 6.1l1.1-1.4-1.9-1-.8.7c-.9-.4-1.8-1.3-2.3-2.3l.7-.8-.9-1.9Z\"/>"};
  var RESULTS = {"rays": "<g class=\"ico-rays r-g\"><path d=\"M12 2.2v2.9M12 18.9v2.9M2.2 12h2.9M18.9 12h2.9M5.1 5.1l2 2M16.9 16.9l2 2M5.1 18.9l2-2M16.9 7.1l2-2\"/></g><circle class=\"r-core\" cx=\"12\" cy=\"12\" r=\"3.8\"/>", "needle": "<circle class=\"r-j\" cx=\"12\" cy=\"12\" r=\"9\"/><g class=\"ico-needle\"><path class=\"r-sf\" d=\"M12 4.6 14.3 12H9.7Z\"/><path class=\"r-gf\" d=\"M9.7 12h4.6L12 19.4Z\"/></g>", "arrow-up": "<path class=\"r-j\" d=\"M12 21.5v-7L6 7.5\"/><g class=\"ico-arrow-up\"><path class=\"r-g\" d=\"M12 14.5 17.6 6.4\"/><path class=\"r-s\" d=\"M13.7 5.6h4.4V10\"/></g>", "spark": "<path class=\"r-j\" d=\"M3 20.5h5v-4.6h5v-4.6h5V6.7\"/><path class=\"ico-spark r-sf\" d=\"m19.8 1.6 1 2.1 2.1 1-2.1 1-1 2.1-1-2.1-2.1-1 2.1-1Z\"/>", "rings": "<circle class=\"ico-ring-l r-j\" cx=\"9.5\" cy=\"12\" r=\"6.5\"/><circle class=\"ico-ring-r r-s\" cx=\"16.5\" cy=\"12\" r=\"6.5\"/><path class=\"r-gf\" d=\"M13 6.52A6.5 6.5 0 0 1 13 17.48 6.5 6.5 0 0 1 13 6.52Z\" opacity=\".9\"/>"};

  /* v6 (marca fuerte): íconos más grandes (24 px mínimo; 22 px en botones), IconChip turquesa, Logo variant="petrol",
     «Radiación UKUU» (bindRadiation) y aparición natural (revealOnScroll). Ambas se activan solas al cargar. */
  function cx() { return Array.prototype.slice.call(arguments).filter(Boolean).join(' '); }
  function omit(o, keys) { var r = {}; for (var k in o) { if (Object.prototype.hasOwnProperty.call(o, k) && keys.indexOf(k) < 0) r[k] = o[k]; } return r; }
  function mq(q) { return !!(window.matchMedia && window.matchMedia(q).matches); }
  function uid(prefix) { return prefix + Math.random().toString(36).slice(2, 8); }
  function useId(prefix) { var r = useRef(null); if (!r.current) r.current = uid(prefix); return r.current; }

  function Icon(p) {
    var body = ICONS[p.name]; if (!body) return null;
    var size = p.size || 24;
    return h('svg', { className: cx('ukuu-icon', p.className), width: size, height: size, viewBox: '0 0 24 24', role: p.title ? 'img' : undefined, 'aria-label': p.title || undefined, 'aria-hidden': p.title ? undefined : true, focusable: 'false', dangerouslySetInnerHTML: { __html: body } });
  }

  function ResultIcon(p) {
    var body = RESULTS[p.name]; if (!body) return null;
    var wide = p.name === 'rings', size = p.size || 36;
    return h('svg', { className: 'ukuu-result', width: wide ? Math.round(size * 26 / 24) : size, height: size, viewBox: wide ? '0 0 26 24' : '0 0 24 24', 'aria-hidden': true, focusable: 'false', dangerouslySetInnerHTML: { __html: body } });
  }

  /* Caja de ícono turquesa sólida (v6): sm 44 px (ícono 24), md 52 px (ícono 28), lg 64 px (ícono 34).
     tone: 'jade' (por defecto), 'solar' (degradé del sol, con anillo suave tras 2 s) o 'night' (sobre jade-night).
     Dentro de .u-jade pasa a blanco con ícono petróleo. Decorativa (aria-hidden) salvo que lleve title. */
  function IconChip(p) {
    if (!ICONS[p.icon]) return null;
    var size = p.size === 'sm' || p.size === 'lg' ? p.size : 'md', tone = p.tone === 'solar' || p.tone === 'night' ? p.tone : null;
    return h('span', { className: cx('ico-chip', size !== 'md' && 'ico-chip--' + size, tone && 'ico-chip--' + tone, p.className), 'aria-hidden': p.title ? undefined : true },
      h(Icon, { name: p.icon, size: size === 'lg' ? 34 : size === 'sm' ? 24 : 28, title: p.title }));
  }

  function AlineaSeal(p) {
    var id = useId('ukuu-seal-'), size = p.size || 112, text = p.text || 'ALINEA PRO® · REDISEÑA TU CAMINO · ';
    return h('span', { className: cx('alinea-seal', p.night && 'alinea-seal--night', p.className), style: { width: size, height: size }, role: 'img', 'aria-label': 'Sello ALINEA PRO®' },
      h('svg', { viewBox: '0 0 120 120', width: size, height: size, 'aria-hidden': true, focusable: 'false' },
        h('defs', null, h('path', { id: id, d: 'M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1-94 0' })),
        h('circle', { className: 'alinea-seal__ring', cx: 60, cy: 60, r: 58 }),
        h('g', { className: 'alinea-seal__spin' }, h('text', { className: 'alinea-seal__text' }, h('textPath', { href: '#' + id, textLength: 292, lengthAdjust: 'spacing' }, text))),
        h('circle', { className: 'alinea-seal__core', cx: 60, cy: 60, r: 30 }),
        h('circle', { className: 'alinea-seal__halo', cx: 60, cy: 60, r: 19 }),
        h('circle', { className: 'alinea-seal__sun', cx: 60, cy: 60, r: 14 })));
  }

  function Ticker(p) {
    return h('div', { className: cx('ticker', p.className), role: 'note' },
      h('span', { className: 'ticker__dot', 'aria-hidden': true }),
      h('p', { className: 'ticker__text' }, p.highlight ? h('strong', null, p.highlight) : null, p.highlight && p.children ? ' · ' : null, p.children));
  }

  function Button(p) {
    var v = p.variant || 'primary', T = p.href ? 'a' : 'button';
    var rest = omit(p, ['variant', 'shine', 'icon', 'children', 'className']);
    if (!p.href) rest.type = p.type || 'button';
    return h(T, Object.assign({ className: cx('btn', 'btn--' + v, p.shine && 'btn--shine', p.className) }, rest),
      p.icon ? h(Icon, { name: p.icon, size: 22, className: 'btn__lead-ico' }) : null,
      h('span', { className: 'btn__label' }, p.children));
  }

  function QuickChip(p) {
    var rest = omit(p, ['icon', 'children', 'prefilled', 'className']);
    return h('button', Object.assign({ type: 'button', className: cx('quick-chip', p.prefilled && 'is-prefilled', p.className), 'aria-pressed': !!p.prefilled }, rest),
      p.icon ? h(Icon, { name: p.icon, size: 24 }) : null, h('span', null, p.children));
  }

  function Pill(p) { return h('span', { className: cx('pill', p.live !== false && 'pill--live', p.className) }, p.children); }
  function Tag(p) { return h('span', { className: cx('tag', p.night && 'tag--night', p.className) }, p.children); }
  function TrustPill(p) { return h('span', { className: cx('trust-logo-pill', p.className) }, p.icon ? h(Icon, { name: p.icon, size: 24 }) : null, h('span', null, p.children)); }

  var GUARANTEES = ['Gratuita · 30 min', 'Sin compromiso', 'Google Meet'];
  function Guarantees(p) {
    var items = p.items || GUARANTEES;
    return h('ul', { className: cx('cta-guarantees', p.night && 'cta-guarantees--night', p.className) }, items.map(function (t, i) { return h('li', { key: i }, t); }));
  }

  function Fact(p) {
    var box = useRef(null), num = useRef(null), meter = useRef(null), busy = useRef(false);
    var target = Number(p.value) || 0, pre = p.prefix || '';
    function roll(dur) {
      if (busy.current || !box.current) return; busy.current = true;
      var el = box.current, n = num.current, m = meter.current, t0 = performance.now(), last = 0;
      el.classList.remove('is-locked'); el.classList.add('is-counting');
      function step(now) {
        var q = Math.min(1, (now - t0) / dur);
        if (q < 0.72) { if (now - last > 28) { last = now; n.textContent = pre + Math.floor(Math.random() * (target + 1)); } }
        else { var e = 1 - Math.pow(1 - (q - 0.72) / 0.28, 3); n.textContent = pre + Math.round(target * (0.6 + 0.4 * e)); }
        m.style.setProperty('--kp', Math.min(100, q / 0.72 * 100) + '%');
        if (q < 1) requestAnimationFrame(step);
        else { n.textContent = pre + target; el.classList.remove('is-counting'); el.classList.add('is-locked'); setTimeout(function () { busy.current = false; }, 1800); }
      }
      requestAnimationFrame(step);
    }
    useEffect(function () {
      var el = box.current; if (!el || mq('(prefers-reduced-motion: reduce)') || !('IntersectionObserver' in window)) return;
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); setTimeout(function () { roll(p.duration || 2600); }, p.delay || 0); } }); }, { threshold: 0.14 });
      io.observe(el); return function () { io.disconnect(); };
    }, []);
    function onEnter() { if (mq('(hover: hover)') && !mq('(prefers-reduced-motion: reduce)')) roll(1550); }
    return h('div', { className: cx('fact', p.className), ref: box, onMouseEnter: onEnter },
      p.icon ? h('span', { className: 'fact__icon' }, h(Icon, { name: p.icon, size: 28 })) : null,
      h('p', { className: 'fact__num' }, h('span', { ref: num }, pre + target), p.unit ? h('small', null, p.unit) : null),
      p.label ? h('p', { className: 'fact__label' }, p.label) : null,
      h('span', { className: 'fact__meter', 'aria-hidden': true }, h('span', { ref: meter })));
  }

  function FormProgress(p) {
    var v = Math.max(0, Math.min(100, p.value == null ? 14 : Number(p.value)));
    var status = p.status || (v >= 100 ? '¡Listo para elegir horario! ✓' : v <= 14 ? 'Se completa en 1 min' : Math.round(v) + ' % completado');
    return h('div', { className: cx('form-progress', v >= 100 && 'is-complete', p.className) },
      h('div', { className: 'form-progress__row' }, h('span', { className: 'form-progress__label' }, p.label || ''), h('span', { className: 'form-progress__status', 'aria-live': 'polite' }, status)),
      h('div', { className: 'form-progress__track', role: 'progressbar', 'aria-valuenow': Math.round(v), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': p.label || 'Progreso del formulario' },
        h('span', { className: 'form-progress__fill', style: { width: v + '%' } })));
  }

  function Field(p) {
    var id = p.id, hintId = p.hint ? id + '-hint' : null, errId = p.error ? id + '-error' : null;
    var rest = omit(p, ['id', 'label', 'hint', 'error', 'as', 'options', 'className', 'required']);
    var ctrl = Object.assign({ id: id, className: 'field__control', required: p.required, 'aria-invalid': p.error ? true : undefined, 'aria-describedby': [hintId, errId].filter(Boolean).join(' ') || undefined }, rest);
    var el;
    if (p.as === 'select') el = h('select', ctrl, (p.options || []).map(function (o) { var val = typeof o === 'string' ? o : o.value, lab = typeof o === 'string' ? o : o.label; return h('option', { key: val, value: val }, lab); }));
    else if (p.as === 'textarea') el = h('textarea', ctrl);
    else el = h('input', Object.assign({ type: 'text' }, ctrl));
    return h('div', { className: cx('field', p.error && 'field--invalid', p.className) },
      h('label', { className: 'field__label', htmlFor: id }, p.label, p.required ? h('span', { className: 'field__req', 'aria-hidden': true }, ' *') : null),
      el,
      p.hint ? h('p', { className: 'field__hint', id: hintId }, p.hint) : null,
      p.error ? h('p', { className: 'field__error', id: errId }, p.error) : null);
  }

  function SelectorOption(p) {
    var rest = omit(p, ['icon', 'label', 'quote', 'pressed', 'className']);
    return h('button', Object.assign({ type: 'button', className: cx('selector__option', p.className), 'aria-pressed': !!p.pressed }, rest),
      h('span', { className: 'selector__icon' }, h(Icon, { name: p.icon })),
      h('span', { className: 'selector__text' }, h('span', { className: 'selector__label' }, p.label), h('span', { className: 'selector__quote' }, p.quote)),
      h('span', { className: 'selector__arrow', 'aria-hidden': true }, '→'));
  }

  function ResultCard(p) {
    var st = useState(!!p.defaultOpen), open = st[0], setOpen = st[1], pid = useId('res-');
    return h('article', { className: cx('card', 'card--night', p.className) },
      h('div', { className: 'card__top' }, h('span', { className: 'card__icon-box' }, h(ResultIcon, { name: p.icon })), h('span', { className: 'card__step-num' }, p.num)),
      h('span', { className: 'card__mark', 'aria-hidden': true }),
      h('h3', { className: 'card__title' }, p.title),
      p.text ? h('p', { className: 'card__text' }, p.text) : null,
      p.detail ? h('button', { type: 'button', className: 'more-btn', 'aria-expanded': open, 'aria-controls': pid, onClick: function () { setOpen(!open); } }, p.detailTitle || 'Cómo lo trabajamos') : null,
      p.detail ? h('div', { className: 'more-panel', id: pid, hidden: !open }, p.detail) : null);
  }

  function ProcessPath(p) {
    var steps = p.steps || [], st = useState(p.defaultOpen == null ? 0 : p.defaultOpen), open = st[0], setOpen = st[1], base = useId('paso-');
    return h('ol', { className: cx('path', p.className) }, steps.map(function (s, i) {
      var isOpen = open === i, bid = base + '-' + (i + 1);
      return h('li', { key: i, className: cx('path__step', isOpen && 'is-open') },
        h('span', { className: 'path__node', 'aria-hidden': true }, (i < 9 ? '0' : '') + (i + 1)),
        h('div', { className: 'path__content' },
          h('button', { type: 'button', className: 'path__head', 'aria-expanded': isOpen, 'aria-controls': bid, onClick: function () { setOpen(isOpen ? -1 : i); } },
            h('span', { className: 'path__title' }, s.title), s.summary ? h('span', { className: 'path__summary' }, s.summary) : null),
          h('div', { className: 'path__body', id: bid, hidden: !isOpen },
            s.what ? h('div', null, h('h4', null, 'Qué hacemos'), h('p', null, s.what)) : null,
            s.take ? h('div', null, h('h4', null, 'Qué te llevas'), h('p', null, s.take)) : null)));
    }));
  }

  function FaqItem(p) {
    return h('details', { className: cx('faq__item', p.className), open: p.open || undefined },
      h('summary', { className: 'faq__question' }, h('span', null, p.question), h('span', { className: 'faq__sign', 'aria-hidden': true })),
      h('div', { className: 'faq__answer' }, typeof p.children === 'string' ? h('p', null, p.children) : p.children));
  }

  function InsightBridge(p) {
    return h('div', { className: cx('insight-bridge', p.className) },
      h('div', { className: 'insight-bridge__lead' }, h(IconChip, { icon: 'compass', className: 'insight-bridge__icon' }), h('p', { className: 'insight-bridge__text' }, p.children)),
      p.ctaLabel ? h(Button, { variant: 'primary', href: p.href || '#agenda' }, p.ctaLabel) : null);
  }

  function CtaBand(p) {
    return h('section', { className: cx('cta-band', p.className) },
      p.logo === false ? null : h(Logo, { variant: 'petrol', boxed: true, width: 112, alt: '' }),
      h('h2', { className: 'cta-band__title' }, p.title),
      p.text ? h('p', { className: 'cta-band__text' }, p.text) : null,
      h(Button, { variant: 'primary', shine: true, icon: 'cal-spark', href: p.href || '#agenda' }, p.ctaLabel || 'Agenda tu sesión diagnóstica →'),
      h(Guarantees, { items: p.guarantees, night: true }));
  }

  /* Logotipo oficial. variant 'color' (por defecto): «Color principal» (manual de marca, versión 1), solo sobre white o claro.
     variant 'petrol': «Positivo» petróleo (manual, versión 5), sobre ukuu-jade. boxed: el petróleo dentro de una caja
     ukuu-jade, para firmar superficies oscuras (CtaBand). 148 px en la cabecera de escritorio (112 px en caja); nunca menos de 82 px.
     El halo del sol respira con .sun-live (oro en color, blanco en petróleo; sin halo en caja).
     Por defecto usa los WebP oficiales incrustados (assets/Logotipos/*-296.webp). En producción, pasa src con la URL alojada. */
  var LOGO_SRC = 'data:image/webp;base64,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';
  var LOGO_PETROL = 'data:image/webp;base64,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';
  function Logo(p) {
    var petrol = p.variant === 'petrol' || !!p.boxed, w = Math.max(82, p.width || (p.boxed ? 112 : 148));
    return h('span', { className: cx('ukuu-logo', petrol && 'ukuu-logo--petrol', p.boxed && 'ukuu-logo--boxed', p.className) },
      h('img', { src: p.src || (petrol ? LOGO_PETROL : LOGO_SRC), alt: p.alt == null ? 'UKUU Coaching' : p.alt, width: w, height: Math.round(w * 137 / 296), decoding: 'async' }));
  }

  /* Sol con radiación suave: añade .sun-live a <html> 2 s después del evento load,
     para no competir con la primera vista. No hace nada con «reducir movimiento». */
  function startSun(delay) {
    if (mq('(prefers-reduced-motion: reduce)')) return;
    var go = function () { setTimeout(function () { document.documentElement.classList.add('sun-live'); }, delay == null ? 2000 : delay); };
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
  }
  startSun();

  /* «Radiación UKUU» (v6): la luz del sol del logotipo sale del punto que tocas.
     Pulsar: clic, toque o Intro/Espacio en un botón → dos anillos y un brillo desde el punto de contacto (0,8 s).
     Mantener: si el ratón se queda 0,65 s sobre un botón, un aura late a su alrededor hasta que sale.
     El color sigue la superficie de detrás: turquesa y oro sobre claro; blanco y oro sobre ukuu-jade; oro y turquesa
     sobre jade-night. Capa fija propia (.ukuu-rays) que no recibe clics. data-ray suma un elemento; data-no-ray lo quita.
     Sin efecto con «reducir movimiento». Se activa sola una vez. */
  var PRESS = '.btn, button, summary, [data-ray]', DWELL = '.btn, .quick-chip, .selector__option, .faq__question, [data-ray]';
  var TONES = { light: ['63, 178, 150', '244, 182, 25'], jade: ['255, 255, 255', '244, 182, 25'], night: ['244, 182, 25', '63, 178, 150'] };
  var rayBound = false;
  function bindRadiation() {
    if (rayBound || mq('(prefers-reduced-motion: reduce)')) return;
    var d = document;
    if (!d.body) { d.addEventListener('DOMContentLoaded', bindRadiation, { once: true }); return; }
    rayBound = true;
    var rayLayer = null;
    function layer() {
      if (!rayLayer || !rayLayer.isConnected) {
        rayLayer = d.createElement('div');
        rayLayer.className = 'ukuu-rays';
        rayLayer.setAttribute('aria-hidden', 'true');
        d.body.appendChild(rayLayer);
      }
      return rayLayer;
    }
    /* Superficie: el primer fondo opaco por encima del botón (no el del propio botón). */
    function tone(el) {
      for (var n = el.parentElement; n && n !== d.documentElement; n = n.parentElement) {
        var m = /rgba?\(([^)]+)\)/.exec(getComputedStyle(n).backgroundColor || '');
        if (!m) continue;
        var c = m[1].split(',').map(parseFloat);
        if (c.length > 3 && c[3] < 0.5) continue;
        if ((0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255 < 0.3) return TONES.night;
        return (c[1] > c[0] + 40 && c[1] >= c[2]) ? TONES.jade : TONES.light;
      }
      return TONES.light;
    }
    function burst(el, x, y) {
      var r = el.getBoundingClientRect();
      if (x == null) { x = r.left + r.width / 2; y = r.top + r.height / 2; }
      var s = Math.round(Math.max(140, Math.min(360, Math.max(r.width, r.height) * 1.6)));
      var t = tone(el), ray = d.createElement('span');
      ray.className = 'ukuu-ray';
      ray.style.cssText = '--s:' + s + 'px;--r1:' + t[0] + ';--r2:' + t[1] + ';transform:translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
      ray.innerHTML = '<i></i><i></i><i></i>';
      layer().appendChild(ray);
      setTimeout(function () { ray.remove(); }, 1150);
    }
    function ok(el) { return !!(el && !el.disabled && el.getAttribute('aria-disabled') !== 'true' && !el.closest('[data-no-ray]')); }
    d.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.isPrimary === false || !e.target.closest) return;
      var el = e.target.closest(PRESS);
      if (ok(el)) burst(el, e.clientX, e.clientY);
    }, { passive: true });
    d.addEventListener('keydown', function (e) {
      if (e.repeat || !(e.key === 'Enter' || e.key === ' ') || !e.target.closest) return;
      var el = e.target.closest(PRESS);
      if (!ok(el) || el !== e.target || (e.key === ' ' && el.tagName === 'A')) return;
      burst(el);
    });
    var cur = null, aura = null, dwellT = 0, raf = 0;
    function place() {
      raf = 0;
      if (!cur || !aura) return;
      var r = cur.getBoundingClientRect();
      aura.style.transform = 'translate(' + r.left + 'px,' + r.top + 'px)';
      aura.style.width = r.width + 'px';
      aura.style.height = r.height + 'px';
    }
    function follow() { if (aura && !raf) raf = requestAnimationFrame(place); }
    function startAura(el) {
      var t = tone(el);
      aura = d.createElement('span');
      aura.className = 'ukuu-aura';
      aura.style.setProperty('--r1', t[0]);
      aura.style.setProperty('--r2', t[1]);
      aura.style.borderRadius = getComputedStyle(el).borderRadius;
      aura.innerHTML = '<i></i><i></i>';
      layer().appendChild(aura);
      place();
      var a = aura;
      requestAnimationFrame(function () { requestAnimationFrame(function () { a.classList.add('is-on'); }); });
      window.addEventListener('scroll', follow, { passive: true, capture: true });
      window.addEventListener('resize', follow, { passive: true });
    }
    function stopAura() {
      clearTimeout(dwellT); dwellT = 0;
      if (aura) { var a = aura; a.classList.remove('is-on'); setTimeout(function () { a.remove(); }, 520); aura = null; }
      window.removeEventListener('scroll', follow, { capture: true });
      window.removeEventListener('resize', follow);
      cur = null;
    }
    function arm(el) {
      cur = el;
      dwellT = setTimeout(function () { dwellT = 0; if (cur === el && el.isConnected) startAura(el); }, 650);
    }
    d.addEventListener('pointerover', function (e) {
      if (e.pointerType !== 'mouse' || !e.target.closest) return;
      var el = e.target.closest(DWELL);
      if (el === cur) return;
      stopAura();
      if (ok(el)) arm(el);
    }, { passive: true });
    d.addEventListener('pointerout', function (e) {
      if (!cur || (e.relatedTarget && cur.contains(e.relatedTarget))) return;
      stopAura();
    }, { passive: true });
    /* Tras un clic el botón puede moverse o desaparecer: el aura se apaga y vuelve a contar 0,65 s si el ratón sigue encima. */
    d.addEventListener('click', function () {
      if (!cur) return;
      var el = cur;
      stopAura();
      setTimeout(function () { if (!cur && el.isConnected && el.matches(':hover')) arm(el); }, 0);
    }, true);
  }
  bindRadiation();

  /* Aparición natural (v6), opcional: .rv en un bloque (sube 26 px y aparece) o .rv-kids en una lista (sus hijos entran
     uno a uno, 90 ms). revealOnScroll() pone .js-anim en <html> y vigila también los bloques que React pinta después,
     así que basta con poner la clase. Si la vista no se pinta (vista previa oculta), todo aparece a los 3 s.
     Sin efecto con «reducir movimiento» ni sin IntersectionObserver. Se activa sola una vez. */
  var revealOn = false;
  function revealOnScroll(root) {
    root = root || document.documentElement;
    if (revealOn || !root || mq('(prefers-reduced-motion: reduce)') || !('IntersectionObserver' in window)) return;
    revealOn = true;
    var seen = false, timer = 0;
    var io = new IntersectionObserver(function (es) {
      seen = true;
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
    function watch(el) {
      if (el.hasAttribute('data-rv')) return;
      el.setAttribute('data-rv', '');
      if (el.classList.contains('rv')) {
        var sibs = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('rv'); }) : [el];
        el.style.setProperty('--rv-d', Math.min(sibs.indexOf(el), 3) * 110 + 'ms');
      }
      if (el.classList.contains('rv-kids')) Array.prototype.forEach.call(el.children, function (c, i) { c.style.setProperty('--i', String(Math.min(i, 8))); });
      io.observe(el);
      if (!timer) timer = setTimeout(function () { if (!seen) root.querySelectorAll('.rv, .rv-kids').forEach(function (n) { n.classList.add('is-in'); }); }, 3000);
    }
    function scan(n) {
      if (n.nodeType !== 1) return;
      if (n.matches('.rv, .rv-kids')) watch(n);
      Array.prototype.forEach.call(n.querySelectorAll('.rv, .rv-kids'), watch);
    }
    root.classList.add('js-anim');
    scan(root);
    if ('MutationObserver' in window) new MutationObserver(function (ms) { ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, scan); }); }).observe(root, { childList: true, subtree: true });
  }
  revealOnScroll();

  var api = { Icon: Icon, IconChip: IconChip, AlineaSeal: AlineaSeal, Ticker: Ticker, Button: Button, QuickChip: QuickChip, Pill: Pill, Tag: Tag, TrustPill: TrustPill, Guarantees: Guarantees, Fact: Fact, FormProgress: FormProgress, Field: Field, SelectorOption: SelectorOption, ResultCard: ResultCard, ProcessPath: ProcessPath, FaqItem: FaqItem, InsightBridge: InsightBridge, CtaBand: CtaBand, Logo: Logo, startSun: startSun, bindRadiation: bindRadiation, revealOnScroll: revealOnScroll, iconNames: Object.keys(ICONS) };
  window.UKUU = Object.assign(window.UKUU || {}, api);
})();
