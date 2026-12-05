# UKUU landing pages v5 · ALINEA PRO®

Two Spanish landing pages for UKUU Coaching (coach Beatriz Terán), and the brand design-system kit.

| File | Use | Search engines |
|---|---|---|
| `ukuu-landing-seo_v5.html` | Organic search page | index |
| `ukuu-landing-ads_v5.html` | Google Ads page (one goal: book the free session) | noindex |
| `design-system/` | Design-system kit «UKUU Coaching». To import it, zip this folder as `UKUU Coaching/`. | — |

Each page is one standalone file. CSS, JS, logo, icons and the three support photos are inside the file. The portrait of Beatriz loads from Wix (`static.wixstatic.com`). All styles are scoped to `.ukuu`, so the pages can be embedded in Wix.

## What changed from v4

| Topic | v5 |
|---|---|
| Color | More turquoise, white and dark, with the brand-book 70/20/10 rule. White page and header. Light turquoise (`halo-teal`) sections for situations and investment. Turquoise booking section with dark text. Dark footer. |
| Logo | Official «Color principal» file on the white header: 148 px on desktop; 124, 108 and 92 px on smaller screens (brand-book minimum: 82 px). |
| Sun | Soft radiation, hard to notice. It starts 2 s after the page `load` event, so it does not affect the first view or the load speed. Only `opacity` and `transform` change. It is off with «reduce motion». Places: hero sun, logo sun, section eyebrow dots, active method stage, «Confianza» result rays. |
| Photos | Three compressed photos from the shared Drive folder: online session (booking), compass (FAQ), desk (investment). The Ads page also shows the Wix portrait of Beatriz in the coach block. |
| Focus | 3 px outline: `jade-deep` on light, gold on dark, ink on turquoise. |
| Design system | Kit updated to v5: tokens, `Logo` component, `startSun()`, official logo files, photos and docs. See «Cambios v5» in `design-system/README.md`. |
| Copy and figures | Unchanged from v4. |

Page height (px), measured with Chromium:

| Page | View | v4 | v5 |
|---|---|---|---|
| SEO | Desktop 1440 | 8,803 | 9,321 |
| SEO | Mobile 390 | 12,108 | 12,417 |
| Ads | Desktop 1440 | 7,911 | 8,353 |
| Ads | Mobile 390 | 10,747 | 11,518 |

File size, gzip (1 KB = 1,000 bytes): SEO 82 → 135 KB; Ads 77 → 129 KB. The photos and the logo file add about 53 KB. To make the files smaller, upload the photos to Wix Media and use their URLs.

## Photo credits

The support photos come from Unsplash (free to use; credit is not required, but it is good practice).

| Photo | Photographer |
|---|---|
| Online session (`src/assets/photos/session.webp`) | Samantha Borges |
| Compass (`src/assets/photos/compass.webp`) | Jamie Street |
| Desk (`src/assets/photos/desk.webp`) | Nick Morrison |

## Build

Edit the files in `src/`, not the output pages. Then run:

```bash
python3 -B src/build.py
```

The script writes both pages next to this README. It stops with an error if a `{{marker}}` is not resolved.

| Source file | Content |
|---|---|
| `src/pages/seo.html`, `src/pages/ads.html` | Page skeletons, meta tags, page config (`window.UKUU_CONFIG`) |
| `src/partials.html` | Shared blocks (`<!-- @partial name -->` … `<!-- @end -->`) |
| `src/styles.css` | Design system for both pages |
| `src/app.js` | Tracking, quiz, selectors, cards, sticky bar, sun start (2 s after load) |
| `src/faq.py` | FAQ text for the HTML and for the SEO page JSON-LD |
| `src/jsonld_seo.json` | Structured data (FAQPage is added by the script) |
| `src/assets/` | Official logo (`logo-color.webp`), favicon, final image, SVG icon sprite and `photos/` |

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

Removed in v4 (no reliable source): 99% satisfaction; 73/72/71/70/67/63%; the 90% vs 52% comparison; ROI multiples, including "788% ROI"; "certificada ICF".

## Check before publishing

1. Credential: the coach card says "Coaching Hall · programa ACTP". This label comes from the v3 text. ICF now uses "Level 2" for new accreditations. Confirm the exact label with Beatriz.
2. Brand book and old kit: they say "Certificada ICF (ACC)", a 45-min free session, "+10 años" and "conversación exploratoria". The pages and the v5 kit say "Formada en un programa acreditado por la ICF", 30 min, "+14 años" and "sesión diagnóstica" (process sessions stay at 45 min). Confirm with Beatriz.
3. Ads conversion: `ads.bookingLabel` is empty. Keep it empty if Google Tag Manager sends the conversion. Never use both.
4. `gtmId` is empty. Keep it empty if Wix already loads GTM.
5. Booking URL: `https://www.coaching-ukuu.com/agenda`. WhatsApp: `+57 318 105 1204`.

## QA done (v5)

- No console errors (Chromium, 1280 px and 390 px).
- axe-core (WCAG 2.1 AA + best practices): 0 violations on both pages at 1280 px and 390 px, with all panels open.
- Keyboard: Enter opens cards, source notes and panels; Escape closes them and keeps focus; arrow keys move between method stages. The focus ring is visible on white, turquoise and dark sections.
- Without JavaScript: card details, situations and method stages show in full. Photos show.
- Sun: the `sun-live` class is added 2 s after `load`, never before; nothing moves before that.
- JSON-LD parses. The FAQPage has 19 questions. The pages never say "certificad…".
- Design-system kit: all 20 component previews render with no script errors (React 18).
