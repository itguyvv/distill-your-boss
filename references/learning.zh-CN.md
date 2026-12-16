# 让领导记住一次翻车

[English](learning.md) · [本地命令](local.zh-CN.md)

在技能目录用 Git Bash 或 POSIX 终端运行。演练使用独立临时目录，样例中的确认字段只用于这次虚构练习。真实使用时每个团队固定一个私有 BOSS_HOME，单人写入，细分前备份未加密的 state.json。

```bash
export BOSS_HOME="$(mktemp -d)"
node scripts/boss.js learn < examples/team.json
node scripts/boss.js publish < examples/publish.json
node scripts/boss.js decide < examples/request.json
node scripts/boss.js learn < examples/conflict.json
node scripts/boss.js decide < examples/request.json
node scripts/boss.js refine < examples/refine.json
node scripts/boss.js diff
node scripts/boss.js publish < examples/retest.json
node scripts/boss.js decide < examples/request.json
echo '{"trigger":"rush / flexible internal report","exception":false}' | node scripts/boss.js decide
echo '{"trigger":"rush / mandatory filing","exception":false}' | node scripts/boss.js decide
node scripts/boss.js review
node scripts/boss.js handover --zh
```

第一次建议推迟报表。录入逾期后再次询问，改为转交复核。演练假设负责人查过原始记录，确认 E1、E2 是可协商的周报，E4 是强制报送的月报。仅凭样例中的成功或失败不能推断原因。发布后，笼统的急单会返回两种场景供澄清。周报可以建议顺延，监管月报继续转交。

## 怎样长期使用

1. 每次回到相同目录，先用 review 和 diff 查待办和经验变化。记录预期、实际做法、实际结果、匿名来源编号、硬约束。先核对历史触发词，再按用户要求用 learn 记录。未知结果不算成功。系统只能按规范化后的文字匹配，同义词需要人确认。若新反例无法归类，先请示，在确认前暂停使用可能受影响的建议。
2. 遇到冲突，找到决策前就能看见的差异，不能按成败倒推分组。负责人确认后，用 refine 提供当前版本 base、原触发词、原因和至少两个新分组。每个原始编号必须恰好出现一次。新案例要使用细分后的触发词。旧触发词立即停用。命令行暂不支持撤销分组，回滚版本也不会恢复旧触发词。
3. 用独立案例复测，得到明确确认后才能 publish。每条可用建议都需要正例和例外题。被拦下的子场景和停用的宽泛场景，即使 exception 为 false 也要返回 null。已发布的测试编号不能再作训练资料，换编号的重复材料仍需人查。用 history 核实版本。
4. 核实无例外才能向 decide 传入 exception 为 false。若同一细分触发词又发生失败，记录后立即暂停建议。rollback 只切换启用版本，不删除教训。
5. 用 handover 导出交接快照。只有当前版本与最新证据都支持时才保留建议。分享前检查敏感内容，规则变化后重新导出并替换旧文件。网页体验和下载文件不会自动同步团队记录。

它学习的是团队规则。系统不会训练模型权重、后台读取聊天记录或自行扩大权限。
