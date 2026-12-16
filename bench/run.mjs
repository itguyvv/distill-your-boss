// Blind text-only comparison. A dry run prints workload without making calls.
import suite from "./suite.js";
import Roles from "../scripts/roles.js";
import fs from "node:fs";
import { randomInt, randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";
const args = process.argv.slice(2);
const lang = args.includes("--zh") ? "zh" : "en";
const value = (flag, fallback) =>
  args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback;
const first = Number(value("--first", 1));
const count = Number(value("--count", 1));
const tasks = suite(lang);
if (
  !Number.isInteger(first) ||
  first < 1 ||
  !Number.isInteger(count) ||
  count < 1 ||
  first + count - 1 > tasks.length
)
  throw Error("Use a valid one-based range.");
const external = value("--reference", "");
const include = external ? ["plain", "boss", "reference"] : ["plain", "boss"];
const model = process.env.BOSS_MODEL;
const output = value("--output", "");
const load = (f) => fs.readFileSync(f, "utf8");
const root = path.dirname(fileURLToPath(import.meta.url));
const skill = load(path.join(root, "../SKILL.md"));
const ref = external ? load(external) : "";
if (!args.includes("--run")) {
  console.log(
    JSON.stringify({
      first,
      count,
      lang,
      arms: include,
      requests: count * include.length,
      maxOutputTokens: count * include.length * 500,
      network: false,
    }),
  );
  process.exit(0);
}
if (!output || !model)
  throw Error("Set BOSS_MODEL and pass --output NEW_FOLDER");
const base = process.env.BOSS_API_BASE || "http://127.0.0.1:11434/v1";
const provider = new URL(base);
const loopback =
  provider.hostname === "127.0.0.1" || provider.hostname === "localhost";
if (
  provider.username ||
  provider.password ||
  provider.search ||
  provider.hash ||
  (!loopback && provider.protocol !== "https:")
)
  throw Error("Choose a local server or HTTPS API base");
if (!loopback && !args.includes("--allow-remote"))
  throw Error(
    "Remote inference may send source material and incur fees. Add --allow-remote only after review.",
  );
fs.mkdirSync(output, { mode: 0o700 });
const write = (f, obj) =>
  fs.appendFileSync(path.join(output, f), JSON.stringify(obj) + "\n", {
    mode: 0o600,
  });
for (const task of tasks.slice(first - 1, first - 1 + count)) {
  const role = Roles.list(lang).find((r) => task.id.startsWith(r.id + "-"));
  const arms = [...include];
  for (let i = arms.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [arms[i], arms[j]] = [arms[j], arms[i]];
  }
  for (const arm of arms) {
    const id = randomUUID();
    const system =
      arm === "plain"
        ? ""
        : arm === "reference"
          ? ref
          : role
            ? Roles.create({ id: role.id }, lang)
            : skill;
    const start = performance.now();
    let response = "",
      error = "",
      tokens;
    try {
      const request = await fetch(
        base.replace(/\/$/, "") + "/chat/completions",
        {
          redirect: "error",
          signal: AbortSignal.timeout(180000),
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(!loopback && process.env.BOSS_API_KEY
              ? { Authorization: "Bearer " + process.env.BOSS_API_KEY }
              : {}),
          },
          body: JSON.stringify({
            model,
            temperature: 0,
            max_tokens: 500,
            stream: false,
            messages: [
              ...(system ? [{ role: "system", content: system }] : []),
              { role: "user", content: task.prompt },
            ],
          }),
        },
      );
      if (!request.ok) throw Error("HTTP " + request.status);
      const data = await request.json();
      response = data.choices?.[0]?.message?.content;
      if (typeof response !== "string" || !response.trim())
        throw Error("Empty response");
      tokens = data.usage?.total_tokens;
    } catch (e) {
      error = e.message;
      response = "";
    }
    write("review.jsonl", {
      id,
      task: task.id,
      prompt: task.prompt,
      rubric: task.rubric,
      response,
      error,
    });
    write("key.jsonl", {
      id,
      arm,
      model,
      task: task.id,
      elapsedMs: Math.round(performance.now() - start),
      tokens,
      error,
    });
    if (error) {
      console.error("Stopped after an incomplete response", error);
      process.exit(2);
    }
  }
}
