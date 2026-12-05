# UKUU landing pages v6 · ALINEA PRO®

Two Spanish landing pages for UKUU Coaching (coach Beatriz Terán), and the brand design-system kit.

| File | Use | Search engines |
|---|---|---|
| `ukuu-landing-seo_v6.html` | Organic search page | index |
| `ukuu-landing-ads_v6.html` | Google Ads page (one goal: book the free session) | noindex |
| `design-system/` | Design-system kit «UKUU Coaching» v6. To import it, zip this folder as `UKUU Coaching/`. | — |
| `audits/legibility-v6.md` | Legibility and accessibility audit, v5 → v6 (WCAG 2.1 AA) | — |

Each page is one standalone file. CSS, JS, the two logos, icons and the three support photos are inside the file. The portrait of Beatriz loads from Wix (`static.wixstatic.com`). All styles are scoped to `.ukuu`, so the pages can be embedded in Wix.

## What changed from v5

Goal: strong branding, more legible type, bigger icons, more turquoise and more natural motion.

| Topic | v6 |
|---|---|
| Type | Two families only: Outfit (titles) and Plus Jakarta Sans (all other text). JetBrains Mono is removed. Body text at weight 500, buttons and labels at 800. One size scale (`--fs-label` 13 px … `--fs-h3` 24 px). No text under 13 px; 13 px only for caps labels at 800. |
| Icons | Bigger: 24 px minimum (22 px in buttons). Solid turquoise icon boxes of 44, 52 and 64 px with dark (`ink`) icons. The steps of «Cómo empezar» use 64 px boxes, the third one in the sun gradient. |
| Turquoise | Turquoise footer. Turquoise check marks, fold-out «+» signs, active tabs, chosen quiz answers and step pills. A brand strip (turquoise → sun) on top of the header, the sticky bar and the booking card. Two soft white lights move very slowly on turquoise sections. |
| Logo | Official «Positivo» petrol logo (brand book, version 5) on turquoise, in 3 more places: section stamp («Primer paso»), band seal and footer. The color logo stays in the white header. |
| «Radiación UKUU» | New. Definition: the light of the logo sun, coming out of the point you touch. Press (click, tap, Enter or Space) on any button: two rings and a glow from the contact point, 0.8 s. Hold the mouse 0.65 s on a button: a pulsing aura until the mouse leaves. Colour follows the surface. Off with «reduce motion». |
| Motion | Blocks rise and appear on scroll with a long ease-out; lists enter one item at a time (90 ms); photos settle (1.08 → 1); the step trail draws itself. With the mouse: cards lift 2–3 px and icons nudge. Only `opacity` and `transform` change. |
| Legibility audit | v5 → v6: text under 13 px 49 → 0; thin text on color 29 → 0; text styles 46 → 22; icons under 24 px 46 → 7; median icon 19.2 → 24 px; contrast failures 0 → 0. See `audits/legibility-v6.md`. |
| Design system | Kit updated to v6: tokens (`grad-brand`, `icon-box-lg`, `icon-min`, `z-rays`, styles `h4`, `meta`, `label`), new `IconChip`, `Logo variant="petrol"` and `boxed`, `bindRadiation()`, `revealOnScroll()`. See «Cambios v6» in `design-system/README.md`. |
| Copy and figures | Unchanged from v5. |

Page height (px), measured with Chromium:

| Page | View | v5 | v6 |
|---|---|---|---|
| SEO | Desktop 1440 | 9,321 | 9,798 |
| SEO | Mobile 390 | 12,417 | 13,640 |
| Ads | Desktop 1440 | 8,353 | 8,836 |
| Ads | Mobile 390 | 11,518 | 12,699 |

The pages are longer because text and icons are bigger. File size, gzip (1 KB = 1,000 bytes): SEO 135 → 146 KB; Ads 129 → 140 KB. The petrol logo adds 11.6 KB (stored once, used 3 times). To make the files smaller, upload the photos and logos to Wix Media and use their URLs.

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
| `src/app.js` | Tracking, quiz, selectors, cards, sticky bar, scroll reveal, «Radiación UKUU», sun start (2 s after load) |
| `src/faq.py` | FAQ text for the HTML and for the SEO page JSON-LD |
| `src/jsonld_seo.json` | Structured data (FAQPage is added by the script) |
| `src/assets/` | Official logos (`logo-color.webp`, `logo-petrol.webp`), favicon, final image, SVG icon sprite and `photos/` |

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
2. Brand book and old kit: they say "Certificada ICF (ACC)", a 45-min free session, "+10 años" and "conversación exploratoria". The pages and the v6 kit say "Formada en un programa acreditado por la ICF", 30 min, "+14 años" and "sesión diagnóstica" (process sessions stay at 45 min). Confirm with Beatriz.
3. Ads conversion: `ads.bookingLabel` is empty. Keep it empty if Google Tag Manager sends the conversion. Never use both.
4. `gtmId` is empty. Keep it empty if Wix already loads GTM.
5. Booking URL: `https://www.coaching-ukuu.com/agenda`. WhatsApp: `+57 318 105 1204`.

## QA done (v6)

- No console errors (Chromium, 1280 px and 390 px).
- axe-core (WCAG 2.1 AA + best practices): 0 violations on both pages at 1280 px and 390 px, with all panels open.
- Legibility audit v5 → v6: see `audits/legibility-v6.md`.
- Keyboard: Enter opens cards, source notes and panels; Escape closes them and keeps focus; arrow keys move between method stages. Enter or Space on a button also starts the radiation. The focus ring is visible on white, turquoise and dark sections.
- «Radiación UKUU»: works with mouse, touch and keyboard. The aura starts only after 0.65 s and only with a mouse; it goes away when the mouse leaves. No radiation layer with «reduce motion».
- No horizontal scroll from 360 px to 1440 px (this covers 200 % zoom).
- Fonts load: Outfit 600, 700, 800 and Plus Jakarta Sans 500, 600, 700, 800.
- Without JavaScript and in print: all content and photos show.
- Sun: the `sun-live` class is added 2 s after `load`, never before; nothing moves before that.
- JSON-LD parses. The FAQPage has 19 questions. The pages never say "certificad…".
- Design-system kit: all 21 component previews render with no script errors (React 18). Types (`index.d.ts`) compile with TypeScript in strict mode.
