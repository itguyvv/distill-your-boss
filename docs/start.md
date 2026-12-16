# Start in a minute

**Browser** · [Use fictional cases](https://itguyvv.github.io/distill-your-boss/#en). Edit a decision, drag capacity or add related spend. The lab resets on refresh. Downloads may contain your inputs.

**Agent** · [Get the ZIP](https://github.com/itguyvv/distill-your-boss/releases/latest/download/distill-your-boss.zip). Extract the entire `distill-your-boss` folder into your skills directory, such as `~/.codex/skills/` or `~/.claude/skills/`. Start a fresh session. Try one of these prompts.

> Use distill-your-boss to interview me about the decisions people wait for when I'm away. Build a handover guide. Ask for a counterexample.
>
> Plan next week for one developer and one data agent. Preserve existing commitments. List who needs to approve each change.

**Terminal** · Node.js 18+ with no package installation. Commands below use a POSIX shell or Git Bash.

```bash
git clone https://github.com/itguyvv/distill-your-boss.git
cd distill-your-boss
node scripts/boss.js profile < examples/team.json
node scripts/boss.js plan < examples/project.json
node scripts/boss.js screen < examples/approval.json
node scripts/boss.js replay < examples/team.json
```

## See it learn, then disagree

In an empty demo workspace, the following commands update a **local** journal. Use a fresh `BOSS_HOME` for each run. The sample confirmation file approves a fictional advisory snapshot only.

```bash
node scripts/boss.js learn < examples/team.json
node scripts/boss.js diff
node scripts/boss.js publish < examples/publish.json
node scripts/boss.js decide < examples/request.json
node scripts/boss.js learn < examples/conflict.json
node scripts/boss.js decide < examples/request.json
```

The first decision suggests deferring an internal recap. One negative outcome later, it routes the same request to review. Replaying an older version cannot erase the new evidence. [Read the command contract](../references/local.md).

## Where the boundaries are

- **No implied authority.** Eligibility uses supplied fields. The tool does not verify identity, reserve budgets, pay invoices or send messages. Keep people in charge of commitments, employment matters and payments.
- **No hidden model.** Local code groups structured events by normalized labels. Your host model can extract cases from redacted notes. Verify the extraction and the independence of each case.
- **Private by default.** The lab has no analytics or input uploads. A hosting provider can log page requests. Agent hosts follow their own policies. Keep the unencrypted single-operator journal outside any web root.
- **No invented accuracy.** [See reproducible checks](benchmarks.md), including limitations and counterexamples.
