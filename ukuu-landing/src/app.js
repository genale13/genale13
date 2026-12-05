/* ==========================================================================
   UKUU Coaching · Lógica unificada (v6, sin dependencias)
   1. Atribución completa: UTM, gclid, gbraid, wbraid, tema (?tema=) y momento
      elegido (?momento=), propagados a todos los enlaces de /agenda y WhatsApp.
   2. Titular por grupo de anuncios (?tema=) cuando la página trae variantes.
   3. Componentes: menú móvil, frases «¿Te reconoces?» y etapas del método
      (vista previa al pasar el cursor, selección al tocar), tarjetas de
      beneficio que se revelan, ventanas de fuente, plegables y autodiagnóstico.
   4. Medición única compatible con GTM, gtag.js, Wix Custom Element (htmlTracker)
      y puente postMessage de iframe Wix, más movimiento sereno sin saltos.
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.UKUU_CONFIG || {};
  var d = document;
  var root = d.querySelector(".ukuu") || d.body;
  var params = new URLSearchParams(window.location.search);
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var hoverMQ = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)") : null;
  var hasIO = "IntersectionObserver" in window;
  var WA_NUMBER = "573181051204";

  root.classList.add("js-ready");

  /* ---------- 1. Atribución (URL + sessionStorage) ---------- */
  var KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "tema"];
  var VALID_TEMAS = { coaching: 1, reorientacion: 1, transicion: 1, edad: 1, estancamiento: 1, proposito: 1, liderazgo: 1 };
  var variants = CFG.variants || {};
  var attr = {};
  try { attr = JSON.parse(sessionStorage.getItem("ukuu_attr") || "{}") || {}; } catch (e) { attr = {}; }
  KEYS.forEach(function (key) {
    var value = params.get(key);
    if (value) attr[key] = value.replace(/[\u0000-\u001f<>]/g, "").slice(0, 200);
    else if (typeof attr[key] === "string") attr[key] = attr[key].replace(/[\u0000-\u001f<>]/g, "").slice(0, 200);
  });
  var rawTemaParam = params.get("tema");
  var rawTema = String(rawTemaParam !== null ? rawTemaParam : (attr.tema || "")).trim().toLowerCase();
  if (/^[a-z0-9-]{1,40}$/.test(rawTema) && (VALID_TEMAS[rawTema] || Object.prototype.hasOwnProperty.call(variants, rawTema))) attr.tema = rawTema;
  else delete attr.tema;
  try { sessionStorage.setItem("ukuu_attr", JSON.stringify(attr)); } catch (e) { /* navegación privada */ }
  var tema = attr.tema || "";
  var temaLabel = tema || "general";

  /* ---------- 2. Analítica unificada (GTM / gtag / Wix Custom Element / iframe) ---------- */
  window.dataLayer = window.dataLayer || [];
  function track(name, extra) {
    var base = { landing_version: CFG.version || "", tema: temaLabel };
    var payload = { event: name };
    Object.keys(base).forEach(function (k) { payload[k] = base[k]; });
    if (extra) Object.keys(extra).forEach(function (key) { payload[key] = extra[key]; });
    var flat = {};
    Object.keys(base).forEach(function (k) { flat[k] = base[k]; });
    if (extra) Object.keys(extra).forEach(function (key) { flat[key] = extra[key]; });
    if (window.htmlTracker && typeof window.htmlTracker.track === "function") {
      if (name !== "cta_click" && name !== "whatsapp_click") window.htmlTracker.track(name, flat);
    } else {
      window.dataLayer.push(payload);
      if (typeof window.gtag === "function" && !window.google_tag_manager) window.gtag("event", name, flat);
    }
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({ source: "ukuu-alinea-pro", event: "alinea_" + name, landing_version: CFG.version || "", tema: temaLabel, detail: extra || {} }, "*");
      } catch (e) { /* marco aislado */ }
    }
  }
  if (CFG.gtmId && !(window.google_tag_manager && window.google_tag_manager[CFG.gtmId])) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    var gtm = d.createElement("script");
    gtm.async = true;
    gtm.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(CFG.gtmId);
    d.head.appendChild(gtm);
  }

  /* ---------- 3. Texto de marca seguro (sin traducción automática) y titular por ?tema= ---------- */
  var BRAND_RE = /(ALINEA[\s ]+PRO®|UKUU[\s ]+Coaching|Coaching[\s ]+Hall)/g;
  function appendBrandNodes(el, text) {
    String(text || "").split(BRAND_RE).forEach(function (part) {
      if (!part) return;
      if (/^(?:ALINEA[\s ]+PRO®|UKUU[\s ]+Coaching|Coaching[\s ]+Hall)$/.test(part)) {
        var sp = d.createElement("span");
        sp.setAttribute("translate", "no");
        sp.textContent = part.replace(/\s+/g, " ");
        el.appendChild(sp);
      } else {
        el.appendChild(d.createTextNode(part));
      }
    });
  }
  function setBrandText(el, text) {
    if (!el || !text) return;
    el.textContent = "";
    appendBrandNodes(el, text);
  }
  if (tema && Object.prototype.hasOwnProperty.call(variants, tema)) {
    var v = variants[tema];
    setBrandText(d.querySelector('[data-v="eyebrow"]'), v.eyebrow);
    setBrandText(d.querySelector('[data-v="lead"]'), v.lead);
    var h1 = d.querySelector('[data-v="title"]');
    if (h1 && v.title) {
      var at = v.highlight ? v.title.indexOf(v.highlight) : -1;
      h1.textContent = "";
      if (at > -1) {
        appendBrandNodes(h1, v.title.slice(0, at));
        var mark = d.createElement("span");
        mark.className = "hl";
        appendBrandNodes(mark, v.highlight);
        h1.appendChild(mark);
        appendBrandNodes(h1, v.title.slice(at + v.highlight.length));
      } else {
        appendBrandNodes(h1, v.title);
      }
    }
    root.setAttribute("data-tema", tema);
  }

  /* ---------- 4. Menú móvil de secciones ---------- */
  var navBtn = d.querySelector("[data-nav-toggle]");
  var navEl = navBtn ? d.getElementById(navBtn.getAttribute("aria-controls") || "") : null;
  var navDesktopMQ = window.matchMedia ? window.matchMedia("(min-width: 961px)") : null;
  function closeNav(restoreFocus) {
    if (!navBtn || !navEl || !navEl.classList.contains("is-open")) return;
    navEl.classList.remove("is-open");
    navBtn.setAttribute("aria-expanded", "false");
    navBtn.setAttribute("aria-label", "Abrir menú de secciones");
    if (restoreFocus) navBtn.focus();
  }
  if (navBtn && navEl) {
    navBtn.addEventListener("click", function () {
      var open = !navEl.classList.contains("is-open");
      navEl.classList.toggle("is-open", open);
      navBtn.setAttribute("aria-expanded", open ? "true" : "false");
      navBtn.setAttribute("aria-label", open ? "Cerrar menú de secciones" : "Abrir menú de secciones");
      if (open) track("mobile_nav_open");
    });
    navEl.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { closeNav(false); }); });
    d.addEventListener("click", function (e) {
      if (!navEl.classList.contains("is-open")) return;
      if (navEl.contains(e.target) || navBtn.contains(e.target)) return;
      closeNav(false);
    });
    if (navDesktopMQ && navDesktopMQ.addEventListener) navDesktopMQ.addEventListener("change", function (e) { if (e.matches) closeNav(false); });
  }

  function keepViewportTop(anchor, fn) {
    if (!anchor) { fn(); return; }
    var prevTop = anchor.getBoundingClientRect().top;
    fn();
    var delta = anchor.getBoundingClientRect().top - prevTop;
    if (Math.abs(delta) > 1) {
      var docEl = d.documentElement, prevBeh = docEl.style.scrollBehavior;
      docEl.style.scrollBehavior = "auto";
      window.scrollTo(window.scrollX, Math.max(0, window.scrollY + delta));
      docEl.style.scrollBehavior = prevBeh;
    }
  }

  /* ---------- 5. Contexto activo (?momento=) y propagación de atribución ---------- */
  var VALID_MOMENTOS = { estancamiento: 1, desconexion: 1, dudas: 1, postergacion: 1, cansancio: 1 };
  var MIRROR_LABELS = {
    estancamiento: "Estancamiento («Sé que puedo aportar más»)",
    desconexion: "Desconexión («Algo ya no encaja»)",
    dudas: "Dudas persistentes («No sé qué debería cambiar»)",
    postergacion: "Postergación («Quiero avanzar, pero sigo sin decidirme»)",
    cansancio: "Cansancio mental («No puedo seguir así otros diez años»)"
  };
  var TEMA_TO_MIRROR = { estancamiento: "estancamiento", proposito: "desconexion", reorientacion: "dudas", transicion: "postergacion" };
  var mirrorSyncFns = [];
  var ctx = { momento: "", label: "", source: "" };
  var urlMomento = String(params.get("momento") || "").toLowerCase();
  if (VALID_MOMENTOS[urlMomento]) {
    ctx = { momento: urlMomento, label: MIRROR_LABELS[urlMomento] || urlMomento, source: String(params.get("origen") || "url").replace(/[^a-z0-9_-]/gi, "").slice(0, 40) || "url" };
    try { sessionStorage.setItem("ukuu_ctx", JSON.stringify(ctx)); } catch (e) {}
  } else {
    try {
      var savedCtx = JSON.parse(sessionStorage.getItem("ukuu_ctx") || "null");
      if (savedCtx && savedCtx.momento && VALID_MOMENTOS[savedCtx.momento]) ctx = savedCtx;
    } catch (e) { /* sin almacenamiento */ }
  }

  var baseAgendaUrl = CFG.calendlyUrl || "https://www.coaching-ukuu.com/agenda";
  var agendaLinks = Array.prototype.slice.call(d.querySelectorAll('a[href^="https://www.coaching-ukuu.com/agenda"]'));
  var waDynamicLinks = Array.prototype.slice.call(d.querySelectorAll("a[data-wa-dynamic]"));
  waDynamicLinks.forEach(function (a) { a._baseWa = a.getAttribute("href") || ""; });
  var allWaLinks = Array.prototype.slice.call(d.querySelectorAll('a[href^="https://wa.me/"]'));
  var agendaCtxBox = d.getElementById("agenda-ctx");
  var agendaCtxTxt = agendaCtxBox ? agendaCtxBox.querySelector("[data-ctx-text]") : null;
  var agendaCtxClear = agendaCtxBox ? agendaCtxBox.querySelector("[data-ctx-clear]") : null;

  function buildAgendaHref(overrideMomento, overrideOrigin) {
    var u;
    try { u = new URL(baseAgendaUrl); } catch (e) { return baseAgendaUrl; }
    KEYS.forEach(function (k) { if (attr[k]) u.searchParams.set(k, attr[k]); });
    var m = overrideMomento || ctx.momento;
    if (m && VALID_MOMENTOS[m]) u.searchParams.set("momento", m);
    var orig = overrideOrigin || ctx.source;
    if (orig) u.searchParams.set("origen", orig);
    return u.toString();
  }
  function syncUrlMomento() {
    if (!window.history || typeof window.history.replaceState !== "function") return;
    if (!/^(https?:|file:)/i.test(window.location.protocol || "")) return;
    try {
      var cur = new URL(window.location.href);
      if (ctx.momento && VALID_MOMENTOS[ctx.momento]) cur.searchParams.set("momento", ctx.momento);
      else { cur.searchParams.delete("momento"); cur.searchParams.delete("origen"); }
      window.history.replaceState(null, "", cur.pathname + cur.search + cur.hash);
    } catch (e) { /* entorno restringido */ }
  }
  function syncLinks() {
    agendaLinks.forEach(function (a) {
      var ownMomento = a.getAttribute("data-momento") || "";
      var ownOrigin = a.hasAttribute("data-quiz-cta") ? "autodiagnostico" : (ownMomento ? "espejo" : "");
      var effMomento = ownMomento || ctx.momento || "";
      a.setAttribute("href", buildAgendaHref(ownMomento, ownOrigin));
      a.setAttribute("data-track", "cta_click");
      a.setAttribute("data-track-destino", "agenda");
      a.setAttribute("data-track-tema", temaLabel);
      if (effMomento) a.setAttribute("data-track-momento", effMomento);
      else a.removeAttribute("data-track-momento");
    });
    waDynamicLinks.forEach(function (a) {
      if (!ctx.label) { if (a._baseWa) a.setAttribute("href", a._baseWa); return; }
      var msg = "Hola, Beatriz. Me gustaría consultar sobre ALINEA PRO®. Mi punto de partida hoy: " + ctx.label + ".";
      a.setAttribute("href", "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg));
    });
    allWaLinks.forEach(function (a) {
      a.setAttribute("data-track", "whatsapp_click");
      a.setAttribute("data-track-tema", temaLabel);
      if (a.getAttribute("data-wa")) a.setAttribute("data-track-ubicacion", a.getAttribute("data-wa"));
      if (ctx.momento) a.setAttribute("data-track-momento", ctx.momento);
      else a.removeAttribute("data-track-momento");
    });
    if (agendaCtxBox && agendaCtxTxt) {
      agendaCtxTxt.textContent = ctx.label || "";
      agendaCtxBox.hidden = !ctx.label;
    }
  }
  function setContext(momento, label, source) {
    ctx = { momento: VALID_MOMENTOS[momento] ? momento : "", label: String(label || "").slice(0, 120), source: String(source || "").slice(0, 40) };
    try {
      if (ctx.momento) sessionStorage.setItem("ukuu_ctx", JSON.stringify(ctx));
      else sessionStorage.removeItem("ukuu_ctx");
    } catch (e) { /* navegación privada */ }
    syncLinks();
    syncUrlMomento();
    mirrorSyncFns.forEach(function (fn) { fn(ctx.momento || ""); });
  }
  if (agendaCtxClear) agendaCtxClear.addEventListener("click", function () { setContext("", "", ""); track("context_clear"); });
  syncLinks();

  /* ---------- 6. Selector con vista previa (frases «¿Te reconoces?» y etapas del método) ----------
     Pasar el cursor muestra el detalle (solo con ratón); tocar o hacer clic lo fija. */
  function initSelector(box, o) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll(o.tab));
    var panes = Array.prototype.slice.call(box.querySelectorAll(o.pane));
    var stage = o.stage ? box.querySelector(o.stage) : null;
    var stageHome = stage ? stage.parentNode : null;
    var dockMQ = o.dock && window.matchMedia ? window.matchMedia(o.dock) : null;
    var current = o.initial || (tabs[0] && tabs[0].getAttribute(o.key)) || "";
    var hoverTimer = 0;
    function keyOf(btn) { return btn.getAttribute(o.key); }
    function dock() {
      if (!stage || !stageHome) return;
      var activeBtn = tabs.filter(function (b) { return keyOf(b) === current; })[0] || tabs[0];
      if (dockMQ && dockMQ.matches && activeBtn) activeBtn.after(stage);
      else if (stage.parentNode !== stageHome) stageHome.appendChild(stage);
    }
    function render(key) {
      if (!tabs.some(function (b) { return keyOf(b) === key; })) key = keyOf(tabs[0]);
      current = key;
      tabs.forEach(function (b) { b.setAttribute("aria-pressed", keyOf(b) === key ? "true" : "false"); });
      panes.forEach(function (p) { p.hidden = p.getAttribute(o.paneKey) !== key; });
      dock();
    }
    function select(key, fromUser, anchor) {
      keepViewportTop(anchor || null, function () { render(key); });
      if (fromUser && o.onSelect) o.onSelect(key, tabs.filter(function (b) { return keyOf(b) === key; })[0]);
    }
    tabs.forEach(function (btn, idx) {
      btn.addEventListener("click", function () { clearTimeout(hoverTimer); select(keyOf(btn), true, btn); });
      btn.addEventListener("mouseenter", function () {
        if (!o.hover || !hoverMQ || !hoverMQ.matches || (dockMQ && dockMQ.matches)) return;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(function () { if (keyOf(btn) !== current) { render(keyOf(btn)); if (o.onPreview) o.onPreview(keyOf(btn)); } }, 140);
      });
      btn.addEventListener("mouseleave", function () { clearTimeout(hoverTimer); });
      btn.addEventListener("keydown", function (e) {
        var t = -1;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") t = (idx + 1) % tabs.length;
        else if (e.key === "ArrowUp" || e.key === "ArrowLeft") t = (idx + tabs.length - 1) % tabs.length;
        else if (e.key === "Home") t = 0;
        else if (e.key === "End") t = tabs.length - 1;
        if (t < 0) return;
        e.preventDefault();
        var next = tabs[t];
        if (next) { select(keyOf(next), true, next); next.focus(); }
      });
    });
    if (dockMQ && dockMQ.addEventListener) dockMQ.addEventListener("change", dock);
    render(current);
    return { render: render };
  }

  d.querySelectorAll("[data-mirror-root]").forEach(function (box) {
    var initial = (ctx.momento && VALID_MOMENTOS[ctx.momento]) ? ctx.momento : (TEMA_TO_MIRROR[tema] || "estancamiento");
    var api = initSelector(box, {
      tab: ".mirror__tab[data-mirror]", pane: ".mirror__pane[data-mirror-pane]", key: "data-mirror", paneKey: "data-mirror-pane",
      stage: ".mirror__stage", dock: "(max-width: 920px)", hover: true, initial: initial,
      onSelect: function (key, btn) {
        setContext(key, (btn && btn.getAttribute("data-label")) || key, "espejo");
        track("mirror_select", { momento: key });
      }
    });
    mirrorSyncFns.push(function (key) { if (key) api.render(key); });
    box.querySelectorAll("a[data-momento]").forEach(function (cta) {
      cta.addEventListener("click", function () {
        var key = cta.getAttribute("data-momento") || "";
        if (key) setContext(key, MIRROR_LABELS[key] || key, "espejo");
      });
    });
  });

  d.querySelectorAll("[data-stages]").forEach(function (box) {
    initSelector(box, {
      tab: ".stage-btn[data-stage]", pane: ".stage-pane[data-stage-pane]", key: "data-stage", paneKey: "data-stage-pane",
      stage: ".stages__stage", dock: "(max-width: 899px)", hover: true,
      onSelect: function (key) { track("stage_select", { etapa: key }); }
    });
  });

  /* ---------- 7. Tarjetas de beneficio (se revelan al pasar el cursor o al tocar) ---------- */
  var openedOnce = {};
  function setCard(card, open) {
    var btn = card.querySelector(".bcard__more");
    card.classList.toggle("is-open", open);
    if (btn) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      var lbl = btn.querySelector("[data-lbl]");
      if (lbl) lbl.textContent = open ? (btn.getAttribute("data-close") || "Cerrar") : (btn.getAttribute("data-open") || "Ver cómo");
    }
  }
  var cards = Array.prototype.slice.call(d.querySelectorAll(".bcard"));
  cards.forEach(function (card) {
    var btn = card.querySelector(".bcard__more");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = !card.classList.contains("is-open");
      cards.forEach(function (c) { if (c !== card) setCard(c, false); });
      setCard(card, open);
      var name = card.getAttribute("data-benefit") || "";
      if (open && !openedOnce[name]) { openedOnce[name] = 1; track("benefit_open", { beneficio: name }); }
    });
    card.addEventListener("mouseenter", function () {
      if (!hoverMQ || !hoverMQ.matches) return;
      var name = card.getAttribute("data-benefit") || "";
      if (!openedOnce["h_" + name]) { openedOnce["h_" + name] = 1; track("benefit_hover", { beneficio: name }); }
    });
  });

  /* ---------- 8. Ventanas de fuente (cursor, foco o toque) ---------- */
  var tips = Array.prototype.slice.call(d.querySelectorAll(".tip"));
  function setTip(tip, open) {
    tip.classList.toggle("is-open", open);
    var b = tip.querySelector(".tip__btn");
    if (b) b.setAttribute("aria-expanded", open ? "true" : "false");
  }
  tips.forEach(function (tip) {
    var b = tip.querySelector(".tip__btn");
    if (!b) return;
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !tip.classList.contains("is-open");
      tips.forEach(function (t) { if (t !== tip) setTip(t, false); });
      setTip(tip, open);
      if (open) track("source_open", { fuente: tip.getAttribute("data-src") || "" });
    });
  });
  d.addEventListener("click", function (e) {
    tips.forEach(function (t) { if (t.classList.contains("is-open") && !t.contains(e.target)) setTip(t, false); });
    cards.forEach(function (c) { if (c.classList.contains("is-open") && !c.contains(e.target)) setCard(c, false); });
  });
  d.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    closeNav(true);
    tips.forEach(function (t) {
      if (!t.classList.contains("is-open")) return;
      setTip(t, false);
      var b = t.querySelector(".tip__btn");
      if (b && t.contains(d.activeElement)) b.focus();
    });
    cards.forEach(function (c) {
      if (!c.classList.contains("is-open")) return;
      setCard(c, false);
      var b = c.querySelector(".bcard__more");
      if (b && c.contains(d.activeElement)) b.focus();
    });
  });

  /* ---------- 9. Autodiagnóstico de 30 segundos ---------- */
  var PROFILES = {
    estancamiento: {
      badge: "Punto de partida · Techo profesional",
      label: "Estancamiento · Techo en el rol actual",
      heading: "Tienes experiencia demostrada. Ahora toca decidir dónde aplicarla.",
      risk: "Confundir el techo de tu puesto con falta de talento, o resignarte a trabajar por debajo de tu capacidad.",
      asset: "Mapa escrito de tus fortalezas y logros transferibles, listo para defender un nuevo rol sin empezar de cero."
    },
    desconexion: {
      badge: "Punto de partida · Nueva etapa",
      label: "Desconexión · Cambio de prioridades",
      heading: "Tu carrera funciona por fuera, pero tus prioridades cambiaron.",
      risk: "Seguir cumpliendo metas que ya no son tuyas, o cambiar de empresa sin aclarar qué es innegociable para ti.",
      asset: "Brújula escrita de valores y criterios para filtrar cualquier decisión futura."
    },
    dudas: {
      badge: "Punto de partida · Claridad",
      label: "Dudas persistentes · Qué cambiar",
      heading: "Antes de moverte, separa qué depende del puesto, de la empresa o del sector.",
      risk: "Buscar ofertas a ciegas o descartar opciones buenas por mezclarlo todo en un mismo nudo.",
      asset: "Diagnóstico de encaje y matriz de escenarios evaluados con tus propios criterios."
    },
    postergacion: {
      badge: "Punto de partida · Decisión",
      label: "Postergación · Salir de la espera",
      heading: "Ya pensaste suficiente a solas. Necesitas estructura y fechas.",
      risk: "Dejar que otro año de urgencias aplace tu propia carrera y debilite la confianza en tu criterio.",
      asset: "Plan de acción escrito con hitos, fechas e indicadores, compatible con tu empleo actual."
    },
    cansancio: {
      badge: "Punto de partida · Transición sostenible",
      label: "Cansancio mental · Transición gradual",
      heading: "Protege tu energía hoy y diseña una salida gradual, sin saltar al vacío.",
      risk: "Decidir desde el agotamiento: renunciar sin plan o aceptar el mismo puesto en otra empresa.",
      asset: "Hoja de ruta por etapas para recuperar margen hoy y cambiar cuidando tu estabilidad."
    }
  };
  var RISK_TO_MOMENTO = { techo: "estancamiento", valores: "desconexion", impulso: "cansancio" };
  var TIME_COPY = {
    reciente: "Estás a tiempo de ordenar tus opciones con calma. ",
    meses: "Llevas meses resolviendo todo salvo tu propia decisión. ",
    anos: "Aplazarlo más de dos años ya te cuesta energía y confianza. "
  };
  var BLOCK_COPY = {
    criterio: {
      summary: "Tu prioridad no es buscar ofertas todavía: es saber si el cambio es de puesto, de empresa o de profesión.",
      next: "Separar qué funciona y qué ya no encaja (etapa 01 de ALINEA PRO®) para saber qué mover y qué conservar."
    },
    estabilidad: {
      summary: "Proteger lo que construiste es sensato. Por eso el cambio se diseña por etapas, sin dejar tu empleo.",
      next: "Definir escenarios viables que cuiden tu estabilidad financiera y tu experiencia antes de dar un paso."
    },
    experiencia: {
      summary: "Tu mayor activo son tus años de experiencia. El trabajo es llevarlos a una nueva etapa sin empezar de cero.",
      next: "Identificar tus fortalezas transferibles (etapas 01 y 02 de ALINEA PRO®) y convertirlas en un plan medible."
    }
  };
  d.querySelectorAll("[data-quiz]").forEach(function (quiz) {
    var steps = Array.prototype.slice.call(quiz.querySelectorAll("[data-quiz-step]"));
    var resBox = quiz.querySelector("[data-quiz-res]");
    var countEl = quiz.querySelector("[data-quiz-count]");
    var barEl = quiz.querySelector("[data-quiz-bar]");
    var badgeEl = quiz.querySelector("[data-quiz-badge]");
    var headEl = quiz.querySelector("[data-quiz-heading]");
    var sumEl = quiz.querySelector("[data-quiz-summary]");
    var riskEl = quiz.querySelector("[data-quiz-risk-txt]");
    var nextEl = quiz.querySelector("[data-quiz-next-txt]");
    var assetEl = quiz.querySelector("[data-quiz-asset-txt]");
    var quizCta = quiz.querySelector("[data-quiz-cta]");
    var waBtn = quiz.querySelector("[data-quiz-wa]");
    var resetBtn = quiz.querySelector("[data-quiz-reset]");
    var answers = [null, null, null];
    var started = false;
    if (resBox) resBox.addEventListener("blur", function () { resBox.removeAttribute("data-pointer-focus"); });
    function showStep(n) {
      steps.forEach(function (fs, i) { fs.hidden = i !== n; });
      if (resBox) { resBox.hidden = true; resBox.removeAttribute("data-pointer-focus"); }
      if (countEl) countEl.textContent = "Pregunta " + (n + 1) + " de " + steps.length;
      if (barEl) barEl.style.setProperty("--qp", ((n + 1) / steps.length).toFixed(4));
    }
    function finishQuiz(fromPointer) {
      var a0 = answers[0] || {}, a1 = answers[1] || {}, a2 = answers[2] || {};
      var finalMomento = RISK_TO_MOMENTO[a0.risk] || "estancamiento";
      if (a0.risk !== "impulso" && a2.block === "criterio") finalMomento = "dudas";
      else if (a0.risk === "techo" && a2.block === "estabilidad" && a1.time !== "reciente") finalMomento = "postergacion";
      var prof = PROFILES[finalMomento] || PROFILES.estancamiento;
      var tTxt = TIME_COPY[a1.time] || TIME_COPY.meses;
      var bObj = BLOCK_COPY[a2.block] || BLOCK_COPY.criterio;
      keepViewportTop(quiz, function () {
        steps.forEach(function (fs) { fs.hidden = true; });
        if (badgeEl) badgeEl.textContent = prof.badge;
        if (headEl) headEl.textContent = prof.heading;
        if (sumEl) sumEl.textContent = tTxt + bObj.summary;
        if (riskEl) riskEl.textContent = prof.risk;
        if (nextEl) setBrandText(nextEl, bObj.next);
        if (assetEl) assetEl.textContent = prof.asset;
        if (countEl) countEl.textContent = "Resultado listo";
        if (barEl) barEl.style.setProperty("--qp", "1");
        if (quizCta) quizCta.setAttribute("data-momento", finalMomento);
        setContext(finalMomento, prof.label, "autodiagnostico");
        if (resBox) resBox.hidden = false;
      });
      if (waBtn) {
        var waMsg = "Hola, Beatriz. Hice el autodiagnóstico de 30 s en la web (" + prof.label + ") y me gustaría comentar mi caso.";
        waBtn.setAttribute("href", "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(waMsg));
      }
      if (resBox) {
        if (fromPointer) resBox.setAttribute("data-pointer-focus", "");
        else resBox.removeAttribute("data-pointer-focus");
        resBox.focus({ preventScroll: true });
      }
      track("quiz_complete", { momento: finalMomento, perfil: a0.risk || "", tiempo: a1.time || "", freno: a2.block || "" });
    }
    steps.forEach(function (fs, idx) {
      var opts = Array.prototype.slice.call(fs.querySelectorAll(".quiz__opt"));
      opts.forEach(function (opt) {
        opt.addEventListener("click", function (e) {
          var fromPointer = e.detail > 0;
          if (!started) { started = true; track("quiz_start"); }
          opts.forEach(function (x) { x.setAttribute("aria-pressed", x === opt ? "true" : "false"); });
          answers[idx] = { btn: opt, risk: opt.getAttribute("data-q-risk") || "", time: opt.getAttribute("data-q-time") || "", block: opt.getAttribute("data-q-block") || "" };
          if (fromPointer && d.activeElement === opt) opt.blur();
          if (idx + 1 < steps.length) {
            showStep(idx + 1);
            var nextFocus = (answers[idx + 1] && answers[idx + 1].btn) || steps[idx + 1].querySelector(".quiz__opt");
            if (nextFocus) nextFocus.focus({ preventScroll: true });
          } else {
            finishQuiz(fromPointer);
          }
        });
      });
      var back = fs.querySelector("[data-quiz-back]");
      if (back) back.addEventListener("click", function (e) {
        if (idx < 1) return;
        if (e.detail > 0 && d.activeElement === back) back.blur();
        showStep(idx - 1);
        var prevFocus = (answers[idx - 1] && answers[idx - 1].btn) || steps[idx - 1].querySelector(".quiz__opt");
        if (prevFocus) prevFocus.focus({ preventScroll: true });
      });
    });
    if (resetBtn) resetBtn.addEventListener("click", function (e) {
      var fromPointer = e.detail > 0;
      answers = [null, null, null];
      quiz.querySelectorAll(".quiz__opt").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      if (quizCta) quizCta.removeAttribute("data-momento");
      keepViewportTop(quiz, function () {
        if (ctx.source === "autodiagnostico") setContext("", "", "");
        else syncLinks();
        showStep(0);
      });
      if (fromPointer && d.activeElement === resetBtn) resetBtn.blur();
      var first = steps[0] && steps[0].querySelector(".quiz__opt");
      if (first) first.focus({ preventScroll: true });
      track("quiz_reset");
    });
  });

  /* ---------- 10. Conversión Calendly (si se incrusta) y medición única de CTAs ---------- */
  function sendAdsConversion(id) {
    var ads = CFG.ads || {};
    if (!ads.conversionId || !ads.bookingLabel) return;
    if (typeof window.gtag !== "function") {
      window.gtag = function () { window.dataLayer.push(arguments); };
      if (!d.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
        var tag = d.createElement("script");
        tag.async = true;
        tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ads.conversionId);
        d.head.appendChild(tag);
        window.gtag("js", new Date());
      }
    }
    window.gtag("config", ads.conversionId);
    window.gtag("event", "conversion", { send_to: ads.conversionId + "/" + ads.bookingLabel, transaction_id: id });
  }
  var booked = {};
  function alreadyCounted(id) {
    if (booked[id]) return true;
    booked[id] = true;
    try {
      if (sessionStorage.getItem("ukuu_reserva_" + id)) return true;
      sessionStorage.setItem("ukuu_reserva_" + id, "1");
    } catch (e) { /* navegación privada */ }
    return false;
  }
  window.addEventListener("message", function (e) {
    if (e.origin !== "https://calendly.com" || !e.data || typeof e.data.event !== "string") return;
    if (e.data.event === "calendly.date_and_time_selected") track("calendly_date_selected");
    if (e.data.event !== "calendly.event_scheduled") return;
    var payload = e.data.payload || {};
    var uri = (payload.invitee && payload.invitee.uri) || (payload.event && payload.event.uri) || "";
    var id = uri.split("/").filter(Boolean).pop() || ("reserva-" + Date.now());
    if (!alreadyCounted(id)) { track("calendly_event_scheduled", { booking_id: id }); sendAdsConversion(id); }
  });
  agendaLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      track("cta_click", { cta_text: link.textContent.replace(/\s+/g, " ").trim().slice(0, 80), destino: "agenda", momento: link.getAttribute("data-momento") || ctx.momento || "" });
    });
  });
  allWaLinks.forEach(function (link) {
    link.addEventListener("click", function () { track("whatsapp_click", { ubicacion: link.getAttribute("data-wa") || "", momento: ctx.momento || "" }); });
  });

  /* ---------- 11. Barra móvil fija, plegables por enlace o #hash, fotos y año ---------- */
  var bar = d.getElementById("stickybar");
  if (bar && hasIO) {
    var inView = new Set();
    var stickyObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) inView.add(entry.target); else inView.delete(entry.target); });
      bar.classList.toggle("is-hidden", inView.size > 0);
    }, { threshold: 0 });
    d.querySelectorAll("[data-hide-sticky]").forEach(function (el) { stickyObs.observe(el); });
  }
  function openDetailsFor(id) {
    var target = id ? d.getElementById(id) : null;
    if (!target) return null;
    var det = target.tagName === "DETAILS" ? target : target.closest("details");
    while (det) { det.open = true; det = det.parentElement ? det.parentElement.closest("details") : null; }
    return target;
  }
  function openFromHash() {
    var id = "";
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch (e) { id = ""; }
    openDetailsFor(id);
  }
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
  d.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function () {
      var id = (a.getAttribute("href") || "").slice(1);
      if (id) openDetailsFor(id);
    });
  });
  d.querySelectorAll("details[data-ukuu-toggle]").forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      var summary = item.querySelector("summary");
      track(item.getAttribute("data-ukuu-toggle"), { texto: summary ? summary.textContent.replace(/\s+/g, " ").trim().slice(0, 100) : "" });
    });
  });
  d.querySelectorAll("img[data-fallback]").forEach(function (img) {
    var swap = function () { img.remove(); };
    if (img.complete && img.naturalWidth === 0) swap(); else img.addEventListener("error", swap);
  });
  d.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---------- 12. Aparición natural, conteo sereno de cifras y carrusel ----------
     .rv sube y aparece; si hay varios .rv hermanos, cada uno espera 110 ms más.
     .rv-kids: sus hijos entran uno a uno (--i). Las fotos (.photo) y la banda final
     se asientan (escala 1,08 → 1) cuando llegan a la vista. */
  if (!reduceMotion && hasIO) {
    root.classList.add("js-anim");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: .12, rootMargin: "0px 0px -32px 0px" });
    d.querySelectorAll(".rv").forEach(function (el) {
      var sibs = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains("rv"); }) : [el];
      el.style.setProperty("--rv-d", Math.min(sibs.indexOf(el), 3) * 110 + "ms");
      io.observe(el);
    });
    d.querySelectorAll(".rv-kids").forEach(function (list) {
      Array.prototype.forEach.call(list.children, function (c, i) { c.style.setProperty("--i", String(Math.min(i, 8))); });
      io.observe(list);
    });
    d.querySelectorAll(".photo, .band").forEach(function (el) { io.observe(el); });
  }

  /* ---------- 13. «Radiación UKUU»: la luz del sol del logotipo ----------
     Pulsar: al hacer clic, tocar o pulsar Intro/Espacio en un botón, salen dos anillos y
     un brillo desde el punto de contacto (0,8 s). Mantener: si el cursor (ratón) se queda
     0,65 s sobre un botón, un aura late a su alrededor hasta que sale. El color depende de
     la superficie que hay detrás. Capa fija propia: ningún contenedor la recorta y nunca
     recibe clics. Nada de esto existe con «reducir movimiento». */
  if (!reduceMotion && d.body) {
    var PRESS = ".btn, button, summary, .others__link, .bookcard__wa, .textlink, .top__nav a";
    var DWELL = ".btn, .quiz__opt, .stage-btn, .mirror__tab, .others__link, summary";
    var TONES = { light: ["63, 178, 150", "244, 182, 25"], jade: ["255, 255, 255", "244, 182, 25"], night: ["244, 182, 25", "63, 178, 150"] };
    var rayLayer = null;
    var layer = function () {
      if (!rayLayer || !rayLayer.isConnected) {
        rayLayer = d.createElement("div");
        rayLayer.className = "ukuu-rays";
        rayLayer.setAttribute("aria-hidden", "true");
        d.body.appendChild(rayLayer);
      }
      return rayLayer;
    };
    /* Superficie: el primer fondo opaco por encima del botón (no el del propio botón). */
    var tone = function (el) {
      for (var n = el.parentElement; n && n !== d.documentElement; n = n.parentElement) {
        var m = /rgba?\(([^)]+)\)/.exec(getComputedStyle(n).backgroundColor || "");
        if (!m) continue;
        var c = m[1].split(",").map(parseFloat);
        if (c.length > 3 && c[3] < .5) continue;
        if ((.2126 * c[0] + .7152 * c[1] + .0722 * c[2]) / 255 < .3) return TONES.night;
        return (c[1] > c[0] + 40 && c[1] >= c[2]) ? TONES.jade : TONES.light;
      }
      return TONES.light;
    };
    var burst = function (el, x, y) {
      var r = el.getBoundingClientRect();
      if (x == null) { x = r.left + r.width / 2; y = r.top + r.height / 2; }
      var s = Math.round(Math.max(140, Math.min(360, Math.max(r.width, r.height) * 1.6)));
      var t = tone(el), ray = d.createElement("span");
      ray.className = "ukuu-ray";
      ray.style.cssText = "--s:" + s + "px;--r1:" + t[0] + ";--r2:" + t[1] + ";transform:translate(" + Math.round(x) + "px," + Math.round(y) + "px)";
      ray.innerHTML = "<i></i><i></i><i></i>";
      layer().appendChild(ray);
      setTimeout(function () { ray.remove(); }, 1150);
    };
    var inUkuu = function (el) { return !!(el && el.closest(".ukuu") && !el.disabled); };
    d.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || e.isPrimary === false || !e.target.closest) return;
      var el = e.target.closest(PRESS);
      if (inUkuu(el)) burst(el, e.clientX, e.clientY);
    }, { passive: true });
    d.addEventListener("keydown", function (e) {
      if (e.repeat || !(e.key === "Enter" || e.key === " ") || !e.target.closest) return;
      var el = e.target.closest(PRESS);
      if (!inUkuu(el) || el !== e.target || (e.key === " " && el.tagName === "A")) return;
      burst(el);
    });

    var cur = null, aura = null, dwellT = 0, raf = 0;
    var place = function () {
      raf = 0;
      if (!cur || !aura) return;
      var r = cur.getBoundingClientRect();
      aura.style.transform = "translate(" + r.left + "px," + r.top + "px)";
      aura.style.width = r.width + "px";
      aura.style.height = r.height + "px";
    };
    var follow = function () { if (aura && !raf) raf = requestAnimationFrame(place); };
    var startAura = function (el) {
      var t = tone(el);
      aura = d.createElement("span");
      aura.className = "ukuu-aura";
      aura.style.setProperty("--r1", t[0]);
      aura.style.setProperty("--r2", t[1]);
      aura.style.borderRadius = getComputedStyle(el).borderRadius;
      aura.innerHTML = "<i></i><i></i>";
      layer().appendChild(aura);
      place();
      var a = aura;
      requestAnimationFrame(function () { requestAnimationFrame(function () { a.classList.add("is-on"); }); });
      window.addEventListener("scroll", follow, { passive: true, capture: true });
      window.addEventListener("resize", follow, { passive: true });
    };
    var stopAura = function () {
      clearTimeout(dwellT); dwellT = 0;
      if (aura) {
        var a = aura;
        a.classList.remove("is-on");
        setTimeout(function () { a.remove(); }, 520);
        aura = null;
      }
      window.removeEventListener("scroll", follow, { capture: true });
      window.removeEventListener("resize", follow);
      cur = null;
    };
    var arm = function (el) {
      cur = el;
      dwellT = setTimeout(function () { dwellT = 0; if (cur === el && el.isConnected) startAura(el); }, 650);
    };
    d.addEventListener("pointerover", function (e) {
      if (e.pointerType !== "mouse" || !e.target.closest) return;
      var el = e.target.closest(DWELL);
      if (el === cur) return;
      stopAura();
      if (inUkuu(el)) arm(el);
    }, { passive: true });
    d.addEventListener("pointerout", function (e) {
      if (!cur || (e.relatedTarget && cur.contains(e.relatedTarget))) return;
      stopAura();
    }, { passive: true });
    /* Tras un clic el botón puede cambiar de sitio o desaparecer (pasos del autodiagnóstico):
       el aura se apaga y vuelve a contar 0,65 s si el cursor sigue sobre el mismo botón. */
    d.addEventListener("click", function () {
      if (!cur) return;
      var el = cur;
      stopAura();
      setTimeout(function () { if (!cur && el.isConnected && el.matches(":hover")) arm(el); }, 0);
    }, true);
  }
  /* Sol con radiación suave: empieza 2 s después de la carga completa, para no
     competir con la primera vista. Sin efecto con «reducir movimiento». */
  if (!reduceMotion) {
    var sunLive = function () {
      setTimeout(function () {
        d.querySelectorAll(".ukuu").forEach(function (el) { el.classList.add("sun-live"); });
      }, 2000);
    };
    if (d.readyState === "complete") sunLive(); else window.addEventListener("load", sunLive, { once: true });
  }
  function finalNum(el) {
    var n = el.querySelector("[data-num]");
    if (n) n.textContent = (el.getAttribute("data-prefix") || "") + el.getAttribute("data-value");
    var m = el.querySelector(".stat__meter > span");
    if (m) m.style.setProperty("--kp", "1");
    el.classList.add("is-counted");
  }
  function countUp(el, dur) {
    if (el._counted) return;
    el._counted = true;
    el.classList.add("is-counted");
    var n = el.querySelector("[data-num]"), m = el.querySelector(".stat__meter > span");
    var target = Number(el.getAttribute("data-value")) || 0, pre = el.getAttribute("data-prefix") || "";
    var t0 = performance.now();
    function step(now) {
      var q = Math.min(1, (now - t0) / dur);
      var eased = 1 - Math.pow(1 - q, 3);
      if (n) n.textContent = pre + Math.round(target * eased);
      if (m) m.style.setProperty("--kp", eased.toFixed(4));
      if (q < 1) requestAnimationFrame(step); else finalNum(el);
    }
    if (n) n.textContent = pre + "0";
    if (m) m.style.setProperty("--kp", "0");
    requestAnimationFrame(step);
  }
  var stats = d.querySelectorAll(".stat[data-value]");
  if (!reduceMotion && hasIO) {
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        sio.unobserve(e.target);
        var i = Array.prototype.indexOf.call(stats, e.target);
        setTimeout(function () { countUp(e.target, 1100); }, i * 90);
      });
    }, { threshold: .35 });
    stats.forEach(function (el) { sio.observe(el); });
    window.addEventListener("beforeprint", function () { stats.forEach(function (el) { el._counted = true; finalNum(el); }); });
  }

  var carouselMQ = window.matchMedia ? window.matchMedia("(max-width: 760px)") : null;
  var carouselItems = [];
  d.querySelectorAll(".carousel").forEach(function (list) {
    if (!list.firstElementChild) return;
    var hadTab = list.hasAttribute("tabindex");
    var dots = d.createElement("div");
    dots.className = "dots";
    var kids = Array.prototype.slice.call(list.children);
    kids.forEach(function (item, i) {
      var b = d.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "Ir a la tarjeta " + (i + 1) + " de " + kids.length);
      b.setAttribute("aria-current", i === 0 ? "true" : "false");
      b.addEventListener("click", function () { list.scrollTo({ left: item.offsetLeft - list.firstElementChild.offsetLeft, behavior: reduceMotion ? "auto" : "smooth" }); });
      dots.appendChild(b);
    });
    list.after(dots);
    var pending = false;
    function sync() {
      pending = false;
      var x = list.scrollLeft, base = kids[0].offsetLeft, best = 0, dist = Infinity;
      kids.forEach(function (item, i) { var dd = Math.abs(item.offsetLeft - base - x); if (dd < dist) { dist = dd; best = i; } });
      Array.prototype.forEach.call(dots.children, function (b, i) { b.setAttribute("aria-current", i === best ? "true" : "false"); });
    }
    list.addEventListener("scroll", function () { if (!pending) { pending = true; requestAnimationFrame(sync); } }, { passive: true });
    list.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      list.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * list.clientWidth * .8, behavior: reduceMotion ? "auto" : "smooth" });
    });
    carouselItems.push({ list: list, hadTab: hadTab });
  });
  function syncCarouselTabStops() {
    var isMob = !!(carouselMQ && carouselMQ.matches);
    carouselItems.forEach(function (c) {
      if (c.hadTab) return;
      if (isMob || c.list.scrollWidth > c.list.clientWidth + 1) c.list.setAttribute("tabindex", "0");
      else c.list.removeAttribute("tabindex");
    });
  }
  syncCarouselTabStops();
  if (carouselMQ && carouselMQ.addEventListener) carouselMQ.addEventListener("change", syncCarouselTabStops);
  window.addEventListener("resize", syncCarouselTabStops);
})();
