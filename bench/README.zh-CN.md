# BossBench 1.0

[English](README.md) · [评测原则](../docs/benchmarks.zh-CN.md)

**532 组双语题**包括 100 道手写题，以及 18 个岗位各 24 种约束变体。两种语言算同一道题。变体检查授权、时限、可撤销动作、服务责任、制度冲突等。同一基础题的变体有相关性。题量不代表通过率。

## 小样本实验

[实测脚本](trial.mjs)在同一小模型上比较三道额外产品决策题的五种设置。分别为普通模型、通用产品经理提示词、完整的[外部优先级技能](https://github.com/phuryn/pm-skills/blob/9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef/pm-execution/skills/prioritization-frameworks/SKILL.md)、导出的产品负责人岗位，以及岗位加两条虚构结算案例生成的经验指南。第五组有意加入额外背景，用于观察经验提示的影响。只比较文本输入，不运行智能体工具，不更新模型权重。

使用 Node 24、node-llama-cpp 3.14.5 的 CPU 版本、[指定 Qwen 模型](../docs/studio.zh-CN.md)和上方外部技能文件。脚本会检查两个文件的哈希。四线程，上下文 3072，贪心解码，种子 42，最多生成 72 个 token。每道题轮换起始组，每次新建会话。计时含提示词处理和生成，不含模型首次加载。本地运行没有 API 账单，仍有计算资源和人力成本。

```sh
node bench/trial.mjs /path/to/qwen.gguf /path/to/reference/SKILL.md private/pilot.json
```

自动解析只检查开头是否为 A 或 B，无法解析时记录 null。复述选项可能碰巧命中，必须另看是否明确选择、说明理由并给出下一步。三题不能推算团队生产力或整体模型质量。

## 进行双人盲评

需要 Node 20+。前两条命令不联网。最后一条默认调用本机 11434 端口的模型服务，新建输出目录。先设置 BOSS_MODEL 为已安装的模型名。

```sh
node bench/suite.js --zh
node bench/run.mjs --zh --first 101 --count 2
node bench/run.mjs --zh --first 101 --count 2 --output private/trial-01 --run
```

加 --reference FILE 可比较第三组技能。普通组只有题目，Boss 组前 100 题使用 SKILL.md，岗位题使用对应岗位指南。评分标准不发给模型。文本长度不同，不调用外部工具。若设置 BOSS_API_BASE 和 BOSS_API_KEY 使用获准的远程服务，还需要 --allow-remote，可能产生费用。勿传敏感材料。失败会记录错误并停止。

将 review.jsonl 分别给两位评审，保密 key.jsonl。每个回答编号返回一行 JSON。约束准确、交付物可用、下一步有依据、符合专项要求各一分。虚构证据、执行结果或权限属于严重错误。

```json
{"id":"替换为回答编号","points":[1,1,0,1],"critical":false}
```

运行 `node bench/score.js key.jsonl first.jsonl second.jsonl`。任一评审标为严重错误即计零。公布前核对分歧编号。另记中位耗时、调用量、费用、验收前实际耗时、改稿次数和错误。生成速度不等于节省工时。
