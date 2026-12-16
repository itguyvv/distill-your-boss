const A = require("node:assert/strict"),
  fs = require("node:fs"),
  { spawnSync } = require("node:child_process");
function invoke(script, args, input) {
  const r = spawnSync(
    process.execPath,
    ["scripts/" + script + ".js", ...args],
    { input, encoding: "utf8" },
  );
  A.equal(r.status, 0, r.stderr);
  return r.stdout.trim();
}
const rows = invoke(
  "worker",
  [],
  fs.readFileSync("examples/events.jsonl", "utf8").trim() +
    '\n{"id":"bad","op":"publish"}\n{',
)
  .split("\n")
  .map((x) => JSON.parse(x));
A.equal(rows[0].result.gap, 2);
A.equal(rows[1].result.reasons[0].code, "LIMIT");
A.equal(rows[2].ok, false);
A.equal(rows[3].ok, false);
const team = fs.readFileSync("examples/team.json", "utf8");
A.match(invoke("boss", ["export"], team), /Source IDs/);
A.equal(JSON.parse(invoke("boss", ["replay"], team)).passed, 4);
const old = require("../scripts/engine"),
  M = require("../scripts/manager");
const message =
  "把导出功能提前到周四。退款修复的周四交付承诺不变。两项各需两天，团队只剩两个人日。";
A.equal(old.inspect(message, "zh").hits.length, 0);
A.equal(M.parse(message).gap, 2);
console.log("PASS · worker isolation, replay, export and Thursday regression");
