// Optional loopback-only bridge. Requires Node 18+ and a local chat-completions model.
const http = require("node:http"),
  fs = require("node:fs"),
  path = require("node:path");
const host = "127.0.0.1:18736",
  origin = "http://" + host;
const model = process.env.BOSS_MODEL;
if (!model) throw Error("Set BOSS_MODEL to your installed model name");
const port = Number(process.env.BOSS_PORT || 11434);
if (!Number.isInteger(port) || port < 1 || port > 65535)
  throw Error("Invalid model port");
const files = [
  "/ai.html",
  "/scripts/roles.js",
  "/site/ai.js",
  "/site/ai.css",
  "/site/lab.css",
  "/assets/manager.webp",
  "/assets/boss.webp",
];
http
  .createServer(async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Frame-Options", "DENY");
    const fail = (code) => {
      res.writeHead(code);
      res.end();
    };
    if (req.headers.host !== host) return fail(403);
    if (req.method === "GET" && files.includes(req.url)) {
      const ext = path.extname(req.url).slice(1);
      res.setHeader(
        "Content-Type",
        ext === "webp"
          ? "image/webp"
          : "text/" + (ext === "js" ? "javascript" : ext) + "; charset=utf-8",
      );
      return fs
        .createReadStream(path.join(__dirname, "..", req.url))
        .on("error", () => fail(404))
        .pipe(res);
    }
    if (
      req.url !== "/interview" ||
      req.method !== "POST" ||
      req.headers.origin !== origin ||
      req.headers["content-type"] !== "text/plain"
    )
      return fail(403);
    try {
      let data = "";
      req.setEncoding("utf8");
      for await (const chunk of req) {
        data += chunk;
        if (data.length > 16000) return fail(413);
      }
      const out = await fetch(
        "http://127.0.0.1:" + port + "/v1/chat/completions",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          redirect: "error",
          signal: AbortSignal.timeout(120000),
          body: JSON.stringify({
            model,
            stream: false,
            temperature: 0.2,
            max_tokens: 1200,
            messages: [{ role: "user", content: data }],
          }),
        },
      );
      if (!out.ok) return fail(502);
      const response = (await out.json()).choices[0].message.content;
      if (typeof response !== "string" || !response.trim()) return fail(502);
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.end(response);
    } catch {
      fail(502);
    }
  })
  .listen(18736, "127.0.0.1", () =>
    console.log(origin + "/ai.html#en", origin + "/ai.html#zh"),
  );
