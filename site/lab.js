const el = (id) => document.getElementById(id);
const put = (id, value) => (el(id).textContent = value);
let zh =
  location.hash.includes("zh") ||
  (!location.hash.includes("en") && navigator.language.startsWith("zh"));
const t = (en, cn) => (zh ? cn : en);
const lang = () => t("en", "zh");
let tab = location.hash.includes("roles") ? 4 : 0,
  file = "",
  copy = "";
const values = new Map();
const chosen = { en: 1, zh: 1 };
const cacheKey = (id) =>
  lang() + tab + (tab === 4 ? chosen[lang()] + "/" : "") + id;
function create(tag, label, parent) {
  const item = document.createElement(tag);
  item.textContent = label;
  parent.append(item);
  return item;
}
function field(id, label, value, type = "text", options = []) {
  const wrap = create("label", label, el("fields"));
  const item = document.createElement(
    type === "area" ? "textarea" : type === "select" ? "select" : "input",
  );
  if (type === "select")
    options.forEach((x, i) => {
      create("option", x, item).value = i;
    });
  if (item.tagName === "INPUT") item.type = type;
  if (type === "range") {
    item.min = options[0];
    item.max = options[1];
    item.step = options[2] || 1;
    create("output", "", wrap).id = "out" + id;
  }
  item.value = values.get(cacheKey(id)) ?? value;
  item.autocomplete = "off";
  item.spellcheck = false;
  item.id = id;
  item.oninput = () => {
    values.set(cacheKey(id), item.value);
    update();
  };
  wrap.append(item);
}
const v = (id) => el(id).value;
const num = (id) => Number(v(id));
function render() {
  document.documentElement.lang = lang();
  put("lang", t("ZH", "EN"));
  el("lang").title = t("Switch to Chinese", "切换到英文");
  document.title = t(
    "Boss.skill — Distill Your Boss",
    "Boss.skill — 蒸馏你的领导",
  );
  put("download", t("Get skill", "下载技能"));
  put("hero", t("Distill Your ", "蒸馏你的"));
  create("span", t("Boss.", "领导。"), el("hero"));
  put(
    "disclaimer",
    t(
      "Local demo · No uploads. Edits last until refresh. Language tabs keep separate drafts.",
      "本地演练 · 输入不上传，刷新即清空。中英文分别保留本次草稿。",
    ),
  );
  put("office", t("Bonus · Roast a memo ↗", "彩蛋 · 给领导的指令查 BUG ↗"));
  el("office").href = "office.html#" + lang();
  tour();
  if (tab < 0) return;
  el("tabs").replaceChildren();
  const names = zh
    ? ["蒸馏经验", "团队排期", "审批预审", "向上管理", "塑造领导"]
    : [
        "Distill decisions",
        "Plan work",
        "Screen spend",
        "Manage up",
        "Build a manager",
      ];
  names.forEach((name, i) => {
    const button = create("button", "0" + (i + 1) + "   " + name, el("tabs"));
    button.setAttribute("aria-pressed", tab === i);
    button.onclick = () => jump(i);
  });
  put("left", t("INPUT   /   EDIT THE EXAMPLE", "输入   /   可编辑样例"));
  put("right", t("DECISION BRIEF", "决策单"));
  el("fields").replaceChildren();
  if (tab === 4) {
    put("left", t("ROLE STUDIO  /  18 TEMPLATES", "领导工作室  /  18 个模板"));
    put("right", t("ROLE PREVIEW", "角色预览"));
    put("ask", t("Who should run the team?", "你想塑造怎样的领导？"));
    const all = Roles.list(lang());
    const idx = chosen[lang()];
    const wrap = create(
      "label",
      t("Pick a starting point", "选择岗位起点"),
      el("fields"),
    );
    const sel = create("select", "", wrap);
    sel.id = "preset";
    create("option", t("Start from scratch", "从空白开始"), sel).value = -1;
    let group;
    all.forEach((r, i) => {
      if (group?.label !== r.group) {
        group = create("optgroup", "", sel);
        group.label = r.group;
      }
      create("option", r.role, group).value = i;
    });
    sel.value = idx;
    sel.onchange = () => {
      chosen[lang()] = Number(sel.value);
      history.replaceState(
        null,
        "",
        "#" + lang() + "-roles-" + (all[Number(sel.value)]?.id || "custom"),
      );
      render();
    };
    Roles.keys.forEach((k, i) =>
      field(k, Roles.labels[lang()][i], all[idx]?.[k] || ""),
    );
  } else if (tab === 0) {
    put(
      "ask",
      t(
        "What do you do when work jumps the queue?",
        "客户临时插单，你通常怎么处理？",
      ),
    );
    field("role", t("Role", "角色"), t("Delivery lead", "项目负责人"));
    field(
      "trigger",
      t("When this happens", "触发条件"),
      t("A rush order arrives", "客户临时插单"),
    );
    const action = t("Defer the internal recap", "推迟内部周报");
    field("method", t("What did the manager do?", "当时做了什么？"), action);
    field("wins", t("Times it worked", "独立成功次数"), 2, "range", [0, 10]);
    field("losses", t("Times it failed", "失败次数"), 0, "range", [0, 10]);
    create(
      "small",
      t(
        "Count separate incidents with the same action. These are summary counts. Use the skill to keep individual source IDs.",
        "只统计同一做法的独立案例。此处为汇总演练，需保留原始编号时请使用完整技能。",
      ),
      el("fields"),
    );
  } else if (tab === 2) {
    put("ask", t("Would this purchase pass?", "这笔采购符合规则吗？"));
    for (const [key, en, cn, n] of [
      ["amount", "New request", "本次申请", 3000],
      ["related", "Related spend", "同案已申请", 0],
      ["limit", "Per-case cap", "单案上限", 5000],
      ["available", "Budget left", "预算余额", 8000],
    ])
      field(key, t(en, cn) + " · CNY", n, "range", [
        key === "related" ? 0 : 100,
        12000,
        100,
      ]);
    field(
      "verified",
      t("Identity, evidence & delegation", "身份、凭证与授权"),
      0,
      "select",
      [
        t("Verified in this example", "演练假定已核实"),
        t("Missing evidence", "缺少凭证"),
      ],
    );
    create(
      "small",
      t(
        "Demo policy · Compute only. No duplicate flags. Period allowance equals budget.",
        "演练制度 · 计算资源采购，无重复标记，周期额度等于预算余额。",
      ),
      el("fields"),
    );
  } else {
    put(
      "ask",
      tab === 1
        ? t("Can we deliver both?", "两项都交得出来吗？")
        : t("“Can you squeeze this in?”", "“这个需求顺手加一下？”"),
    );
    field("deadline", t("Deadline", "交付时间"), t("Thursday", "周四"));
    for (const [id, name] of [
      ["a", t("Refund fix", "修复退款")],
      ["b", t("CSV export", "订单导出")],
    ]) {
      field(id, t("Task ", "任务 ") + id.toUpperCase(), name);
      field(
        id + "d",
        t("Effort · person-days", "工时 · 人日"),
        2,
        "range",
        [1, 10],
      );
    }
    field(
      "cap",
      t("Team capacity · person-days", "可用产能 · 人日"),
      2,
      "range",
      [0, 20],
    );
    field("order", t("Proposed priority", "建议顺序"), 0, "select", [
      t("Protect A", "优先 A"),
      t("Protect B", "优先 B"),
    ]);
  }
  const next = create(
    "button",
    t("See my result ↓", "查看结果 ↓"),
    el("fields"),
  );
  next.className = "dark mobileResult";
  next.onclick = () => el("paper").scrollIntoView({ block: "start" });
  update();
}
function update() {
  document
    .querySelectorAll("input[type=range]")
    .forEach((e) => put("out" + e.id, e.value));
  put("copy", t("Copy brief", "复制摘要"));
  put(
    "save",
    tab === 0 || tab === 4
      ? t("↓ SKILL.md", "↓ 导出 SKILL.md")
      : t("↓ Decision JSON", "↓ 导出决策单"),
  );
  for (const id of ["copy", "save"]) el(id).disabled = false;
  el("body").replaceChildren();
  el("stamp").className = "";
  const line = (s) => create("p", s, el("body"));
  let result,
    good = false;
  try {
    if (tab === 4) {
      const r = Object.fromEntries(Roles.keys.map((k) => [k, v(k)]));
      r.id = Roles.list(lang())[chosen[lang()]]?.id || "custom";
      put("stamp", t("DRAFT", "草稿"));
      put("answer", r.role || t("Your manager", "你的领导"));
      for (const [i, key] of Roles.keys.entries())
        if (i) line(Roles.labels[lang()][i] + " · " + (r[key] || "—"));
      put(
        "note",
        t(
          "A proposed style, not proven experience. Review before use. Your export includes all seven fields and grants no authority.",
          "仅为角色设定，尚未经历史验证。导出包含全部七项，不授予实际权限。",
        ),
      );
      try {
        const playbook = Roles.list(lang()).find((p) => p.id === r.id);
        if (playbook) {
          line(playbook.method + " · " + playbook.process);
          line(playbook.artifact);
          line(playbook.exercise);
        }
        file = Roles.create(r, lang());
      } catch (err) {
        put("note", err.message);
        for (const id of ["copy", "save"]) el(id).disabled = true;
        return;
      }
    } else if (tab === 0) {
      const events = Array.from(
        { length: num("wins") + num("losses") },
        (_, i) => ({
          id: "E" + (i + 1),
          trigger: v("trigger"),
          action: v("method"),
          outcome: i < num("wins") ? "success" : "failure",
        }),
      );
      if (!events.length)
        throw Error(t("Add at least one decision", "请至少添加一个案例"));
      const r = Manager.distill(events)[0];
      good = r.status === "candidate";
      put("stamp", good ? t("CANDIDATE", "候选规则") : t("REVIEW", "待复核"));
      put(
        "answer",
        good
          ? t("A pattern worth testing.", "经验可以复用，权限不能复制。")
          : r.status === "review"
            ? t("Counterevidence. Stop and review.", "出现反例，暂停推荐。")
            : t("Collect one more outcome.", "证据不足，继续观察。"),
      );
      line(
        v("trigger") +
          " → " +
          (r.suggestion || t("Refer to owner", "交负责人复核")),
      );
      for (const o of r.options)
        line(
          o.action +
            "  ·  ✓ " +
            o.success.length +
            "   ✗ " +
            o.failure.length +
            "   ? " +
            o.unknown.length,
        );
      line(t("Sources · ", "依据 · ") + r.ids.join(", "));
      put(
        "note",
        good
          ? t(
              "Before reusing this, check for an exception. Increase the failure count to test it.",
              "复用前先问有没有例外。试试把失败次数加到 1，看规则会怎么变。",
            )
          : t(
              "Identify what changed. Verify the exception before using this rule.",
              "哪一次情况不同？先明确例外和适用条件，再决定是否复用。",
            ),
      );
      file = Manager.skill(
        {
          role: v("role"),
          goal: t("Review before acting.", "执行前核对条件。"),
          events,
        },
        lang(),
      );
      line(
        t(
          "Private export includes your role, case labels and actions. Redact first.",
          "私有导出包含角色、案例标签和做法，请先脱敏。",
        ),
      );
    } else if (tab === 2) {
      const input = {
        policy: {
          version: "demo-3",
          categories: ["compute"],
          current: true,
          currency: "CNY",
          limit: num("limit"),
          available: num("available"),
          remaining: num("available"),
        },
        request: {
          category: "compute",
          currency: "CNY",
          amount: num("amount"),
          related: num("related"),
          verified: true,
          evidence: !num("verified"),
          unique: true,
          authorized: true,
          splitRisk: false,
        },
      };
      result = Manager.screen(input, lang());
      good = result.status === "eligible";
      put("stamp", t("SIMULATION", "仅演练"));
      put(
        "answer",
        good
          ? t("Within demo limits.", "满足预审条件。")
          : t("Escalate for review.", "转人工复核。"),
      );
      line(
        t("Related total · ", "同案累计 · ") +
          v("amount") +
          " + " +
          v("related") +
          " = " +
          (num("amount") + num("related")) +
          " CNY",
      );
      line(t("Limit · ", "上限 · ") + v("limit") + " CNY");
      result.reasons.forEach((r) => line(r.code + " · " + r.reason));
      if (good)
        line(
          t("Projected balance · ", "假设扣减后余额 · ") +
            result.after +
            " CNY",
        );
      put("note", result.next + t(" No funds moved.", " 未扣款，未提交申请。"));
      file = JSON.stringify({ input, result }, null, 2);
    } else {
      const tasks = (num("order") ? ["b", "a"] : ["a", "b"]).map((k) => ({
        id: k.toUpperCase(),
        task: v(k),
        owner: t("Unassigned", "待分配"),
        cost: num(k + "d"),
        accept: t("Confirm criteria", "待确认验收标准"),
      }));
      result = Manager.plan(
        {
          goal: t("Delivery review", "交付评估"),
          deadline: v("deadline"),
          capacity: num("cap"),
          tasks,
        },
        lang(),
      );
      good = !result.gap;
      put(
        "stamp",
        good ? t("CAPACITY FIT", "总量够用") : t("TRADE-OFF", "需要取舍"),
      );
      put(
        "answer",
        good
          ? t("Check the dependencies.", "先确认依赖，再承诺交付。")
          : t(
              "Short by " + result.gap + " person-days.",
              "缺 " + result.gap + " 人日。加个“急”也补不上。",
            ),
      );
      line(
        t("Demand / available · ", "需求 / 可用 · ") +
          result.demand +
          " / " +
          result.capacity,
      );
      if (tab === 1)
        result.allocation.forEach((a) =>
          line(
            (a.status === "fit"
              ? t("Plan · ", "拟排入 · ")
              : t("Hold · ", "待确认 · ")) +
              a.task +
              " (" +
              a.cost +
              ")",
          ),
        );
      if (result.alternative) line(result.alternative);
      if (tab === 3)
        line(
          t(
            "Likely follow-up · What would keep the original commitment intact?",
            "模拟追问 · 怎么才能不改变原来的交付承诺？",
          ),
        );
      put("note", result.reply);
      file = JSON.stringify(result, null, 2);
    }
    if (good) el("stamp").className = "good";
    copy =
      tab === 3
        ? el("note").textContent
        : ["answer", "body", "note"].map((k) => el(k).innerText).join("\n");
  } catch (e) {
    put("stamp", "—");
    put("answer", t("Check the input", "请检查输入"));
    put(
      "note",
      zh && !/[\u3400-\u9fff]/.test(e.message)
        ? "请检查是否缺少字段、编号冲突或单项超过 360 字符。"
        : e.message,
    );
    for (const id of ["copy", "save"]) el(id).disabled = true;
  }
}
el("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(copy);
    put("copy", t("Copied ✓", "已复制 ✓"));
  } catch {
    put("copy", t("Select text to copy", "请选中文字复制"));
  }
};
el("save").onclick = () =>
  downloadText(file, tab === 0 || tab === 4 ? "SKILL.md" : "decision.json");
el("lang").onclick = () => {
  const dest = lang() === "en" ? "zh" : "en";
  if (tab === 4) chosen[dest] = chosen[lang()];
  zh = !zh;
  jump(tab);
};
window.addEventListener("hashchange", route);
route();
