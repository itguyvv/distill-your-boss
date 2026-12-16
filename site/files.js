/* Extract text only. Never execute document relationships, scripts or formulas. */
async function readDocument(file) {
  if (!file || file.size > 5 * 1024 * 1024) throw Error("size");
  const type = file.name.toLowerCase().split(".").pop();
  if (["txt", "md", "csv", "json"].includes(type))
    return new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer(),
    );
  if (type === "pdf") {
    const pdf = await import("../vendor/pdf.min.js");
    pdf.GlobalWorkerOptions.workerSrc = new URL(
      "../vendor/pdf.worker.min.js",
      document.currentScript?.src || new URL("site/files.js", location.href),
    ).href;
    const doc = await pdf.getDocument({
      data: await file.arrayBuffer(),
      isEvalSupported: false,
      stopAtErrors: true,
    }).promise;
    try {
      if (doc.numPages > 60) throw Error("pages");
      const out = [];
      for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const text = (await page.getTextContent()).items
          .map((x) => (x.str || "") + (x.hasEOL ? "\n" : " "))
          .join("");
        if (text.trim()) out.push(text);
      }
      return out.join("\n");
    } finally {
      await doc.destroy();
    }
  }
  if (!["xlsx", "docx"].includes(type)) throw Error("format");
  let total = 0;
  const files = fflate.unzipSync(new Uint8Array(await file.arrayBuffer()), {
    filter: (x) => {
      if (
        !/^(word\/document|xl\/sharedStrings|xl\/worksheets\/sheet\d+)\.xml$/.test(
          x.name,
        )
      )
        return false;
      total += x.originalSize;
      if (total > 12000000 || !x.originalSize) throw Error("size");
      return true;
    },
  });
  function nodes(node, tag) {
    return Array.from(node.getElementsByTagNameNS("*", tag));
  }
  function parse(name) {
    const s = fflate.strFromU8(files[name]);
    if (/<!DOCTYPE|<!ENTITY/i.test(s)) throw Error("xml");
    const doc = new DOMParser().parseFromString(s, "application/xml");
    if (doc.querySelector("parsererror")) throw Error("xml");
    return doc;
  }
  const texts = (n) =>
    nodes(n, "t")
      .map((x) => x.textContent)
      .join("");
  if (type === "docx")
    return nodes(parse("word/document.xml"), "p").map(texts).join("\n");
  const shared = files["xl/sharedStrings.xml"]
    ? nodes(parse("xl/sharedStrings.xml"), "si").map(texts)
    : [];
  const out = [];
  for (const name of Object.keys(files)
    .sort()
    .filter((x) => x.includes("worksheets/"))) {
    for (const row of nodes(parse(name), "row")) {
      const vals = nodes(row, "c").map((c) => {
        if (nodes(c, "f").length) return "";
        const v = nodes(c, "v")[0]?.textContent || "";
        return c.getAttribute("t") === "s" ? shared[Number(v)] : texts(c) || v;
      });
      if (vals.some(Boolean))
        out.push(
          name.split("/").pop() +
            " #" +
            row.getAttribute("r") +
            " · " +
            vals.join(" | "),
        );
    }
  }
  return out.join("\n");
}
