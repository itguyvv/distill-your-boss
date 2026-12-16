# Interview a manager

[Open the interview](https://itguyvv.github.io/distill-your-boss/ai.html#en) · [Chinese](interview.zh-CN.md)

1. Pick a fictional example or replace it with a redacted decision. Include the trade-off.
2. Answer the follow-up. Name an exception and the person who decides.
3. Review all seven fields. Try a counterexample before downloading SKILL.md. This is an advisory draft. Check for invented facts and unsafe instructions.

**On GitHub Pages** the page offers direct browser inference only if the browser reports a ready [LanguageModel](https://developer.chrome.com/docs/ai/prompt-api) for your language. Otherwise, copy each prompt to your own assistant and paste its reply back. Your assistant's data policies apply. No API key is requested. Changing languages or refreshing resets your work.

## Direct local inference

From a checkout of this repository with Node 20+ and a running local model that accepts unauthenticated OpenAI-compatible chat completions, run the following in PowerShell. Replace the example name with your installed model.

```powershell
$env:BOSS_MODEL = "qwen2.5:7b"
node scripts/interview.cjs
```

On macOS/Linux use `BOSS_MODEL=qwen2.5:7b node scripts/interview.cjs`. Open [the local interview](http://127.0.0.1:18736/ai.html#en). The bridge sends prompts to 127.0.0.1 on port 11434 at /v1/chat/completions. Set BOSS_PORT before starting to use another port. Check that your model server keeps data local. Stop with Ctrl+C. If the draft fails validation, correct the returned JSON or switch to copy and paste.
