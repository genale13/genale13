# Handover: managing the AU Master (recipes, ingredients, prices, Joomla)

Status on 4 Dec 2026. For the next person or Claude session that takes over this work. Read with `README.md` (files, rules, commands) and `DECISIONS.md` (decision log).

---

## 1. Context

- **Business:** Bloomex Australia sells flowers and gift hampers on 5 stores: Bloomex AU, Bunches and Stems, Aussie Blooms, Mel's Flowers and Roses Everywhere. About 2,000 products, each with up to 4 sizes (Petite, Standard, Deluxe, Supersize).
- **Backend:** Joomla holds the product list. Each size has a recipe (ingredient codes and quantities), an ingredient price and a selling price. Stores and NetSuite read from Joomla.
- **Goal (Ashraf, deadline Fri 4 Dec):** one confirmed product list. Every recipe uses held ingredients with valid codes, every price follows the rule, and every ready product is Status Y and live.
- **People:**
  - **T / Alejandro (owner):** decides, uploads to Joomla, sends emails.
  - **Ashraf:** checks files, sets the rules, gives go-live approval.
  - **Andrew:** stock, landed costs, warehouse.
  - **Jarrod:** recipe quantities.
  - **Sergey:** NetSuite ingredient list (v5, v6).
- **What is where:**
  - Master workbook = recipes (source of truth).
  - Ingredients Master Artifact = costs.
  - Price Master Artifact and AU Pricing Rules = price rules.
  - Joomla exports = valid codes.
  - Google Sheet "AU product images" = what goes live.

---

## 2. The functions you run

| Function | When | Output |
|---|---|---|
| **Update the master** | A decision changes recipes (swaps, removals, boxes, renames). | `AU-Products-Recipes-Collections_Master-Ale-AUS_vNN.xlsx` with a marker column and a log row. |
| **Build the Joomla file** | After every master or cost change. | `Joomla_AU-Recipes-Prices_vNN.xlsx` plus `a` and `b` halves (`build_joomla.py --split`). |
| **Check before upload** | Every Joomla file. | `verify_joomla.py` must print `ERRORS: none`. |
| **Set status** | A new go-live list or a new N rule. | `status_from_list.py` plus a report of what is not in the list. |
| **Joomla ingredient prices** | Costs change in the artifact. | `ingredient-list-au_NN.csv` (`ingredient_list.py`) plus the prices to enter by hand. |
| **Update the costs artifact** | New landed costs, or an ingredient with no cost. | New rows or costs, plus a Change log row (Claude Docs connector). |
| **Answer Ashraf** | His checks and emails. | A very short email in the user's style: numbers first, then "please do". |
| **Rename list** | Titles changed in the master. | CSV with SKU, old name and new name, for the stores. |

---

## 3. Types of request the user makes (and how to answer)

1. **"Fix what you can, address Ashraf's concerns."** Check each point against the latest file. Fix what the data allows. Answer with a short status table (✅ / ⚠️ / 🛑).
2. **"Apply this swap / rule" + "review if it was applied."** Search the master first. The item may already be gone because an older ruling replaced it (the truffles, for example). Then apply, log and rebuild.
3. **"Why is this price / cost X?"** (a Joomla screenshot). Trace the product in the master, in our file and in the Joomla list. Tell the user which one shows the value.
4. **"Give me the file to import" (Joomla or ingredients).** Copy the format of the user's last export exactly. Use a new version number. Send the file and its raw link.
5. **"Split into a and b."** Use the same halves every time, so the user can compare versions.
6. **"Shortest reply / email for Ashraf."** Write 5 to 8 lines. Start with "Hi Ashraf," and end with "Thanks, Ale". Give numbers, not process.
7. **"Put Y to everything in this list."** Status only. Report separately what is not in the list. Never switch live products off without a yes.
8. **"Update the same file."** Overwrite only when the user says so. Otherwise make a new version.

---

## 4. Learnings (what went wrong, and the rule now)

