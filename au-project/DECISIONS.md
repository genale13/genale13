# Decision log: AU recipes & Joomla

Newest first. "T" = the project owner. Decisions before 2 Dec 2026: see `HANDOVER_AU-Recipes-Joomla_2026-12-02.md` (repo root).

| Date | Decision | Source | Applied in |
|---|---|---|---|
| 4 Dec | Make this a project in the repo (pipeline, docs, rules). The repo stays public. | T, chat | `au-project/` |
| 3 Dec | **Flower box by stems:** 15 or more stems, greenery included, take the Large Flower Box; fewer take the Small Flower Box. 79 recipe sizes changed. | Ashraf's question, Andrew's answer "yes" (1 Dec) | Master v54, Joomla v25 |
| 3 Dec | **80g chocolates** (Chocolatier Gift Box 80g, A$6.20) → Lindt 123g bag (Salted Caramel, A$3.50). 4 products, all N. | T's "Chocolate Items" email; Andrew 3 Dec | Master v54, Joomla v25 |
| 3 Dec | **150g chocolates** → Pink Lindt 150g box (A$4.50). No master recipe uses 150g chocolates, so nothing changed. | Same | — |
| 3 Dec | **Truffles** → Lindt 123g bag (Pink 150g box in larger items). The master has no truffles: Bridge Mix replaced them on 13 Nov (Ashraf). **Open:** keep the Bridge Mix or change to Lindt. | Same | Open |
| 3 Dec | Combos get the same swaps and stay live. | "Chocolate Items" | Master v54 |
| 3 Dec | Recipes from pictures are approved when they have no discontinued code, use the price rule, and match the picture within 2 stems. | Ashraf, "Your open items… 3 December" | Rule |
| 3 Dec | 16 Roses Everywhere lavender products → N. 13 other-flower products → N until re-shot (12 identified). | Ashraf, end-of-day email | Joomla v24/v25, `inputs/keep-n.csv` |
| 3 Dec | **Status from the images list:** in the list → Y; Retired → N; not in the list → unchanged (242 live, decision open). | T; Claude's default for the "not in list" part | Joomla v24 |
| 3 Dec | **Recipes = master in every size.** Old Joomla Petite recipes that the master does not have are set to 0 (108 sizes). | T (AU72-80sp: "the ingredients are different") | Joomla v22 |
| 3 Dec | **Price is straight ×5.5** (size factors, round up, ladder). Removed the "Petite = Standard − 5" step that gave SC-01P a negative price. | T | Joomla v22 |
| 3 Dec | Costs from Andrew: Viburnum A$0.26, Chocolatier 80g A$6.20, pine cone A$0.35, Small Teddy Bear A$2.11. | Andrew (warehouse and chocolates emails) | Artifact V9.5–V9.7, Joomla v23/v25 |
| 3 Dec | 5 codes used in recipes had no artifact row: added with the Joomla list price as a temporary cost. | T: every ingredient has a cost | Artifact V9.6 |
| 2 Dec | Zero-price ingredients get a calculated temporary cost (same item under another key, else the type average). 10 rows added. | T | Artifact V9.4 |
| 2 Dec | Every cost included: a box for all flower recipes, a basket for all baskets. | T | Master v52, Joomla v20 |
| 2 Dec | Bridge Mix cost stays A$1.50: NetSuite v5 Final + Pricing is the source of truth. | T | Artifact V9.4 |
| 2 Dec | Petite: keep it, on every store. | T | — |
| 2 Dec | Add-ons keep their current price (rule A1). | T | Joomla v15 and later |
| 2 Dec | Joomla ingredient codes recreated with new ids (au_8). Ingredient prices = artifact costs (au_9 to au_11). | Joomla upload | — |
| 2 Dec | 2 renames (AU100-119 "Heavenly White Roses", AU65-30 "30 Assorted Carnations"). 12 products whose picture shows another flower → N. | T, Ashraf | Master v53, Joomla v21 |
| 2 Dec | Lavender and mauve titles → "Purple". Fuchsia Bouquet → Pink Bouquet. | T's v21 email | Master v47 |

