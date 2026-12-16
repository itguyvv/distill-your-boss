const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { inspect, benchmark, compile } = require("../scripts/engine");
const matrix = [
  ["This is easy", "这个很简单"],
  ["by EOD", "今天下班前搞定"],
  ["ASAP", "越快越好"],
  ["Everything is urgent", "都很急"],
  ["Nothing else can slip", "其他任务也不能耽误"],
  ["While you're at it", "顺便加一个"],
  ["Build it first", "先做一版看看"],
  ["Do your magic", "你看着办"],
  ["Go back to v1", "改回第一版"],
  ["Let's sync up", "拉个会"],
  ["Everyone must attend", "全员参加"],
  ["daily meeting", "每天开会"],
  ["Any updates?", "进度怎么样"],
  ["daily report", "每天交日报"],
  ["hourly updates", "每小时同步"],
  ["Figure it out yourself", "自己想办法"],
  ["Take ownership", "要有主人翁意识"],
  ["Just get results", "我要的是结果"],
  ["Reward you later", "不会亏待你"],
  ["Talk money later", "回头再谈钱"],
  ["Great exposure", "成长的机会"],
  ["Stay late tonight", "大家辛苦一下"],
  ["Always be available", "随时在线"],
  ["Even on vacation", "假期也要看消息"],
  ["Skip the tests", "跳过测试"],
  ["Deploy first", "先上线再说"],
  ["No paper trail", "不用记录"],
  ["Make it pop", "高级一点"],
  ["Something's off", "差点意思"],
  ["Colorful black", "五彩斑斓的黑"],
];
for (const [i, pair] of matrix.entries())
  for (const [j, s] of pair.entries()) {
    const r = inspect(s, j ? "zh" : "en");
    assert.deepEqual(r.card.codes, ["B" + String(i + 1).padStart(3, "0")], s);
    assert.ok(r.fix.includes(r.hits[0].question));
    assert.ok(compile(r.profile, j ? "zh" : "en").includes(r.hits[0].question));
  }
for (const s of [
  "不要跳过测试",
  "不用周末加班",
  "两个任务都很急。已确认先修退款，再做导出。",
  "Everything is urgent. First A, then B.",
  "今天下班前交付，工期已确认",
  "Do not skip the tests",
  "Never skip tests",
  "Let’s sync up to vote on option A",
  "先修复订单，明天验收",
  "Please deliver the CSV by 4pm UTC.",
]) {
  assert.deepEqual(inspect(s).hits, [], s);
}
assert.throws(() => inspect(" "));
assert.throws(() => inspect("a".repeat(12001)));
assert.throws(() => benchmark("a"));
const replay = benchmark("ASAP\n---\n越快越好。拉个会");
assert.deepEqual(replay.repeated, ["B003"]);
assert.deepEqual(replay.novel, ["B010"]);
const sample = "Alice@private.example ASAP\n\nASAP";
const r = inspect(sample);
assert.deepEqual(r.profile[0].lines, [1, 3]);
assert.equal(r.card.count, 1);
for (const mode of ["lint", "distill", "fix", "test", "report"]) {
  const p = spawnSync(process.execPath, ["scripts/boss.js", mode], {
    input: mode === "test" ? sample + "\n---\nASAP" : sample,
    encoding: "utf8",
  });
  assert.equal(p.status, 0, p.stderr);
  assert.ok(!p.stdout.includes("Alice"));
  if (mode === "report") assert.ok(!p.stdout.includes("ASAP"));
}
console.log(
  "PASS · 60 bilingual fixtures, 10 controls, replay, privacy and 5 CLI modes",
);
