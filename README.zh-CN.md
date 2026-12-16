<div align="center">

[**English**](README.md) · [**简体中文**](README.zh-CN.md)

[![蒸馏你的领导。提取管理经验、安排任务、预审采购、记录反例和向上管理。](assets/cover-zh.png)](https://itguyvv.github.io/distill-your-boss/#zh)

**[在线体验 ↗](https://itguyvv.github.io/distill-your-boss/#zh)　·　[下载技能 ↓](https://github.com/itguyvv/distill-your-boss/releases/latest/download/distill-your-boss.zip)　·　[18 秒看懂 ▶](https://github.com/itguyvv/distill-your-boss/releases/latest/download/boss-zh.mp4)**

[![CI](https://github.com/itguyvv/distill-your-boss/actions/workflows/test.yml/badge.svg)](https://github.com/itguyvv/distill-your-boss/actions/workflows/test.yml) [![Release](https://img.shields.io/github/v/release/itguyvv/distill-your-boss?color=c53818)](https://github.com/itguyvv/distill-your-boss/releases/latest) [![License](https://img.shields.io/badge/license-MIT-176c52)](LICENSE)

</div>

# Boss.skill · 蒸馏你的领导

**假如你休假一周，团队有哪些事会卡住？** 拿两个做对的决定和一次翻车经历，整理成一份能交接的管理技能。团队可以知道哪些经验能沿用，遇到什么情况必须停下来请示。

适合企业负责人、团队管理者、创业者、员工，以及需要协调人类与 AI 的团队。网页免注册，本地计算。装进 AI 助手后，还可以做访谈、复盘与汇报演练。

## [塑造自己的领导 →](https://itguyvv.github.io/distill-your-boss/#zh-roles)

从 **6 个方向、18 个岗位模板**中选择，或从空白开始。修改岗位、目标、管理风格、触发条件、建议做法、转交条件和最终决策人，导出 SKILL.md。模板是待验证的设定，不会授予实际权限。

| 方向 | 预设岗位 |
|---|---|
| 经营与交付 | 总经理、项目经理、AI 团队负责人 |
| 产品与研发 | 技术总监、研发经理、产品负责人 |
| 销售与服务 | 销售总监、客户成功负责人、客服主管 |
| 内容与增长 | 内容总监、视频制片负责人、增长负责人 |
| 运营与供应链 | 门店经理、生产主管、采购负责人 |
| 组织与财务 | 人力资源主管、财务经理、行政经理 |

## 从交接到复盘，能做这六件事

| 你遇到的事 | 它怎么处理 | 你能带走什么 |
|---|---|---|
| 负责人明天出差 | 归纳历史判断，保留来源，标出反例 | 可复用的 **SKILL.md** |
| 临时插单，工期不变 | 按优先级核算产能，检查任务依赖 | 可排任务、阻塞项、资源缺口 |
| 来了一笔采购 | 合并同案金额，核对给定额度与凭证 | 附原因的预审模拟，不会付款 |
| 领导说两个都要 | 算出差几个人日，列出可选方案 | 能直接修改的请示草稿 |
| 人和 AI 一起干活 | 本地任务板记录负责人、验收证据和依赖 | 定期复核清单与机器可读事件 |
| 旧经验不灵了 | 回放留出的案例，出现反例暂停建议 | 版本差异、历史记录与回滚 |

[![从两次成功到一次失败，再到排期冲突与采购转交的实机演示](assets/demo-zh.gif)](https://itguyvv.github.io/distill-your-boss/#zh)

**先试着让领导改口。** [打开演练页](https://itguyvv.github.io/distill-your-boss/#zh)，点「加一条失败案例」。刚才还在建议推迟周报的 AI 领导，会把决定交回负责人。原来让领导改变主意，只需要一个反例。

## 周四交付挑战

> “退款修复还是周四交。导出功能也顺手加上。”

两项各需两个人日，只剩两个人日。旧版话术检查漏掉了这个冲突。新版排期会明确列出取舍。

```diff
+ A   修复退款     2 人日   建议保留
- B   订单导出     2 人日   等待拍板
```

**建议回复**　周四前两项合计需要 4 人日，目前有 2 人日。建议保留退款修复的原承诺。导出可以顺延吗？如果两项都要按期交付，还需要协调至少 2 人日的并行支持。

## 一分钟上手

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

第一次检查会建议推迟内部周报。记录失败案例后，同样的请求会转人工复核。回滚旧版也不能抹掉新反例。[查看命令与字段说明](references/local.zh-CN.md)。

## 使用边界

- **权限由组织授予。** 预审依赖输入的制度与核验结果。工具无法自行验证身份、占用预算、付款或对外发消息。对外承诺、重大人事决定和资金操作由有权人员负责。
- **经验来自已核对的案例。** 本地按标准化标签聚合记录。自由文本的材料提取交给宿主模型，需要人工核对来源和独立性。
- **本地数据要保管好。** 网页无分析埋点，不上传输入。托管方可能记录页面访问。宿主模型遵循各自的数据政策。单人本地记录未加密，请放在非公开目录。
- **测试数据可复现。** [验证报告](docs/benchmarks.zh-CN.md) 区分工程测试与实际业务效果。

## 继续探索

[管理方法](references/management.zh-CN.md) · [技术设计](docs/design.zh-CN.md) · [命令行与 Agent 接口](references/local.zh-CN.md) · [示例文件](examples/) · [参与贡献](CONTRIBUTING.zh-CN.md) · [MIT 许可](LICENSE)

**专程来吃瓜的同学请走这边。** [打开职场吐槽机](https://itguyvv.github.io/distill-your-boss/office.html#zh)，旧版 30 条规则和匿名小票还在。如果少开了一次会，欢迎点 Star，或者[提交一个能推翻规则的虚构案例](https://github.com/itguyvv/distill-your-boss/issues/new/choose)。
