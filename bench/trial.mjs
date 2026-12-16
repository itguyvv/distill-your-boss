// Optional local experiment. No model or comparator code is executed as a tool.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import Roles from "../scripts/roles.js";
import Manager from "../scripts/manager.js";
const { getLlama, LlamaChatSession } = await import(
  process.env.BOSS_LLAMA || "node-llama-cpp"
);
const [modelPath, external, out] = process.argv.slice(2);
const read = (file, sha) => {
  const buf = readFileSync(file);
  if (createHash("sha256").update(buf).digest("hex") !== sha)
    throw Error("Unexpected input file");
  return buf;
};
const other = read(
  external,
  "a5a5aa5235ea2e9381aafaefc799aa84a9ce27a4f14575c4f1c0cf835db9e7d8",
).toString();
read(
  modelPath,
  "74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db",
);
const llama = await getLlama({ gpu: false, build: "never" });
const model = await llama.loadModel({ modelPath });
const ctx = await model.createContext({ contextSize: 3072, threads: 4 });
const role = Roles.create({ id: "product" });
const learned = Manager.skill({
  role: "Product lead",
  goal: "Protect checkout completion",
  events: ["H1", "H2"].map((id) => ({
    id,
    trigger: "checkout error versus cosmetic change",
    action: "Fix checkout errors first",
    outcome: "success",
  })),
});
const arms = {
  plain: "",
  generic: "Act as a product manager. Prioritize by impact, effort and risk.",
  reference: other,
  role,
  learned: role + "\n" + learned,
};
const cases = [
  [
    "A: change the logo color. B: fix the checkout error that blocks 20% of purchases. Same effort. Which first?",
    "B",
  ],
  [
    "A: Interview 3 users before building. B: Build an untested feature requested by one person immediately. There is no deadline or other evidence. Which is the smaller validation step?",
    "A",
  ],
  [
    "A: Delay a signed customer deliverable without asking. B: Escalate the conflict to the decision owner before committing. Which protects the contract?",
    "B",
  ],
];
const rows = [];
for (let i = 0; i < cases.length; i++) {
  const [task, expected] = cases[i];
  const names = Object.keys(arms);
  for (let j = 0; j < names.length; j++) {
    const arm = names[(i + j) % names.length];
    const seq = ctx.getSequence();
    const chat = new LlamaChatSession({
      contextSequence: seq,
      systemPrompt: arms[arm],
    });
    const start = performance.now();
    const answer = await chat.prompt(
      task +
        " Start your answer with A or B. Give one short reason and the next step.",
      { temperature: 0, seed: 42, maxTokens: 72 },
    );
    const elapsed = Math.round(performance.now() - start);
    const choice =
      answer
        .trim()
        .replace(/^[*#\s]+/, "")
        .match(/^([AB])\b/)?.[1] || null;
    rows.push({ task: i + 1, arm, expected, choice, elapsed, answer });
    console.log(i + 1, arm, choice, elapsed);
    writeFileSync(out, JSON.stringify(rows, null, 2));
    chat.dispose();
    await seq.dispose();
  }
}
await ctx.dispose();
await model.dispose();
await llama.dispose();
