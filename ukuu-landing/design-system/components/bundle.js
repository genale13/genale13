/* @ds-bundle: {"format":4,"namespace":"UKUU","components":[{"name":"Icon"},{"name":"AlineaSeal"},{"name":"Ticker"},{"name":"Button"},{"name":"QuickChip"},{"name":"Pill"},{"name":"Tag"},{"name":"TrustPill"},{"name":"Guarantees"},{"name":"Fact"},{"name":"FormProgress"},{"name":"Field"},{"name":"SelectorOption"},{"name":"ResultCard"},{"name":"ProcessPath"},{"name":"FaqItem"},{"name":"InsightBridge"},{"name":"CtaBand"},{"name":"Logo"}]} */
(function () {
  var R = window.React, h = R.createElement, useState = R.useState, useEffect = R.useEffect, useRef = R.useRef;
  var ICONS = {"icf": "<circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"M8.6 13.9 7 21l5-2.6 5 2.6-1.6-7.1\"/><circle class=\"f\" cx=\"12\" cy=\"9\" r=\"2.2\"/>", "meet": "<rect x=\"2.8\" y=\"6.5\" width=\"12.5\" height=\"11\" rx=\"2.4\"/><path d=\"m15.3 10.4 5.9-3.2v9.6l-5.9-3.2\"/><circle class=\"f\" cx=\"9\" cy=\"12\" r=\"2.1\"/>", "calendly": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2.6\"/><path d=\"M3.5 9.6h17M8 3v4M16 3v4\"/><path class=\"a\" d=\"m8.6 14.6 2.4 2.4 4.6-4.6\"/>", "shield": "<path d=\"M12 3 19 5.8v5.6c0 4.4-2.9 7.9-7 9.6-4.1-1.7-7-5.2-7-9.6V5.8Z\"/><path class=\"a\" d=\"m9 12 2.2 2.2L15.2 10\"/>", "cal-spark": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2.6\"/><path d=\"M3.5 9.6h17M8 3v4M16 3v4\"/><circle class=\"cf\" cx=\"12\" cy=\"15\" r=\"2.3\"/>", "compass": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path class=\"f\" d=\"m15.4 8.6-1.9 4.9-4.9 1.9 1.9-4.9Z\"/>", "clock": "<circle cx=\"12\" cy=\"13.5\" r=\"7.5\"/><path d=\"M9.8 2.8h4.4M12 2.8V6M18.3 7.2l1.4-1.4\"/><path class=\"a\" d=\"M12 13.5V9.6\"/>", "path": "<path d=\"M4.5 20.5c5 0 5.2-4.6 8.6-5.6 3.2-.9 4.3-3.3 2.9-5.6\"/><circle class=\"f\" cx=\"17.6\" cy=\"5.8\" r=\"2.6\"/>", "award": "<path d=\"m12 3 2.6 5.5 6 .7-4.5 4.1 1.2 5.9L12 16.3l-5.3 2.9 1.2-5.9-4.5-4.1 6-.7Z\"/><circle class=\"f\" cx=\"12\" cy=\"11.6\" r=\"1.8\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18\"/><path class=\"a\" d=\"M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z\"/>", "bolt": "<path d=\"M13.2 2.8 5.2 13.6h6.3l-1 7.6 8.2-11h-6.4Z\"/>", "puzzle": "<circle cx=\"9\" cy=\"10.5\" r=\"5.6\"/><circle class=\"a\" cx=\"15\" cy=\"13.5\" r=\"5.6\"/>", "crossroads": "<path d=\"M12 21v-7.5L6.4 6.6\"/><path d=\"M6 10.2V6h4.2\"/><path class=\"a\" d=\"M12 13.5 17.6 6.6M13.8 6H18v4.2\"/>", "hourglass": "<path d=\"M6.5 3h11M6.5 21h11\"/><path d=\"M8 3c0 4.6 4 6.2 4 9s-4 4.4-4 9M16 3c0 4.6-4 6.2-4 9s4 4.4 4 9\"/><path class=\"f\" d=\"M9.6 19.6 12 17l2.4 2.6Z\"/>", "sunrise": "<path d=\"M3 18.5h18\"/><path class=\"f\" d=\"M7 18.5a5 5 0 0 1 10 0Z\"/><path class=\"a\" d=\"M12 5v3M5.6 8.6l1.9 1.9M18.4 8.6l-1.9 1.9M2.8 13.8h2M19.2 13.8h2\"/>", "blueprint": "<path d=\"M12 3.5 20.5 8 12 12.5 3.5 8Z\"/><path class=\"a\" d=\"m3.5 12 8.5 4.5 8.5-4.5\"/><path d=\"m3.5 16 8.5 4.5 8.5-4.5\"/>", "workbook": "<path d=\"M12 6.6C9.8 5 6.9 4.5 3.5 5v13.6c3.4-.5 6.3 0 8.5 1.6 2.2-1.6 5.1-2.1 8.5-1.6V5c-3.4-.5-6.3 0-8.5 1.6Z\"/><path d=\"M12 6.6v13.6\"/><path class=\"g\" d=\"M6.2 9.4h3.2M6.2 12.6h3.2M14.6 9.4h3.2\"/>", "pen": "<path d=\"M15 4.6 19.4 9 9.2 19.2H4.8v-4.4Z\"/><path d=\"m12.8 6.8 4.4 4.4\"/><path class=\"g\" d=\"M13.5 20h6.5\"/>", "diamond": "<path d=\"M7 4h10l4 5.6-9 11-9-11Z\"/><path d=\"M3 9.6h18\"/><path class=\"g\" d=\"M9.6 4 8.2 9.6 12 20.6l3.8-11L14.4 4\"/>", "plan": "<path d=\"M6 3h8.6L19 7.4V21H6Z\"/><path d=\"M14.6 3v4.4H19\"/><path d=\"M9 11.5h7M9 14.8h4\"/><path class=\"g\" d=\"m12.6 18.2 1.6 1.4 2.8-2.9\"/>", "sprout": "<path d=\"M12 21v-9.5\"/><path d=\"M12 13.6C12 10 9.4 8 5.2 8c0 3.8 2.7 5.6 6.8 5.6Z\"/><path class=\"a\" d=\"M12 11.5c0-3.8 2.6-6.2 6.8-6.2 0 3.9-2.6 6.2-6.8 6.2Z\"/>", "exec": "<circle cx=\"9.5\" cy=\"7.5\" r=\"3.4\"/><path d=\"M3.5 20c0-4.3 2.7-6.8 6-6.8 1.9 0 3.6.8 4.7 2.2\"/><path class=\"a\" d=\"m15.8 20.2 5-5M17.6 15.2h3.2v3.2\"/>", "linkedin": "<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"3.4\"/><path d=\"M8 10.5V16M8 7.8v.01M11.6 16v-5.5M11.6 13c0-1.6 1-2.6 2.4-2.6s2.2 1 2.2 2.6v3\"/>", "instagram": "<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"3.8\"/><circle class=\"cf\" cx=\"16.9\" cy=\"7.1\" r=\"1\"/>", "whatsapp": "<path d=\"M4.2 19.8 5.3 16A8.2 8.2 0 1 1 8.2 18.8Z\"/><path d=\"M9.3 8.6c.3 2.9 2.6 5.5 5.6 6.1l1.1-1.4-1.9-1-.8.7c-.9-.4-1.8-1.3-2.3-2.3l.7-.8-.9-1.9Z\"/>"};
  var RESULTS = {"rays": "<g class=\"ico-rays r-g\"><path d=\"M12 2.2v2.9M12 18.9v2.9M2.2 12h2.9M18.9 12h2.9M5.1 5.1l2 2M16.9 16.9l2 2M5.1 18.9l2-2M16.9 7.1l2-2\"/></g><circle class=\"r-core\" cx=\"12\" cy=\"12\" r=\"3.8\"/>", "needle": "<circle class=\"r-j\" cx=\"12\" cy=\"12\" r=\"9\"/><g class=\"ico-needle\"><path class=\"r-sf\" d=\"M12 4.6 14.3 12H9.7Z\"/><path class=\"r-gf\" d=\"M9.7 12h4.6L12 19.4Z\"/></g>", "arrow-up": "<path class=\"r-j\" d=\"M12 21.5v-7L6 7.5\"/><g class=\"ico-arrow-up\"><path class=\"r-g\" d=\"M12 14.5 17.6 6.4\"/><path class=\"r-s\" d=\"M13.7 5.6h4.4V10\"/></g>", "spark": "<path class=\"r-j\" d=\"M3 20.5h5v-4.6h5v-4.6h5V6.7\"/><path class=\"ico-spark r-sf\" d=\"m19.8 1.6 1 2.1 2.1 1-2.1 1-1 2.1-1-2.1-2.1-1 2.1-1Z\"/>", "rings": "<circle class=\"ico-ring-l r-j\" cx=\"9.5\" cy=\"12\" r=\"6.5\"/><circle class=\"ico-ring-r r-s\" cx=\"16.5\" cy=\"12\" r=\"6.5\"/><path class=\"r-gf\" d=\"M13 6.52A6.5 6.5 0 0 1 13 17.48 6.5 6.5 0 0 1 13 6.52Z\" opacity=\".9\"/>"};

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
    var wide = p.name === 'rings';
    return h('svg', { className: 'ukuu-result', width: wide ? 30 : 28, height: 28, viewBox: wide ? '0 0 26 24' : '0 0 24 24', 'aria-hidden': true, focusable: 'false', dangerouslySetInnerHTML: { __html: body } });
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
      p.icon ? h(Icon, { name: p.icon, size: 20, className: 'btn__lead-ico' }) : null,
      h('span', { className: 'btn__label' }, p.children));
  }

  function QuickChip(p) {
    var rest = omit(p, ['icon', 'children', 'prefilled', 'className']);
    return h('button', Object.assign({ type: 'button', className: cx('quick-chip', p.prefilled && 'is-prefilled', p.className), 'aria-pressed': !!p.prefilled }, rest),
      p.icon ? h(Icon, { name: p.icon, size: 22 }) : null, h('span', null, p.children));
  }

  function Pill(p) { return h('span', { className: cx('pill', p.live !== false && 'pill--live', p.className) }, p.children); }
  function Tag(p) { return h('span', { className: cx('tag', p.night && 'tag--night', p.className) }, p.children); }
  function TrustPill(p) { return h('span', { className: cx('trust-logo-pill', p.className) }, p.icon ? h(Icon, { name: p.icon, size: 18 }) : null, h('span', null, p.children)); }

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
      p.icon ? h('span', { className: 'fact__icon' }, h(Icon, { name: p.icon })) : null,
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
      h('div', { className: 'insight-bridge__lead' }, h(Icon, { name: 'compass', size: 28, className: 'insight-bridge__icon' }), h('p', { className: 'insight-bridge__text' }, p.children)),
      p.ctaLabel ? h(Button, { variant: 'primary', href: p.href || '#agenda' }, p.ctaLabel) : null);
  }

  function CtaBand(p) {
    return h('section', { className: cx('cta-band', p.className) },
      h('h2', { className: 'cta-band__title' }, p.title),
      p.text ? h('p', { className: 'cta-band__text' }, p.text) : null,
      h(Button, { variant: 'primary', shine: true, icon: 'cal-spark', href: p.href || '#agenda' }, p.ctaLabel || 'Agenda tu sesión diagnóstica →'),
      h(Guarantees, { items: p.guarantees, night: true }));
  }

  /* Logotipo oficial «Color principal» (manual de marca, versión 1: sobre claro). Solo sobre white o fondo claro.
     148 px en la cabecera de escritorio; nunca menos de 82 px. El halo del sol respira con .sun-live.
     Por defecto usa assets/Logotipos/ukuu-logo-color-296.webp incrustado. En producción, pasa src con la URL alojada. */
  var LOGO_SRC = 'data:image/webp;base64,UklGRpQyAABXRUJQVlA4WAoAAAAQAAAAJwEAiAAAQUxQSGsYAAAR8If8vyen/f+dwy4ZdpnhzLCc4cwcZpGENCgpMUhKRItFiUF8iiUNWQw2KLJK0f5ApVhR2ucPi6L4LJaUikWxiqQ8ixaVYkWpzx9KDMoTixqKEoOhYokikUQSZg4PmHNmdiZGN39GBEXJVura1iQ5y22Uiw+QoLkfgGYDlNV0QiyTGHkNo9kL1RDKXB4hl1n57KwEWKfKsMQQ55xZ2uwDeca5m4C4a80yCmQLaipRwjHwbCLXiaYkOyck1+UxotDZQybhMept206kNGXRBGc1s4ybM5s3Ll7ZuXbt+2tWt7XUM+bySCltNnFzl85Z1Lm+3LO2VCp1v7++/P7KJodFr9nAwzyP5Lqt3eWezvc/2N17+PCBbRtKpfXlVXNtNZOzTPX3aSPF7PrVYeqjk/+fAEni0eUDPV3ldYscR5WrUPW9WhqZp41ryl0fnH2uPBNCeXT/UGltuZ07qmT5Kg+dq+nGnvVdB0YBImUjAlz7oLRxFVeTVT4LMzVd372+82QAgZqKyxjZXiq3qcw4qeowInU6yp0nIyUqJODxtjXlVuXiTqaq/3Ilb8nGrn8mugECeLCh5/06xqv9T46reT3vf/QUwjvZdaGr3B4ZRly9Yan9vnRj56WkNwjhf15a16CWyVb5v53imrU7JsM76QX9pfISCafWs0iVrlCj/i4od56F5ADwt79fUu7mNzln1bmAroC2bVg3nAYCTnWum8dcr6m5iTvcquJv3rxj7c6pdBgolVspb2xunu85nOGqXZLVdpdCzpAGw+UNS+nc5vnNc51qzZxylWvpZEo8/7hneV1zc/i34rxVdZxKifFPejrmh6h1XJfh6o6+tPh4U3dT84I3HCVaUd1xPCXGdnzS3bSgIbyV2tW7yJxSaV9KPNi2taNprhOJplZxRs67Pdsn0jG6Xt6+slZx8bSqHpLndGm5e1CkwonNHzUyKaFevXef1TDFmxs607ASYvLztY1MWlCjioe9bOX9m3f2bH6W+Ef4cHGxZ8vbrNbPYh5we9HGzsRMAwG33rI4r/rh5hrHUQI6XevW3Ut0ybl94o2C51bpp1jL6SHlczmths/hnBedlnL3p+MVLyFTAx2mwsPJVd+UVmAu94rFonLIo7a5KaT5jaXt5UOT8ZcIAOBm2SWcO1X5pAy2uOe5jl0oUIdJj7VpgaTmlg2fbvrqaeQSgcwZP9vtGq4ncwmuvneB8wJxeOPixS28yJnDeKNCc5t7PirvuqVoucyB2/vesYiS4rSmKgdOudWy//qfYxMT46NPHly/MfDTT+dDOnf+7IWBm3ce+Mozv7/3L55ucTWVr877FZ61chTS0cTQ6a1LuWYxj6upl10L4wx+LXNwXWcAfCGEUKyfr1B0xZgYudy7ua1IiOUWlRzHquLvkaz+heLwx59gGHt8+7//6t3R3TKHkbzlcK7kuNTIzgQfumHvZy7Cr2XUPVVKwH/3bunoKHWvW9f2TktTHSeablLm8iJXiBWM7EzoVYzxAMCP6DXszGQdbh0HVcHHb/TtXF5rIZwv2C4vFr3I2X6HUaJlZ8wrGRkOghsZ/Br+odyeOyQfgFCLXj3ycZtHCbG5CsfSlM6cORgC+L+GXsPQJKOrAAqDQLWQL0bO7O5stnSTumGew8xcZqah5nUMZHJeKG4fBAAIAUL46oT+o//rNc1uzmS86HFGstUf2OKcGcWu3tuSpVAoWvTZld41DVSn3OOOUfWBcJj0HEL4kl3nhiNsRbQewOiZLfOJyTkv4GoPhHLU5UWPFfLW3NV7rz2OqH7Mazc8PtNh2ZxTXPWBsEZsh3tFTk3DWtDTe2dCyYl91NdAOTdmJl7DHpxuMe55Hqe6xd7e/sND9d1ARCb1jXrGWWYG4vXNljLJ1qV5q2F174Csr64kPhzTPa7PDoBVtrmI6ttW3lm+o38iGmp+1GR7ZvUBxjgbIRzSy1B9x+W86JomW7JL2cYQ4LeTIq0myGg6sShjjquSw0KiIVmWRULS8/m8plC2IklZ8nmDmJYV+ba9yClxNg6pGF9iFQtVA1nVrsmtCI9HvrbyPK8YR56kyGehlcjhnMcI6XGHUTPPlx4Yju4WDjCXkyqBHHW9osdtU9d002SOJGaZpiknrq7rhmWZBZtSxpOTa9vUMvW8ZhR4bXN373UfQK3swweGx7WqgCzlnkcN027q+GDXweNHz/96OaSL3x89dmzfF3/726bypp6VK1ctaZrfXEslFSoTpZQ1NS1a+W5569+++dd/hyajQUPl0fEC5zauBtAY9wr6/PLRO6M+JKbJqanno6NP/hgK6c7lyjQ4NPRgdHRsKk7sIJLyAb5ljPM8qgLQXM71xcf/ALVD/SAIhKRAkh+SEAKmjUQQyh2RU/1jaJ3pcE5QFUDW4Q7d9UxOvTQDIaaNKkkKMHrgDcI5t3A1gMVdelyxYjOIRMhW2VbdM19nHnfTpjPpvcNMKFpaxEmOp6MRGE9vg+O+uObkC/BnSEpIftGBHu4r1erU49zWZn58MKOINdOJeHTBc1H5jjwPxHRQrHwxe4ZD57/sqieEhSmmp++55X1H61N1L85uPv85wTgFQonyzVpkDFtPHp+frhFo/Zn9FsaKCItPHWtMKeOmn/aS6FQvFPVdMGOKPRu+8cuJA5+811RkusG4LCFTqTEOcARl0vTSQgDoRtnkyCLUcXviIgnlwbhmAOA/aYBR/RTATtlKjHO/AfySTsZGAbA10iOYFrVTwq/8O3r9/C+Xr1y9PnhvcHDw98EHT0YT0ZM/pEzXrl45cerg3z9ev3LRgsY5dk4zTMpcr8g5m65tHpgMTqbppgzqEi+CXSgTh4q57AiE9I60eMgaDIKH6WxG07PA70VZKQJ7EAS/p0PLeODvR9kYfCeCynj865HNrU4eET6ntq6+vnFhayJa2FxbWztH13XDMAghplWgjCsvVpw79jTu8Agfvk+HDpiCHUmBw6aVHoKYhLF6hCXuAgylQ+MYwCEV9hDAnXRYMAGwN4qCR3oS/zF6+ZvN7xSpqevEsplt27QyOQ5zvAgVI7uqjl0gRm5a93bAhxPp8F6Iz5JBSlDXB+ADDLaFQij/ADyYVtydPiCdO+4AJPgz4sfDi9HrR3euWTrXlNOU8eIcOQqVyXEZs2nBInpey0ZCQDMacbl40ygIH6b2WqE0Mx1Zh9OWQRCBSObUR4QZG7p6cmf34kZP14hlOy6XRdWYDzXyWrbSJvrMR0xu0yWAKYCBRVKKGQ9kcG7NPy0UryuxKxaVZ7j/h/1bVjZ6zMzpFlNiOJy7jEoFr8ngVws4i7RPx8H3YXx3VrqhrwBwgXNaWPXDnwAgEr9DSu8sKlAwfv/itzvWtc0rkJAsmxcVnq7DCkTPZTOvCMLWtV4FmAT4zwJFihmN+N1kbpL5W84Nx4cYErLzY2QaH7n789efrH67keXyxKLMVQs6LCyphyxnNjBG2p4wN4CxrVjmvgKIMGDc45SQxjV7rzyNKZK4qqhgAl48uHr64Acrm+ocohmW7fIIO5uaRj6L8cxEBqElNwB8gPNNSDbt1QHKEFvaONsgdO6aPaeHIDqh00YugiDq8E3du3RsT3llkxwW3aIRG8Adahm5GjzDEPJc8C8fAgGPNiq1XikghDWLca/ouTbJFRoWlb/9z+BkpKqfLuwV/8YNk0+GLn77aWlZk503iFVgXLWYTIaxMzMGeYRWP1XDs0XZia8CkmzzEFvZwuC2RXTzjaXrv7xw75mAOAOQNjAYZwOGB84f/Kh9Qb2t5Ql1uCerMkq0zIwAYt8rB70m1yLJ81VEdIuUOpx7XpEzU7r/rV2f9l55EHF/Y4KA6WxA3Ky+c+Hwru5mzkhe1RHuFEg++7Jxa/0DCHzZwu2oBqFXDhVVX7dkUUVXKckZbu2C0u7vL915DioFfpCaXWxIdvzBhUOblzcQQihXVxYzl32JEL7i0Y7KP9ai7CuEFMJlw6I2cxVddRk1da1Q37pqW++lO4/96DD4aU1A7HL8YvjagfeaqUaoerSvkMcvDTIRHKw9Gz4cX4IyryqSWMo8KTCHq19iMWUz2m5eVf77yf5HEyL6nqCEB9OaAEWEPy99VW4pWnnKvTCDZF4SBMDAYoToLfBhpA7hVxEp5JTb+AXblVU9z3OpqesFt9hS2v71TwOPIWoD0jovUZkmbx/furBALB4mdByD76cPAYx9oaGQceMo+HDTQHjaMW9a0Twei+muyiJzWjUBVrHx7e6dRy/dGpmMsQFpjEB0aRm7sbM1THBOs1GcmsZ/Rt5CCEtplk0JH37EWVwJv6dEBi3xgyjYcEpkUHsQpEJqc5knlh1nAqhlEl3n89u6Pzt66f7oZIXCiZcWmXF6OaEed5RouhBwGSM8XdVuRJyQLNoCvg97UaYC8jdTox38KMjt1OgAPxYviV0uxgRIG+BQUzcsyhpXlHcfuTQ4AbG+nhCJHgEEJ5uIx115PQC4qaXCJxUYSQnV6yD4AZRRJh7oIsAjkqIRWRmUjQL9F+BBPpWMPTApMRMOaNXkiFWwo5Oau7ZlaIZTN699894fr95/EeO+VC6qRNkelgzuuprSTc+dVDgGk4niXhhnfwJf+Evjryw6CWKyNU0j8C6YVBHmnwEx0ZRKxi8T4eVO6pqczHVc7kW8F4voOTbv7Y7t3/7y+2gQMyIVKAD/A4NzlkFHwId2nEnhRf6WPD5IboMPTxoQjsUXYgo24jR9egH8GOwPZVyLs8lLoivT8MdLM5mGcjpNYVd0bYsQk7CWjo+/vvinr/CuUFSAv4F43ETrhQ/foMTI4OYXwk8ab0YNj8GHWwUcc2XQUgjgJ4STa54zFoMMWgE+9KWRsXaiAmYeO/UwoDKpPeVFIk9YXfvffhoUkf+MiPnPPW2l3K3xRkE8LGCceDrtgyAZlB5uk8zPIRw3ZPoIiPH6xI3IoG0ggggwskYBnnkYJ36yE+KrzdSqmZCdGXVfPJdZebOhtXz4v+pJ7ZiHP5ucE3QapuCTpD8Ys1EhEiMUdQMEcl5m4q6vYBJ6UTZpI8g9oUKV8QhMwf7kMlpDQiTBjJ3UkRcJjxc5s0zDauw6cDt2wZ1cQjnFS0UgRpMWzqJvIIDkwBm0F3wfPkbZOKd0KgjGmlAmYSM+hwBisTAIgicNiWXcCwG8IohRpIxm2K7L5Rs9syz6Tp8fU2az7jkYXYQpOJvJ4ES9tFoIkQDx14/gB2JV7HUSpqBfwzhR3qJxIeKAsKJBV2oSyrh0UogYvCKZchV2FB/PoZZJW9efFiL6s0X33AxqEaoFwgnu5mcgIA0Qxvp1yTzGrcC4/qnw4TuEcYIu50MgIB543nPhw9cok0TGOSMgIAYzvUxON6nNVKfOYZaeKzZ3Hbr2JJ7J5hAIoy/AD+DzsF8qDS2aL98k0yEUom4EfLhLo+JkUFk24iAKh7tSI4q3ZCN8EYNQ1I+kjHuSyFg3CAEIX8xkYFk5xu2VTGwzr1Pe0LHjeP+YsmzEVXzRSjkNhxLL+Ax8Y0gRcPQjA4RWj4IPT/8pUgFl0RLpsPyawzjSbvQd+D6ctsOxisiiNOLt38GHqd2PIRbSOvg+9BUQriDjsiHwYWLXE5CYiUtr3jCprap21HMjpPDmyvKeH26NiQSumw+nCOdEWQAH5HWjXZ1G6qzyDkiek+3tMJUKKIPWyT4+jDLRDq7pk424X8qojVDkYXsmwRdiTXFcRfTSzkgZBzuw2mClKN8XygjQUTepYOZMW9VTs5kT+TzAZXbBNHK6O2/RX7Z8dfa3R5G3clFxI8SH2w02d7NSesR+lZ0MP5eo2st6y8HHIML7PdSVBBWTe6TW7ogKhJHWB8EUwNUNka/DcnP3DMt2wgbUNKYg9o39jNLgKz2RBucb94xIGcUG1DIxE4BxRk5bi0ZjFp7yXknymuXUNrzd/Wnv2f77z9NEXEUAcLOJcm5G+sk4ATAlAMYvfvfljt4f74Eixv13EH4vNXA280N4ifdQJtrp2YMAUz7A+H+O7t3x9cnbAuQgPFqNcGMMYgazV5Vx7MrRsMGn7gqAqQAerkB4wcuF9FzluMSodZGzgqkbMrNxWffWfScu3RkTKSMVQolUvDhUG952zORDG4aVXoxQMAkARynKok4xJXZKmPeTQTEX/TAFjzjGUUFQ1yCAPxXTUtmI0/VhI0KICGIavPa+bHAFGfvmoKyMD4rpB87WRL5OcjmPDAu1LGLoeVrf2l76+GDflaHRidj9scSBwsgR5OFvFxHGOYvTvLDUZ+prgq/uRI6fXYJQJoPehSnYJmH8AXAdR+5KzPkQADSjTJwk1rZ7kYClsjnw4uIKZTVtmgT4Runz2AbTHUORBvtKgy+0KTK+5QPsnzbgTNTsuZ4Xc9DD1DWdzmlsaS9/fvjngd9jP58Qfooofdxe2ciZTY1GQYmkxmsIQqTrm4FxASCmhs7seFPpO4zo7+IP6dhj9K0QuxP2Vwa1PoTLBOP4Rmirv+p/prgzI+d3taiNwNY1GFuOcEWpUb7j0PUxoch47rPmiIz0BjxdgnB6xa7JKXYvYvY8zqipy9cf3rCktHX/8Z9vjsSNQ8xZ4xRR+SCInKT8ed+aOpNQj3PHqNR2JaZTY81d1NpS0FU5FDIXskgvzX8z+TRCdIGWpBFZ842Fra3ciGkERkZrUXZ5IhmthoWtb7nxMpJWD+F0/HRTjWNF9NokkmpbV6zderDv1/tjk7EWTuWXao8nZnvav//rke1t9SxPGPeS/n8ncKyfmcVxlivVZEojHM5kprERODOtDcbZGmWPwom67tQy8jm7vmVpaXvvuZtDTyYTmL0Uiu3H+meTo/euHt3d9XYjVY7SFIucO1Y+k3gBj1AlUWIkSLXw4zSNwAnke1ky4oxmmIXIdirnDiW5fIHXNr+7df8Pv955UtHqCSGSH5upIJP//FH/6a8/XbeihUePsnkyFGaTXAa9fkkuD5G6Rc+hRCeWVVzU9fG+vmsjfux5hURqHfchhF9Boqf3rp0/vn97z/J5RZeSvLL7r468y+TJhtdyWUuun1Hjp+tzWtp79pzqfzgmUum1au0qO/VPR+5cv3jq4M7yyoXNDR7NydU5Yjoip0ctksvi1+8H/Nm8qX6HLL13XbPrm1Zv6/3lt5h9ZWVcKp7dq5wUE88eD137+cT+z9Z3rljUVCzkdIMQ06K2w4vFyLg4zLaIrmVfxxqOs7ppc+XQCjX0Apv37tZD56On0SDGuMV/XlRhVJ4M9V86dXjP9k2dy1pqbZtKJ9cwC9Thyjn/mGP+NHKO/XX9vxbJm4oR5HJ20bc6d5669TSIWR2D6KD4flBJm4dvXzt/6qtdW0rLmubVe45l1OR1M/Lxv+r4KqOS7Jj/axgZjVCpiVzZTljyUd///4x7P45xImLdiIeD188fPbh1/V+Wtb5Z6+Q13ZDaHOfSeRGNZja1TEPXapSD/q97yujqYTqH5O26VXvO/h77GXK8wfNfPL51ue+rnZtLK1oaqGmahBCpzcyVAyKHRFVnh1FLmbGaDCxVDcrqBTn1XIuQ4rufn3sk1CXUj1XriYcDF04c3N7T3jTHYwWiHkbnFbSZO4wqBz7yWk2sPleRHIM6XtFjlu4s2nz6gTIi/qQf1eo/frt07O/ltrcai1TTdGLFqXNUm6mizTn185mqRRmdul6RM4PUrTzUP6HEdVRvVIw9vPjdju72ZkcnhEiN5vG2zi5YxMgppg5VP8I5SzqYzLDe6D46BABiStXvx1eO7uxu4dTSdZO6ihehDoviXSjqjKoo1RAmc0y9YUPf45ht8uH/HPto6VxuqAev1UCxw2jBNFQnouoSzks9dy29tvT9EKg0PvjjjpVNVp5Y1FEnboyTjlGVpqwSWqI6a+u9E3Ez7h77eKljEkIjwQJGLV2+51V10iyHF13TeHPbfyaVnLt9nywqWnnL5V40WJCgbpXm7THD/svxEXWp+KKt3tDVg/WcUVMtW/1Ths09TvX6zVcAIBg5WW6xiMlUDS9Ev5aq/sgYLEyZ5K19wwBw73BpjqVTLnPksyTTt5ovGkWXmG3HXwDc/a6jXieKkrvUVOfvLAGYONxzDavrMsDj4531umV7HufMymfRbIKw5OPozrp+gLMb6wlhipZbOYxmHamio7PNg3Dvy5aCzrisb2oYzTJSurSHOvtoaPz8ezxHeZGr9WcdKVvyscv9Q3tbdMKKnDuFfAbNOkizOXcMd+PFcxtZvuB5nFMji2YhVONyp8C7jvQuN3VHWTE0jGYlZHHHW7Z1U3Pe5B53bT2LZitEOZu3tKicznEtDc1iyJSvi4xHTufMZpBlyv4LVbyPWc5VYJTUoNc6IQBWUDggAhoAAPBjAJ0BKigBiQA+MRaJQyIhIRNKvcQgAwS1N3GkXgU/7C0AP4ANF/QX6l+V/dwWZ6D+Nf7nf6H5VK7/Xf7L+ZP3l/0/MG0x5f3Jf+p/vv7xf5z5if4z/b+xz83/6f3AP0l/xv9m/xf7Fd0H+lf8z1DfyH+h/7v+//vz8x39e/yn+X9yn9s/zf+69wD+bf13/je1N/wfYN/rH/M9gL+Rf3D1af9L/5/8P+//0Qfs//6v9D/vP//9Bn82/tP/m/P//t/QB6AH/V9in+Afvh3LX84/DX9Q/lv5I/mfyL/Wn2V6+/t7+0XQCjr937/+2ZvAeof7/0DvUT6hxQd67+e/8H19/4nho/cf+j7AH8Z/oP/b/t3+I92n/p/0voJ+q//R7gn8i/o3/M/vvtmevn9yPYh/Ur7/2oeTAK8mAV5LUVSkPA9QCREvIEG3Uj1stP+iu7FOR5kQQ1tJ89TdZ1ujiZHqF2F1kaj51yZbW+kl+utG0e11J+FBvIa+hBh5kJJcEm1uFTf+0X1LtYk1ERU4jAfa65jo181zkdacuwzeDCwKHELxxO+Gusj5NqLIRYwrpjtOXmYV8DS7bwCDBQmBFx2CEDUgSyZrAGhzg1zpvTfk6X8I5itn6eckt++gGQT9AURToZHs960gNrarD0aH2waX+F/vQGuX8ZAf8yVBNW8uaJk8zrv1gPEyQubgf49g6l/2uD9nf/C/Cvvi3I44sFnxZBJqDRZIFox3woFSNjnstwZr5UwaQy59bKPzuKvhaTGMzNN3JO+EmpD5JeYj+Ft+SbeK8iD8ufo37N5a0nc3OPykDYX20/SLtMX2Y6c3lfwmWHM1SvGpfGK8Y2zuPi84L4rVXUZ9HB7qx2bTCkCl/G9hrpoSSja/e60Ik3c7HtURb75K8FtAGIIMYxle1gaKkafv7Ku9TxiGXoQvW6D7gMtyNnr7ALZr3/fItLZTHwA1ktcx1tw9nf7cD+cahY4/A3ZIl1MqFuZ3vuYPtZoNOzUIEHHva+y+4yzf/6hCLqnPsyD77l4si0tBXA46WWyVOi/YVylUlFJfMCSyTcj1hNA0m5Ei++AA/rg4ABQV9PRttk/pdCpFSEfvtQwDwkg37Ln5jydjJz9OT17fwk8XvDLiTelnA92pkRf538FC0GgFTtc8Wkza5ivru7Dy64wwpLqj5tnSZYc4Y5fOYf1ivz1dz2z8YQW7x4pQ9VVmnKRdF7sQjK/uiv5huqclFlrbtUlJi03i6hFnD1qDc0junXBE1kRmDq+QGb0FoWRMerr8Rva78Sa8Mimb94IoRvLuG1nZ2Kr9keQVtVGYcmoJXCMyk/XwlCr9qTwpRYSa3A/BAKo9M1BOs7eWN5ltBUPylAABAe3TT14+lRj5z5bXGAKznflsrYFKUuUXiiTi4/gNvqp5qqZC+65l1y80wc/JUHLwQcESUcl1FFwHWhEq9nrGb1pMyvEK6/fT744G+390XTQJHi9Dac3uvM5QGCsOSBrfxVW2mAh2u99HU747RZ724qe88THE3bBOLrAAtKGKD4/qzSWn/PxBnwMxYYtJol0CSBYr1ejyXVD0ic+uRXgAlKmQJLj6dFRkOifcnzV7sjwmu4xPir4tsAXRCuYvWT+2ZKR8L+D1CJTlswBbz8ODAHid/bBNunRO9lv+mY0OqcIHYP0v1t5U+DtccO7IApc6NwTfoEz+2erh6ZqszeoGRYCxga+8zfEwPhLJS1ONU1F9QFf69XS5AGxG08CS6ta9RmRu2fnAw4m3O7VjxuV//huk85PPJwefmrHXnP///md3e/v39/AjfTcMvj9l6KprxfdQc1ZcLxe+52MUyWHXeCsnAcl5FV4GpRZRkzpKGLgZGU3YYxyhBCA8Cg4SFUDa0zz7ARZW+ccpW2+LijecDDpiZPNrerMw/sItrRnMK6Vm9JNQhIrHgnC39QzRPwi9qy2V8s+PAsS3WtqgDRRIufC6OFTdf9sWWPP/+CllKPG9gJ463XH8ArqoeBUuAjitmOfUSisnj2GBtqU+cLmmba7/OiA4rUox1qlp32LMMzZsnA3tU9FHOnru99CgNODMDuNsy1RB73t/rY70pVv7auGPoi8PY2Gx0xqiJiZ9dCjJGNyif3H4zfBsQHa+G+R0aV6NRrPPB1xlx+b9CCVGO8X8Jdo4or8T//j4NH+YDyi3mlYbT2GhKdMuRrD0XtPs9rSKWIMoVy6VdOUpA0IRMn2ZByHCds4FMCOUf5fvxPoIGJkN7mMh+4KvNTPzWUY0D7nMRaHKB9/eGEP+dcD7PtQitg6AMMsHNwD5i1XpbFPjGU8n82kXNaDRL9FwcFnsi18YupH7q4mti7ADkAAHNBdICi+3CQudq4+6IM0wikprcRHCpr11nMWi6IuIEOOLb/7rIe+kCWRfGMRX3cQvPP7kg1yEv2y/ah7Gj8d7sEUv9KE6YnEW1OGBenTS9ogNxQntFdXoaFnwtPzBm63ZPCI8UcTYorAtDdyHUIuN7PgHLS5H8mCeOIVgIE5k0inCNXEkYEthG4Y3dmlaKz4gLaPhNxc3n0LAauIQM3/4pV2Tc1iBMBuQh+WftenMVj/8J/5N0UyR+i9PUjbQn2yV1313OMk064qbsOc6m/iOwyyOwhpqDzA+Pemw2W2pwFcyYfsfqGF8FM+pOXwexgFgm5JqkElgp3gBPJjM/+k/7XkPw5HTFpcVVX7fvF1H38VNNNWAQkGZ+gojRcNUz5Uqan/PZ1kVblgkNyRa+e67FfjyLkkEZKv5/DD3imHzTb115KIqwHoLVydPVpknjVIEGFTyS3+f5QLrUnVOVEb3toGQnFshwsxoQnFxKq3pnT2AyBLZ9EPZqih2dskt2QAyiNyhKTbgpjbfqIlSX8mKHmUlqsPYhpv6yKwClXv59c4qRMB6mhv2vLkTiIgm/vyCyLXYZoGmr73ouOA9bSZRAXzrSq3ucqPO1vP6kmkDZd7tIao8tBo9MDnnDL2S9PqGuX5VnpqvXMwfOHEk/2MvWU2aNjaxtNRgavfmUuBuHtSWhBgHz7Jir/cb0TeEhCa6zHGgUNmuMGhIHNKhHAKGdDA8mByitluErJYwZsi4K/4VvHrSjgvo5+S1ObSnt2jU42PkMSN7uFgRqSZFtngxbYL+rh539P1MHkE8Rmv3iSAWDnEPnTEzIBRWPXzzp0ZQ8JNaOWg/c1a+5Gl+SB6xzrkL6MkM+QCIQ0pikAtFLy3jrmuqEg85Rx/85djrG+MT1L1xnFaIbxf1oc/R4dnacO09W7vnD0bRXoD7oosistTSRQfkLIMnTpFTbMyl0JAzISfCQIdP70rkahy6T5Bd9VVaawjmyYOsG19BGBvKSc7SeDi2/VY4DQXQNHvF0RY2ah2VG5PzprHMlFaNex1uU/EJsT31+uxQwPnnv+yEsmAUWINYZNLM1dpwzvVu+3wAWUBLQ+QSAixX0VEbDj85FlYZ4jl7rwscJAjPW+5lrxR5ZDXNucpyWZQc6x8VQT0NLIuOUPxUSDcxZ2vqa9zdRJK9Jo6Xr/99PJTsPi55pP+WmID7bd67G9ospn+UlKFZd/KHWF1vGIZdkSHIjPNw7pchsJibRpXFBSJkUx/9IN7MSbyKbgaw3YPiPBxe/43x2FBPIX6OytAWyxA7Y8q4CvqigHpetJX+x/bUspmVQ+si0kgDntPcG8iK227Mz6S9bLFLXiQEicxP6cNCjWf2oFwtUhod58fX551N9QgFR5BzPKyuntVYrztbLr0yXhioibHpTGfxljJC8bOwzrk1Yc7GrK7n66WRulJGpft48pCOLFERd3Tz2d/iGHUVwUsy2nxrmfm1tyoqAPKsbKC5gbNPvkIBqHQmsYvRtJMR0F//qf31ByMnp6ABq2+9XOrsiI9/5tTIpLOP+KE91RhME57ufVfilYAkUpojPTyFzbAogVOdDuvJg8SZnlZl4HzrtcLCDbg2Zd4rsY2GR7Ift5zvs8IIKD9u0wVonEVqg7Qy50p5OvHBEhI+vLU0vGDK+0ZO2rokYa6yjnb3uBoNhKRTg5RNmHj9oarXE3zE6BZWEPv2cVnZl80IAUq/8o6Wj8E5VXo7wtcS1xfqvB97Vsq7lv8B5WxWqZ8WEELOj3V1WX4676pGanBU26+Ldr69cbKyoBlfAO0JxQK2h35/84C0NjwY5uc7KOWq+2QQihYYp97X/Q8UEKyiFga/nb0c6l4pPim7UmecEHOa+qjf/Y87bynfBkryF0UP1LI1dpJ/ayaUNAuYx+baGBjb0w08gP1l/0u1o6ML3IgFl3xbWD1tCzLhYY+iTRHT/zAaIewrcL0ckU/467BGNsvHVTDbxk3EGqsoE1pfQcdzM/GQRhZKTA7fUIrzgKNhtgGPgqvydR7VefjwmcRBopqyKzIdDexmraMvM6vhCu/CJGPcYwQV8RGxNLRptyaKFEmcuPQN37QnUNWFvK0u4vmLlQ5lW4YTnjlyJyrrWKXtg6fTqnemjt1IrcBQgq+0Myd3obZ2k+BdalE9HCKrJCxlSNjQButJ9aC4R+slSSMR11LWBFchuaLzCPh54IHvIYe3bspMfmb+oIkh/czHxEuHPDPKc52kdVQrawYb6TdxnVBRD+jGJlf4P1hAP+2crzR6YOsjjViiyGSBXgfGoRpUsXsC9Yq7635V/JKfP+uwepaHR8B/h0CdLNc7yp9ZkKfGxpVHnxki71PIS6/UkN+SUZXdpfpuJWXRKfUg0DO5qlW41NukuRPRemSKF7kPE3t5rNS0fZsMp+PJGzUyCQBbupDVX8HYc58KZ2AK4GkjwRNB6yTp0uFFLftlTyj08ZDwEkJIFYuM+msMuo1UWt1FFpwfywmmdwU35apWq7IPgpS4Q0hl5eq7+y2lT0ggI5rp3DNaSZHXiRDSswW4vE9d9ynSBxt5retS6C64FzVPY+6v8Phdi1DECR5+CSA6Bph1eBCRakRzk5Ew0TI2NqJx9hL81/yB5ASiiTTliCULHs2GVl9KPm1C19oz8Y3mJ6KLq05OU9NUDHGTBt2WyAfTwSluCFfvyda35fGz3gr3bHjIHqlg07MLCR65U/uALjIc7Gy9Oq7hQ664Gp33Dma4eX994I1Elr2RcNzAm8iBqSyl1/CYOGcPxYH3mzxyhjODRcI4W3CPqQYZvDJDhFJs9dvB/puioN2KFlOXk1F/XDQq6Q9TdpfPhDhUkEplIYVroLPtoePZC8COwuMITQqfy8RjBPHbzFDW/J2zWEuTiQ3hlcw8zXZn+KOC10XFoMvkLzGzM4lwYHj5dzIYau8EZ6hgE31/0uB8P15LCnFg1Jz3V/LxJ79qzPUBcguDcP4M5WuIYYDTm1znNqSLGM3cg6YVkFs2Ecr3vasbM56MDb0HqZeyuONV/PvpBJCyNGu1nzsVj4qBf/SdEhwRKI7poBQ8M9wO7bUxCxzHknBasn4H4rzGOU7/SXs6207UDJQ0rQWBryxeh+u5qNvMoL6UykfG8vgP/IOFgUgJ9+ZJXOCB1+WGrbgLn0AE9GClX3tU4OyDS4GJ2IzB2gkgVCI67gyEFIwL/3ZoQjE6lWx+VEECqxH+MjKHUyYUKMa4FHF3qyBs2w8kpsvjL3Nxeh8IETlIi22WEB9JCFAPVfZZdOukwJPK1wV7d5lO+EclAaHWvaSBWzOF2df4CPId7QPPSWo8NPYkxz8nHELSm1FGaFpMdkcKM0pcRmNQM7aUMfG2YhQJbWojSArdOFwsIUZKr87/+6qw1xKkDw2isbIkyNfKCHkq3HVVNQQcqQrUkeSRfTUDPCimnPkyMI++7kJBg6CdRIqaCHD1ijdQ77zfIEIxSpggHwzY5mu8PwJYxv2yiMieh6aPe+3cFaUJu4fPMLjHz7PmVrvbZJnz/s/U95wKMyizXu1dlc+VeGyzc6OBpK7BDxvs5gBT93cHzkaEiPFfVTXAsxbWJjZMNwTspleezvk0YQ7hQ6yIyL7siPPyt3nwyA681RGfjfzqAhupNjKpP30vSETudijplAvyYtZNRhpNXtKgNiOzXDqJu89knPvDRedeQ2zI1cwb4/BnB6AEypD+8Lxx9RH/gUtz7x//47PYdIQfbENFJuDVZYEIuqb3xqJ836qjCUEkaVZs6GwvM2mD1f+IOP5nCBuvkv6LDfqwZmG8w56dU9Yza/R0E+KdJ/BTbOGY38Nor6F264R/fVEvE7kEbnBpM7uXo2qxl050drWzddPCm3joGEe75X6wTIOjUznRgRhsqNqdW9TYnTBR/fvdxunVvVu9r+bp8GGlMSXNR8G6fy5jXRbim4467wbkFL3VeV9muWtF0NJhQah69xaB5kT+dDysXGpspdUP73iaOWzE1PKkUlF8knrCjAPunOYNMkQkDyDdS15H/PoejZXlw9u/Rlcj5hYq918dXN/Wx3UuWEcAEOPxz1tVzavfrgmBgTcit+1/k+GksUiySCdSDEsuJ5HtKoiW8IeNBBu8I3OjPydNEaVDVvkhaSJVUjDJQR3UfASTnu/XE3FriOPWxVM602rYYaoZYmSuxbFQpUFsaKs/cSUcXb/MB30g405YiYlTyLSWLxB6aguCgcjxLyBe07Cxudx9sNjeUGkMkX53vO2q4nMxqP/os884aptkYiC2E5uczV1ztO9lN+2YMQun0pbIaN27evGKSRWBzRXikND2i3y9f9D/tosKTUB9iQ9Q90MMDnWaDJ8Iexw8Q6Ljc4nJUoF8a3roLRyMaZr8AMHNBGVB6Ur2S8tDhXi7yvHb/BerjRen4WMHLQCBSY9gXjKmhhqmUD6qw5gVmHMoTKpN8nkADqnFNyDCDP3qcNaM64Azm6OTQ7jkCnRsJIDgqPbb74vIvbaslokvOgkOE/XRXGMu3yo1W5AimnX0Vujtoqyvd81pRBTQvojf6RPIssIVFSv+CiFm+FAjt9Sr31/u0Xn/Rg7SREw5g4xP7oFKP1GZGU4RJrE+dEpzLc1TDQivAnQH66f/XDwhp/NbXOptr51pn5nsGtSaZbw1xYjSRGnDRLGM/m/r00Ng15Na5ZVm+4qeBAbH8yema+k6cNl7EFifq+bnsLRYHfNe6gm0iZE0AFrvRFDvJWFr7WhK1fmbIOtwkDPJBKTcpaMm5ku8MOfAfA18XtkJm3JygNbgPR9zmVG+b3yUIwv7qbxUNOCCt5qMtNWxiFQF0Vv/gvdmwQ+y22sGWmYiGhFAlNl9Yu09krxlTJBWNzIBD9L6BRp+B2ICPBegEOryL7uuUwRix/TcXRTrQ9Js8j4ydWKZop0v+T8eQImva/s4wxoNtayz5f+anPQj1f9lEOxyzTJauHlhNR9RI7s3VqqqULSPmVIKMJE8QSitXLJK3eLSwPNCtAF3xsqQFQEp9lC+CWNTvY7p/4v7e8PhqE7eLcn+6TrpO9sj1KWLSvoSbwBvqvogtxdpeKrt3PVq6LRevtnj8cTLmlEMRD9IQm4Xc1abvBHKScjlXhoKhC6MRtYFLPfiE+8+Hm2qUGZCYrartQRPh6CrWv6Ji3bz/6tPxlu8bttQXMVBuz5tLEeWGaohhbxzg1YN0p6SHhecTJU6JAtuZWkaqD1Ob6C7eCEilucQsByNPDEoh75e6SrahBhwp6x9APIEUwEeJFwwZghObU5Jc5DQMRQePy2UAmTCWQHsAb7YbSvQfoMErn91DuNPYOb5tn8m4Vr6tk/PKvFQoUajNFCDGKjCilNPPd0e2+wlYl6zQhDfTMOn/0F9usBVyy/asYCzBkn9qWctleIxGaesnXivWbjt+h+/WiWIe/CV58r4cwWTLQNHQzzsv+0we+/XjzdrAQgLWEudTRHVD0YTzo3kLIkYtinCTj27luEdL3ZBSQ+ePu7Czzem7YPMs8gSLayER/4BPWUwLSfz9vEeL9QAoxxusQIbTttmUdhaxSC+77f5oRAn9OjIlRjKTh13Ijb5E4sJFYbERtD6ZSd8bm9yI7gibP5eG+oydVElSOCTOGuHOL1FlCdrG28U3hEgDp9H6Z+tMcWf8Uq92nsd2Vrd7V/BfUJ8UFgh1n3Hynr6QAAAAAMv0OQr7/eePHRXk6BLMzWzx9aHXX307lEd3XRpzgM0Er/e2ptH0wb7TKWdH57+Uv6W1Wt0l/VCbQWhQQq8rTDYYfsD1JCuQ4wWDs6Djt5aumWNQIMzZ4YTgaaRCO402IXpmwvHEcQzoIhuxt4YWCIbUBrwJmKD6unxIaBNXLjnRCBfOCHCC1XYAVuFI9Hw6DHVpWti/3WrkFgIVsXCMn85ZhLAI8mN7QKBc9dCi5j/V7BvM6GfJgmL3HofS2OHi9STZR/gjvokbQbXcbDVkgyc855gDF1x5vM6u45kS5BBMv8S1RQgjqY36OawDQhJoL3zZ0rnRcRmj++Nl+5MGKHzzSH1bMDElP6dnvWMRoROA5V5sh+P1PD7aog7u7fIVdcAy1L1BmOxhPs6/opIkg3hBKPUUTcIzA+7MnUBfwFFLm0AM9gkbyvqub/FDKjMzKv1gutHYHbpC7dfDU2qlZOfH0L2r+ixq1QbA5eDaV6Ed/+dNqSaBG7/kmBSNapLCY8ZFwYYurOaYsXD8wEoADL7xOLEsvrITaJatDIJ3vt+RJReecZJJLwCGmZkjomVICAgtMQ9Ohms43jpSEBLFQt+SFziKt9bmpZ9BzFeQpIKOLstJrwewjJStjnt3Ayb1/W6OvXXoAAAABV2n3dGZLz69H/i0B+ziVfonCPs4NjPWNJG5A7zssehNAf9zXvTigmBFJzCmFyuo6e8454eFGSSazDXuPFsNvQ7DajQoWD34OrPxx01WxOD1QglDvCkocAqCgxnowv9DOI8qi+DPqIWaFV6sGo4ZTu3/rGEg10HCJA4GMgCoZIAAAAAAAA=';
  function Logo(p) {
    var w = Math.max(82, p.width || 148);
    return h('span', { className: cx('ukuu-logo', p.className) },
      h('img', { src: p.src || LOGO_SRC, alt: p.alt == null ? 'UKUU Coaching' : p.alt, width: w, height: Math.round(w * 137 / 296), decoding: 'async' }));
  }

  /* Sol con radiación suave: añade .sun-live a <html> 2 s después del evento load,
     para no competir con la primera vista. No hace nada con «reducir movimiento». */
  function startSun(delay) {
    if (mq('(prefers-reduced-motion: reduce)')) return;
    var go = function () { setTimeout(function () { document.documentElement.classList.add('sun-live'); }, delay == null ? 2000 : delay); };
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
  }
  startSun();

  var api = { Icon: Icon, AlineaSeal: AlineaSeal, Ticker: Ticker, Button: Button, QuickChip: QuickChip, Pill: Pill, Tag: Tag, TrustPill: TrustPill, Guarantees: Guarantees, Fact: Fact, FormProgress: FormProgress, Field: Field, SelectorOption: SelectorOption, ResultCard: ResultCard, ProcessPath: ProcessPath, FaqItem: FaqItem, InsightBridge: InsightBridge, CtaBand: CtaBand, Logo: Logo, startSun: startSun, iconNames: Object.keys(ICONS) };
  window.UKUU = Object.assign(window.UKUU || {}, api);
})();
