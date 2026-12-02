# Handover — AU recipes master, ingredients and Joomla files (status 2 Dec 2026)

Repo: `genale13/genale13`, branch `claude/focused-carson-prjzje`.
Raw link pattern: `https://github.com/genale13/genale13/raw/claude/focused-carson-prjzje/<file>`

## 1. Current status (BLUF)

| Item | Latest | Status |
|---|---|---|
| Recipes master (SoT) | `AU-Products-Recipes-Collections_Master-Ale-AUS_v50.xlsx` (v51 in build) | ✅ 0 discontinued and 0 non-held lines; Gourmet Items replaced |
| Joomla import file | `Joomla_AU-Recipes-Prices_v17.xlsx` (v18 in build) | ⚠️ v17 not sent: 114 fruit products set to N for missing codes. v18 uses the real codes from `ingredient-list-au_6.csv` |
| QA file | `QA_AU-Recipes-Prices_v17.xlsx` | ✅ |
| Joomla skill | `joomla-import-from-products-list.skill` | ✅ xlsx output, blocks discontinued codes |
| Ingredients to create in Joomla | `Joomla_ingredients_to_create_2026-12-02.csv` (94) | ✅ All 94 now in Joomla (`ingredient-list-au_6.csv`) |
| Reply to Ashraf | `Reply-to-Ashraf_Joomla-v17_2026-12-02.txt` | ⚠️ redo for v18 (Ashraf calls the file "v13") |
| Email to Ashraf (25 removals) | `Email-draft_Ashraf_definitive-removal-25-products.txt` | ✅ sent by user? unknown; the 25 SKUs are deleted from the master in v46 |

## 2. User preferences and working rules

- **Reply style** (`CLAUDE.md`): Action-First + ASD-STE100. DONE / NOT DONE first, only flags that need action, one Next. No process detail unless asked. Fast-scan format (headings, bold anchors, tables, status tags).
- **Always** give the raw download link and send the file itself.
- **Master** = recipes only, source of truth (SoT). No prices in the master. Tab Ingredients is not changed. Ashraf uses only the backend; the Joomla file updates the backend.
- **Codes and costs** come only from the ingredients artifact (`https://claude.ai/artifact/Pe8dBqgzpFgCCbHZMaDzSP`, "Ingredients Master Artifact"). "Joomla for us is the artifact". If an artifact ingredient is missing in Joomla, give the user a list in Joomla's ingredient-list format; the user creates it.
- **Hard no:** never use an ingredient that we do not hold. Unsure → very similar held ingredient. Ask strongly when something does not match.
- **Safe and minimal changes.** Log every change with date, who, why.
- **Joomla file:** xlsx in the exact format of Joomla's own export (golden test + format check), not CSV. One file per upload, only products that change, new version number every time. Columns A–E and L (names) never change via import: renames are done on the stores.
- **Price rule:** ×5.5 basis; by size ×5.5 / ×4.95 / ×4.675 (RE ×4 / 3.6 / 3.4), round up to .95. Add-ons keep their current price (rule A1 in the Price Master). VC-01 = A$20.
- **Status rule (Joomla):** Y if in list 1 (Trello images audit, tab "All SKUs (Master)") or list 2; else N. List 2 = file `1zVUMH…` (was private; became readable at v45). Products not in list 1 kept their export Status while list 2 was unknown.

## 3. Decisions taken (by date)

