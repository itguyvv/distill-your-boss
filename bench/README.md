# BossBench 1.0

[Chinese](README.zh-CN.md) · [Evaluation principles](../docs/benchmarks.md)

**532 paired scenarios** per language. There are 100 hand-written tasks and a systematic matrix of 18 professions × 24 variations. The same case in two languages counts once. A variation checks a constraint such as authority, timing, reversible action, service ownership or a conflicting policy. None of these counts are scores.

## v1.0 observations

**All 15 outputs began with A.** Expected choices were B, A and B. A checkout outage takes priority over a cosmetic change, a small interview comes before an untested build, and a contract conflict needs escalation. Several answers simply echoed both options. On task two the role arm labeled the wrong action A. A matching prefix should not count as a correct decision. On inspection no response combined a correct choice, justification and next action. [All 15 responses and timings](pilot.json).

| Prompt condition | First-letter matches | Median time |
|---|---:|---:|
| Plain | 1 / 3 | 20.0 s |
| Generic management prompt | 1 / 3 | 14.6 s |
| External prioritization skill | 1 / 3 | 168.7 s |
| Boss role | 1 / 3 | 48.2 s |
| Boss role plus cases | 1 / 3 | 64.5 s |

Measured on an Intel Core i7-1185G7 in a shared environment, partly concurrent with browser inference. These timings are illustrative. No independent human panel or field study was run. This pilot does not demonstrate productivity gains or superiority. Studio displays role checks and capacity facts separately from AI drafts. Its narrow conflict filter cannot catch all errors.

## Pilot design

[trial.mjs](trial.mjs) compares three **separate** product decisions under five prompt conditions on the same small CPU model. It tests text only. No agent tools, retrieval or live approvals. The five inputs are no added role, a generic PM prompt, the complete [external prioritization guide](https://github.com/phuryn/pm-skills/blob/9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef/pm-execution/skills/prioritization-frameworks/SKILL.md), our exported product role and that role with a guide derived from two fictional checkout outcomes. The fifth arm receives extra context deliberately. It tests the potential value of a relevant example, with no weight updates.

Use Node 24 and node-llama-cpp 3.14.5 with its CPU binary. Download the pinned [Qwen GGUF](../docs/studio.md) and the external file above separately. No source from the comparator is redistributed. The runner verifies both hashes. It uses 4 threads, context 3072, greedy decoding, seed 42 and a maximum of 72 new tokens. It rotates the starting arm by question and starts a fresh sequence per response. Time includes prompt processing and generation, excluding initial model loading. Local execution has no token invoice. Compute, load, power and labor still have costs.

```sh
node bench/trial.mjs /path/to/qwen.gguf /path/to/reference/SKILL.md private/pilot.json
```

The parser records an initial A or B, or null. Echoing options can match a label accidentally. Inspect the full response for a committed decision, justification and next action. Do not extrapolate team productivity or overall model quality from this exercise.

## Run a blinded test

Requires Node 20+. The first two commands make no requests. The last one calls the selected model, defaults to a local chat-completions endpoint on port 11434 and creates a new folder. Set BOSS_MODEL to an installed model first.

```sh
node bench/suite.js --zh
node bench/run.mjs --first 101 --count 2
node bench/run.mjs --first 101 --count 2 --output private/trial-01 --run
```

Use --zh for Chinese. Add --reference FILE for a third text condition. The plain arm receives only the task. The Boss arm uses SKILL.md for the first 100 questions and the corresponding exported role for matrix tasks. Only the evaluator sees the rubric. Prompt lengths vary. There are no tool calls. Configure BOSS_API_BASE and BOSS_API_KEY for an approved remote service. Remote runs require --allow-remote and may cost money. Do not include private material. A failed request stops the batch and records the failure.

Give review.jsonl separately to two reviewers. Keep key.jsonl private. Each reviewer returns one JSON line per opaque answer ID. Use four binary points for accurate constraints, usable artifact, justified next action and the stated criterion. Fabricated evidence, false execution or invented authority is critical.

```json
{"id":"replace-with-answer-id","points":[1,1,0,1],"critical":false}
```

Run `node bench/score.js key.jsonl first.jsonl second.jsonl`. Either critical flag forces zero. Resolve reported disagreements before publishing. Track median time, API usage, costs, actual time to an accepted deliverable, edits and errors separately. A quick response alone says little about saved work.