| Problem seen | Cause | Rule now |
|---|---|---|
| The Joomla import stopped: "Unknown ingredient SKU". | The ingredient list changed between exports: au_7 lost the v6 codes, including Bridge Mix. | Get the newest Joomla ingredient export before every build. Every code in the file must be in that export. |
| "Negative price for size Petite" (SC-01P). | A home-made step, "Petite = Standard − 5", on an old junk Petite recipe. | Prices come only from the rule. Recipes = master. A size with no master recipe gets price 0 and quantity 0. |
| Old Joomla Petite recipes (vase + foam on a chocolate box). | We kept Joomla recipes that the master does not have. | Joomla = master in every size. |
| The ingredient importer refused 20 rows (`ING-000303`). | The importer wants the SKU to be `ING-<id>`. | Leave those rows out and give the user the prices to enter by hand. |
| Ingredient Price 0 in Joomla for some items. | Joomla list prices were 0 (Bloomex Box and others). | Every recipe ingredient has a cost in the artifact. Give a temporary cost when needed, and push the prices to the Joomla list. |
| Costs changed while we built. | Other sessions update the artifact (Andrew's costs). | Read the artifact again just before each build and save a snapshot. |
| Box counted twice. | An old swap added a second box. | One flower box per recipe, except combos with a separate gift box. |
| Box size was guessed. | No rule was known. | 15 or more stems, greenery included → Large box; fewer → Small box. |
| A title names a flower that the recipe does not have. | Swaps of items we do not hold. | Rename (rename list for the stores), or set N until a new photo. |
| The public repo holds costs and prices. | Repo setting. | The owner decided to keep it public (4 Dec). Never add credentials. |
| Scripts were lost between sessions. | They were only in the scratchpad. | The pipeline lives in `au-project/pipeline/`. |

---

## 5. Tips

- **Before you change anything,** read `README.md` "Open items" and the last 5 rows of `DECISIONS.md`.
- **Never invent an ingredient or a code.** If the item is not held, use a very similar held one and flag it. Ask when unsure.
- **Latest instruction wins,** but check whether an older ruling already handled the item. If so, say so and ask (do not silently redo it).
- **Status Y→N on live products** changes the stores. Ask first and give the list.
- **Send files with SendUserFile and the raw link.** The user downloads from GitHub.
- **Keep replies short:** DONE / NOT DONE, flags, Next. Give details only when asked.
- **Google Sheets / Drive:** if access is refused, ask the user to share or download. Then try again when asked: access can start working later.
- **Joomla file format:** write only with `joomla_xml_writer.py` (never `openpyxl.save`). Columns A–E and L do not change by import (rename on the stores).

---

## 6. Suggestions (next improvements)

1. **Merge the branch into `main`,** so every new session sees the project and the links stay stable.
2. **Make the repo private,** or move costs and prices to a private repo (the owner can change this in GitHub Settings).
3. **Ask Joomla support to accept `ING-00xxxx` SKUs** in the ingredient importer. This removes the manual prices.
4. **One weekly cost refresh:** Andrew's costs → artifact → `ingredient_list.py` → Joomla upload.
5. **Add the 55 new hampers (NBH) to Joomla,** then add them to the build.
6. **Give the 7 Petite recipes that are bigger than Standard to Jarrod** to fix.
7. **Keep one go-live list** (the images sheet) and decide what happens to products that are not in it.

---

## 7. Handover: open items on 4 Dec 2026

See `README.md` "Open items" (11 items). The 3 decisions that block the most:

1. **Truffle products (66, 43 live):** keep the Bridge Mix, or change to the Lindt 123g bag?
2. **242 live products not in the images list:** keep Y or set N?
3. **The 13th other-flower SKU:** it must come from Ashraf's list.

**Latest files:** master v54, Joomla v25a + v25b, `ingredient-list-au_11.csv`, the status list v24, and the rename list. Branch: `claude/wonderful-ritchie-wg4rq2`.
