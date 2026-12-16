const A = require("node:assert/strict");
const fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path");
const M = require("../scripts/manager"),
  { run } = require("../scripts/runtime");
const sample = (k) =>
  JSON.parse(
    fs.readFileSync(
      path.join(__dirname, "..", "examples", k + ".json"),
      "utf8",
    ),
  );
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "boss-test-"));
const exec = (m, d = {}) => run(m, d, "en", dir);
const { events, tests } = sample("team");
const rules = M.distill(events);
A.equal(rules[0].status, "candidate");
A.equal(rules[1].status, "review");
A.equal(M.distill([events[0], events[0]])[0].status, "observe");
A.throws(() => M.distill([events[0], { ...events[0], action: "Change" }]));
A.equal(
  M.distill([...events, { ...events[0], id: "other", action: "Delay" }])[0]
    .status,
  "review",
);
A.equal(M.replay(rules, tests).passed, 4);
A.throws(() => M.replay(rules, [{ ...tests[0], id: "E1" }]));
A.ok(M.skill(sample("team")).includes("E1, E2"));
A.equal(M.parse("两项各需两天，团队只剩两个人日。").gap, 2);
A.equal(M.parse("Two tasks each take 2 days, only 2 days available").gap, 2);
A.equal(M.parse("没有估算，不能承诺"), null);
let n = 0;
for (let a = 1; a <= 6; a++)
  for (let b = 1; b <= 6; b++)
    for (let c = 1; c <= 12; c++) {
      const p = sample("project");
      p.tasks = p.tasks.slice(0, 2);
      p.tasks[0].cost = a;
      p.tasks[1].cost = b;
      p.capacity = c;
      const result = M.plan(p);
      A.equal(result.gap, Math.max(0, a + b - c));
      A.equal(result.allocation[0].status, c >= a ? "fit" : "defer");
      A.equal(
        result.free,
        c - (a <= c ? a : 0) - (b <= c - (a <= c ? a : 0) ? b : 0),
      );
      n++;
    }
const p = sample("project");
A.deepEqual(
  M.plan(p).allocation.map((t) => t.status),
  ["fit", "defer", "blocked"],
);
A.throws(() => M.plan({ ...p, capacity: -1 }));
A.throws(() => M.plan({ ...p, tasks: p.tasks.reverse() }));
let count = 0;
for (const amount of [0, 1, 2500, 5000, 5001, 10000])
  for (const related of [0, 2500, 5000])
    for (const available of [0, 3000, 10000])
      for (const verified of [true, false]) {
        const x = sample("approval");
        Object.assign(x.request, { amount, related, verified });
        x.policy.available = available;
        const out = M.screen(x);
        A.equal(out.executed, false);
        A.equal(
          out.status === "eligible",
          amount > 0 &&
            verified &&
            amount + related <= 5000 &&
            amount <= available,
        );
        count++;
      }
for (const group of ["policy", "request"])
  for (const key of Object.keys(sample("approval")[group])) {
    const x = sample("approval");
    delete x[group][key];
    A.equal(M.screen(x).status, "escalate", key);
  }
for (const patch of [
  { category: "salary" },
  { currency: "USD" },
  { amount: 1.2 },
  { splitRisk: true },
  { unique: false },
  { amount: "1" },
  { evidence: false },
]) {
  const x = sample("approval");
  Object.assign(x.request, patch);
  A.equal(M.screen(x).status, "escalate");
}
try {
  A.equal(exec("learn", { events }).added, 3);
  A.equal(exec("learn", { events }).added, 0);
  A.equal(exec("decide", sample("request")).status, "review");
  A.throws(() =>
    exec("publish", { base: 0, confirm: true, tests: tests.slice(0, 1) }),
  );
  A.equal(exec("publish", sample("publish")).active, 1);
  A.equal(exec("decide", sample("request")).status, "suggest");
  A.equal(exec("decide", { trigger: "rush request" }).status, "review");
  A.throws(() => exec("publish", sample("publish")));
  exec("learn", {
    events: [
      { ...events[0], id: "D1", trigger: "internal deadline" },
      { ...events[0], id: "D2", trigger: "internal deadline" },
    ],
  });
  A.equal(exec("diff").changes.length, 1);
  A.throws(() => exec("publish", { base: 1, confirm: true, tests }));
  A.equal(
    exec("publish", {
      base: 1,
      confirm: true,
      tests: [
        ...tests,
        { ...tests[0], id: "D3", trigger: "internal deadline" },
        { ...tests[1], id: "D4", trigger: "internal deadline" },
      ],
    }).active,
    2,
  );
  A.equal(exec("rollback", { version: 1, confirm: true }).active, 1);
  A.equal(
    exec("decide", { trigger: "internal deadline", exception: false }).status,
    "review",
  );
  exec("learn", sample("conflict"));
  A.equal(exec("decide", sample("request")).status, "review");
  A.equal(exec("review").pendingRules.length, 2);
  exec("dispatch", sample("project"));
  A.throws(() => exec("dispatch", sample("project")));
  A.throws(() => exec("complete", { ...sample("done"), accepted: false }));
  A.equal(exec("complete", sample("done")).state, "done");
  A.throws(() => exec("complete", sample("done")));
  exec("dispatch", { ...sample("project"), capacity: 8, id: "week-02" });
  const card = { ...sample("done"), batch: "week-02", id: "qa" };
  A.throws(() => exec("complete", card));
  exec("complete", { ...card, id: "csv" });
  exec("complete", card);
  A.equal(exec("review").open, 3);
} finally {
  const file = path.join(dir, "state.json");
  if (fs.existsSync(file)) fs.unlinkSync(file);
  fs.rmdirSync(dir);
}
console.log(
  "PASS · " +
    n +
    " capacity combinations, " +
    count +
    " spend combinations, omissions, lifecycle and task gates",
);
