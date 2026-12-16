# 一分钟上手

**网页**　[直接试玩](https://itguyvv.github.io/distill-your-boss/#zh)。改掉样例，拖动工时，加一笔关联采购。刷新会清空草稿。导出的决策文件可能包含输入，请先脱敏。

**AI 助手**　[下载 ZIP](https://github.com/itguyvv/distill-your-boss/releases/latest/download/distill-your-boss.zip)，解压后把完整的 `distill-your-boss` 文件夹放到技能目录，例如 `~/.codex/skills/` 或 `~/.claude/skills/`。新开会话，直接提需求。

> 用 distill-your-boss 采访我，找出我休假时团队最容易卡住的决定。一次问一个问题，最后整理成交接技能。记得追问失败案例。
>
> 下周只有一个工程师和一个数据 Agent。帮我排期，保留对外承诺，列出哪些变更需要我拍板。

**命令行**　Node.js 18 及以上，无需安装依赖。示例适用于 Git Bash、macOS 和 Linux。

```bash
git clone https://github.com/itguyvv/distill-your-boss.git
cd distill-your-boss
node scripts/boss.js profile < examples/team.json
node scripts/boss.js plan < examples/project.json
node scripts/boss.js screen < examples/approval.json
node scripts/boss.js replay < examples/team.json
```

Windows PowerShell 可用 `cmd /c "node scripts/boss.js plan < examples/project.json"`。

## 看它学会一条经验，再亲手推翻

在全新的演练目录中运行。以下操作会写入本地记录。每次演练使用新的 `BOSS_HOME`。示例确认文件仅用于发布虚构团队的本地建议版本。

```bash
node scripts/boss.js learn < examples/team.json
node scripts/boss.js diff
node scripts/boss.js publish < examples/publish.json
node scripts/boss.js decide < examples/request.json
node scripts/boss.js learn < examples/conflict.json
node scripts/boss.js decide < examples/request.json
```

第一次检查会建议推迟内部周报。记录失败案例后，同样的请求会转人工复核。回滚旧版也不能抹掉新反例。[查看命令与字段说明](../references/local.zh-CN.md)。

## 使用边界

- **权限由组织授予。** 预审依赖输入的制度与核验结果。工具无法自行验证身份、占用预算、付款或对外发消息。对外承诺、重大人事决定和资金操作由有权人员负责。
- **经验来自已核对的案例。** 本地按标准化标签聚合记录。自由文本的材料提取交给宿主模型，需要人工核对来源和独立性。
- **本地数据要保管好。** 网页无分析埋点，不上传输入。托管方可能记录页面访问。宿主模型遵循各自的数据政策。单人本地记录未加密，请放在非公开目录。
- **测试数据可复现。** [验证报告](benchmarks.zh-CN.md) 区分工程测试与实际业务效果。
