# Aristos Soluciones · Google Ads landing pages

2 fast landing pages, 1 for each Google Ads ad group.

| Page | Ad group | Visitor | Main goal |
|---|---|---|---|
| `google-ads-agency.html` | 1 · Agency + city | Ready to hire | Book the free 15-minute audit (form in the hero) |
| `google-ads-small-business.html` | 2 · Small business + price | Compares prices | Show the price comparison, then book the audit |

Each page has:
- A 3-step form that sends leads to your email through Formspree.
- A chat assistant that answers common questions and can take a lead.
- Floating cards, a sticky call-to-action bar and a "search → ad → call" demo with a business-type picker.

---

## 1. Folder contents

| Path | What it is |
|---|---|
| `dist/` | **The finished site. Upload the contents of this folder.** |
| `dist/google-ads-agency.html` | Page 1 |
| `dist/google-ads-small-business.html` | Page 2 |
| `dist/lp-assets/` | Fonts, logo, icons and the script. Keep this folder next to the 2 pages. |
| `dist/_headers` | Cache rules for Netlify or Cloudflare Pages only. Other hosts ignore it. |
| `preview/` | 1-file copies of the 2 pages. Open them in a browser for a quick look, or send them to a colleague. **Do not upload these.** They are larger (about 150 KB each) and load slower. |
| `src/` | Source files. Edit these, then rebuild. |
| `src/config.json` | All settings: phone, Formspree, prices, tracking, page titles. |
| `build.py` | Build script. Needs Python 3.8 or later. No packages. |

---

## 2. Before you go live

### 2.1 Required settings

Open `src/config.json`, set these values, then rebuild (section 3).

| Setting | What to enter |
|---|---|
| `formspreeId` | Your Formspree form ID. See 2.2. |
| `phone` and `phoneDisplay` | Your number, e.g. `+16135551234` and `(613) 555-1234`. The current number is a test number. |
| `privacyUrl` | The address of your privacy policy, e.g. `https://www.aristos.ca/privacy`. |

### 2.2 Formspree setup (5 minutes)
1. Create an account at formspree.io.
2. Click **New form**. Enter the email address that must receive the leads.
3. Copy the form ID: the part after `/f/` in the endpoint (e.g. `xqkrabcd`).
4. In the form **Settings**:
   - Turn **off** reCAPTCHA. The page sends the form with JavaScript, and reCAPTCHA blocks these requests. The page has its own spam trap (a hidden `_gotcha` field).
   - Optional: under **Restrict to domain**, enter your domain.
5. Check the monthly submission limit of your Formspree plan.

Until you set `formspreeId`, the form and the chat run in **preview mode**: they show the thank-you message but send nothing. A small "Preview" label tells you this.

Each lead email contains:
- **Form:** business type, area, first name, phone, website (optional).
- **Chat:** business type, area, first name, phone, preferred language (if chosen) and the chat topics.
- **Both:** the page, the source (form or chat), the ad click ID (`gclid`, `gbraid` or `wbraid`) and the UTM tags. You can use the click ID to import offline conversions into Google Ads.

### 2.3 Decisions for you (recommended before ads run)

| Topic | Why | What to do |
|---|---|---|
| **End date of the launch price** | An open-ended "launch price" can look misleading (Competition Act). | Set `launchDeadline`, e.g. `March 31, 2027`. All "Launch price" labels then show the date. Also decide what a client pays after that date. The chat says: "We confirm your monthly price with you in the free audit." |
| **French page** | The pages target Gatineau and Montréal. The Charter of the French language (Bill 96) can require a French version of commercial web pages for Quebec. | Make a French version before you send Quebec traffic, then set `frenchUrl` (an FR link shows in the header). Ask a lawyer if you are not sure. |
| **Privacy policy content** | Quebec Law 25 and PIPEDA. | The policy must name: what you collect (name, phone, business type, area, website, ad click ID), why (call about the audit, measure which ads work), Formspree as your form service with storage in the United States, how long you keep the data, and the person in charge of privacy with contact details. |
| **Who runs the ads** | People trust a named person more than a company. | Optional: set `teamName`, `teamFact` (1 true fact) and `teamPhoto`. Use real facts only. |
| **Price comparison** | The comparison uses one agency's published prices (DesignRush guide, October 2026). | Check the source before launch and every few months. If the source changes, update `market` or remove the comparison. Do not call these prices "typical" or "average". |
| **Google third-party notice** | Google asks agencies to give clients its guide about working with an agency. | The page footers link to it. Also add the link to the footer of your main site. |

