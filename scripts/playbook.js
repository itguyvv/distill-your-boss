const playbook = [
  [
    "List the smallest deliverable, estimate it with the owner, then agree on a date. If the date is fixed, negotiate scope.",
    "列出最小交付物，和执行人估时后再定日期。日期固定时，先协商缩小范围。",
  ],
  [
    "Pick one task to finish. Name the task it displaces and get the trade-off confirmed before starting.",
    "只选一项先完成。写下被推迟的任务，开始前请决策人确认取舍。",
  ],
  [
    "Write one example of a passing result and one rejection case. Have the reviewer confirm both before building.",
    "各写一个能通过和不能通过验收的样例，动手前让验收人确认。",
  ],
  [
    "Write the decision as a yes/no question. Share a deadline for objections. Meet only if disagreement remains.",
    "把决定写成一个是非题，给出反馈截止时间。仍有分歧再约相关方讨论。",
  ],
  [
    "Choose one source of truth and a trigger for escalation. Send a separate update only if that trigger fires.",
    "约定一个进度来源和一个升级条件。触发条件时才额外同步。",
  ],
  [
    "Name the person doing the work and the person authorized to decide. Document how to escalate a blocker.",
    "标明执行人和有权拍板的人。约定遇到阻塞时找谁、多久后升级。",
  ],
  [
    "Record what was offered, who can confirm it and when to review. Treat unconfirmed terms as open questions.",
    "记录具体条件、确认人和复核日期。未经确认的条件保持待定。",
  ],
  [
    "Define shift boundaries, emergency criteria and a backup. Confirm coverage with the people involved.",
    "列出值班时段、紧急情况标准和替补人。排班前和当事人确认。",
  ],
  [
    "List the required checks, rollback trigger and release owner. Pause when a required check fails.",
    "列出必要检查、回滚条件和发布负责人。必检项未通过时暂停发布。",
  ],
  [
    "Collect a positive and a negative reference. Agree on one observable difference and test a small sample.",
    "选一个正例和一个反例，约定一个能看见的差异，先做小样验证。",
  ],
];
if (typeof module !== "undefined") module.exports = playbook;
