const $ = (id) => document.getElementById(id);
const samples = [
  [
    "This is easy. I need it by EOD. Nothing else can slip.",
    "这个很简单，今天下班前搞定。其他任务也不能耽误。",
  ],
  [
    "Everything is urgent. While you're at it, squeeze this in.",
    "所有任务都很急。顺便再加个导出功能。",
  ],
  [
    "Let's sync up about our daily meeting. Everyone must attend.",
    "拉个会聊聊为什么每天开会。全员参加。",
  ],
  [
    "Any updates? Send a daily report and hourly updates.",
    "进度怎么样？每天交日报，每小时同步。",
  ],
  [
    "Take ownership. Figure it out yourself.",
    "要有主人翁意识。缺权限？自己想办法。",
  ],
  ["Great exposure. We'll talk money later.", "这是成长的机会，回头再谈钱。"],
  [
    "Stay late tonight. Be available 24/7.",
    "大家辛苦一下，周末加班，随时在线。",
  ],
  ["Skip the tests. Ship now, fix later.", "不用测，先上线再说。"],
  [
    "Make it pop. Something's off. Go back to v1.",
    "再高级一点，还是差点意思。改回第一版。",
  ],
  ["Build it first. Do your magic.", "先做出来看看，你看着办。"],
];
let zh =
    location.hash === "#zh" ||
    (location.hash !== "#en" && navigator.language.startsWith("zh")),
  idx = 0,
  result;
