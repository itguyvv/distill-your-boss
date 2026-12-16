const assert = require("node:assert/strict");
const roles = require("../scripts/roles");
const fs = require("node:fs");
const zh = /[\u3400-\u9fff]/;
for (const lang of ["en", "zh"]) {
  const list = roles.list(lang);
  assert.equal(new Set(list.map((x) => x.group)).size, 6);
  assert.equal(new Set(list.map((x) => x.id)).size, 18);
  const readme = fs.readFileSync(
    lang === "zh" ? "README.zh-CN.md" : "README.md",
    "utf8",
  );
  for (const role of list) {
    assert.ok(readme.includes("#" + lang + "-roles-" + role.id + ")"), role.id);
  }
  for (const section of [
    "plan",
    "reply",
    "distill",
    "screen",
    "roles-custom",
  ]) {
    assert.ok(readme.includes("#" + lang + "-" + section + ")"), section);
  }
  assert.ok(!readme.includes("```"));
  for (const match of readme.matchAll(/\]\((assets\/[^)]+)\)/g))
    assert.ok(fs.existsSync(match[1]));
  for (const item of list) {
    const draft = roles.create({ id: item.id }, lang);
    for (const key of roles.keys) assert.ok(draft.includes(item[key]));
    assert.equal(zh.test(draft), lang === "zh");
    assert.ok(
      roles
        .create({ id: item.id, style: "Private style" }, lang)
        .includes("Private style"),
    );
  }
  const custom = { ...list[0], id: "custom", role: "Lab lead" };
  assert.ok(roles.create(custom, lang).includes("Lab lead"));
  assert.throws(() => roles.create({ id: "custom" }, lang));
  assert.throws(() => roles.create({ id: "not-a-role" }, lang));
  assert.throws(() => roles.create({ ...custom, owner: "   " }, lang));
}
for (const path of [
  "index.html",
  "studio.html",
  "ai.html",
  "office.html",
  "README.md",
  "SKILL.md",
  "agents/openai.yaml",
  "CONTRIBUTING.md",
  ".github/ISSUE_TEMPLATE/office.yml",
  ".github/PULL_REQUEST_TEMPLATE.md",
  ...["docs", "references"].flatMap((dir) =>
    fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".md") && !f.includes("zh-CN"))
      .map((f) => dir + "/" + f),
  ),
]) {
  assert.ok(!zh.test(fs.readFileSync(path, "utf8")), path);
}
console.log(
  "PASS · 18 roles in both languages, custom charter and English surfaces",
);
