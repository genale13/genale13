## Accessibility Audit: UKUU landing pages v6 (legibility)
**Standard:** WCAG 2.1 AA | **Date:** 2026-12-05

Scope: `ukuu-landing-ads_v6.html` and `ukuu-landing-seo_v6.html`. Before = v5, after = v6.
Method: Chromium at 1280 px and 390 px. A script reads every visible text, icon and touch target (size, weight, font, contrast). Plus axe-core (WCAG 2.1 AA and best practices, all panels open), a keyboard test and a reflow test (360–1440 px).

### Summary
**Issues found:** 2 | **Critical:** 0 | **Major:** 0 | **Minor:** 2

- v6 has no text under 13 px, no thin text on color and no small-caps labels under 13 px.
- 0 contrast failures. 0 axe violations.
- The two minor items are small icons placed next to their text. Both are optional.

### Before and after (v5 → v6)

| Measure | Ads 390 | Ads 1280 | SEO 390 | SEO 1280 |
| --- | --- | --- | --- | --- |
| Text under 13 px | 49 → 0 | 44 → 0 | 49 → 0 | 44 → 0 |
| Thin text (weight ≤ 400) on color | 29 → 0 | 29 → 0 | 28 → 0 | 28 → 0 |
| Small caps labels (under 13 px) | 34 → 0 | 34 → 0 | 33 → 0 | 33 → 0 |
| Text under 16 px (all) | 133 → 104 | 134 → 96 | 140 → 107 | 151 → 109 |
| Different text styles | 46 → 22 | 50 → 23 | 47 → 23 | 50 → 22 |
| Different text sizes | 32 → 13 | 33 → 13 | 34 → 13 | 35 → 13 |
| Icons under 24 px | 46 → 7 | 47 → 7 | 52 → 7 | 51 → 7 |
| Median icon size | 19.2 → 24 px | 19.2 → 24 px | 19.2 → 24 px | 19.2 → 24 px |
| Touch targets under 44 px | 5 → 1 | 5 → 1 | 5 → 1 | 5 → 1 |
| Contrast failures | 0 → 0 | 0 → 0 | 0 → 0 | 0 → 0 |
| Text that passes AA but not AAA | 98 → 108 | 94 → 103 | 103 → 113 | 104 → 114 |

Notes:
- «Text under 16 px» in v6 is only the 13 px labels (caps, weight 800) and the 15 px notes (`--fs-meta`). This is by design and passes WCAG.
- «AA but not AAA» went up because v6 puts more `ink` text on turquoise (5.48:1). AA asks for 4.5:1.
- The remaining target under 44 px is the skip link while it is hidden (see Operable 1).

### Findings

#### Perceivable
| # | Issue | WCAG Criterion | Severity | Recommendation |
|---|-------|---------------|----------|----------------|
| 1 | 5 evidence icons in the result cards are 20 px (`.bcard__ev .ico`). Each sits next to its text label. | Best practice (1.4.11 passes) | 🟢 Minor | Optional: 22 px. Keep the text label. |
| 2 | Active method stage number «01»: the scan cannot read the sun gradient and reports 1.05:1. Manual check: `ink` on `ukuu-sun` 4.96:1, on `ukuu-gold` 7.89:1. | 1.4.3 Contrast | ✅ Pass | No action. |

#### Operable
| # | Issue | WCAG Criterion | Severity | Recommendation |
|---|-------|---------------|----------|----------------|
| 1 | Skip link «Ir al contenido» measures 115×28 px while it is off-screen. On focus it is 44 px high. | 2.5.5 Target Size | 🟢 Minor (false positive) | No action. |
| 2 | 2 ghost-button icons are 22 px. The button itself is 48 px high. | Best practice | ✅ By design | No action. |

#### Understandable
| # | Issue | WCAG Criterion | Severity | Recommendation |
|---|-------|---------------|----------|----------------|
| — | No issues found. | — | — | — |

#### Robust
| # | Issue | WCAG Criterion | Severity | Recommendation |
|---|-------|---------------|----------|----------------|
| — | axe-core: 0 violations on both pages, at 1280 px and 390 px. | 4.1.2 Name, Role, Value | ✅ Pass | — |

### Color Contrast Check
The lowest text pairs found on both pages (v6).

| Element | Foreground | Background | Ratio | Required | Pass? |
|---------|-----------|------------|-------|----------|-------|
| Gold labels on light turquoise | #8F5E10 | #EDF7F6 | 5.09:1 | 4.5:1 | ✅ |
| Gold on dark cards | #F4B619 | #274A40 | 5.43:1 | 4.5:1 | ✅ |
| Text on turquoise (booking, footer, chips) | #1F2D28 | #3FB296 | 5.48:1 | 4.5:1 | ✅ |
| Links on light turquoise tint | #2C6A56 | #E0F3EE | 5.51:1 | 4.5:1 | ✅ |
| Support text on light turquoise | #52635C | #EDF7F6 | 5.83:1 | 4.5:1 | ✅ |
| Links and labels on white | #2C6A56 | #FFFFFF | 6.36:1 | 4.5:1 | ✅ |
| Support text on white | #52635C | #FFFFFF | 6.37:1 | 4.5:1 | ✅ |
| Stage number on the sun gradient (manual) | #1F2D28 | #EA7926 → #F4B619 | 4.96–7.89:1 | 4.5:1 | ✅ |
| Focus ring on white / on turquoise | #2C6A56 / #1F2D28 | #FFFFFF / #3FB296 | 6.36:1 / 5.48:1 | 3:1 | ✅ |

### Keyboard Navigation
| Element | Tab Order | Enter/Space | Escape | Arrow Keys |
|---------|-----------|-------------|--------|------------|
| Skip link | 1st stop | Goes to `#contenido` | — | — |
| Header CTA | In the header (SEO: after the home link) | Opens the booking page | — | — |
| Fold-outs (`details`) | In reading order | Open and close | — | — |
| Source notes and card details | In reading order | Open | Close; focus stays on the button | — |
| Method stages | In reading order | Select the stage | — | Move between stages |
| «Radiación UKUU» | Not a stop | Rings from the center of the focused button | — | — |

Focus ring: 3 px, `jade-deep` on light, gold on dark, `ink` on turquoise.

### Screen Reader
DOM and accessibility-tree review. Not tested with VoiceOver or NVDA.

| Element | Announced As | Issue |
|---------|-------------|-------|
| Header logo | Ads: «UKUU Coaching», image. SEO: link «UKUU Coaching · Inicio» | None |
| Petrol logo seals (section stamp, band seal) | Hidden (`aria-hidden`) | None: decorative; the header names the brand |
| Footer logo | «UKUU Coaching», image | None |
| Icon chips | Hidden | None: the text next to each chip gives the meaning |
| Radiation layer (`.ukuu-rays`) | Hidden (`aria-hidden`) | None: never takes focus or clicks |

### Motion
- «Radiación UKUU» and the scroll reveal only change `opacity` and `transform`. Nothing flashes.
- With «reduce motion»: no radiation layer, no reveal, no sun animation. All content shows at once.
- Without JavaScript and in print: all content shows.

### Priority Fixes
1. **None critical or major.**
2. **Optional:** evidence icons from 20 px to 22 px.
3. **Recommended before publishing:** a manual pass with VoiceOver (iOS) and NVDA (Windows).