---

## 3. Rebuild after a change

```bash
python3 build.py
```

The script:
- writes fresh `dist/` and `preview/` folders;
- sets the file permissions that web servers need (files 644, folders 755);
- prints the page sizes;
- lists the settings that are still missing.

Optional: if the `esbuild` tool is installed, the script uses it to make the JavaScript about 20% smaller. Set its path with `ESBUILD=/path/to/esbuild python3 build.py`. Without it, the script uses its own safe minifier.

---

## 4. Upload

1. Upload the **contents** of `dist/` to 1 folder on your site, e.g. `/lp/`.
2. Keep `lp-assets/` in the same folder as the 2 pages.
3. If your FTP program asks for permissions, use 644 for files and 755 for folders.
4. Test: `https://www.yoursite.ca/lp/google-ads-agency.html`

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
- A small cookie box asks the visitor to accept or refuse.
- **Nothing goes to Google before "Accept"** (basic consent mode). After "Accept", the Google tag loads and measures leads and calls.
- A "Cookie choices" link in the footer lets the visitor change the choice.

When `googleAdsId` is empty, no tracking script and no cookie box load.

---

## 6. Change text, prices or the logo

| To change | Edit | Then |
|---|---|---|
| Prices, phone, hours, page titles | `src/config.json` | Rebuild |
| Launch price end date | `launchDeadline` in `src/config.json` | Rebuild |
| Comparison figures and source | `market` in `src/config.json` | Rebuild |
| Page text | `src/pages/*.html` and `src/partials/*.html` | Rebuild |
| Chat answers | `src/app.js`, object `A`. The question words are in `INTENTS`. | Rebuild |
| Colours, spacing | `src/styles.css` | Rebuild |

**Logo.** The pages use the amber "as" monogram from the brand guide (page 3). For now it is a 128 px image inside `logo-mark.svg`. To use your vector logo:
1. Save your square SVG as `src/assets/img/logo-mark.svg` (same name).
2. Rebuild. The build adds a new version number, so visitors see the new logo at once.

---

## 7. How the pages persuade (honest techniques only)

| Technique | Where | Rule we kept |
|---|---|---|
| Price anchor | Comparison bars: a published agency price, then ours | Real, sourced figures. The source line is on the page. |
| Full price up front | "$350 the first month, then $250/month" next to every $250 | No hidden first-month cost. |
| Risk reversal | No contract, the account stays yours, free audit | Every promise is a term you control. |
| Small first step | Form step 1 is one easy tap (business type) | 3 short steps, progress bar, no credit card. |
| Goal gradient | "Step 1 of 3" and a progress bar | Real steps only. |
| Self-reference | Demo picker: Plumber, Dentist, Accountant, Electrician | The visitor sees their own trade. |
| Concrete outcome | "search → ad → call" demo, "Ideal for" line | Marked "Example". |
| Specific numbers | 5 days, 15 minutes, $600 minimum ad budget | Numbers you can keep. |
| Reciprocity | Audit value "even if you don't hire us" | The audit is free and useful on its own. |
| Isolation effect | Gold is used only for the main action | One main action per screen. |
| Clear ending | Thank-you screen with the 3 next steps | Tells the visitor exactly what happens. |
| Not used | Fake reviews, fake timers, fake scarcity, "top position" promises | Add reviews or a deadline only when they are real. |

---

## 8. Quality checks done

- 4 review passes by auditor agents: copy and compliance, conversion (UX), accessibility (WCAG 2.2 AA), speed. Their verified findings are fixed.
- 116 automated browser checks: form, chat, sticky bar, demo, consent, keyboard, short screens, no JavaScript, reduced motion.
- No console errors.

---

## 9. Pre-launch checklist

- [ ] `formspreeId` is set. You sent a test lead and received the email.
- [ ] Phone number is set. You tapped "Call" on a phone and it rang.
- [ ] The privacy policy is at `privacyUrl` and has the content in 2.3.
- [ ] `launchDeadline` is set, or you removed the "launch price" wording.
- [ ] You decided about the French page.
- [ ] The vector logo is in place.
- [ ] Both pages are uploaded, with `lp-assets/` in the same folder.
- [ ] You tested the form and the chat on a phone.
- [ ] Google Ads final URLs and the final URL suffix are set.
- [ ] Optional: conversion tracking is set and tested with Google Tag Assistant.
