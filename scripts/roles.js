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
  function list(lang = "en") {
    const i = lang === "zh" ? 1 : 0;
    return rows.map((r) => ({
      id: r[0],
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
