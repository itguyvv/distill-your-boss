// Exercise the blind pipeline on a local fixture, never on a paid endpoint.
const assert = require("node:assert/strict");
const fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path");
const http = require("node:http");
const exec = require("node:util").promisify(
  require("node:child_process").execFile,
);
const parent = fs.mkdtempSync(path.join(os.tmpdir(), "boss-bench-"));
const folder = path.join(parent, "trial");
let requests = 0;
const server = http.createServer(async (req, res) => {
  assert.equal(req.method, "POST");
  assert.equal(req.url, "/v1/chat/completions");
  assert.ok(!req.headers.authorization);
  let s = "";
  for await (const chunk of req) s += chunk;
  const body = JSON.parse(s);
  assert.equal(body.model, "fixture");
  assert.equal(body.max_tokens, 500);
  assert.ok(!JSON.stringify(body).includes("rubric"));
  requests++;
  res.end(
    JSON.stringify({ choices: [{ message: { content: "simulated answer" } }] }),
  );
});
async function main() {
  const env = {
    ...process.env,
    BOSS_API_BASE: "http://127.0.0.1:" + server.address().port + "/v1",
    BOSS_MODEL: "fixture",
    BOSS_API_KEY: "dummy",
  };
  const run = (...args) =>
    exec(process.execPath, args, { env, cwd: path.resolve(__dirname, "..") });
  const dry = await run("bench/run.mjs", "--count", "2");
  assert.equal(JSON.parse(dry.stdout).network, false);
  assert.equal(requests, 0);
  await run(
    "bench/run.mjs",
    "--first",
    "100",
    "--count",
    "2",
    "--output",
    folder,
    "--run",
  );
  assert.equal(requests, 4);
  const load = (name) =>
    fs
      .readFileSync(path.join(folder, name + ".jsonl"), "utf8")
      .trim()
      .split("\n")
      .map((row) => JSON.parse(row));
  const review = load("review"),
    key = load("key");
  assert.equal(review.length, 4);
  assert.equal(new Set(key.map((k) => k.id)).size, 4);
  assert.ok(review.every((e) => !e.arm && e.response === "simulated answer"));
  const file = (i) => path.join(folder, i + ".jsonl");
  for (const i of [1, 2])
    fs.writeFileSync(
      file(i),
      review
        .map(({ id }, j) =>
          JSON.stringify({
            id,
            points: [1, 1, 1, 1],
            critical: i === 1 && j === 0,
          }),
        )
        .join("\n"),
    );
  const result = JSON.parse(
    (await run("bench/score.js", file("key"), file(1), file(2))).stdout,
  );
  assert.deepEqual(result.disputes, [review[0].id]);
  assert.deepEqual(
    result.provisional.map((a) => a.scoreOutOfFour).sort(),
    [2, 4],
  );
  console.log(
    "PASS · blind benchmark, no default network, critical failure gate and disagreement detection",
  );
}
server.listen(0, "127.0.0.1", () =>
  main()
    .finally(() => {
      server.close();
      if (fs.existsSync(folder)) {
        for (const name of ["key", "review", "1", "2"]) {
          const target = path.join(folder, name + ".jsonl");
          if (fs.existsSync(target)) fs.unlinkSync(target);
        }
        fs.rmdirSync(folder);
      }
      fs.rmdirSync(parent);
    })
    .catch((e) => {
      console.error(e);
      process.exitCode = 1;
    }),
);
