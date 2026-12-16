# Design notes · 设计说明

**Product rule**　Make fun of the process. Give the person a useful next sentence.<br>
**产品原则**　拿流程开玩笑，给当事人留一句有用的话。

### Local pipeline · 本地处理

1. `scripts/rules.js` pairs each signal with an English and Chinese label and a question. A group of three maps to one fictional character. IDs follow array position. Append new groups to preserve published codes.
2. `scripts/engine.js` records the first match per rule per line. It skips selected nearby negations and explicit resolutions. Every line votes once per matching rule. Highest group total wins, earliest group breaks ties. These are editorial defaults.
3. `scripts/playbook.js` adds management methods. Exported Markdown drops the raw text. The JSON profile keeps line numbers and labels repeated matches. Repetition can include copy-paste duplicates.
4. `site/app.js` draws a PNG from preset strings. The CLI reads stdin. Both cap input at 12,000 UTF-16 units. A replay freezes the first set of IDs, then reports the intersection and new IDs in a second set.
5. The agent layer in SKILL.md asks for evidence, counterexamples and context. A host model may reason beyond the phrase library. Its outputs vary.

每条规则每行最多记一次，按组累计命中，平票时取靠前一组。每三条规则对应一个虚构称号和一种处理方法。相同句子重复粘贴也会增加次数。编号依赖规则顺序，请勿重排。复测比较两组编号的交集和新增项。输入上限按 UTF-16 计为 12000。技能层由宿主模型结合上下文复核，结果可能变化。

### Evaluation · 验证

Run `node tests/test.js` from the root. The fixtures check expected strings, exceptions, replay, CLI behavior and omission of an example private identifier. They measure implementation consistency on constructed examples. No accuracy or productivity claim follows.

测试使用人工构造样例检查行为是否符合预期，不能据此推算实际准确率。已知限制包括跨行语境、复杂否定、不同地区的表达，以及本应保留的紧急指令。建议按场景补充正例与反例。
