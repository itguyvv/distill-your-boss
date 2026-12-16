/* The tour uses the same outcome engine as the editable workbench. */
const paths = ["distill", "plan", "screen", "reply", "roles"];
let scene = 0;
function jump(index) {
  const target = "#" + lang() + (index < 0 ? "" : "-" + paths[index]);
  if (target === location.hash) route();
  else location.hash = target;
}
function route() {
  const [, code, part, id] =
    location.hash.match(/^#(en|zh)(?:-([a-z]+)(?:-([a-z-]+))?)?$/) || [];
  if (code) zh = code === "zh";
  tab = paths.indexOf(part);
  if (tab === 4 && id) {
    const idx = Roles.list(lang()).findIndex((role) => role.id === id);
    if (idx !== -1 || id === "custom") chosen[lang()] = idx;
  }
  render();
  window.scrollTo(0, 0);
}
function tour() {
  const home = tab === -1;
  document.body.classList.toggle("home", home);
  el("start").hidden = !home;
  el("quick").hidden = !home;
  el("workspace").hidden = home;
  el("back").hidden = home;
  put("back", t("← Quick demo", "← 返回演示"));
  el("back").onclick = () => jump(-1);
  put(
    "strap",
    t(
      "OPEN SOURCE   /   18 MANAGER TEMPLATES",
      "开源管理技能   /   18 个岗位模板",
    ),
  );
  put(
    "lead",
    t(
      "Boss: “Turn every employee into an AI agent.”\nMe: “You first, boss. Job anxiety is a team sport.”",
      "领导：“全员把自己蒸馏成 AI 员工。”\n我：“收到，先蒸馏您。要焦虑，大家一起焦虑。”",
    ),
  );
  put("studio", t("Ask an AI manager →", "和 AI 领导对话 →"));
  el("studio").href = "studio.html#" + lang();
  put("interview", t("Build my own", "定制领导"));
  el("interview").href = "ai.html#" + lang();
  put(
    "where",
    t(
      "This example uses local rules. The interview works with a supported local model or your own AI assistant.",
      "此处用本地规则演练。访谈可使用支持的本机模型，也可搭配自己的 AI 助手。",
    ),
  );
  put("how", t("Install in your assistant", "安装到 AI 助手"));
  put(
    "instructions",
    t(
      "Download the skill ZIP above. Extract the distill-your-boss folder into your assistant’s skills directory. Start a new chat and paste this prompt. Redact private information before sharing.",
      "从页顶下载技能包，把解压出的 distill-your-boss 文件夹放进助手的技能目录。新开会话，粘贴下面的提示词。案例请先脱敏。",
    ),
  );
  put(
    "examplePrompt",
    t(
      "Use distill-your-boss to interview me about one decision my team waits for. Ask one question at a time. Collect two outcomes and a counterexample. Give me a reusable decision guide with explicit escalation rules.",
      "用 distill-your-boss 采访我，找出一件团队总要等我拍板的事。一次问一个问题，了解两次实际结果和一个反例，最后生成可交接的管理技能，写清楚什么情况必须找我确认。",
    ),
  );
  put("copyPrompt", t("Copy interview prompt", "复制访谈提示词"));
  el("copyPrompt").onclick = async () => {
    try {
      await navigator.clipboard.writeText(el("examplePrompt").textContent);
      put("copyPrompt", t("Copied ✓", "已复制 ✓"));
    } catch {
      getSelection().selectAllChildren(el("examplePrompt"));
      put("copyPrompt", t("Selected for copying", "已选中，请复制"));
    }
  };
  el("guide").href =
    "https://github.com/itguyvv/distill-your-boss/blob/main/docs/start" +
    t("", ".zh-CN") +
    ".md";
  put("guide", t("Installation guide ↗", "安装说明 ↗"));
  if (!home) return;
  put("more", t("Try it on your own work", "换成你的工作试试"));
  el("shortcuts").replaceChildren();
  const cards = zh
    ? [
        ["从岗位开始", "选模板或自定义领导"],
        ["蒸馏真实经验", "填两次决定，导出技能"],
        ["安排团队任务", "改工时，看哪项得顺延"],
        ["预审一笔采购", "加一笔同案支出查超额"],
        ["回复领导", "把资源缺口写成请示"],
      ]
    : [
        ["Build a manager", "Pick a role or start fresh"],
        ["Distill my cases", "Export a decision guide"],
        ["Plan my week", "See what has to move"],
        ["Screen a purchase", "Check combined spend"],
        ["Reply to my boss", "Ask for a trade-off"],
      ];
  cards.forEach(([title, desc], i) => {
    const link = create("a", "", el("shortcuts"));
    link.href = "#" + lang() + "-" + paths[[4, 0, 1, 2, 3][i]];
    create("strong", title + " ↗", link);
    create("span", desc, link);
  });
  showCase();
}
function showCase() {
  const trigger = t("A client adds a rush order", "客户临时插单");
  const action = t(
    "Postpone the report to protect delivery",
    "先推迟报表，保客户交付",
  );
  const cases = ["success", "success", "failure"]
    .slice(0, scene === 2 ? 3 : 2)
    .map((outcome, i) => ({ id: "E" + (i + 1), trigger, action, outcome }));
  const rule = Manager.distill(cases)[0];
  const paused = rule.status === "review";
  el("start").dataset.scene = scene;
  put(
    "caseStep",
    t("HANDOVER  ·  STEP ", "交接演练  ·  第 ") +
      (scene + 1) +
      t(" OF 3", " / 3 步"),
  );
  put("caseLabel", t("FRIDAY   ·   5:58 PM", "周五   ·   17:58"));
  const titles = zh
    ? [
        "领导休假了，急单谁拍板？",
        "两次都成了。第三次呢？",
        "这回，领导得改口了。",
      ]
    : [
        "The boss is away. Who decides?",
        "It worked twice. Third time lucky?",
        "Time to retire that shortcut.",
      ];
  put("headline", titles[scene]);
  put(
    "hook",
    [
      t(
        "“Can we put the report on hold and get this order out tonight?”",
        "“客户临时加单。今晚先交货，报表能往后推吗？”",
      ),
      t(
        "Both reports were internal updates. This time it’s a regulatory filing.",
        "前两次推迟的都是内部周报。这次要交的是监管月报。",
      ),
      t(
        "The order shipped, but the filing missed its deadline.",
        "客户的货按时发了，监管月报却逾期了。",
      ),
    ][scene],
  );
  put(
    "verdict",
    scene === 0
      ? t("Two past decisions", "找到了两次处理记录")
      : paused
        ? t("HOLD FOR REVIEW", "暂停沿用 · 转人工")
        : t("POSSIBLE RULE", "提炼出一条候选经验"),
  );
  const list = el("detail");
  list.replaceChildren();
  if (!scene) {
    const labels = zh
      ? ["上周一 · 周报晚一天，交付准时", "上周五 · 周报顺延，客户按时收货"]
      : [
          "Monday · Recap delayed. Order on time.",
          "Friday · Same call. Another on-time order.",
        ];
    labels.forEach((x) => create("p", "✓  " + x, list));
  } else {
    create(
      "b",
      paused
        ? t(
            "Ask the reporting owner before moving a deadline.",
            "先核对报送期限，交负责人确认。",
          )
        : rule.suggestion,
      list,
    );
    create(
      "p",
      paused
        ? t(
            "Two wins, one miss. Separate optional updates from mandatory filings.",
            "2 次成功、1 次失败。可协商的周报和必须按期报送的月报要分开判断。",
          )
        : t(
            "Two successful cases. Test it against the missed filing before reusing it.",
            "两次成功只能说明值得参考。再拿一次失败记录考考它。",
          ),
      list,
    );
  }
  put(
    "try",
    [
      t("Distill these two decisions →", "一键蒸馏这两次决定 →"),
      t("Add the missed filing →", "加入一次逾期记录 →"),
      t("Download the handover skill ↓", "下载这份交接技能 ↓"),
    ][scene],
  );
  let outputCases = cases;
  el("split").hidden = el("shareStory").hidden = !paused;
  put(
    "split",
    t("Split the rule and retest →", "分开周报和月报，再考它一次 →"),
  );
  put("shareStory", t("Copy the joke & challenge", "复制这个梗和挑战链接"));
  el("shareStory").onclick = async () => {
    const story =
      t(
        "Boss: “Turn every employee into an AI agent.” Me: “You first.” Boss: “Can I get two? I’m double-booked on Monday.” Could your AI boss spot the exception?",
        "领导让我们蒸馏 AI 员工，我们先蒸馏了领导。领导看完说：“能再蒸一个吗？周一两个会撞了。” 你能让 AI 领导改口吗？",
      ) +
      " https://itguyvv.github.io/distill-your-boss/#" +
      lang();
    try {
      await navigator.clipboard.writeText(story);
      put("shareStory", t("Copied ✓", "已复制 ✓"));
    } catch {
      put("resultHelp", story);
    }
  };
  el("split").onclick = () => {
    const internal = t(
      "Rush order / flexible internal update",
      "急单 / 可协商的内部周报",
    );
    const filing = t(
      "Rush order / mandatory filing",
      "急单 / 强制报送的监管月报",
    );
    outputCases = cases.map((e, i) => ({
      ...e,
      trigger: i === 2 ? filing : internal,
    }));
    const rules = Manager.distill(outputCases);
    const checks = Manager.replay(rules, [
      { id: "T1", trigger: internal, exception: false, expect: action },
      { id: "T2", trigger: internal, exception: true, expect: null },
      { id: "T3", trigger: filing, exception: false, expect: null },
      { id: "T4", trigger, exception: false, expect: null },
    ]);
    put(
      "verdict",
      t("Retest", "复测通过") + " · " + checks.passed + " / " + checks.total,
    );
    put("headline", t("“Can I get a second me?”", "“能再蒸一个我吗？”"));
    put(
      "hook",
      t(
        "“I’m double-booked on Monday.” — The boss",
        "领导：“周一有两个会，撞了。”",
      ),
    );
    list.replaceChildren();
    const labels = zh
      ? ["可协商周报", "周报有硬期限", "监管月报", "没说哪种报表"]
      : [
          "Flexible recap",
          "Fixed deadline",
          "Mandatory filing",
          "Unclear report",
        ];
    checks.rows.forEach((r, i) =>
      create(
        "p",
        labels[i] +
          " · " +
          (r.actual
            ? t("Suggest deferral", "建议顺延")
            : t("Ask the owner", "转交确认")),
        list,
      ),
    );
    el("split").hidden = true;
    put("try", t("Download the refined guide ↓", "下载细分后的交接技能 ↓"));
    put(
      "resultHelp",
      t(
        "Four fictional checks. No data saved.",
        "四道虚构测试题。刷新后重置。",
      ),
    );
  };
  el("try").onclick = () => {
    if (scene === 2) {
      const md = Manager.skill(
        {
          role: t("Delivery lead", "交付负责人"),
          goal: t(
            "Protect client delivery. Never defer mandatory reports without authorized review.",
            "保障客户交付。涉及强制报送的事项交由授权人复核。",
          ),
          events: outputCases,
        },
        lang(),
      );
      downloadText(md, "SKILL.md");
      put(
        "resultHelp",
        t(
          "Open SKILL.md to inspect the rule and its counterexample.",
          "打开 SKILL.md 就能查看这条经验和反例。",
        ),
      );
      return;
    }
    scene++;
    showCase();
    if (el("try").getBoundingClientRect().bottom > innerHeight)
      el("start").scrollIntoView({ block: "center" });
  };
  el("again").hidden = scene === 0;
  put("again", t("↺ Replay", "↺ 重来"));
  el("again").onclick = () => {
    scene = 0;
    showCase();
  };
  put(
    "resultHelp",
    scene === 2
      ? t(
          "Fictional example · No approval was made.",
          "虚构示例，未执行实际审批。",
        )
      : t(
          "Local rules · No AI calls or sign-in",
          "本地规则演示 · 免登录，不调用大模型",
        ),
  );
}
function downloadText(content, name) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([content], { type: "text/plain;charset=utf-8" }),
  );
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
