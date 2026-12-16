# Management handover · 管理交接

A manager’s habit can inform a suggestion. A company policy defines the limits. Only an authorized system can execute a decision.

```mermaid
flowchart LR
  A[Interview or structured cases] --> B[Outcome history]
  B --> C[Candidate rule]
  C --> D[Held-out replay]
  D --> E[Operator confirmation]
  E --> F[Advisory version]
  F --> G[New request]
  G --> H[Decision brief]
  H --> I[Observed outcome]
  I --> B
  I -->|Counterexample| J[Pause and review]
  K[Explicit policy] --> L[Purchase simulation]
  L --> H
```

### Layers

- [SKILL.md](../SKILL.md) is the human-facing router. The model extracts events, explains uncertainty, rehearses conversations and checks context. [Playbooks](../references/management.md) cover goals, delegation, risks, meetings and feedback.
- [manager.js](../scripts/manager.js) is pure JavaScript shared with the web lab. Matching uses NFKC, lowercase and whitespace normalization. Identical IDs deduplicate. Conflicting IDs fail. Two separate successes permit a candidate only with one action and no failures. Unknown outcomes never add support. Explicit exceptions force review for local recommendations.
- [runtime.js](../scripts/runtime.js) stores a private single-writer journal. learn recomputes candidates. publish requires confirmation, current base and a positive and exception test per usable trigger. Tests cannot reuse training IDs. decide requires an explicit exception check and agreement between the approved snapshot and current evidence. rollback selects an earlier snapshot. History stays intact. This is local version control, not identity verification.
- [worker.js](../scripts/worker.js) accepts JSON lines and excludes mutation commands. Run only with trusted consumers. A review exposes private tasks. [digest.js](../scripts/digest.js) prints periodic snapshots until stopped. No network delivery.
- [office.html](../office.html) is the original phrase checker. Its 30 checks and ten playbooks remain isolated from decision authority.

### Planning assumptions

Order = priority. Whole tasks are considered once. An oversized task can be held while smaller independent work fits. Dependencies must precede successors. A task fitting the total pool does not guarantee calendar feasibility. Check availability by person, sequential work and review lead times. On a local board a queued successor cannot close before its prerequisites. Evidence is supplied by the operator, not externally verified.

### 中文说明

- 访谈材料与每条判断分开保存。引导式资料提取由 AI 宿主完成，本地按统一条件聚合。同编号去重，不同编号不能保证事件独立。两次成功才形成候选，失败、多个不同做法或例外会阻止自动建议。
- 学习和生效分开。每个可用条件都要通过正例和例外回放，再由操作者确认版本。新反例立即阻止旧建议。回滚只切换规则版本，不删除反例。
- 排期按输入优先级尝试放入完整任务，允许跳过过大的任务。先列依赖再列后续任务。总量可行不能代替按人排班。完成时检查前置任务、人工验收确认和证据字段。
- 审批演练基于单次快照，不维护真实余额，不验证企业身份。定期复核输出到本地，不会自动发到工作群。多租户、连接企业系统和真实执行需要额外的身份、权限、审计与事务保障。
