const assert = require("node:assert/strict");
const fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path");
const { spawnSync } = require("node:child_process");
const M = require("../scripts/manager");
const folder = fs.mkdtempSync(path.join(os.tmpdir(), "boss-proof-"));
const journal = path.join(folder, "state.json");
function invoke(op, input = {}, reject = false) {
  const before = fs.existsSync(journal) && fs.readFileSync(journal, "utf8");
  const out = spawnSync(
    process.execPath,
    [path.resolve(__dirname, "../scripts/boss.js"), op],
    {
      env: { ...process.env, BOSS_HOME: folder },
      encoding: "utf8",
      input: JSON.stringify(input),
    },
  );
  if (reject) {
    assert.equal(out.status, 2);
    assert.equal(
      fs.existsSync(journal) && fs.readFileSync(journal, "utf8"),
      before,
    );
    return;
  }
  assert.equal(out.status, 0, out.stderr);
  return op === "handover" ? out.stdout : JSON.parse(out.stdout);
}
const team = require("../examples/team.json"),
  split = require("../examples/refine.json"),
  tests = require("../examples/retest.json");
const [ordinary, regulated] = split.groups.map((g) => g.trigger);
const decide = (trigger = split.trigger, exception = false) =>
  invoke("decide", { trigger, exception });
try {
  invoke("handover", {}, true);
  invoke("learn", team);
  invoke("publish", require("../examples/publish.json"));
  assert.equal(decide().status, "suggest");
  invoke("learn", { events: [{ ...team.events[0], id: " Ｈ１ " }] }, true);
  invoke("learn", require("../examples/conflict.json"));
  assert.equal(decide().status, "review");
  for (const invalid of [
    { base: 0 },
    { confirm: false },
    { reason: "" },
    { groups: split.groups.slice(1) },
    { groups: [...split.groups, { trigger: "copy", ids: ["e1"] }] },
    { groups: [split.groups[0], { trigger: "RELEASE DELAY", ids: ["E4"] }] },
    { groups: [{ trigger: ordinary, ids: ["E1"] }, split.groups[1]] },
  ])
    invoke("refine", { ...split, ...invalid }, true);
  assert.equal(invoke("refine", split).needsPublish, true);
  assert.equal(invoke("learn", team).added, 0);
  assert.deepEqual(decide().groups, [ordinary, regulated]);
  assert.equal(decide(ordinary).status, "review");
  assert.equal(
    invoke("review").nextSteps.find((r) => r.trigger === ordinary).next,
    "replay-before-publish",
  );
  for (let i = 0; i < 4; i++)
    invoke(
      "publish",
      { ...tests, tests: tests.tests.filter((_, j) => j !== i) },
      true,
    );
  assert.equal(invoke("publish", tests).check.passed, 4);
  const handover = invoke("handover");
  assert.ok(handover.includes(team.events[0].action));
  assert.ok(!handover.includes(team.events[2].action));
  assert.ok(!handover.includes(split.reason));
  assert.deepEqual(decide(ordinary).evidence, ["E1", "E2"]);
  assert.equal(decide(ordinary, true).status, "review");
  assert.equal(decide(regulated).status, "review");
  assert.equal(decide().status, "review");
  assert.equal(JSON.parse(fs.readFileSync(journal, "utf8")).events.length, 4);
  invoke("rollback", { version: 1, confirm: true });
  assert.equal(decide().status, "review");
  assert.equal(decide(ordinary).status, "review");
  invoke("rollback", { version: 2, confirm: true });
  invoke("learn", {
    events: [
      { ...team.events[0], trigger: ordinary, id: "E5", outcome: "unknown" },
    ],
  });
  assert.deepEqual(decide(ordinary).evidence, ["E1", "E2"]);
  invoke("learn", {
    events: [
      { ...team.events[0], trigger: ordinary, id: "E6", outcome: "failure" },
    ],
  });
  assert.equal(decide(ordinary).status, "review");
  assert.ok(!invoke("handover").includes(team.events[0].action));
} finally {
  if (fs.existsSync(journal)) fs.unlinkSync(journal);
  fs.rmdirSync(folder);
}
const project = {
  ...require("../examples/project.json"),
  capacity: 8,
  ownerCapacity: { Dev: 2, "Data agent": 1, QA: 2 },
};
const p = M.plan(project);
assert.equal(p.gap, 0);
assert.equal(p.needsDecision, true);
assert.deepEqual(
  p.allocation.map((t) => t.status),
  ["fit", "defer", "blocked"],
);
assert.equal(p.allocation[1].ownerShortfall, 1);
assert.throws(() => M.plan({ ...project, ownerCapacity: { Dev: 8 } }));
for (let i = 0; i < 6; i++) {
  const result = M.plan({
    ...project,
    ownerCapacity: { Dev: i },
    tasks: project.tasks.map((t) => ({ ...t, owner: "dev" })),
  });
  assert.ok(
    result.allocation
      .filter((t) => t.status === "fit")
      .reduce((s, t) => s + t.cost, 0) <= i,
  );
}
console.log(
  "PASS · independent processes, evidence partition, held-out IDs, rollback and owner capacity",
);
