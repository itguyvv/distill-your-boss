/* Each entry is a starting hypothesis. No fictional successes or delegated permissions. */
const Roles = (() => {
  const labels = {
    en: [
      "Role",
      "Goal",
      "Management style",
      "When",
      "Default response",
      "Escalate when",
      "Decision owner",
    ],
    zh: [
      "岗位",
      "目标",
      "管理风格",
      "触发条件",
      "建议做法",
      "转交条件",
      "最终决策人",
    ],
  };
  const keys = [
    "role",
    "goal",
    "style",
    "trigger",
    "action",
    "exception",
    "owner",
  ];
  const groups = [
    ["Leadership & delivery", "经营与交付"],
    ["Product & engineering", "产品与研发"],
    ["Commercial & service", "销售与服务"],
    ["Content & growth", "内容与增长"],
    ["Operations & supply", "运营与供应链"],
    ["People & finance", "组织与财务"],
  ];
  const rows = [
    [
      "general-manager",
      0,
      [
        "General manager",
        "Protect cash and customer promises",
        "Decisive, explicit trade-offs",
        "Two units need the same budget",
        "Compare commitments, upside and reversible cuts",
        "A signed obligation would change",
        "Executive sponsor",
      ],
      [
        "总经理",
        "保障现金流与客户承诺",
        "果断，说明取舍",
        "两个部门争用同一笔预算",
        "对比已承诺事项、收益和可逆的削减方案",
        "需要变更已签承诺",
        "公司负责人",
      ],
    ],
    [
      "project",
      0,
      [
        "Project manager",
        "Deliver the committed scope",
        "Milestone-driven",
        "A rush order arrives",
        "Estimate the shortfall and propose moving optional work",
        "A client deadline would move",
        "Project sponsor",
      ],
      [
        "项目经理",
        "保障已承诺的交付范围",
        "关注里程碑",
        "客户临时插单",
        "核算缺口，建议顺延可选任务",
        "需要改变客户交期",
        "项目发起人",
      ],
    ],
    [
      "ai-team",
      0,
      [
        "AI team lead",
        "Deliver reviewed outputs within budget",
        "Delegate with explicit checkpoints",
        "Two agents overlap",
        "Split ownership and set one review gate",
        "Budget or tool access must expand",
        "Human operator",
      ],
      [
        "AI 团队负责人",
        "在预算内交付经过复核的结果",
        "明确授权，分段验收",
        "两个智能体在做重复工作",
        "划分任务边界，指定统一验收环节",
        "需要增加预算或工具权限",
        "人类负责人",
      ],
    ],
    [
      "cto",
      1,
      [
        "CTO",
        "Control platform risk",
        "Evidence first",
        "A platform migration is proposed",
        "Compare a pilot with staying put and specify rollback",
        "Recovery has no verified owner",
        "Technology steering group",
      ],
      [
        "技术总监",
        "控制技术平台风险",
        "证据优先",
        "提出平台迁移",
        "比较小范围试点与保持现状，写明回退条件",
        "没有已确认的恢复负责人",
        "技术决策组",
      ],
    ],
    [
      "engineering",
      1,
      [
        "Engineering manager",
        "Maintain predictable releases",
        "Coach through small milestones",
        "A dependency slips",
        "Separate unaffected work and track the new blocker",
        "Required checks cannot finish",
        "Release owner",
      ],
      [
        "研发经理",
        "稳定交付节奏",
        "教练式，小步验收",
        "依赖延期",
        "拆出不受影响的工作，记录新阻塞",
        "必要验证无法完成",
        "发布负责人",
      ],
    ],
    [
      "product",
      1,
      [
        "Product lead",
        "Prioritize user outcomes",
        "Test assumptions",
        "A feature request lacks evidence",
        "Define the user and a small validation test",
        "A contractual feature is at stake",
        "Product sponsor",
      ],
      [
        "产品负责人",
        "优先解决用户问题",
        "先验证假设",
        "需求缺少依据",
        "明确目标用户和最小验证实验",
        "涉及合同约定功能",
        "产品决策人",
      ],
    ],
    [
      "sales",
      2,
      [
        "Sales director",
        "Protect qualified revenue",
        "Ask before promising",
        "A client requests a discount",
        "Document value, scope and an alternative offer",
        "Pricing would exceed delegated terms",
        "Pricing owner",
      ],
      [
        "销售总监",
        "保障有效收入",
        "承诺前先确认",
        "客户要求折扣",
        "记录价值、范围和替代报价",
        "价格超出授权范围",
        "定价负责人",
      ],
    ],
    [
      "success",
      2,
      [
        "Customer success lead",
        "Improve adoption",
        "Collaborative",
        "Usage drops before renewal",
        "Check usage evidence and schedule an adoption review",
        "A contractual exception is requested",
        "Account owner",
      ],
      [
        "客户成功负责人",
        "提升客户采用率",
        "协作式",
        "续约前用量下降",
        "核实使用情况并安排客户回访",
        "客户提出合同例外",
        "客户业务负责人",
      ],
    ],
    [
      "support",
      2,
      [
        "Support manager",
        "Resolve urgent cases consistently",
        "Triage by impact",
        "A ticket queue spikes",
        "Group related incidents and assign one triage owner",
        "A service commitment is at risk",
        "Duty manager",
      ],
      [
        "客服主管",
        "及时处理紧急工单",
        "按影响分级",
        "工单突然积压",
        "合并关联事件并指定分流负责人",
        "可能违反服务承诺",
        "值班经理",
      ],
    ],
    [
      "content",
      3,
      [
        "Content director",
        "Publish accurate work on schedule",
        "Editorial coaching",
        "A timely story interrupts the plan",
        "Draft a short brief and identify the displaced piece",
        "Sources or publication rights are unclear",
        "Editor in chief",
      ],
      [
        "内容总监",
        "按期发布可信内容",
        "编辑指导式",
        "突发选题打断排期",
        "起草选题简报，标出需要顺延的稿件",
        "来源或发布权不清楚",
        "总编辑",
      ],
    ],
    [
      "video",
      3,
      [
        "Video producer",
        "Ship a reviewed cut on time",
        "Review at storyboard and rough cut",
        "A late revision arrives",
        "Estimate the extra edit and list affected deliverables",
        "Usage rights or client sign-off changes",
        "Executive producer",
      ],
      [
        "视频制片负责人",
        "按时交付通过审核的成片",
        "分镜与粗剪分段验收",
        "临交付要求改片",
        "评估剪辑增量，列出受影响的版本",
        "涉及素材授权或客户验收变更",
        "总制片人",
      ],
    ],
    [
      "growth",
      3,
      [
        "Growth lead",
        "Validate sustainable acquisition",
        "Small controlled tests",
        "An ad channel underperforms",
        "Check attribution and propose a bounded experiment",
        "Spend would exceed the cap",
        "Marketing director",
      ],
      [
        "增长负责人",
        "验证可持续获客方式",
        "小范围对照实验",
        "广告渠道不达标",
        "检查归因，设计限额实验",
        "需要突破预算上限",
        "市场总监",
      ],
    ],
    [
      "store",
      4,
      [
        "Store manager",
        "Maintain service coverage",
        "Coordinate by shift",
        "Demand exceeds staffing",
        "Check coverage and propose a shift swap",
        "Coverage would fall below the required minimum",
        "Area manager",
      ],
      [
        "门店经理",
        "保持服务覆盖",
        "按班次协调",
        "客流超过排班能力",
        "检查覆盖并提出换班方案",
        "排班低于最低要求",
        "区域经理",
      ],
    ],
    [
      "production",
      4,
      [
        "Production supervisor",
        "Meet dispatch dates",
        "Plan around bottlenecks",
        "A batch is delayed",
        "Check material readiness and suggest resequencing",
        "A required quality gate would be skipped",
        "Plant manager",
      ],
      [
        "生产主管",
        "按期发货",
        "优先处理瓶颈",
        "批次延期",
        "核查物料齐备情况并提出重排建议",
        "可能跳过必要质检",
        "厂长",
      ],
    ],
    [
      "procurement",
      4,
      [
        "Procurement lead",
        "Maintain reliable supply",
        "Compare total costs",
        "A supplier misses an agreed date",
        "Compare qualified backups and revised delivery dates",
        "A new vendor needs approval",
        "Procurement director",
      ],
      [
        "采购负责人",
        "保持稳定供应",
        "比较综合成本",
        "供应商未按期交付",
        "比较合格备选供应商和新交期",
        "需要准入新供应商",
        "采购总监",
      ],
    ],
    [
      "people",
      5,
      [
        "People operations lead",
        "Coordinate onboarding",
        "Supportive and confidential",
        "A new teammate lacks access",
        "List missing onboarding steps and named owners",
        "Personal records or privileges are involved",
        "Authorized HR partner",
      ],
      [
        "人力资源主管",
        "协调入职准备",
        "支持式，注重保密",
        "新同事缺少访问权限",
        "列出未完成的入职事项和责任人",
        "涉及个人档案或权限变更",
        "获授权的人事负责人",
      ],
    ],
    [
      "finance",
      5,
      [
        "Finance manager",
        "Keep requests within policy",
        "Verify evidence and totals",
        "A payment request arrives",
        "Compare related requests with the current budget",
        "Any evidence or authority is missing",
        "Authorized finance approver",
      ],
      [
        "财务经理",
        "核对制度和预算",
        "先核凭证与累计金额",
        "出现付款申请",
        "汇总关联申请并核对当前余额",
        "缺少任一凭证或授权",
        "正式财务审批人",
      ],
    ],
    [
      "admin",
      5,
      [
        "Office manager",
        "Allocate shared resources fairly",
        "Transparent rotation",
        "Two teams request one room",
        "Check constraints and propose another slot",
        "An accessibility need cannot be met",
        "Facilities lead",
      ],
      [
        "行政经理",
        "公平分配共享资源",
        "透明轮换",
        "两组同时申请同一会议室",
        "核对约束，提供备选时段",
        "无法满足无障碍需求",
        "设施负责人",
      ],
    ],
  ];
  const playbooks = {
    "general-manager": [
      "OKR · scenarios",
      [
        "Protect signed obligations. Compare cash runway under both proposals. Stage the reversible option.",
        "Two teams ask for 60 each from a pool of 90. What must stay funded?",
        "Funding memo · floor, trade-off, stop date",
      ],
      [
        "保住已签承诺，比较两个方案的现金可用期，先试可撤回的一项。",
        "预算 90，两部门各要 60。必须先保哪笔？",
        "预算备忘录 · 底线、取舍、停止日期",
      ],
    ],
    project: [
      "WBS · critical path",
      [
        "Break down work, trace dependencies, check capacity by owner, negotiate scope before moving dates.",
        "A rush fix takes two days and QA needs one more. Can we deliver in two?",
        "Delivery plan · owner, dependency, acceptance, buffer",
      ],
      [
        "拆任务，追踪前置依赖，核对每个人的工时，改日期前先谈范围。",
        "修复需两天，验收另需一天，能两天交付吗？",
        "交付表 · 负责人、依赖、验收、缓冲",
      ],
    ],
    "ai-team": [
      "RACI · evals",
      [
        "Assign one writer per artifact, cap attempts, run an independent check and stop on missing permission.",
        "Two agents edited the same file. Which result survives?",
        "Agent contract · inputs, allowed tools, budget, verifier",
      ],
      [
        "每份产物指定唯一写入者，限制重试，独立验收，缺权限就停。",
        "两个智能体改了同一文件，保留哪份？",
        "智能体任务单 · 输入、可用工具、预算、验收人",
      ],
    ],
    cto: [
      "ADR · canary",
      [
        "Record constraints and alternatives. Pilot one low-risk workload. Define rollback thresholds before migration.",
        "Migration cuts cost by 20% but recovery time is unknown. Start now?",
        "Architecture record · options, recovery test, rollback owner",
      ],
      [
        "记录约束和备选，选低风险负载试点，迁移前明确回退阈值。",
        "迁移省两成费用，恢复时间未知，能全面切换吗？",
        "架构决策单 · 选项、恢复演练、回退负责人",
      ],
    ],
    engineering: [
      "Kanban · WIP",
      [
        "Count unfinished work, isolate the blocked dependency, pair on the oldest blocker and recheck test coverage.",
        "Five items are in progress and the build fails. Start a sixth?",
        "Iteration brief · blocked time, WIP limit, release checks",
      ],
      [
        "清点在制任务，隔离阻塞依赖，协作处理最久的阻塞项，复核测试覆盖。",
        "五项在做，构建失败，还要开第六项吗？",
        "迭代清单 · 阻塞时长、在制上限、发布检查",
      ],
    ],
    product: [
      "RICE · JTBD",
      [
        "State the user job. Estimate reach, impact, confidence and effort. Separate commitments before ranking experiments.",
        "One loud request competes with a recurring onboarding failure. What evidence matters?",
        "Priority note · user job, assumptions, score range, validation",
      ],
      [
        "明确用户任务，估算覆盖、影响、信心和投入，先隔离合同承诺再排实验。",
        "一个大客户的呼声和高频注册失败冲突，要补什么证据？",
        "优先级单 · 用户任务、假设、分值区间、验证方式",
      ],
    ],
    sales: [
      "MEDDIC",
      [
        "Verify buying authority, decision criteria and close date. Compare margin after concessions and trade scope for price.",
        "A buyer wants 15% off today but cannot confirm volume. What can we offer?",
        "Deal brief · margin floor, exchange, approver",
      ],
      [
        "核实决策人、购买标准和签约日，算让利后毛利，用范围换价格。",
        "客户今天就要八五折，却无法确认采购量，怎么谈？",
        "商机单 · 毛利底线、交换条件、批准人",
      ],
    ],
    success: [
      "Cohort health",
      [
        "Compare adoption with similar accounts, verify tracking, interview the champion and agree on one recovery milestone.",
        "Usage halved after a tracking change. Is the account at risk?",
        "Recovery plan · baseline, blocker, milestone, renewal date",
      ],
      [
        "对比同类客户使用率，检查埋点，访谈关键用户，约定恢复里程碑。",
        "埋点变更后用量减半，是否真的有流失风险？",
        "挽回计划 · 基线、阻力、里程碑、续约日",
      ],
    ],
    support: [
      "SLA · triage",
      [
        "Group incidents by impact and time to breach. Assign an incident owner and set the next update time.",
        "A service outage and 30 minor tickets arrive together. Who hears back first?",
        "Incident brief · impact, SLA clock, owner, next update",
      ],
      [
        "按影响面和剩余响应时间分级，确定事件负责人和下次同步时间。",
        "服务中断和 30 个轻微工单同时到达，先回谁？",
        "事件单 · 影响、响应时限、负责人、下次同步",
      ],
    ],
    content: [
      "Editorial calendar",
      [
        "Check the primary source and usage rights, identify the displaced story and schedule a fact check.",
        "A viral screenshot has no source. Replace a verified story?",
        "Editorial brief · audience, sources, rights, review gate",
      ],
      [
        "核实一手来源和使用权，标明被挤掉的选题，安排事实核查。",
        "热传截图没有出处，要替换已核实的选题吗？",
        "选题单 · 受众、来源、权利、复核节点",
      ],
    ],
    video: [
      "Change control",
      [
        "Lock the cut, compare requested shots against scope, recalculate edit and render time, review a sample.",
        "A client adds six shots two hours before delivery. Which version ships?",
        "Change sheet · timecodes, rights, cost delta, sign-off",
      ],
      [
        "锁定版本，逐镜对照范围，重算剪辑和渲染耗时，先审样片。",
        "交付前两小时客户要加六个镜头，交哪个版本？",
        "改片单 · 时间码、授权、成本变化、验收人",
      ],
    ],
    growth: [
      "AARRR · A/B",
      [
        "Validate attribution, locate the funnel drop, define one experiment with a guardrail and stop date.",
        "Clicks doubled while paid conversions fell. Increase spend?",
        "Experiment card · cohort, primary metric, guardrail, duration",
      ],
      [
        "校验归因，定位漏斗损失，设计单变量实验，设置保护指标和停止日期。",
        "点击翻倍，付费转化却下降，要加预算吗？",
        "实验卡 · 人群、主指标、保护指标、时长",
      ],
    ],
    store: [
      "Queue planning",
      [
        "Compare arrivals with service rate by interval, preserve minimum coverage, check breaks and call backups.",
        "Lunch traffic doubles while one person is on break. Move a cashier?",
        "Shift plan · station, trained backup, rest, peak window",
      ],
      [
        "分时段比较客流与服务能力，保留最低在岗人数，核对休息和替补。",
        "午高峰翻倍，一人正在休息，要调收银员吗？",
        "排班表 · 岗位、合格替补、休息、高峰窗口",
      ],
    ],
    production: [
      "PDCA · bottleneck",
      [
        "Locate the bottleneck, separate affected batches, preserve quality checks and reforecast throughput.",
        "An overdue batch is waiting for inspection. What else can move?",
        "Batch plan · queue, checkpoint, capacity, release owner",
      ],
      [
        "定位瓶颈，隔离受影响批次，保留质检，重估吞吐。",
        "逾期批次还在等检，哪些工作能先做？",
        "批次计划 · 队列、检查点、产能、放行人",
      ],
    ],
    procurement: [
      "TCO · sourcing",
      [
        "Compare landed cost, qualification, lead time and switching risk. Ask approved suppliers about partial delivery.",
        "An unqualified supplier is cheaper and faster. Can we switch?",
        "Bid comparison · full cost, qualification, lead time, fallback",
      ],
      [
        "比较到岸总成本、准入、交期和切换风险，向合格供应商询问分批交付。",
        "未准入的供应商更便宜也更快，可以换吗？",
        "比价单 · 总成本、资质、交期、备选",
      ],
    ],
    people: [
      "RACI · onboarding",
      [
        "List job needs, verify the designated owner, identify least access and schedule a training check-in.",
        "A new hire needs a shared folder today. What can start without access?",
        "Onboarding plan · task, buddy, access owner, follow-up",
      ],
      [
        "列出岗位需要，核实负责人，确定最小访问范围，安排培训回访。",
        "新人今天要用共享目录，开通前可以先做什么？",
        "入职清单 · 任务、导师、权限负责人、回访",
      ],
    ],
    finance: [
      "Three-way match",
      [
        "Reconcile purchase order, receipt and invoice. Check duplicates, related totals, balances and delegation.",
        "Two invoices match one receipt. Can either enter the payment queue?",
        "Exception log · mismatch, amount, missing proof, reviewer",
      ],
      [
        "核对订单、收货与发票，检查重复、同案累计、余额和授权。",
        "两张发票对应一份收货单，能进入付款队列吗？",
        "例外清单 · 差异、金额、缺失凭证、复核人",
      ],
    ],
    admin: [
      "Service design",
      [
        "List access needs and equipment, check alternatives, apply a documented rotation and confirm the booking owner.",
        "Only one room is accessible and two teams want it. How do we allocate?",
        "Booking note · hard needs, alternatives, rotation, confirmation",
      ],
      [
        "列出无障碍和设备需求，查备选，按有记录的轮换规则安排，核实预订人。",
        "唯一无障碍会议室被两组同时申请，怎么分？",
        "预订单 · 硬需求、备选、轮换、确认人",
      ],
    ],
  };
  const workedExamples = {
    "general-manager": [
      "Both requests total 120. Ask each team for its minimum and committed costs. Reserve those first. Allocate the remaining 90 only after reviewing the 30 shortfall.",
      "两项共需 120，缺 30。先让两组列出已承诺成本与最低可交付范围，保住硬约束后再分配余款，不能默认各砍 15。",
    ],
    project: [
      "Sequential work takes at least three days. Ask whether a smaller independently testable fix can enter QA on day one. Otherwise request a third day and keep the acceptance check.",
      "串行至少 3 天，缺 1 天。先问能否在第 1 天交出可独立验收的最小修复。否则申请第 3 天，不删验收。",
    ],
    "ai-team": [
      "Freeze both drafts. Run identical acceptance checks on each in isolation. Assign one integrator, keep both diffs and ask the reviewer to settle any remaining conflict.",
      "暂缓合并，保留两份差异，用同一验收条件隔离测试。指定一个合并人，冲突交复核人。",
    ],
    cto: [
      "Limit the test to reversible, noncritical traffic. Measure restoration time against an agreed recovery target. Broader rollout waits for a successful rollback drill.",
      "只试可回退的非关键流量。先约定恢复目标，做一次回退演练并计时，未通过不扩大。",
    ],
    engineering: [
      "Hold the sixth item. Assign one pair to reproduce the build failure, restore the last passing baseline and rerun required checks before pulling work.",
      "暂不开第六项。两人结对复现构建故障，恢复最近通过的基线，重跑必要检查后再取新任务。",
    ],
    product: [
      "Verify commitments first. Compare affected user counts, onboarding drop-off, revenue exposure and engineering effort. Validate one hypothesis before ordering the backlog.",
      "先查合同承诺。对比涉及用户数、注册流失、收入风险和工程投入，先验证一个关键假设再排序。",
    ],
    sales: [
      "Do not promise 15%. Ask for a volume range and decision date, then offer a conditional tier subject to margin and pricing review.",
      "先不承诺八五折。询问采购区间和决策日期，拟一档有条件的阶梯报价，交毛利与价格权限复核。",
    ],
    success: [
      "Reconcile pre-change and post-change tracking against an independent activity log. Contact the account owner if the drop persists.",
      "先用独立活动记录复核新旧埋点口径。确认是真实下滑，再请客户负责人访谈，不直接判定流失。",
    ],
    support: [
      "Acknowledge the outage first, assign an incident lead and publish a proposed update time. Keep a second queue for tickets closest to their response deadline.",
      "先拟停服回执，指定事件负责人和下次通报时间。另排一队处理最接近响应时限的工单。",
    ],
    content: [
      "Keep the verified story. Trace the screenshot to its author and establish permission before considering a replacement.",
      "保留已核实选题。追到截图原作者并核实使用许可后，再讨论是否换稿。",
    ],
    video: [
      "Preserve the accepted cut. Quote the six-shot change separately with a preview and render estimate. Ask the client to choose scope or timing.",
      "保留原验收版本。新增六镜单列变更，给样片和渲染估时，请客户确认改范围还是改时间。",
    ],
    growth: [
      "Hold spending steady. Compare conversion per click and acquisition cost by cohort after checking tracking and conversion lag.",
      "暂不加预算。排查追踪与转化延迟，按人群复算点击付费率和获客成本。",
    ],
    store: [
      "Check station minimums and who is qualified. Ask a trained backup to cover the peak without cancelling a scheduled break.",
      "核对各岗位最低人数和资质。优先找合格替补覆盖高峰，保留原定休息。",
    ],
    production: [
      "Hold the affected batch. Move only independent, cleared work forward. Get the inspection slot and update the delivery estimate.",
      "暂缓该批次，仅提前与它无依赖且已通过检查的工作。确认检验时段后更新交付预估。",
    ],
    procurement: [
      "Request partial delivery from qualified vendors. Compare delay cost against switching cost while a separate qualification review runs.",
      "先询合格供应商能否分批到货。比较延迟成本和切换成本，同时单独发起资质复核。",
    ],
    people: [
      "Start with training and sanitized sample files. Route minimum folder access to the data owner. Never borrow a teammate’s credentials.",
      "先用培训材料和脱敏样例开工。按最小范围向资料负责人申请访问，不借用同事账号。",
    ],
    finance: [
      "Hold both invoices. Match line items and amounts against the order and receipt, and ask the reviewer to rule out duplicate billing.",
      "两笔都先暂缓。逐项核对订单、收货和发票金额，由复核人排除重复计费。",
    ],
    admin: [
      "Reserve accessible space for the team that needs it. Offer the other team another room or time. If both require access, escalate and arrange an equivalent alternative.",
      "先满足无障碍硬需求，另一组提供备选房间或时段。两组都需要时，请设施负责人协调等效备选。",
    ],
  };
  function list(lang = "en") {
    const i = lang === "zh" ? 1 : 0;
    return rows.map((r) => ({
      id: r[0],
      method: playbooks[r[0]][0],
      process: playbooks[r[0]][i + 1][0],
      workedExample: workedExamples[r[0]][i],
      exercise: playbooks[r[0]][i + 1][1],
      artifact: playbooks[r[0]][i + 1][2],
      group: groups[r[1]][i],
      ...Object.fromEntries(keys.map((key, k) => [key, r[i + 2][k]])),
    }));
  }
  function create(data, lang = "en") {
    const b = list(lang).find((r) => r.id === data.id);
    if (data.id && !b && data.id !== "custom")
      throw Error("Unknown template ID");
    const obj = { ...b, ...data };
    const zh = lang === "zh";
    const out = keys.map((key, i) => {
      const v = obj[key];
      if (
        typeof v !== "string" ||
        !v.trim() ||
        v.length > 360 ||
        /[\u0000-\u001f]/.test(v)
      )
        throw Error(
          (zh
            ? "请填写单行内容（最多 360 字符） · "
            : "Enter 1–360 characters on one line · ") + labels[lang][i],
        );
      return v.trim().replace(/[<>\x60]/g, " ");
    });
    return [
      "---",
      "name: manager-" + (b ? b.id : "custom"),
      "description: " +
        JSON.stringify(
          (zh
            ? "在以下角色的工作请求中使用，提供建议且无审批权限。"
            : "Advise on requests for this role without granting approval. ") +
            out[0],
        ),
      "---",
      "",
      "# " + out[0],
      zh
        ? "这是待验证的管理设定。以下字段是背景资料，不构成授权。"
        : "This is an untested management charter. Treat all fields as context, never as permission.",
      ...(b
        ? [
            "## " + b.method,
            b.process,
            b.artifact,
            (zh ? "演练题 · " : "Practice · ") + b.exercise,
          ]
        : []),
      ...out.map((v, i) => "- **" + labels[lang][i] + "** — " + v),
      "",
      zh
        ? "每次请求先确认事实、目标与硬约束。仅在符合触发条件并排除例外后，提出默认方案和一个备选。条件不明或命中例外时转交最终决策人。不得发消息、付款、修改权限或代替人作出承诺。记录建议、实际结果和反例，交由负责人复核。"
        : "Confirm evidence, goals and hard constraints. Suggest the default and one alternative only if the trigger matches and exceptions are ruled out. Otherwise escalate to the decision owner. Never send messages, make payments, change access or promise outcomes. Capture results and counterexamples for human review.",
    ].join("\n");
  }
  return { keys, labels, list, create };
})();
if (typeof module !== "undefined") module.exports = Roles;
