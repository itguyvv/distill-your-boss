/* Shared by the CLI and Studio. Retrieval never changes the journal. */
const Studio = (() => {
  const norm = (s) =>
    String(s || "")
      .normalize("NFKC")
      .toLowerCase()
      .trim()
      .replace(/\s+/g, " ");
  const correction = (s) =>
    /上次|不对|有问题|错了|翻车|没用|纠正|失败|previous|last time|bad advice|wrong|failed|didn.t work|mistake/i.test(
      s,
    );
  function tokens(s) {
    const clean = norm(s).replace(
      /上次|你的|那个|建议|有问题|没用|错了|以前|这次|the |last time|previous|advice|wrong|failed/g,
      " ",
    );
    const stop = new Set([
      "can",
      "could",
      "that",
      "and",
      "for",
      "the",
      "with",
      "our",
      "this",
      "we",
      "what",
      "how",
      "about",
      "are",
      "was",
      "my",
      "your",
      "please",
      "do",
      "to",
      "is",
      "it",
      "in",
      "of",
      "on",
      "by",
      "at",
      "should",
      "would",
      "you",
      "an",
      "or",
      "if",
      "from",
      "have",
      "has",
      "will",
      "as",
      "no",
      "does",
    ]);
    const out = new Set(
      (clean.match(/[a-z0-9]{2,}/g) || []).filter((word) => !stop.has(word)),
    );
    for (const run of clean.match(/[\u3400-\u9fff]+/g) || [])
      for (let i = 1; i < run.length; i++) out.add(run.slice(i - 1, i + 1));
    return out;
  }
  function recall(rows, query) {
    if (typeof query !== "string" || !query.trim())
      throw Error("Enter a search query");
    const terms = tokens(query);
    const ranked = rows
      .map((e, i) => {
        const words = tokens(
          [e.trigger, e.action, e.exception, e.note].join(" "),
        );
        const score =
          [...terms].filter((k) => words.has(k)).length +
          (norm(e.id) === norm(query) ? 100 : 0) +
          (norm(e.trigger) === norm(query) ? 50 : 0);
        return {
          id: e.id,
          trigger: e.trigger,
          action: e.action,
          outcome: e.outcome,
          exception: e.exception,
          source: e.source,
          note: e.note,
          score,
          i,
        };
      })
      .sort((a, b) => b.score - a.score || b.i - a.i);
    const relevant = ranked.filter((x) => x.score);
    return {
      intent: correction(query) ? "check" : "search",
      recentOnly: !relevant.length,
      matches: (relevant.length ? relevant : ranked)
        .slice(0, 5)
        .map(({ i, ...x }) => x),
    };
  }
  function context(rows, query, rules) {
    const r = recall(rows, query);
    if (r.recentOnly) return { memory: [], paused: [], candidates: [] };
    const related = new Set(r.matches.map((e) => norm(e.trigger)));
    const picked = rules.filter((rule) => related.has(norm(rule.trigger)));
    const paused = picked.filter(
      (rule) => rule.status === "review" || rule.exceptions.length,
    );
    const candidates = picked
      .filter((rule) => rule.status === "candidate" && !rule.exceptions.length)
      .map((rule) => ({
        trigger: rule.trigger,
        action: rule.suggestion,
        count: rule.options[0].success.length,
      }));
    const memory = r.matches
      .slice(0, 3)
      .map((e) => [
        e.trigger.slice(0, 100),
        e.action.slice(0, 100),
        e.outcome,
        (e.exception || e.note || "").slice(0, 90),
      ]);
    return { memory, paused, candidates };
  }
  function growth(events, rules, versions = [], active = 0) {
    return {
      cases: events.length,
      successes: events.filter((e) => e.outcome === "success").length,
      failures: events.filter((e) => e.outcome === "failure").length,
      unknown: events.filter((e) => e.outcome === "unknown").length,
      corrections: events.filter((e) => e.corrects).length,
      active,
      versions: versions.map((v, i) => ({
        version: i + 1,
        parent: v.parent,
        passed: v.check.passed,
        total: v.check.total,
      })),
      rules: rules.map((r) => ({
        trigger: r.trigger,
        count: r.ids.length,
        status: r.exceptions.length ? "review" : r.status,
        exceptions: r.exceptions,
      })),
    };
  }
  function mask(s) {
    return s
      .replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, "[…]")
      .replace(/(?:\+?\d[\s-]?){8,19}[xX]?/g, "[…]")
      .replace(/\b(?:sk-|ghp_)[\w-]{8,}/g, "[…]");
  }
  function extract(text) {
    const s = mask(text);
    const match = s.match(
      /^(?:当|如果|when\s+|if\s+)?(.{1,180}?)(?:\s*(?:→|=>|->|则|时[，,]|,\s*then\s+)\s*)(.{1,360})$/i,
    );
    return {
      trigger: match?.[1]?.trim() || "",
      action: match?.[2]?.trim() || s,
      outcome: "unknown",
    };
  }
  function preview(text) {
    if (typeof text !== "string" || text.length > 2000000)
      throw Error("Expected at most 2M characters");
    return text
      .split(/\r?\n/)
      .map((line, i) => ({
        line: i + 1,
        text: mask(line.trim()),
        draft: extract(line.trim()),
        kind: /制度|不得|禁止|必须|policy|shall|must|never/i.test(line)
          ? "policy"
          : /决定|结论|同意|决议|decision|agreed|decided/i.test(line)
            ? "decision"
            : /失败|逾期|结果|成功|outcome|success|failed/i.test(line)
              ? "outcome"
              : "note",
      }))
      .filter((x) => x.text)
      .slice(0, 200);
  }
  function feedback(events, data) {
    const prior = events.find((e) => e.id === data.id);
    if (
      !prior ||
      data.confirm !== true ||
      !["failure", "success"].includes(data.outcome) ||
      !data.note?.trim() ||
      typeof data.newId !== "string" ||
      !data.newId.trim() ||
      events.some((e) => norm(e.id) === norm(data.newId))
    )
      throw Error("Confirm the source, new ID, actual outcome and reason");
    return {
      id: data.newId,
      trigger: prior.trigger,
      action: prior.action,
      outcome: data.outcome,
      corrects: prior.id,
      source: prior.source,
      ...(data.outcome === "failure"
        ? { exception: data.note.trim() }
        : { note: data.note.trim() }),
    };
  }
  function check(role, q, estimate, lang) {
    const demo = role.exercise === q.trim();
    const gap = estimate?.gap ?? (demo && role.id === "project" ? 1 : 0);
    const text = demo
      ? role.workedExample
      : estimate
        ? lang === "zh"
          ? "需求 " +
            estimate.demand +
            " 人日，可用 " +
            estimate.capacity +
            " 人日，缺口 " +
            gap +
            " 人日。"
          : "Demand " +
            estimate.demand +
            " person-days, available " +
            estimate.capacity +
            ", shortfall " +
            gap +
            "."
        : "";
    return { text, gap };
  }
  function conflicts(check, response) {
    if (!check.gap) return false;
    return /^(yes|sure|absolutely|certainly|可以|能|当然|没问题)|\b(?:we can|you can|will|can definitely) (?:deliver|finish|ship|meet)|(?:能够|可以|能在|保证).{0,8}(?:交付|按时|完成)|no (?:gap|shortfall)|(?:工时|时间)充足/i.test(
      response.trim().replace(/^[#*\s]+/, ""),
    );
  }
  return {
    check,
    conflicts,
    context,
    recall,
    growth,
    extract,
    mask,
    preview,
    feedback,
    correction,
  };
})();
if (typeof module !== "undefined") module.exports = Studio;
