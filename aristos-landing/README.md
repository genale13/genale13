# Aristos Soluciones · Google Ads landing pages

2 fast landing pages, 1 for each Google Ads ad group.

| Page | Ad group | Visitor | Main goal |
|---|---|---|---|
| `google-ads-agency.html` | 1 · Agency + city | Ready to hire | Book the free 15-minute audit (form in the hero) |
| `google-ads-small-business.html` | 2 · Small business + price | Compares prices | Show the price gap, then book the audit |

Each page has:
- A 3-step form that sends leads to your email through Formspree.
- A chat assistant that answers price and setup questions and can take a lead.
- Floating cards, a sticky call-to-action bar and a "search → ad → call" demo.

---

## 1. Folder contents

| Path | What it is |
|---|---|
| `dist/` | **The finished site. Upload the contents of this folder.** |
| `dist/google-ads-agency.html` | Page 1 |
| `dist/google-ads-small-business.html` | Page 2 |
| `dist/lp-assets/` | Fonts, logo, icons and the script. Keep this folder next to the 2 pages. |
| `dist/_headers` | Cache rules for Netlify or Cloudflare Pages only. Other hosts ignore it. |
| `src/` | Source files. Edit these, then rebuild. |
| `src/config.json` | All settings: phone, Formspree, prices, tracking, page titles. |
| `build.py` | Build script. Needs Python 3.8 or later. No packages. |

---

## 2. Before you go live (required)

Open `src/config.json` and set these 3 values. Then rebuild (step 3).

| Setting | What to enter |
|---|---|
| `formspreeId` | Your Formspree form ID. See below. |
| `phone` and `phoneDisplay` | Your number, e.g. `+16135551234` and `(613) 555-1234`. The current number is a test number. |
| `privacyUrl` | The address of your privacy policy, e.g. `https://www.aristos.ca/privacy`. |

### Formspree setup (5 minutes)
1. Create a free account at formspree.io.
2. Click **New form**. Enter the email address that must receive the leads.
3. Copy the form ID: the part after `/f/` in the endpoint (e.g. `xqkrabcd`).
4. In the form **Settings**:
   - Turn **off** reCAPTCHA. The page sends the form with JavaScript, and reCAPTCHA blocks these requests. The page has its own spam trap (a hidden `_gotcha` field).
   - Optional: under **Restrict to domain**, enter your domain to block spam from other sites.
5. Check the monthly submission limit of your Formspree plan.

Until you set `formspreeId`, the form and the chat run in **preview mode**: they show the thank-you message but send nothing. A small "Preview" label tells you this.

Each lead email contains:
- The answers: business type, area, website, first name and phone.
- The page and the source (form or chat).
- The chat topics, when the lead came from the chat.
- The ad click ID (`gclid`, `gbraid` or `wbraid`) and the UTM tags. You can use them later to import offline conversions into Google Ads.

---

## 3. Rebuild after a change

```bash
python3 build.py
```

The script:
- writes a fresh `dist/` folder;
- prints the page sizes;
- lists the settings that are still missing.

Optional: if the `esbuild` tool is installed, the script uses it to make the JavaScript about 20% smaller. Without it, the script uses its own safe minifier.

---

## 4. Upload

1. Upload the **contents** of `dist/` to 1 folder on your site, e.g. `/lp/`.
2. Keep `lp-assets/` in the same folder as the 2 pages.
3. Test: `https://www.yoursite.ca/lp/google-ads-agency.html`

Host notes:
- **Apache / cPanel**: `lp-assets/.htaccess` sets long caching for the fonts and the script. It affects only that folder.
- **Netlify / Cloudflare Pages**: `_headers` sets the cache rules.
- **WordPress**: upload the files with FTP or the file manager into a folder such as `/lp/`. Do not paste the pages into the WordPress editor: the theme adds code that slows the page and breaks the design.

The pages have `noindex` (they do not show in Google search results). This is normal for ad-only pages. To change it, set `noindex` to `false`.

---

## 5. Google Ads setup

| Item | Setting |
|---|---|
| Final URL, ad group 1 | `.../google-ads-agency.html` |
| Final URL, ad group 2 | `.../google-ads-small-business.html` |
| Final URL suffix (campaign level) | `kw={keyword}&utm_source=google&utm_medium=cpc&utm_campaign={campaignid}` |
| Auto-tagging | Keep it on. The page saves the click ID with each lead. |

**City in the headline.** Page 1 says "Your Google Ads agency in Ottawa, Gatineau and Montréal". When the keyword contains a city (for example "google ads agency **gatineau**"), the headline changes to that city only. This works with the `kw={keyword}` suffix above. To force a city, add `city=montreal` to the final URL.

**Conversion tracking (optional).** In `config.json`, set:
- `googleAdsId` (e.g. `AW-123456789`);
- `conversionLabelLead` (form and chat leads);
- `conversionLabelCall` (taps on the phone number).

Then rebuild. With these settings:
- The Google tag loads after the first tap or scroll, so it does not slow the first view.
- Consent Mode v2 is on, with "denied" as the default.
- A small cookie choice box shows (Quebec Law 25).

When `googleAdsId` is empty, no tracking script and no cookie box load.

---

## 6. Change text, prices or the logo

| To change | Edit | Then |
|---|---|---|
| Prices, phone, hours, page titles | `src/config.json` | Rebuild |
| Launch price end date | `launchDeadline` in `src/config.json`, e.g. `March 31, 2027` | Rebuild |
| Page text | `src/pages/*.html` and `src/partials/*.html` | Rebuild |
| Chat answers | `src/app.js`, object `A` | Rebuild |
| Colours, spacing | `src/styles.css` | Rebuild |

**Logo.** The pages use the amber "as" monogram from the brand guide (page 3). For now it is a 128 px image inside `logo-mark.svg`. To use your vector logo:
1. Save your square SVG as `src/assets/img/logo-mark.svg` (same name).
2. Rebuild. The build adds a new version number, so visitors see the new logo at once.

Shortcut without a rebuild: replace `dist/lp-assets/img/logo-mark.svg` on the server. Returning visitors can then see the old logo for up to 7 days (browser cache).

---

## 7. Pre-launch checklist

- [ ] `formspreeId` is set. You sent a test lead and received the email.
- [ ] Phone number is set. You tapped "Call" on a phone and it rang.
- [ ] The privacy policy page exists at `privacyUrl`.
- [ ] The vector logo is in place.
- [ ] Both pages are uploaded, with `lp-assets/` in the same folder.
- [ ] You tested the form and the chat on a phone.
- [ ] Google Ads final URLs and the final URL suffix are set.
- [ ] Optional: conversion tracking is set and tested with Google Tag Assistant.
