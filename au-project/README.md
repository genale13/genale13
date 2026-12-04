# AU recipes & Joomla: project

**Goal:** one confirmed Australian product list in Joomla. Recipes, ingredients, prices and status come from one master, and every ready product goes live.

**Start here** (people and Claude sessions): read this page, then [`DECISIONS.md`](DECISIONS.md) (newest first).

---

## Latest files (4 Dec 2026)

| File | What it is |
|---|---|
| `AU-Products-Recipes-Collections_Master-Ale-AUS_v54.xlsx` | **Master** (source of truth for recipes). Recipes only, no prices. |
| `Joomla_AU-Recipes-Prices_v25a.xlsx` + `…v25b.xlsx` | **Joomla import**, in 2 halves. Upload a, then b. Full file: `…v25.xlsx`. |
| `ingredient-list-au_11.csv` | **Joomla ingredient import** (prices = artifact costs). Enter 6 prices by hand (see Open items). |
| `Status-list_AU_v24_2026-12-03.xlsx` | Products **not in the images list**, list products not in Joomla, list products kept at N. |
| `Rename-list_AU_2026-12-02.csv` | **Titles to rename on the stores** (SKU, old name, new name). |

Files are at the repo root. Branch: `claude/wonderful-ritchie-wg4rq2` (until it is merged into `main`).
Download link: `https://github.com/genale13/genale13/raw/claude/wonderful-ritchie-wg4rq2/<file name>`

