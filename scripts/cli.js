const M = require("./manager");
const Roles = require("./roles");
const commands = [
  "roles",
  "create",
  "plan",
  "parse",
  "screen",
  "profile",
  "export",
  "replay",
  "learn",
  "refine",
  "handover",
  "publish",
  "rollback",
  "decide",
  "history",
  "diff",
  "dispatch",
  "board",
  "complete",
  "review",
];
function execute(mode, raw, lang) {
  if (mode === "parse")
    return M.parse(raw) ?? { status: "needs-structured-input" };
  const data = raw.trim() ? JSON.parse(raw.replace(/^\uFEFF/, "")) : {};
  switch (mode) {
    case "roles":
      return Roles.list(lang);
    case "create":
      return Roles.create(data, lang);
    case "plan":
      return M.plan(data, lang);
    case "screen":
      return M.screen(data, lang);
    case "profile":
      return M.distill(data.events);
    case "export":
      return M.skill(data, lang);
    case "replay":
      return M.replay(M.distill(data.events), data.tests);
    default:
      return require("./runtime").run(mode, data, lang);
  }
}
module.exports = { commands, execute };
