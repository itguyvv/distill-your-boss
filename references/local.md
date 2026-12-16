# Local contract

From the skill folder, run `node scripts/boss.js MODE`. Use Node 18+ and UTF-8 stdin. Add --zh for Chinese. Pass input via a file or a subprocess stdin API. Never interpolate messages into executable commands. The examples below are fictional.

| Mode | Input and result |
|---|---|
| profile, export, replay | examples/team.json → grouped observations, private Markdown skill or held-out results |
| parse | Short text such as “Two tasks each take 2 days, only 2 days available” → narrow estimate draft, otherwise needs structured input |
| plan | examples/project.json → ordered first-fit whole tasks, not an optimal schedule |
| screen | examples/approval.json → simulation only. Cumulative related spend is checked against the case limit. available and remaining already exclude prior spend |
| learn | events array inside an object → append observations and derive candidate rules |
| publish | examples/publish.json → confirm base version with held-out positive and exception checks |
| decide | examples/request.json → advisory matching on active and latest evidence, explicit exception=false required |
| diff, history, review, board | No input. Pending rule differences, operator journal, work exceptions and local board |
| rollback | {"version":1,"confirm":true} → switch to an existing snapshot without removing evidence |
| dispatch | examples/project.json → save local work cards, unique batch ID required |
| complete | examples/done.json → require operator acceptance and evidence after prerequisites |
| lint, fix, report, test, distill | Original message helper. Plain text. Separate two test groups with a line of three hyphens |

Use the release ZIP or repository for example files. Include role and goal for export. Each observation has id, trigger, action, outcome (success, failure, unknown), optional exception. Test cases have unique id, trigger, boolean exception and expect (an action or null for review). A single line per field, up to 360 characters. The matcher normalizes case and whitespace, not meaning. Never use a test case for training.

Run from a trusted directory. BOSS_HOME can point at an access-controlled local folder outside any public web root. Default is private/team under the working directory. Operator commands are single-user, local-only. The unencrypted journal contains sensitive inputs. No network action, automatic budget reservation, authentication or tamper-proof audit trail. Store no secrets. A stale writing.lock after a crash requires manual recovery after checking no writer is active. Back up state.json first. Keep operator commands away from untrusted agents. review can be invoked by an operator's scheduler with a fixed BOSS_HOME. It never sends reminders.



## Continuous use and integrations

Run `node scripts/worker.js < examples/events.jsonl` for a local bridge demonstration. A host may keep stdin open and send one JSON object per line with id, op, input and optional lang. Output uses the same id, ok and result or error. Allowed operations are plan, screen, profile, replay, decide and review. This endpoint excludes writes. Use a trusted local caller only.

Run `node scripts/digest.js 3600` to print a review now and hourly until stopped. For a one-shot review use `node scripts/digest.js 3600 --once`. Give the process an explicit BOSS_HOME and a private output sink. It never installs a system service.

Before publish, supply a matching successful example and a separate exception case with expect=null for every eligible trigger. Use exactly the same trigger spelling as the source case. For a fresh demonstration run in Git Bash, choose a private directory with `export BOSS_HOME="$(mktemp -d)"`. Reusing sample IDs in a production journal may pollute its history.

## Role builder

Run node scripts/boss.js roles to list the 18 templates. Pipe examples/manager.json to the create command to customize a preset. Omit id or set it to custom and supply all seven fields to start from scratch. Use --zh for Chinese defaults. Outputs are editable advisory drafts. User-provided fields retain their language. For multiple installations give each guide its own unique folder and matching frontmatter name.

See [learning and handover](learning.md). For plan or dispatch, optional ownerCapacity maps each owner to whole person-days. Include every owner.
