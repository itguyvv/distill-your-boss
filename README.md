# Boss.skill · Distill Your Boss

[简体中文](README.zh-CN.md) · [**Try it in your browser →**](https://itguyvv.github.io/distill-your-boss/#en) · [Download the skill](https://github.com/itguyvv/distill-your-boss/releases/latest/download/distill-your-boss.zip) · [18s trailer](https://github.com/itguyvv/distill-your-boss/releases/latest/download/boss-en.mp4)

> **Company memo**　Everyone must turn their job into an AI skill.<br>
> **Me**　Sure. Boss, you first.

Paste a work request. Get a joke for yourself, a question for your manager and a reusable skill for the next time someone says “just a quick fix”.

[![Five fictional office messages checked by Boss.skill](assets/demo-en.gif)](https://itguyvv.github.io/distill-your-boss/#en)

### Friday, 5:58 PM

> This is easy. I need it by EOD. Nothing else can slip.

```diff
- B001   Invisible estimate
- B002   Deadline first
- B005   No trade-off
+ What can move if the two deadlines collide?
```

**The Deadline Magician** · The estimate is still loading. The deadline has shipped.

[Try a different boss](https://itguyvv.github.io/distill-your-boss/#en) with ten fictional examples. The PNG receipt contains only preset text, codes and the project address. Share the receipt. Leave the work chat out of it.

### Run locally

No API key, npm install or account. Use Node.js 18+ and UTF-8 input.

```sh
git clone https://github.com/itguyvv/distill-your-boss.git
cd distill-your-boss
node scripts/boss.js lint < examples/en.txt
node scripts/boss.js fix < examples/en.txt
node scripts/boss.js test < examples/replay.txt
node tests/test.js
```

### Give your agent the skill

[Download the ZIP](https://github.com/itguyvv/distill-your-boss/releases/latest/download/distill-your-boss.zip). Extract the **distill-your-boss** folder into your agent’s skills directory, for example `~/.codex/skills/` or `~/.claude/skills/`. Start a fresh session. Ask “Use distill-your-boss to check this request and draft a reply.” The slash names below are conversational shortcuts in the skill. Hosts may expose different commands.

| Ask the agent | CLI mode | What you get locally |
|---|---|---|
| /distill-boss | distill | A reusable brief-review SKILL.md with relevant questions and methods |
| /boss-lint | lint | Matched phrases and source line numbers |
| /boss-fix | fix | Up to three questions you can paste into chat |
| /boss-test | test | Repeated and new flags on a second sample |
| /boss-report | report | A fictional title, joke and rule codes |

One message per line. Separate replay samples with a line containing only `---`. Use `--json` for data or `--zh` for Chinese. Save generated skills in **another** folder to keep this project's SKILL.md intact.

### How it works

30 bilingual phrase checks feed ten management playbooks. The web app and CLI run the same local JavaScript. No analytics, uploads or model calls in the analyzer. Hosting providers may log page requests. An AI host follows its own data policy. Redact first.

A hit is a reason to ask a question. The matcher can miss paraphrases, irony or context. No match proves nothing about quality. We don't score people or predict job losses. [Architecture and tests](docs/design.md) · [Contribute a fictional case](CONTRIBUTING.md) · [MIT](LICENSE)
