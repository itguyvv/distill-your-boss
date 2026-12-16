// The pinned GGUF is fetched only on request. No prompts leave the browser.
const modelURL =
  "https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/9217f5db79a29953eb74d5343926648285ec7e67/qwen2.5-0.5b-instruct-q4_k_m.gguf";
const sha = "74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db";
let engine;
async function loadGGUF(file, signal, progress) {
  const { Wllama } = await import("../vendor/wllama.js");
  let cache;
  try {
    cache = await caches.open("boss-model-v1");
  } catch {}
  if (!file) file = await (await cache?.match(modelURL))?.blob();
  let downloaded = false;
  if (!file) {
    const r = await fetch(modelURL, {
      signal,
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
    if (!r.ok) throw Error("network");
    const stream = r.body.getReader(),
      chunks = [];
    let size = 0;
    while (true) {
      const { done, value } = await stream.read();
      if (done) break;
      size += value.length;
      if (size > 491400032) throw Error("size");
      chunks.push(value);
      progress(Math.floor((size / 491400032) * 100));
    }
    file = new Blob(chunks);
    downloaded = true;
  }
  if (file.size !== 491400032) throw Error("Wrong file");
  const hash = new Uint8Array(
    await crypto.subtle.digest("SHA-256", await file.arrayBuffer()),
  );
  if (Array.from(hash, (n) => n.toString(16).padStart(2, "0")).join("") !== sha)
    throw Error("Checksum");
  if (downloaded)
    try {
      await cache?.put(modelURL, new Response(file));
    } catch {}
  signal.throwIfAborted();
  const instance = new Wllama(
    {
      "single-thread/wllama.wasm": new URL(
        "../vendor/wllama.wasm",
        import.meta.url,
      ).href,
    },
    {
      suppressNativeLog: true,
      logger: { debug() {}, log() {}, warn() {}, error() {} },
    },
  );
  await instance.loadModel([file], {
    n_threads: 1,
    n_ctx: 3072,
    n_batch: 128,
    seed: 42,
  });
  return instance;
}
export async function generate(
  messages,
  file,
  signal,
  progress,
  onText,
  limit = 220,
) {
  engine ??= await loadGGUF(file, signal, progress);
  signal.throwIfAborted();
  return engine.createChatCompletion(messages, {
    nPredict: limit,
    sampling: { temp: 0 },
    abortSignal: signal,
    onNewToken: (_, __, s) => onText(s),
  });
}
