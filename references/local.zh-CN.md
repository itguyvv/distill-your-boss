# 本地命令与文件

需要 Node.js 18 或更新版本。在项目根目录中用 Git Bash 运行。命令从标准输入读取 UTF-8 数据。

## 塑造自己的领导

```bash
node scripts/boss.js roles --zh
node scripts/boss.js create --zh < examples/manager.zh-CN.json
```

用 id 指定岗位，例如 video。没有覆盖的字段会采用对应语言的预设。完全自定义时将 id 设为 custom，自行填写下列七项，每项不超过 360 字符。导出前清理内部信息。

| 字段 | 说明 |
|---|---|
| role | 岗位，包括自定义职位名 |
| goal | 团队目标 |
| style | 指导、沟通和决策风格 |
| trigger | 情景条件 |
| action | 优先考虑的做法 |
| exception | 哪些情况下必须转人工 |
| owner | 转交给谁做最终决定 |

导出的 SKILL.md 是建议型角色。安装多份时请给每份分配唯一的目录，并将头部 name 改成对应的英文目录名。模板不包含任何真实成功记录。

## 案例学习和运行

- profile、export、replay 读取 examples/team.json，分别提取规则、生成工作指南和回放留出案例。每条观测包括唯一编号、条件、行动、结果和可选例外。
- learn 记录案例。diff 对比候选。publish 需要明确确认、当前基线和每条可用规则的独立正反测试。decide 对照生效版本和最新证据决定是否给出建议。rollback 选择旧版本，不会消除新反例。
- plan 读取 examples/project.json，按优先顺序检查完整任务和前置依赖。dispatch 写本地看板，complete 要求验收证据。board、review、history 无需输入。
- screen 读取 examples/approval.json，模拟核对同案累计、类别、授权和预算。无法自行核实输入，不执行实际付款。
- worker.js 处理逐行 JSON 事件。digest.js 3600 每小时输出一次复核内容，停止进程即结束。

本地记录默认写入工作目录下 private/team，未加密。请将 BOSS_HOME 指向可信的私有目录。不要向网页目录、Git 仓库或外部系统公开敏感记录。详细示例见[英文接口说明](local.md)。

详见[持续学习与交接](learning.zh-CN.md)。排期和派工可传入 ownerCapacity，为每位负责人指定整数人日，缺人即报错。