> ⚠️ This repository is **public**: anyone can read the recipes, costs and prices (owner's decision, 4 Dec 2026).

---

## Sources of truth

| What | Where |
|---|---|
| Recipes | The master, tab `Approved` (one row per SKU; Petite / Standard / Deluxe / Supersize recipe text `N × Ingredient`). |
| Ingredient costs | Ingredients Master Artifact: https://claude.ai/artifact/Pe8dBqgzpFgCCbHZMaDzSP (NetSuite v5 Final + Pricing; Andrew's latest landed cost wins). |
| Valid ingredient codes | The latest Joomla ingredient export (`inputs/ingredient-list-au_*.csv`). |
| Status Y list | Google Sheet "AU product images: one list": https://docs.google.com/spreadsheets/d/1dIh97o44DoL_dxqBY0kNU_3__gU4DJsWZ1XN54YFxmc |
| Price rules | Price Master Artifact: https://claude.ai/artifact/Q9w8SxLVMETniS3Gm6an71 · AU Pricing Rules: https://claude.ai/artifact/14z2sKE33yXsoV5Z9EmYjH |

---

## Rules (short)

- **Recipes:** Joomla = master, in every size. A size with no master recipe gets every quantity 0 and price 0.
- **Box and basket:** every flower recipe has a flower box. **15 or more stems, greenery included → Large Flower Box**; fewer → Small Flower Box. Every gourmet recipe has a basket.
- **Ingredients:** only items we hold. No discontinued code (list in `pipeline/config.py`). Never invent an ingredient.
- **Price:** cost × **5.5 / 4.95 / 4.675** (Petite ×5.5). Roses Everywhere ×4 / 3.6 / 3.4. Round **up** to x4.95 / x9.95. Then a **+A$5 ladder** Standard → Deluxe → Supersize.
  - Add-ons keep their current price. VC-01 = A$20.
  - Never derive a price from another size (the v21a error "Petite −0.05").
- **Status:** a product in the images list → Y. Verdict Retired → N. SKUs in `inputs/keep-n.csv` → N. A product not in the list keeps its status (open decision).
- **Joomla import file:** exact export format (writer + format check). Columns A–E and L never change by import: renames are done on the stores. One file per upload.
- **Joomla ingredient import:** only rows whose SKU is `ING-<id>`. The importer rejects v6 codes such as `ING-000303`: enter those prices by hand.

---

## How to rebuild

Needs Python 3 and `openpyxl`. Run from the repo root.

1. **Refresh the inputs** in `au-project/inputs/`, then update the file names in `pipeline/config.py`:
   - Joomla ingredient export (CSV, as Joomla downloads it).
   - Artifact costs: Claude reads the Ingredients Master Artifact (Claude Docs connector, sheet `Ingredient costs`, columns A–D and X) and saves `row,key,name,cost,basis,netsuite_v5`.
   - Images list: Claude reads the Google Sheet (tabs Bouquets, Gift baskets, Add-ons) and saves `sku,product,tab,season,verdict,live_on`.
2. **Check the master:**
   `python3 au-project/pipeline/check_master.py --master <master.xlsx>`
3. **Build the Joomla file:**
   `python3 au-project/pipeline/build_joomla.py --master <master.xlsx> --base <last Joomla file> --out Joomla_AU-Recipes-Prices_vNN.xlsx --split`
4. **Set status from the images list** (only when the list changes):
   `python3 au-project/pipeline/status_from_list.py --base <file> --out <file> --split --report Status-list_AU_vNN.xlsx`
5. **Check the Joomla file before upload:** the command must print `ERRORS: none`.
   `python3 au-project/pipeline/verify_joomla.py --master <master.xlsx> --file <new file> --prev <last file>`
6. **Joomla ingredient import:**
   `python3 au-project/pipeline/ingredient_list.py --out ingredient-list-au_NN.csv`

Regression test (4 Dec 2026): steps 3, 4 and 6 rebuild v25, v24 and au_11 exactly from the same inputs.

---

## Open items (4 Dec 2026)

1. **Truffle products (66, 43 live):** they have had Bridge Mix since Ashraf's ruling of 13 Nov. Should they keep it, or change to the Lindt 123g bag (and the Pink 150g box in the larger ones)? Decision needed.
2. **242 live products not in the images list:** keep Y or set N? Decision needed.
3. **13th "other flower" product:** 12 are N. The 13th SKU must come from Ashraf's list.
4. **7 live Petite recipes bigger than Standard:** AUMJ-NW-014, AUMJ-NW-017, AU0611-21, MJ100-04, AU222-80, AU11-97, DCB-04. Fix the recipes.
5. **Joomla ingredient prices by hand:** `ING-000303` 1.04, `ING-000304` 0.94, `ING-000605` 0.04 (confirm first), `ING-001903` 1.58, `ING-004000` 1.27, `ING-005002` 2.76. Also Small Teddy Bear `ING-1183` = **2.11**.
6. **Pink Lindt 150g box:** no Joomla code and not in NetSuite v6.
7. **Create in Joomla:** 55 new hampers (NBH-01 to NBH-55) and 9 list SKUs not in Joomla (see the status report).
8. **Discount column:** we do not know what it does. Ask Ashraf.
9. **Renames on the stores:** 291 titles (rename list).
10. **NetSuite v6:** Lindt codes `ING-002010` to `ING-002015` still have the old Lindt names. Confirm with Andrew.
11. **Master tabs:** the rule is exactly 4 tabs (Approved, Waiting, Ingredients, log), but the master also has a `Summary` tab (added in v51). Keep it or remove it?

---

## Folder map

```
au-project/
  README.md          this page
  DECISIONS.md       decision log (date, decision, source, where applied)
  inputs/            input snapshots the pipeline reads (refresh, then rebuild)
  pipeline/
    config.py        paths, price factors, rules, aliases (edit here)
    lib.py           ingredient catalog, master reader, price rule
    joomla_xml_writer.py   writes and checks the Joomla export format
    build_joomla.py  master + base Joomla file -> new Joomla file (+ a/b halves)
    verify_joomla.py checks before upload (must print ERRORS: none)
    status_from_list.py  Status from the images list + report
    ingredient_list.py   Joomla ingredient import CSV (artifact costs)
    check_master.py  master rule checks (codes, discontinued, box size, colours)
```
