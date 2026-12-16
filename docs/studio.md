# Boss Studio 1.0

[Open Studio](https://itguyvv.github.io/distill-your-boss/studio.html#en) · [Chinese](studio.zh-CN.md)

Choose a role, click **Try this case**, then **Run locally**. Ask a follow-up. Once you know the actual outcome, use **Record what happened**. Later, try “That advice about checkout was wrong”. Select the relevant case, describe the observed result and check Growth.

## Choose a response mode

- **On-device Qwen** downloads the pinned [Qwen2.5 0.5B Instruct Q4_K_M](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/tree/9217f5db79a29953eb74d5343926648285ec7e67) on demand. Allow 491 MB of traffic and additional memory for inference. Desktop recommended. The browser attempts to cache the model. If downloading fails, use the matching GGUF file selector. SHA-256 is 74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db. The model host sees a download request. Inference stays in your browser. A small model can be slow and wrong.
- **Browser AI** appears when the browser reports the chosen language ready. The assistant gets the prior exchange and up to three related observations. Refresh or change role to clear the chat.
- **Rules only** shows a role checklist and checks certain two-task capacity phrases without AI. **Copy** puts a prompt on your clipboard for a separate assistant. Review private information first.
- **Model server** is available via the [loopback bridge](interview.md). Run Node 20+ from the full repository or the complete Studio package. By default it calls a local chat-completions service. An operator may set BOSS_API_BASE to a trusted HTTPS base ending in /v1 and BOSS_API_KEY in the server environment. Requests then leave your device and may cost money. The browser never needs the key. The bridge accepts up to 12 calls a minute and listens only on 127.0.0.1. Do not expose it publicly. GitHub Pages provides no hosted inference endpoint.

## Import, review and reset

Use redacted, trusted documents only. Accepts UTF-8 TXT, Markdown, CSV, JSON, DOCX paragraphs, XLSX cell values and text PDFs. Up to 5 MB, 60 PDF pages, two million extracted characters and 200 nonempty preview lines. No OCR. Formulas, charts, formatting and some fonts may be missing. CSV and JSON are previewed by line. Check against the original.

Select one line and review its trigger and action. “If orders surge, then call the backup” pre-fills both. Unstructured lines need manual editing. Keep unknown outcomes unknown. The browser masks some contact details, never all private facts. No file contents go to a model on selection. Related saved excerpts may be included in later prompts.

Opt-in case storage is unencrypted and separate per browser, role and language. Anyone with access to this browser profile may see it. Turn off persistence to remove the stored copy, then refresh to drop session data. Erase removes the current role. Delete browser site data to clear the model cache. The clipboard and downloads are separate. [Journal handoff and limitations](../references/studio.md).

## Limits

[Download the complete Studio package](https://github.com/itguyvv/distill-your-boss/releases/latest/download/boss-studio.zip). Each built-in exercise has a written role check. A few two-task phrases support exact capacity calculations. AI drafts are labeled separately, and a narrow check may withhold a draft that contradicts a shortfall. Never treat the result as a commitment, approval or payment instruction. [The small-model trial showed repetition and poor choices](../bench/README.md). Review consequential work independently. Share cards contain counts and fixed captions only. Case JSON contains the actual fields and should remain private.
