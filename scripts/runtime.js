/* Single-writer local journal. Run only under a trusted operator account. */
const fs = require("node:fs"),
  path = require("node:path"),
  M = require("./manager");
function run(
  command,
  data,
  lang = "en",
  home = process.env.BOSS_HOME || path.resolve("private", "team"),
) {
  const folder = path.resolve(home);
  fs.mkdirSync(folder, { recursive: true, mode: 0o700 });
  const journal = path.join(folder, "state.json");
  const lock = path.join(folder, "writing.lock");
  const handle = fs.openSync(lock, "wx", 0o600);
  try {
    const state = fs.existsSync(journal)
      ? JSON.parse(fs.readFileSync(journal, "utf8"))
      : { events: [], versions: [], active: 0, log: [], board: [] };
    const current = () => state.versions[state.active - 1]?.rules || [];
    let output,
      changed = false;
    function record(details) {
      state.log.push({
        time: new Date().toISOString(),
        command,
        active: state.active,
        ...details,
      });
      changed = true;
    }
    switch (command) {
      case "learn": {
        const all = state.events.concat(data.events || []);
        const rules = M.distill(all);
        const before = state.events.length;
        state.events = [
          ...new Map(
            all.map((e) => [
              e.id.trim().normalize("NFKC").toLowerCase().replace(/\s+/g, " "),
              e,
            ]),
          ).values(),
        ];
        if (state.events.length > before)
          record({ added: state.events.length - before });
        output = { added: state.events.length - before, rules };
        break;
      }
      case "publish": {
        if (
          data.confirm !== true ||
          data.base !== state.active ||
          !state.events.length
        )
          throw Error("Confirm current base version and provide cases");
        const rules = M.distill(state.events);
        const check = M.replay(rules, data.tests);
        if (
          check.total !== check.passed ||
          !check.rows.some((r) => r.expected !== null) ||
          !check.rows.some((r) => r.expected === null)
        )
          throw Error("Require a passing suggestion and a passing escalation");
        for (const rule of rules.filter(
          (r) => r.status === "candidate" && !r.exceptions.length,
        )) {
          const cases = data.tests.filter((t) => t.trigger === rule.trigger);
          if (
            !cases.some((t) => t.exception === false && t.expect !== null) ||
            !cases.some((t) => t.exception === true && t.expect === null)
          )
            throw Error(
              "Each candidate requires its own positive and exception test",
            );
        }
        state.versions.push({ rules, check, parent: state.active });
        state.active = state.versions.length;
        record({ passed: check.passed });
        output = { active: state.active, check };
        break;
      }
      case "rollback": {
        if (
          data.confirm !== true ||
          !Number.isInteger(data.version) ||
          data.version < 1 ||
          !state.versions[data.version - 1]
        )
          throw Error("Confirm a known version");
        state.active = data.version;
        record({});
        output = { active: state.active };
        break;
      }
      case "decide": {
        const a = M.advise(current(), data.trigger, data.exception !== false);
        const live = M.advise(
          M.distill(state.events),
          data.trigger,
          data.exception !== false,
        );
        output =
          a.status === "suggest" && a.action === live.action
            ? a
            : {
                status: "review",
                active: state.active,
                reason:
                  "No active match, missing exception check or conflicting evidence",
              };
        break;
      }
      case "history":
        output = { active: state.active, log: state.log };
        break;
      case "diff": {
        const pending = M.distill(state.events);
        output = {
          active: state.active,
          changes: pending.filter(
            (r) =>
              !current().some((x) => JSON.stringify(x) === JSON.stringify(r)),
          ),
        };
        break;
      }
      case "dispatch": {
        if (
          typeof data.id !== "string" ||
          !data.id.trim() ||
          state.board.some((b) => b.id === data.id)
        )
          throw Error("Provide a unique batch ID");
        const plan = M.plan(data, lang);
        const cards = plan.allocation.map((t) => ({
          ...t,
          state: t.status === "fit" ? "queued" : "hold",
        }));
        state.board.push({
          id: data.id,
          goal: plan.goal,
          deadline: plan.deadline,
          cards,
        });
        record({ batch: data.id });
        output = { ...plan, cards, localOnly: true };
        break;
      }
      case "complete": {
        const batch = state.board.find((b) => b.id === data.batch),
          t = batch?.cards.find((x) => x.id === data.id);
        if (
          !t ||
          t.state !== "queued" ||
          typeof data.evidence !== "string" ||
          !data.evidence.trim() ||
          data.accepted !== true
        )
          throw Error("Check task state and include acceptance evidence");
        if (
          t.after?.some(
            (id) => !batch.cards.some((x) => x.id === id && x.state === "done"),
          )
        )
          throw Error("Complete dependencies first");
        t.state = "done";
        t.evidence = data.evidence;
        record({ batch: data.batch, task: data.id });
        output = t;
        break;
      }
      case "board":
        output = state.board;
        break;
      case "review": {
        const open = state.board.flatMap((b) =>
          b.cards
            .filter((c) => c.state !== "done")
            .map((c) => ({
              batch: b.id,
              goal: b.goal,
              deadline: b.deadline,
              ...c,
            })),
        );
        output = {
          open: open.length,
          blocked: open.filter((t) => t.state === "hold"),
          waiting: open.filter((t) => t.state === "queued"),
          pendingRules: M.distill(state.events).filter(
            (r) => r.status === "review",
          ),
        };
        break;
      }
      default:
        throw Error("Unknown local operation");
    }
    if (changed) {
      const temp = journal + "." + process.pid + ".tmp";
      fs.writeFileSync(temp, JSON.stringify(state, null, 2), {
        mode: 0o600,
        flag: "wx",
      });
      fs.renameSync(temp, journal);
    }
    return output;
  } finally {
    fs.closeSync(handle);
    fs.unlinkSync(lock);
  }
}
module.exports = { run };
