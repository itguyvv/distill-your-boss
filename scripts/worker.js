#!/usr/bin/env node
// A host can keep this process open. One event in, one advisory reply out.
// The allowlist deliberately excludes board writes, promotion and rollback.
const { createInterface } = require("node:readline");
const M = require("./manager");
const { run } = require("./runtime");
function processEvent({ op, input, lang = "en", id }) {
  if (typeof id !== "string" || !id.trim() || id.length > 128)
    throw Error("Event ID required");
  switch (op) {
    case "plan":
      return M.plan(input, lang);
    case "profile":
      return M.distill(input.events);
    case "screen":
      return M.screen(input, lang);
    case "replay":
      return M.replay(M.distill(input.events), input.tests);
    case "decide":
      return run("decide", input, lang);
    case "review":
      return run("review", {}, lang);
    default:
      throw Error("Advisory operations only");
  }
}
if (require.main === module) {
  const io = createInterface({ input: process.stdin, crlfDelay: Infinity });
  io.on("line", (line) => {
    let id = null;
    try {
      if (line.length > 500000) throw Error("Event too large");
      const event = JSON.parse(line);
      if (typeof event?.id === "string") id = event.id.slice(0, 128);
      const result = processEvent(event);
      console.log(JSON.stringify({ id, ok: true, result }));
    } catch (e) {
      console.log(
        JSON.stringify({
          id,
          ok: false,
          error: e instanceof SyntaxError ? "Invalid JSON" : e.message,
        }),
      );
    }
  });
}
module.exports = { processEvent };
