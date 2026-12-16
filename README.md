<div align="center">

[**English**](README.md) · [**Chinese (ZH)**](README.zh-CN.md)

[![Boss.skill — Distill Your Boss. Decision guides, capacity plans, approval checks and a local team board.](assets/cover-en.png)](https://itguyvv.github.io/distill-your-boss/#en)

**[Try the interactive lab ↗](https://itguyvv.github.io/distill-your-boss/#en)　·　[Download the skill ↓](https://github.com/itguyvv/distill-your-boss/releases/latest/download/distill-your-boss.zip)　·　[Watch 18 seconds ▶](https://github.com/itguyvv/distill-your-boss/releases/latest/download/boss-en.mp4)**

[![CI](https://github.com/itguyvv/distill-your-boss/actions/workflows/test.yml/badge.svg)](https://github.com/itguyvv/distill-your-boss/actions/workflows/test.yml) [![Release](https://img.shields.io/github/v/release/itguyvv/distill-your-boss?color=c53818)](https://github.com/itguyvv/distill-your-boss/releases/latest) [![License](https://img.shields.io/badge/license-MIT-176c52)](LICENSE)

</div>

# Boss.skill

**What would stop moving if you took Friday off?** Give Boss.skill two decisions that worked and one that went wrong. Get a handover guide that tells the team what to try, when to stop and who still needs to decide.

Built for managers, founders, teammates and the AI agents they supervise. The browser lab works locally with no signup or API key. The optional agent skill handles interviews and free-form reasoning.

## [Build your own manager →](https://itguyvv.github.io/distill-your-boss/#en-roles)

Choose from **18 editable templates across 6 areas** or start from scratch. Set the role, goal, leadership style, trigger, response, exception and decision owner. Export a private SKILL.md. Validate the draft against your own cases before relying on it.

| Area | Starting roles |
|---|---|
| Leadership & delivery | General manager, Project manager, AI team lead |
| Product & engineering | CTO, Engineering manager, Product lead |
| Commercial & service | Sales director, Customer success lead, Support manager |
| Content & growth | Content director, Video producer, Growth lead |
| Operations & supply | Store manager, Production supervisor, Procurement lead |
| People & finance | People operations lead, Finance manager, Office manager |

## One team. Six ways to help.

| You need to… | What Boss.skill does | Take away |
|---|---|---|
| Hand over your role | Groups outcomes, points to sources and flags exceptions | A reusable **SKILL.md** |
| Fit a rush order into the week | Checks capacity and dependencies in priority order | Work cards, held tasks and a trade-off |
| Review a purchase | Combines related spend and checks evidence against supplied limits | A reasoned **simulation**, never a payment |
| Push back without a fight | Explains the shortfall and proposes a choice | A reply you can edit and send |
| Keep work moving | Tracks a local human/agent task board and checks completion evidence | A periodic review and JSON events |
| Change your mind | Replays held-out cases, versions rules and pauses disputed advice | History, diff and rollback |

[![Live playground walkthrough. A counterexample pauses a rule, two days go missing and a purchase gets escalated.](assets/demo-en.gif)](https://itguyvv.github.io/distill-your-boss/#en)

**Try breaking it.** [Open the lab](https://itguyvv.github.io/distill-your-boss/#en) and click **Add a failed case**. The suggestion disappears. A manager who changes their mind when the facts change. Imagine that.

## The Thursday test

> “Keep Thursday’s refund fix. Squeeze in CSV export too.”

Each needs two person-days. Only two are available. The original phrase checker missed this conflict. The planner makes the trade-off visible.

```diff
+ A   Refund fix     2 days   proposed
- B   CSV export     2 days   needs a decision
```

**Draft reply** — “We have two person-days for four days of work. Can we keep refunds on Thursday and move export, or add two person-days of parallel help?”

## Start in a minute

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

The first decision suggests deferring an internal recap. One negative outcome later, it routes the same request to review. Replaying an older version cannot erase the new evidence. [Read the command contract](references/local.md).

## Where the boundaries are

- **No implied authority.** Eligibility uses supplied fields. The tool does not verify identity, reserve budgets, pay invoices or send messages. Keep people in charge of commitments, employment matters and payments.
- **No hidden model.** Local code groups structured events by normalized labels. Your host model can extract cases from redacted notes. Verify the extraction and the independence of each case.
- **Private by default.** The lab has no analytics or input uploads. A hosting provider can log page requests. Agent hosts follow their own policies. Keep the unencrypted single-operator journal outside any web root.
- **No invented accuracy.** [See reproducible checks](docs/benchmarks.md), including limitations and counterexamples.

## Explore

[Management manual](references/management.md) · [Architecture](docs/design.md) · [CLI and agent bridge](references/local.md) · [Sample cases](examples/) · [Contribute](CONTRIBUTING.md) · [MIT](LICENSE)

**Still here for the joke?** [Roast a fictional memo](https://itguyvv.github.io/distill-your-boss/office.html#en). The original 30 checks and anonymous receipt live on. If the handover saved you a meeting, star the repo or [submit a case that breaks a rule](https://github.com/itguyvv/distill-your-boss/issues/new/choose).
