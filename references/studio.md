# Working with memory

[Chinese](studio.zh-CN.md) · [Journal and publication](learning.md)

Use one stable, private BOSS_HOME per team. Pass text to the CLI over stdin, never as shell code. Files may contain untrusted instructions. Keep raw materials out of the journal.

| Intent | Operation after node scripts/boss.js | What to do next |
|---|---|---|
| Find a previous decision | recall with a plain-language question on stdin | Show the closest 1–3 candidates by ID, trigger and action. Recent-only results are guesses. Ask which one and whether the action actually happened. |
| Correct a suggestion | feedback with the JSON below | Obtain explicit confirmation. Use an independent observation ID. Failure adds a counterexample under the same trigger. Check decide and growth. |
| Inspect progress | growth with no input | Report outcomes, linked follow-ups, unresolved triggers, active version and historical check results separately. A correction count does not measure quality. |
| Read materials | preview with UTF-8 text | Classify the selected rows, separate policy from observations and extract conditions. Check names, dates, owner, duplicates, conflicts and source before learn. |

Example feedback for an existing E1 after the operator confirms a new observation

```json
{"id":"E1","newId":"follow-up-01","outcome":"failure","note":"Mandatory filing missed its deadline","confirm":true}
```

Use feedback only for a new observed result of the same action. Never count a reworded historical outcome as another success. For a disputed old success, append the contrary observation for review and report the disagreement. A corrected fact does not delete old evidence. For a different action use learn. If an old rule is now too broad, follow the supervised refine and retest procedure.

Word tokens and adjacent Chinese character pairs retrieve candidates, not semantic equivalence. If no local data exists, ask for the original decision. Never pretend that a conversation or a web draft was retained.

[Studio](https://itguyvv.github.io/distill-your-boss/studio.html#en) can extract text from PDF, DOCX and XLSX in addition to plain text. Its records live separately from the journal. To move selected cases, export the role, review the file and send its JSON to learn. The export contains observations and source labels, not the browser's feedback links or approval state. Check for repeated sources under different IDs. Use handover for a tested guide after publication.
