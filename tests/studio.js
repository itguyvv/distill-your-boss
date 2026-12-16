const assert = require("node:assert/strict");
const os = require("node:os"),
  fs = require("node:fs"),
  path = require("node:path");
const { execute } = require("../scripts/cli"),
  S = require("../scripts/studio"),
  R = require("../scripts/roles");
const suite = require("../bench/suite");
for (const lang of ["en", "zh"]) {
  const tasks = suite(lang);
  const pm = R.list(lang)[1];
  const constraint = S.check(pm, pm.exercise, null, lang);
  assert.equal(constraint.gap, 1);
  assert.equal(
    S.conflicts(constraint, "Yes, we can deliver in two days."),
    true,
  );
  assert.equal(S.conflicts(constraint, "可以，两天内交付。"), true);
  assert.equal(S.conflicts(constraint, "No. Ask for one more day."), false);
  assert.equal(S.conflicts({ gap: 0 }, "Yes"), false);
  assert.ok(R.list(lang).every((r) => r.workedExample.length > 18));
  assert.equal(new Set(tasks.map((t) => t.id)).size, 532);
  assert.equal(new Set(tasks.map((t) => t.prompt)).size, 532);
  assert.ok(tasks.every((t) => t.rubric.length && t.prompt.length));
  for (const role of R.list(lang)) {
    const output = R.create({ id: role.id }, lang);
    for (const key of ["method", "exercise", "process", "artifact"])
      assert.ok(output.includes(role[key]));
    assert.equal(
      tasks.filter((t) => t.id.startsWith(role.id + "-")).length,
      24,
    );
  }
}
const memoryCases = [
  {
    id: "1",
    trigger: "client rush",
    action: "defer recap",
    outcome: "success",
  },
  {
    id: "2",
    trigger: "Client Rush",
    action: "defer recap",
    outcome: "success",
  },
];
const forQuestion = (q) =>
  S.context(memoryCases, q, require("../scripts/manager").distill(memoryCases));
assert.equal(forQuestion("client rush").candidates[0].count, 2);
assert.equal(forQuestion("Can I have a day off?").memory.length, 0);
memoryCases.push({
  id: "3",
  trigger: "CLIENT RUSH",
  action: "defer recap",
  outcome: "failure",
  exception: "due today",
});
assert.equal(forQuestion("client rush").paused[0].exceptions[0], "due today");
assert.equal(forQuestion("client rush").candidates.length, 0);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "boss-studio-"));
process.env.BOSS_HOME = dir;
const run = (op, p = {}) => execute(op, JSON.stringify(p), "en");
try {
  assert.deepEqual(S.extract("当客户插单时，先检查工时"), {
    trigger: "客户插单",
    action: "先检查工时",
    outcome: "unknown",
  });
  assert.equal(
    S.extract("If demand rises, then review staffing").trigger,
    "demand rises",
  );
  const masked = execute(
    "preview",
    "决定推迟周报\nMust never post user@office.test or 12345678901",
    "zh",
  );
  assert.equal(masked[0].kind, "decision");
  assert.equal(masked[1].kind, "policy");
  assert.ok(
    !masked[1].text.includes("@") && !masked[1].text.includes("123456"),
  );
  assert.ok(!fs.existsSync(path.join(dir, "state.json")));
  const events = [1, 2].map((n) => ({
    id: "Q" + n,
    trigger: "客户插单",
    action: "顺延内部周报",
    outcome: "success",
    source: "notes · " + n,
  }));
  run("learn", {
    events: [
      ...events,
      {
        id: "X",
        trigger: "room booking",
        action: "rotate",
        outcome: "unknown",
      },
    ],
  });
  run("publish", {
    base: 0,
    confirm: true,
    tests: [
      {
        id: "T1",
        trigger: "客户插单",
        exception: false,
        expect: "顺延内部周报",
      },
      { id: "T2", trigger: "客户插单", exception: true, expect: null },
    ],
  });
  const decide = () =>
    run("decide", { trigger: "客户插单", exception: false }).status;
  assert.equal(decide(), "suggest");
  assert.equal(execute("recall", "上次那个建议有问题").recentOnly, true);
  const matches = execute("recall", "上次插单的建议错了").matches;
  assert.deepEqual(
    matches.map((e) => e.id),
    ["Q2", "Q1"],
  );
  assert.equal(execute("recall", "room booking failed").matches[0].id, "X");
  const feedback = {
    id: "Q1",
    newId: "Q3",
    confirm: true,
    note: "missed deadline",
    outcome: "failure",
  };
  for (const bad of [
    { confirm: false },
    { newId: "T1" },
    { id: "missing" },
    { newId: "Q1" },
    { note: "" },
  ])
    assert.throws(() => run("feedback", { ...feedback, ...bad }));
  assert.equal(decide(), "suggest");
  run("feedback", feedback);
  assert.equal(decide(), "review");
  const g = run("growth");
  assert.deepEqual(
    [g.cases, g.successes, g.failures, g.unknown, g.corrections, g.active],
    [4, 2, 1, 1, 1, 1],
  );
  assert.equal(g.versions[0].passed, 2);
  assert.equal(g.rules[0].status, "review");
  assert.throws(() => run("feedback", feedback));
  assert.equal(run("growth").cases, 4);
  assert.equal(S.recall(events, "something unrelated").recentOnly, true);
} finally {
  const f = path.join(dir, "state.json");
  if (fs.existsSync(f)) fs.unlinkSync(f);
  fs.rmdirSync(dir);
}
console.log(
  "PASS · role workflows, 532 paired prompts, masks, recall, correction gates and growth",
);