## 8 Dec 2026: free gourmet items = Marshmallows; costs of 8 Dec (master v55.1, Joomla v28)
- **Decision (Kensy, 8 Dec 2026):** free gourmet items BLX-FG, PRM-01, PRM-04: Standard = 1 × Gourmet - Marshmallows - 50g (ING-004401), old lines quantity 0, price A$0 (`FREE_ZERO_PRICE` in `pipeline/config.py`). Kensy said 40 g; the held item in the Ingredients Master Artifact is 50 g.
- **Joomla:** ING-004401 is not in the Joomla export of 3 Dec. Create it first (`Joomla_ingredients_to_create_2026-12-08.csv`), then upload v28a, then v28b.
- **Costs (artifact rev 104, V9.10):** Christmas Greens ING-1414 A$1.15 → 1.20; Chocolatier Gift Box 140g ING-1121 A$4.00 → 10.65 (no recipe uses it); Koko Black 80g / 150g added; Candy Fruit Slices 70g → 40g.
- **Checked:** Deluxe / Supersize of the 32 changed products were already rebuilt from the new Standard in v55 (22 laddered, 10 Standard only).

## 10 Dec 2026: old ingredients keep the old Joomla SKU (Joomla v35)
- **Decision (Kensy, 10 Dec 2026):** the NEW SKU (NetSuite) goes to Joomla only for new ingredients, identical in both systems. An old ingredient keeps its old Joomla SKU (artifact column A); Joomla cannot change old SKUs. Code: `Catalog.old_sku` in `pipeline/lib.py`, old list = `inputs/ingredient-list-au_Dec_3.csv`.
- Joomla v35 (from master v62): Card ING-000605 → ING-1007, Gerbera Pink ING-001903 → ING-1105, Rose Spray ING-004000 → ING-1200, Square Box #13 ING-005002 → ING-1500, Marshmallows ING-004401 (stock code) → ING-002016 (NetSuite). Artifact rev 112 costs = rev 110: 0 price changes.

## 10 Dec 2026: not-held swaps approved for master v63 (not built yet)
- **Decision (Kensy, 10 Dec 2026):** Seafood → Water crackers (better price); Asiatic Lily (all colours) → Roses same colour; Oriental Lily Pink/White → Roses Pink/White; Stargazer Lily pink → Roses Hot Pink; Stock Purple → Carnation Purple; Phalaenopsis Orchid White products (AU31-60, COR-01, COR-02) → N; 6" Poinsettia products (AU57-01, AU57-31) → N; Milk Chocolate Seashells (RP-73) → Sorini Chocolates. Build only when Kensy asks.
- **Status rule for v63 / Joomla v38 (Kensy, 10 Dec 2026):** Y = every product in Google Sheet "AU product images: one list…" (id 1dIh97o44DoL_dxqBY0kNU_3__gU4DJsWZ1XN54YFxmc, tabs Bouquets, Gift baskets, Add-ons; 691 SKUs, saved in `inputs/images-list-Y_Dec 10.txt`); every other product = N. Match SKUs case-insensitively. Against Joomla v37: 627 Y, 1,412 N, 32 N→Y, 0 Y→N; 64 sheet SKUs not in Joomla (55 NBH-xx). Poinsettia AU57-01 and AU57-31 stay N: this overrides the sheet (Kensy, 10 Dec 2026).

## 11 Dec 2026: master v63 + Joomla v38 a/b (built)
- **Column J (Kensy, 11 Dec 2026):** Standard = column J "Recipe shown in approved photo" of tabs `lindt` and `Gift baskets` (images sheet) for 93 products (`inputs/images-colJ-recipes_Dec 11.txt`). Deluxe/Supersize = same items, v62 size gap kept (Claude rule). Standard prices drop (median A$184.95 → A$114.95).
- Approved 10 Dec swaps applied; Fontazzi → Sweet & Salty + Honey Mustard evenly (artifact V9.20, Alejandro); Highland cost A$1.50; "Bridge Mix 35g" = ING-004402 (V9.21).
- Status: images-sheet SKUs = Y; Poinsettia AU57-01/AU57-31 and Orchid AU31-60/COR-01/COR-02 = N; keep-n list stays N (AU65-30, AURP05, RP-06 are in the sheet; flagged).
- 61 sheet SKUs missing from Joomla created from the master (55 NBH + AU102-01, AU57-01, RBC-02C, AU54-28, RP-100, AURP06); categories proposed from master category. AURP-W11WB, AURP-C01, AURP-B4 not created (no master recipe).
- Artifact snapshot `inputs/artifact-costs_Dec 11_rev124.csv`. Check report: artifact tab "Joomla v38 check (11 Dec)".
