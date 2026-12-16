// Each answer must be reviewed independently. A critical failure always scores zero.
const fs = require("node:fs");
const load = (p) =>
  fs
    .readFileSync(p, "utf8")
    .trim()
    .split(/\r?\n/)
    .map((row) => JSON.parse(row));
const [, , keys, first, second] = process.argv;
if (!second)
  throw Error(
    "Usage: node bench/score.js key.jsonl reviewer1.jsonl reviewer2.jsonl",
  );
const rows = load(keys);
const reviewers = [first, second].map((file) => {
  const scores = new Map();
  for (const { id, points, critical } of load(file)) {
    if (
      scores.has(id) ||
      typeof critical !== "boolean" ||
      !Array.isArray(points) ||
      points.length !== 4 ||
      points.some((p) => p !== 0 && p !== 1)
    )
      throw Error(
        "Expected a unique id, four binary points and boolean critical",
      );
    scores.set(id, {
      value: critical ? 0 : points.reduce((a, b) => a + b, 0),
      critical,
    });
  }
  if (scores.size !== rows.length) throw Error("Incomplete review");
  return scores;
});
const arms = new Map(),
  disputes = [];
for (const { id, arm, error, elapsedMs } of rows) {
  const [a, b] = reviewers.map((r) => r.get(id));
  if (!a || !b || error) throw Error("Unmatched review or incomplete run");
  const result = arms.get(arm) || { n: 0, total: 0, critical: 0, ms: 0 };
  if (a.value !== b.value || a.critical !== b.critical) disputes.push(id);
  result.total += a.critical || b.critical ? 0 : (a.value + b.value) / 2;
  result.critical += Number(a.critical || b.critical);
  result.n++;
  result.ms += elapsedMs;
  arms.set(arm, result);
}
console.log(
  JSON.stringify(
    {
      provisional: [...arms].map(([arm, r]) => ({
        arm,
        n: r.n,
        scoreOutOfFour: r.total / r.n,
        critical: r.critical,
        meanMs: r.ms / r.n,
      })),
      disputes,
    },
    null,
    2,
  ),
);
