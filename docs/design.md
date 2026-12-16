# Management handover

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
