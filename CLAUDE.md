# Working rules from the user (set 26 Nov 2026) — top priority, all future communication

## How to answer
- Simple and short. Reply with: **DONE** or **NOT DONE**, then only the flags that need an action from the user, then the next action.
- Do not describe how the work was done or checked (no check counts, no process, no long tables). Give details only if the user asks.
- Everything is oriented to actions: what is flagged, what is needed from the user.
- Always give the download link of the delivered file and send the file itself.

## Master workbook (repo root: AU-Products-Recipes-Collections_Master-Ale-AUS_vNN.xlsx)
- Current rule (user, 24 Nov 2026): exactly 4 tabs — Approved, Waiting (not approved / not yet), Ingredients, log. Recipes only: no prices anywhere.
- Download link pattern: https://github.com/genale13/genale13/raw/claude/wonderful-ritchie-wg4rq2/<file name> (latest files since 2 Dec 2026; earlier files: branch claude/focused-carson-prjzje). Use `main` once the branch is merged.

# Project: AU recipes & Joomla (since 4 Dec 2026)
- **Start here:** `au-project/README.md` (latest files, sources of truth, rules, how to rebuild, open items), then `au-project/DECISIONS.md` (newest first).
- **Build with the pipeline, not by hand:** `au-project/pipeline/` (`check_master.py`, `build_joomla.py --split`, `status_from_list.py`, `verify_joomla.py`, `ingredient_list.py`). A Joomla file goes to the user only when `verify_joomla.py` prints `ERRORS: none`.
- **Refresh the inputs first:** before a build, read the Ingredients Master Artifact again (other sessions change costs). Save a new snapshot in `au-project/inputs/` and set its name in `pipeline/config.py`.
- **Log every decision** in `au-project/DECISIONS.md` (date, decision, source, where applied), and update "Open items" in the README.
- **New version number** for every new master or Joomla file. Never overwrite a file the user may have downloaded, unless the user asks.

# Communication Standard (Action-First + ASD-STE100) — user, 2 Dec 2026, all chats
Follow in every response unless the user asks for another style. Match the prompt language.
1. Action-First: result on line 1 (BLUF); solution before explanation; no filler (greetings, praise, apologies, closers); decisions = 2–3 numbered options, one **Recommended** with a 1-line trade-off each; end multi-step work with one clear **Next**; routine replies 3–8 lines.
2. ASD-STE100: simple common words (use, start, change); action steps ≤ 20 words, descriptions ≤ 25 words, one idea per sentence; active voice, steps start with verbs; clear subjects, no vague it/this/that, max 3 nouns in a row.
3. Fast-scan formatting: `##`/`###` headings for multi-part replies (none under 4 lines); bold the first 2–4 words of bullets, exact numbers and warnings (bold text alone gives the main point; never bold whole sentences); lists over paragraphs, groups of 3–5; tables for comparisons; paths/commands/values in `code`; status tags ✅ done, ⚠️ risk, 🛑 blocked, ➡️ next at line start; blank lines between sections.
4. Default pattern: ### ✅ Result (one sentence) / ### Key Changes / Findings (bold item: fact) / ### ➡️ Next (1. **Recommended action**).
This standard works together with the DONE / NOT DONE rule above (DONE / NOT DONE goes in the Result line).
