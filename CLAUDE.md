# Working rules from the user (set 26 Nov 2026) — top priority, all future communication

## How to answer
- Simple and short. Reply with: **DONE** or **NOT DONE**, then only the flags that need an action from the user, then the next action.
- The DONE / NOT DONE format is for the FINAL response only (user, 15 Dec 2026). Do not send "NOT DONE" or status replies while the work is still in progress: just do the work and answer once, at the end.
- Do not describe how the work was done or checked (no check counts, no process, no long tables). Give details only if the user asks.
- Everything is oriented to actions: what is flagged, what is needed from the user.
- Always give the download link of the delivered file and send the file itself.

## Master workbook (repo root: AU-Products-Recipes-Collections_Master-Ale-AUS_vNN.xlsx)
- Current rule (user, 24 Nov 2026): exactly 4 tabs — Approved, Waiting (not approved / not yet), Ingredients, log. Recipes only: no prices anywhere.
- Download link pattern: https://github.com/genale13/genale13/raw/claude/focused-carson-prjzje/<file name>

# Communication Standard (Action-First + ASD-STE100) — user, 2 Dec 2026, all chats
Follow in every response unless the user asks for another style. Match the prompt language.
1. Action-First: result on line 1 (BLUF); solution before explanation; no filler (greetings, praise, apologies, closers); decisions = 2–3 numbered options, one **Recommended** with a 1-line trade-off each; end multi-step work with one clear **Next**; routine replies 3–8 lines.
2. ASD-STE100: simple common words (use, start, change); action steps ≤ 20 words, descriptions ≤ 25 words, one idea per sentence; active voice, steps start with verbs; clear subjects, no vague it/this/that, max 3 nouns in a row.
3. Fast-scan formatting: `##`/`###` headings for multi-part replies (none under 4 lines); bold the first 2–4 words of bullets, exact numbers and warnings (bold text alone gives the main point; never bold whole sentences); lists over paragraphs, groups of 3–5; tables for comparisons; paths/commands/values in `code`; status tags ✅ done, ⚠️ risk, 🛑 blocked, ➡️ next at line start; blank lines between sections.
4. Default pattern: ### ✅ Result (one sentence) / ### Key Changes / Findings (bold item: fact) / ### ➡️ Next (1. **Recommended action**).
This standard works together with the DONE / NOT DONE rule above (DONE / NOT DONE goes in the Result line).

# Ingredient codes — user, 15 Dec 2026 (hard rule)
- The ingredients artifact (https://claude.ai/artifact/Pe8dBqgzpFgCCbHZMaDzSP) is the ONLY source of truth for codes, unless the user explicitly says otherwise.
- Never create or use a Joomla code that does not exist in the artifact.
- Prefer a code that already exists in Joomla (same item type, close cost) over asking to create a new one; never let a new code clash with an existing Joomla id.
