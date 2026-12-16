// Keep original observations immutable. A confirmed partition only changes
// how evidence is grouped for future versions, never the observed outcome.
function key(value) {
  if (
    typeof value !== "string" ||
    !value.trim() ||
    value.length > 360 ||
    /[\u0000-\u001f]/.test(value)
  )
    throw Error("Expected a short nonempty line");
  return value.normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
}
function memory(state) {
  const retired = new Map(),
    labels = new Map();
  for (const split of state.splits || []) {
    retired.set(
      key(split.trigger),
      split.groups.map((g) => g.trigger),
    );
    for (const group of split.groups)
      for (const id of group.ids) labels.set(key(id), group.trigger);
  }
  const events = state.events.map((e) =>
    labels.has(key(e.id)) ? { ...e, trigger: labels.get(key(e.id)) } : e,
  );
  return { events, retired, labels };
}
function refine(state, data, rules) {
  const { trigger, base, groups, confirm, reason } = data;
  if (
    confirm !== true ||
    base !== state.active ||
    !Array.isArray(groups) ||
    groups.length < 2
  )
    throw Error("Confirm the current version and provide at least two groups");
  key(reason);
  const rule = rules.find((r) => key(r.trigger) === key(trigger));
  if (rule?.status !== "review") throw Error("Only split a conflicting rule");
  const used = new Set([
    ...rules.map((r) => key(r.trigger)),
    ...memory(state).retired.keys(),
  ]);
  const remaining = new Set(rule.ids.map(key));
  const parts = groups.map((g) => {
    const name = key(g.trigger);
    if (used.has(name) || !Array.isArray(g.ids) || !g.ids.length)
      throw Error("Use fresh, distinct triggers and nonempty groups");
    used.add(name);
    for (const id of g.ids)
      if (!remaining.delete(key(id)))
        throw Error("Unexpected or repeated case ID");
    return { trigger: g.trigger.trim(), ids: g.ids };
  });
  if (remaining.size) throw Error("Assign every observation exactly once");
  const split = { trigger: rule.trigger, reason, groups: parts, base };
  (state.splits ??= []).push(split);
  return split;
}
function checkNew(state, events) {
  const reserved = new Set(
    state.versions.flatMap((v) => v.check.rows.map((r) => key(r.id))),
  );
  const { retired } = memory(state);
  const known = new Set(state.events.map((e) => key(e.id)));
  for (const e of events) {
    if (reserved.has(key(e.id)))
      throw Error("Published test IDs cannot become training cases");
    if (retired.has(key(e.trigger)) && !known.has(key(e.id)))
      throw Error(
        "Retired trigger. Check the narrower groups before recording evidence",
      );
  }
}
module.exports = { key, memory, refine, checkNew };
