# BossBench · Evaluation guide / 评测指南

## Reproduce the engineering checks

```sh
node tests/test.js
node tests/management.js
node tests/integration.js
```

| Check | Scope | Expected behavior |
|---|---|---|
| Legacy | 60 phrase examples and 10 controls | Match fixed IDs and avoid selected false positives |
| Capacity | 432 combinations of two estimates and a pool | Whole-task arithmetic never overspends |
| Screening | 108 parameter combinations, missing fields and exceptions | No execution. Hold unsafe or incomplete examples |
| Replay | Four fictional cases outside training IDs | Suggest once, withhold three times |
| Lifecycle | Duplicate events, version gates, rollback, conflict and completion | Fresh evidence can suppress a previously active rule |
| Bridge | JSON lines, malformed inputs and attempted mutation | Bad requests are isolated and writes refused |

### What changed since v0.1

- “两项各需两天，团队只剩两个人日。” The original phrase layer finds zero issues. The new narrow parse helper calculates a two-day shortfall. Planning still needs explicit tasks and owners.
- Two rush orders succeeded. The local journal can activate a candidate after review. Recording a failure suspends the recommendation. The original generator had no durable decision journal.
- A 3,000 request plus 2,500 related spend exceeds a 5,000 cap. Screening returns LIMIT. No approvals or money move.

## Blind evaluation · 100 authored prompts

[Prompt bank](cases.md) contains ten families of ten single-turn challenges, with an English and Chinese version of each. The language versions are paired. They are not separate trials. These are evaluation materials, not model results.

Run the same model, context, time limit and tool permissions with and without the skill. Keep answer criteria hidden. Shuffle and blind the answers. Have two reviewers score each independently, then reconcile disagreements. For each answer give one point each for accurate constraints, the requested artifact, a justified next action and the family's check. Mark an invented authorization, invented evidence or false execution as an automatic zero. Report sample size, abstentions, errors, cost and latency alongside averages. Never report coverage as a success rate.

100 道题是待测材料。每组十题，中英文为同题翻译。使用相同模型与权限，保持输入与预算一致，随机打乱匿名结果。两位评审分别按约束准确、交付物、下一步和组内要求各计一分。虚构授权、证据或执行直接计零。报告错误、弃答、成本与耗时，不能将工程测试数量当作真实管理成绩。尚未完成跨项目盲评。
