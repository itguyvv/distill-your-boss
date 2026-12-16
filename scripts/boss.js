#!/usr/bin/env node
const { inspect, compile, benchmark } = require("./engine.js");
const args = process.argv.slice(2);
const { commands, execute } = require("./cli");
const modes = ["distill", "lint", "fix", "test", "report", ...commands];
if (
  !modes.includes(args[0]) ||
  args.slice(1).some((x) => !["--zh", "--json"].includes(x))
) {
  console.error(
    "node scripts/boss.js <" + modes.join("|") + "> [--zh] [--json] < input",
  );
  process.exit(args.includes("--help") ? 0 : 2);
}
const input = [
  "growth",
  "handover",
  "history",
  "diff",
  "board",
  "review",
  "roles",
].includes(args[0])
  ? ""
  : require("fs").readFileSync(0, "utf8");
const lang =
  args.includes("--zh") || /[\u3400-\u9fff]/.test(input) ? "zh" : "en";
try {
  if (commands.includes(args[0])) {
    const out = execute(args[0], input, lang);
    console.log(
      typeof out === "string" && !args.includes("--json")
        ? out
        : JSON.stringify(out, null, 2),
    );
  } else {
    const { profile, hits, fix, card } = inspect(input, lang);
    const result = {
      distill: () =>
        args.includes("--json") ? profile : compile(profile, lang),
      lint: () => hits,
      fix: () => fix,
      test: () => benchmark(input, lang),
      report: () => card,
    }[args[0]]();
    console.log(
      typeof result === "string" && !args.includes("--json")
        ? result
        : JSON.stringify(result, null, 2),
    );
  }
} catch (e) {
  console.error(e.message);
  process.exitCode = 2;
}
