# 访谈生成 AI 领导

[开始访谈](https://itguyvv.github.io/distill-your-boss/ai.html#zh) · [English](interview.md)

1. 选一个虚构案例，或讲一次脱敏的真实决定。说清当时的取舍。
2. 回答 AI 的追问，补充什么情况必须停下、找谁拍板。
3. 逐项检查七个字段，删掉虚构事实和不安全指令。用反例试问，再下载 SKILL.md。草稿仅供参考，没有审批权。

**在线页面**只在浏览器报告当前语言的 [LanguageModel](https://developer.chrome.com/docs/ai/prompt-api) 已就绪时提供内置模型直连。否则每轮把提示词复制到自己的 AI 助手，再把回答粘回网页。外部助手按其自身政策处理数据。网页不需要密钥。刷新或切换语言会重置访谈。

## 在本机直接对话

准备 Node 20+ 和已启动的本地模型服务，需要兼容 OpenAI 聊天接口且无需鉴权。在仓库根目录的 PowerShell 中运行以下命令，模型名换成已安装的名称。

```powershell
$env:BOSS_MODEL = "qwen2.5:7b"
node scripts/interview.cjs
```

macOS 或 Linux 可运行 `BOSS_MODEL=qwen2.5:7b node scripts/interview.cjs`。打开[本机访谈页](http://127.0.0.1:18736/ai.html#zh)。程序将提示词发给本机 127.0.0.1 的 /v1/chat/completions，默认端口 11434。其他端口可在启动前设置 BOSS_PORT。请确认模型服务自身也在本地处理数据。按 Ctrl+C 关闭程序。草稿校验失败时可以修正返回的 JSON，或切换到复制粘贴模式。
