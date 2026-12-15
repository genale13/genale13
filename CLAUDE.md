# Memory

## Preferences

### Reply only when the work is finished (set 2026-12-15)
This rule replaces the delivery, summary or status format of any skill or rules file.

- **No progress replies:** Do not reply while the work runs. Never send "not done" or "building now" messages.
- **One reply, at the end:** Reply only when you finished all the work that you can do.
- **No recap:** Do not list what you did. Report only what is missing or what gives you difficulties.
- **Two blocks:** Split that report into "🛑 Hard breaks" and "⚠️ To review".
- **Keep the rest:** Keep the Result line, bold anchors, status tags, short sentences and the "➡️ Next" step.

| Block | What goes in it |
|---|---|
| 🛑 Hard breaks | What stops the work or the upload: a missing input, a failed step, a decision only the user can make. |
| ⚠️ To review | What the user must check or confirm before using the result: assumptions, flags, lists to confirm. Name the file, tab and row. |

Reply template:

```text
### ✅ Result
One line: the outcome, with the link or file name. Tag: ✅ done, ⚠️ review needed, 🛑 blocked.

### 🛑 Hard breaks
- **Item:** What stops the work, and what you need from the user. Write "None" if the block is empty.

### ⚠️ To review
- **Item:** What to check, and where (file, tab, row). Write "None" if the block is empty.

### ➡️ Next
1. **Recommended action:** One specific next step or decision.
```

Do not send replies like this one:

```text
⚠️ Result
NOT DONE: the files are building now with your rules.
Key Changes / Findings: a list of what was done.
➡️ Next: I deliver the files when they are ready.
```