- **1 Dec:** all 527 Waiting products moved to Approved (v40); only held ingredients. Plants (38) retired (confirmed). 25 products without image/recipe → definitive removal (deleted in v46). Lilies → matching roses, stock/snapdragon → carnation (same colour) accepted. Pears held (not in the V9 workbook). Gourmet Items "accepted for now" (later replaced, v50). Titles must not name an ingredient that is not in the recipe (164 renames in v41).
- **1–2 Dec:** Petite kept for now (Trello card `https://trello.com/c/GSN9FOcz`: Ashraf's Slack says remove, Trello says keep until January). Snapdragons: no Stock (Ashraf 19 Nov). Designer stem A$1.08 (Andrew 1 Dec). Logged in the ingredients artifact Change log (rows 89–92).
- **2 Dec:** candles: no red candles held → every centrepiece 2 white candles (`ING-1131`), 3 only if it had 3. Lavender → Purple swaps confirmed, titles renamed. Master recipes must match the photo recipe exactly; packaging kept; bows removed where the photo has none; Lindt in photos → closest held Lindor item.
- **2 Dec:** Ashraf's SKU change list v3: single-ingredient products take the ingredient SKU (32), bundles take short SKUs. AURP-C01 → Lindor, AURP02-30 → Bridge Mix `ING-004402`, hand blown vase → `ING-009001`. SKUs cannot be updated in Joomla, so the master replaces them (old SKU kept in the marker column).
- **2 Dec:** Gourmet Items replaced by real held items, chocolates first, average cost kept at A$2.00 (v50).

## 4. Version history (short)

| Version | Main change |
|---|---|
| v39 / v39.1 | Fruit we do not hold removed from baskets; baskets in every hamper |
| v40 | All 527 Waiting → Approved with held ingredients only |
| v41 | Answers 1–7: removals, plants, pears, hard clean of old rows, 164 title renames |
| v42–v44 | Discontinued codes (files 1 and 2), Petite restored (v43), white candles, VC-01, WBLD-RW-VW price |
| v45 | 55 new hampers; 47 top-100 recipes from pictures |
| v46 | 25 SKUs deleted; Ashraf's new SKUs; Glass Vase Clear; purple swaps |
| v47 | Colour titles (Lavender/Mauve → Purple); centrepiece candles |
| v48 | 19 baskets = photo recipe (reconciliation sheet) |
| v49 | Lindor items from photos; FBAU74-60 flowers; AU215-60 "White Bouquet" |
| v50 | All Gourmet Items replaced; 0 discontinued codes |
| Joomla v11–v13 | Status Y rule, exact export format, list 1 status |
| Joomla v14–v15 | CSV (reverted), v6 codes not yet in Joomla |
| Joomla v16 | xlsx again, all checks pass, stand-ins for fruit/Lindor |
| Joomla v17 | 0 discontinued codes; 114 fruit products N (no fruit codes) — not sent |
| Joomla v18 | In build: real codes from `ingredient-list-au_6.csv` |

## 5. Open points (need the user or others)

1. **Fresh Joomla product export:** every Joomla file is built on the **26 Nov** export. Changes in Joomla after that date are not in the base.
2. **55 new hampers and 15 new SKUs** must be created in Joomla before a Joomla file can include them.
3. **5 shared SKUs** (two old SKUs → one new SKU): ING-000302, ING-000600, ING-000606, ING-009001, ING-003903. Which product keeps the SKU?
4. **Lindt Assorted** substitute: Lindor Tablet Salted Caramel or Lindor Gold Box 150g?
5. **Colour check (Ashraf):** store names without SKUs; Sunny Yellow Bliss not in the master. 39 pictures, 22 colour tags, 27 Aussie Blooms photos are store/photo work.
6. **Roses Purple vs lavender in photos** (Ashraf's question): stock question for Ashraf/Andrew.
7. **Pears** have no code in the artifact; they use the apple code `ING-001700`.
8. **Products without a flower:** AU14-90 "Perfection", MDMJ-01 "Pink Mason Jar": retire?
9. **Renames on the stores:** all title changes since v41 are marked "RENAME ON THE STORES" in the master (Joomla import cannot rename).
10. **Price breaks:** 1,298 from v12 returns not reconciled one by one; v17/v18 use the size rule.
11. **Shopify issues** (price sync, descriptions, images, titles) are outside Joomla.

## 6. Assumptions made (check if wrong)

- "Mstar" in the 25-removal email = the Master.
- Hard removal in old Approved rows = same swap ladder as Waiting products (approved swaps first, removal only if nothing similar).
- Retired products: only non-held lines removed, no replacement.
- Status for products not in list 1 while list 2 was unknown = keep export Status.
- Gourmet Items mix (v50): Large Box of Chocolates, Sorini Chocolates ×2, gourmet tea, average A$2.00.
- Brand names (Lindt, Wolf Blass) in titles were not changed.

## 7. Things left out on purpose

- Prices and images in the master (recipes only).
- Shopify fixes; product photos and tags.
- Ingredient Price column H in Joomla: kept as exported (Joomla recalculates).
- Mojibake titles (â„¢ instead of ™, 21 titles) not fixed.

## 8. Sources

- Ingredients artifact: `https://claude.ai/artifact/Pe8dBqgzpFgCCbHZMaDzSP`
- Pricing rules: `https://claude.ai/artifact/14z2sKE33yXsoV5Z9EmYjH`; Price Master: `https://claude.ai/artifact/Q9w8SxLVMETniS3Gm6an71`
- Discontinued-code plan folder: `https://drive.google.com/drive/folders/12vutzvjJQ2H6bhG04MFqx0BH2KBEpW32`
- Joomla exports used: 24 Nov (format template) and 26 Nov (data base); ingredient list: `ingredient-list-au_6.csv`
- Files 1 and 2 (discontinued ingredients, go-live check), Ashraf's SKU changes v3, colour check (uploads of 1–2 Dec).
