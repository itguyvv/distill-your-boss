# Studio browser dependencies

All code runs from the site origin. These are unmodified distribution files with module extensions renamed for static hosts.

| Package | Pinned package paths | Local files |
|---|---|---|
| [@wllama/wllama 2.3.7](https://www.npmjs.com/package/@wllama/wllama/v/2.3.7) | esm/index.min.js, esm/single-thread/wllama.wasm, LICENCE | wllama.js, wllama.wasm, wllama-LICENSE.txt |
| [pdfjs-dist 5.4.624](https://www.npmjs.com/package/pdfjs-dist/v/5.4.624) | build/pdf.min.mjs, build/pdf.worker.min.mjs, LICENSE | pdf.min.js, pdf.worker.min.js, pdf-LICENSE.txt |
| [fflate 0.8.4](https://www.npmjs.com/package/fflate/v/0.8.4) | umd/index.js, LICENSE | fflate.js, fflate-LICENSE.txt |

The [Qwen model](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF) is downloaded separately on demand. See [the inference guide](../docs/studio.md). The WebAssembly runtime includes [llama.cpp](https://github.com/ggml-org/llama.cpp), distributed under MIT.
