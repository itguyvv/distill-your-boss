# From a bad call to a narrower rule

[Chinese](learning.zh-CN.md) · [Local command reference](local.md)

Run this fictional exercise from the skill folder in Git Bash or a POSIX shell. It uses a fresh temporary journal. The example files contain explicit confirmations for the exercise only. For real work set BOSS_HOME to a stable private folder per team, use a single writer and back up state.json before refining. The journal is unencrypted.

```bash
export BOSS_HOME="$(mktemp -d)"
node scripts/boss.js learn < examples/team.json
node scripts/boss.js publish < examples/publish.json
node scripts/boss.js decide < examples/request.json
node scripts/boss.js learn < examples/conflict.json
node scripts/boss.js decide < examples/request.json
node scripts/boss.js refine < examples/refine.json
node scripts/boss.js diff
node scripts/boss.js publish < examples/retest.json
node scripts/boss.js decide < examples/request.json
echo '{"trigger":"rush / flexible internal report","exception":false}' | node scripts/boss.js decide
echo '{"trigger":"rush / mandatory filing","exception":false}' | node scripts/boss.js decide
node scripts/boss.js review
node scripts/boss.js handover
```

The first decision suggests deferring the report. A failed filing pauses it. In this exercise the operator checks the source records and confirms E1 and E2 were flexible, E4 was mandatory. The example data alone cannot establish that distinction. After publication the broad request returns two options to clarify. The internal case can receive advice and the filing still escalates.

## Operating routine

1. Start with review and diff in the same journal. Capture the intended result, what was actually tried, what happened, an anonymous source ID and any hard constraint. Confirm the prior trigger by exact normalized spelling. The engine cannot infer that two phrases mean the same thing. Use learn only for observations the operator asks to keep. Unknown outcomes do not support advice. If a case is too ambiguous to route, escalate and avoid applying potentially affected advice until checked.
2. For conflicting evidence, propose a split based on observable facts available **before** the decision. Never split by success versus failure. With operator confirmation, refine takes the active base, original trigger, reason and at least two new groups. Each source ID must occur once. New cases use the specific triggers. The old trigger remains retired even on rollback. This changes evidence grouping immediately. There is no undo for a split in the CLI.
3. Run publish only after explicit confirmation and independent tests. Every usable trigger needs both a positive and an exception case. Every blocked subgroup and retired trigger must also return null with exception false. Published test IDs cannot become training cases. Reworded duplicates with different IDs still need human checks. Review the version in history.
4. Use decide with exception false only after checking actual constraints. A subsequent failure against the same narrow trigger pauses advice immediately. Rollback switches the active rules, never erases evidence or restores a retired shortcut.
5. Use handover for a static guide filtered by both active and current evidence. Check the text for sensitive facts. Regenerate after a correction and replace old copies. The browser demo and downloaded file have no live connection to the journal.

This is operator-guided rule learning. It does not retrain a model, collect chat logs or grant new authority.
