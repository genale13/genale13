# UKUU landing pages v4 · ALINEA PRO®

Two Spanish landing pages for UKUU Coaching (coach Beatriz Terán).

| File | Use | Search engines |
|---|---|---|
| `ukuu-landing-seo_v4.html` | Organic search page | index |
| `ukuu-landing-ads_v4.html` | Google Ads page (one goal: book the free session) | noindex |

Each file is standalone. CSS, JS, logo, icons and the final image are inside the file. The photos of Beatriz load from Wix (`static.wixstatic.com`). All styles are scoped to `.ukuu`, so the pages can be embedded in Wix.

## What changed from v3

| Topic | v4 |
|---|---|
| Length | About 50% shorter on mobile, 36–39% on desktop (see table below). |
| Benefits | 4 ICF figures with sources, plus 5 result cards (Confianza, Dirección, Decisión, Acción, Coherencia). |
| Secondary content | Situations, quiz, deliverables, comparison table, session agenda and long FAQ open on click. Card details open on hover or tap. Source notes open on click. The text stays in the HTML for SEO. |
| Brand | Same colors, fonts and logo. Dark jade hero, sun-and-path signature, fewer colors. |
| Credential | "Formada en un programa acreditado por la ICF". The pages never say "certificada ICF". |
| Tracking | Unchanged: `version` A (Ads) and B (SEO), UTM, gclid, gbraid, wbraid, `?tema=` headlines, events to dataLayer, gtag and postMessage. |

Page height (px), measured with Chromium:

| Page | View | v3 | v4 | Change |
|---|---|---|---|---|
| SEO | Desktop 1440 | 14,460 | 8,803 | −39% |
| SEO | Mobile 390 | 24,593 | 12,108 | −51% |
| Ads | Desktop 1440 | 12,266 | 7,911 | −36% |
| Ads | Mobile 390 | 21,194 | 10,747 | −49% |

## Build

Edit the files in `src/`, not the output pages. Then run:

```bash
python3 src/build.py
```

The script writes both pages next to this README. It stops with an error if a `{{marker}}` is not resolved.

| Source file | Content |
|---|---|
| `src/pages/seo.html`, `src/pages/ads.html` | Page skeletons, meta tags, page config (`window.UKUU_CONFIG`) |
| `src/partials.html` | Shared blocks (`<!-- @partial name -->` … `<!-- @end -->`) |
| `src/styles.css` | Design system for both pages |
| `src/app.js` | Tracking, quiz, selectors, cards, sticky bar |
| `src/faq.py` | FAQ text for the HTML and for the SEO page JSON-LD |
| `src/jsonld_seo.json` | Structured data (FAQPage is added by the script) |
| `src/assets/` | Logo, favicon, final image (base64) and SVG icon sprite |

## Figures and sources

Only these figures are used. Spanish number format on the pages (2.165; 96,2).

| Figure on the page | Source |
|---|---|
| 80% improved self-esteem and confidence; 96% (96.2%) would repeat coaching | ICF Global Coaching Client Study, 2009 (PwC). 2,165 clients, 64 countries. |
| 88% "somewhat" or "very" satisfied | ICF Global Consumer Awareness Study, 2017 (PwC). 27,134 people, 30 countries. |
| Work/life balance among the top 3 benefits (38%) | ICF Global Consumer Awareness Study, 2022. Communication 42%, self-esteem 41%, work/life balance 38%. |
| "Casi 7 de cada 10" clients are 35–54 years old | ICF Global Coaching Study, 2023 (PwC). 37% aged 35–44 + 32% aged 45–54. Reported by coaches. |
| 37 randomized trials, 2,528 people: better well-being, skills and goal attainment | de Haan, E. & Nilsson, V. O. (2023). *Academy of Management Learning & Education*, 22(4), 641–661. doi:10.5465/amle.2022.0107 |
| 18 studies; effect sizes: goals 0.74, work attitudes 0.54, well-being 0.46, coping 0.43 | Theeboom, T., Beersma, B. & van Vianen, A. E. M. (2014). *The Journal of Positive Psychology*, 9(1), 1–18. doi:10.1080/17439760.2013.837499 |

Removed from v3 (no reliable source): 99% satisfaction; 73/72/71/70/67/63%; the 90% vs 52% comparison; ROI multiples, including "788% ROI"; "certificada ICF".

## Check before publishing

1. Credential: the coach card says "Coaching Hall · programa ACTP". This label comes from the v3 text. ICF now uses "Level 2" for new accreditations. Confirm the exact label with Beatriz.
2. Ads conversion: `ads.bookingLabel` is empty. Keep it empty if Google Tag Manager sends the conversion. Never use both.
3. `gtmId` is empty. Keep it empty if Wix already loads GTM.
4. Booking URL: `https://www.coaching-ukuu.com/agenda`. WhatsApp: `+57 318 105 1204`.

## QA done

- No console errors, failed requests or broken images (Chromium, 1440 px and 390 px).
- axe-core (WCAG 2.1 AA + best practices): 0 violations on both pages, with all panels open.
- Keyboard: Enter opens cards, source notes and panels; Escape closes them and keeps focus; arrow keys move between method stages.
- Without JavaScript: card details, situations and method stages show in full. Panels open with a native click. Source notes open on focus.
- JSON-LD parses. The FAQPage has 19 questions.