const t = (en, cn) => (zh ? cn : en);
const language = () => t("en", "zh");
function set(id, en, cn) {
  $(id).textContent = t(en, cn);
}
function render() {
  document.documentElement.lang = language();
  document.title = t("Distill Your Boss", "蒸馏你的领导") + " · Boss.skill";
  set("lang", "ZH", "EN");
  $("lang").title = t("Switch to Chinese", "切换到英文");
  set("headline", "Distill Your ", "蒸馏你的");
  const accent = document.createElement("span");
  accent.textContent = t("Boss.", "领导。");
  $("headline").append(accent);
  set(
    "tag",
    "The team got automated. Management is next.",
    "全员都要被蒸馏？领导，您先请。",
  );
  set("label", "What did they say?", "领导又说啥了？");
  set("next", "↻ Try another", "↻ 换个领导");
  set("run", "Distill this brief →", "开始蒸馏 →");
  set(
    "notice",
    "Local phrase checks. Redact names first. One message per line.",
    "浏览器本地匹配，请先脱敏。多条消息可分行输入。",
  );
  set("receipt", "MANAGEMENT RECEIPT", "管理小票");
  set("sub", "A REPLY YOU CAN ACTUALLY SEND", "这段可以发，笑话留给自己");
  set("save", "↓ Anonymous PNG", "↓ 匿名小票 PNG");
  set("skill", "↓ SKILL.md", "↓ SKILL.md");
  set(
    "testLabel",
    "Replay on a second message",
    "换条消息，看看老毛病还在不在",
  );
  set(
    "lab2",
    "Use a new example to check for repeat patterns.",
    "用新案例检查哪些模式再次出现。",
  );
  set("test", "Run replay", "复测");
  set(
    "note",
    "30 patterns · Satire, not a performance review.",
    "30 条规则 · 调侃指令，别拿来打绩效。",
  );
  set("bug", "Submit a new bug ↗", "提交新梗 ↗");
  analyze();
}
function analyze() {
  $("score").textContent = "";
  if (!$("msg").value.trim()) {
    dirty();
    return;
  }
  result = inspect($("msg").value, language());
  const { card, hits, fix } = result;
  $("title").textContent = card.title;
  $("joke").textContent = card.joke;
  $("count").textContent =
    card.count + t(card.count === 1 ? " flag" : " flags", " 处提醒");
  $("items").replaceChildren();
  for (const h of hits) {
    const row = document.createElement("div"),
      id = document.createElement("strong");
    id.textContent = h.id;
    row.append(
      id,
      h.label + " · " + t("L", "行 ") + h.evidence.map((e) => e.line).join(","),
    );
    $("items").append(row);
  }
  $("patch").replaceChildren();
  for (const [method, action] of new Map(
    hits.map((h) => [h.method, h.action]),
  )) {
    const box = document.createElement("details"),
      caption = document.createElement("summary"),
      desc = document.createElement("p");
    caption.textContent = t("Patch · ", "管理补丁 · ") + method;
    desc.textContent = action;
    box.append(caption, desc);
    $("patch").append(box);
  }
  $("answer").textContent = fix;
  set("copy", "Copy reply", "复制回复");
  set(
    "status",
    "Exports omit your text. Check context before sending.",
    "导出不含原话。发送前请核对上下文。",
  );
  for (const id of ["copy", "save", "skill", "test"]) $(id).disabled = false;
  $("skill").disabled = !hits.length;
}
function dirty() {
  result = null;
  $("patch").replaceChildren();
  for (const id of [
    "title",
    "joke",
    "count",
    "items",
    "score",
    "answer",
    "status",
  ])
    $(id).textContent = "";
  set("title", "Ready when you are.", "等你开蒸。");
  for (const id of ["copy", "save", "skill", "test"]) $(id).disabled = true;
}
function sample() {
  $("msg").value = samples[idx][+zh];
  $("hold").value = t(
    "I need it by EOD. Any updates?",
    "今天下班前给我，进度怎么样？",
  );
}
$("next").onclick = () => {
  idx = (idx + 1) % samples.length;
  sample();
  analyze();
};
$("lang").onclick = () => {
  const demo = $("msg").value === samples[idx][+zh];
  zh = !zh;
  location.hash = language();
  if (demo) $("msg").value = samples[idx][+zh];
  if (
    ["I need it by EOD. Any updates?", "今天下班前给我，进度怎么样？"].includes(
      $("hold").value,
    )
  )
    $("hold").value = t(
      "I need it by EOD. Any updates?",
      "今天下班前给我，进度怎么样？",
    );
  render();
};
$("msg").oninput = dirty;
$("hold").oninput = () => {
  $("score").textContent = "";
};
$("run").onclick = () => {
  if (!$("msg").value.trim()) {
    $("msg").focus();
    return;
  }
  analyze();
  if (innerWidth <= 760)
    document.querySelector(".receipt").scrollIntoView({ block: "start" });
};
$("test").onclick = () => {
  try {
    const r = benchmark(
      $("msg").value + "\n---\n" + $("hold").value,
      language(),
    );
    $("score").textContent =
      t("Repeated ", "重复 ") +
      (r.repeated.join(", ") || "—") +
      t(" / New ", " / 新增 ") +
      (r.novel.join(", ") || "—") +
      " · " +
      r.questions.join(" ");
  } catch (e) {
    $("score").textContent = e.message;
  }
};
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(result.fix);
    set("copy", "Copied ✓", "已复制 ✓");
  } catch {
    set("copy", "Select the reply to copy", "请选中上方回复复制");
  }
};
function download(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
$("skill").onclick = () =>
  download(
    new Blob([compile(result.profile, language())], { type: "text/plain" }),
    "SKILL.md",
  );
async function drawCard(card) {
  const c = document.createElement("canvas");
  c.width = 1200;
  c.height = 630;
  const g = c.getContext("2d");
  g.fillStyle = "#ffdf86";
  g.fillRect(0, 0, 1200, 630);
  g.fillStyle = "#191917";
  g.fillRect(47, 49, 1120, 550);
  g.fillStyle = "#fffef8";
  g.fillRect(36, 36, 1118, 548);
  g.strokeStyle = "#191917";
  g.lineWidth = 4;
  g.strokeRect(36, 36, 1118, 548);
  function line(value, y, size, color = "#191917") {
    g.fillStyle = color;
    g.font = "bold " + size + "px Arial, Microsoft YaHei, sans-serif";
    g.fillText(value, 82, y, 710);
  }
  line("Boss.skill   /   OFFICE BUGS DEPT.", 120, 30);
  line(card.title, 260, 69, "#d93616");
  line(card.joke, 345, 34);
  line(
    card.codes.slice(0, 6).join("    ") + (card.codes.length > 6 ? " …" : ""),
    430,
    30,
  );
  line("itguyvv.github.io/distill-your-boss", 532, 26);
  await $("logo").decode();
  g.drawImage($("logo"), 804, 142, 314, 314);
  return c;
}
$("save").onclick = async () => {
  try {
    (await drawCard(result.card)).toBlob((b) =>
      download(b, "boss-receipt.png"),
    );
  } catch {
    set(
      "status",
      "Use the hosted page for PNG export.",
      "请在在线版下载小票。",
    );
  }
};
sample();
render();
