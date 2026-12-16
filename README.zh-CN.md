# Boss.skill · 蒸馏你的领导

[English](README.md) · [**打开网页版，领导先请 →**](https://itguyvv.github.io/distill-your-boss/#zh) · [下载技能](https://github.com/itguyvv/distill-your-boss/releases/latest/download/distill-your-boss.zip) · [18 秒首发视频](https://github.com/itguyvv/distill-your-boss/releases/latest/download/boss-zh.mp4)

> **公司通知**　请全员把自己的工作经验蒸馏成 AI 技能。<br>
> **我**　收到，领导您先请。

粘贴一条脱敏指令，带走一张可以晒的管理小票、一段可以发的回复，还有一份下次接需求时能复用的技能。

[![五位虚构领导轮流接受指令检查](assets/demo-zh.gif)](https://itguyvv.github.io/distill-your-boss/#zh)

### 周五，17:58

> 这个很简单，今天下班前搞定。其他任务也不能耽误。

```diff
- B001   工时靠猜
- B002   先定工期
- B005   零取舍
+ 如果时间冲突，哪项可以顺延？
```

**鉴定结果 · 工期魔术师**　工期还在加载，截止日期已经上线。

[换个领导试试](https://itguyvv.github.io/distill-your-boss/#zh)。内置十条虚构样例。匿名小票只含预设文案、规则编号和项目地址。笑话留给自己，复制回复时不会夹带吐槽。

### 在本地运行

准备 Node.js 18 或更新版本。无需账号、模型密钥或安装依赖。以下命令可在 Git Bash、macOS 和 Linux 终端中运行。

```sh
git clone https://github.com/itguyvv/distill-your-boss.git
cd distill-your-boss
node scripts/boss.js lint < examples/zh.txt
node scripts/boss.js fix < examples/zh.txt
node scripts/boss.js test < examples/replay.txt
node tests/test.js
```

Windows PowerShell 可在项目目录运行 `cmd /c "node scripts/boss.js fix < examples/zh.txt"`。

### 让 AI 助手学会检查需求

[下载压缩包](https://github.com/itguyvv/distill-your-boss/releases/latest/download/distill-your-boss.zip)，将其中的 **distill-your-boss** 文件夹放入助手的技能目录，例如 `~/.codex/skills/` 或 `~/.claude/skills/`。新开会话，试着说“用 distill-your-boss 检查这条需求，帮我写一句能发出去的回复”。下表的斜杠写法是技能内约定的对话简写，各平台的命令入口可能不同。

| 对话简写 | 命令行模式 | 本地输出 |
|---|---|---|
| /distill-boss | distill | 生成带有追问和处理方法的需求复核技能 |
| /boss-lint | lint | 指出命中短语和原始行号 |
| /boss-fix | fix | 最多三个可直接发出的澄清问题 |
| /boss-test | test | 用第二组案例复测，列出重复和新增项 |
| /boss-report | report | 虚构称号、吐槽、规则编号和数量 |

每条消息占一行，两组复测案例之间单独写一行 `---`。文件使用 UTF-8。加 `--json` 输出结构化数据，英文输入可加 `--zh` 强制中文输出。生成的 SKILL.md 请另存到新目录，避免覆盖原始技能。

### 能力边界

网页和命令行共用 30 条双语短语规则与 10 组管理方法。分析在本地进行，无埋点，不会上传输入或请求大模型。网页托管服务可能记录访问请求。使用 AI 助手时，材料按对应平台的数据政策处理，请先脱敏。

短语匹配可能漏掉改写、反讽和上下文。命中只表示有值得核实的地方，不能用来评定员工表现或计算替代概率。[技术说明](docs/design.md) · [贡献一个虚构案例](CONTRIBUTING.md) · [MIT 许可](LICENSE)
