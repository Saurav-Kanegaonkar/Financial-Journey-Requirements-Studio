export const journeyMetrics = [
  { label: "Journey completion", value: "68.4%", delta: "-9.6 pts vs. target", tone: "amber" },
  { label: "Requirements traced", value: "91%", delta: "42 of 46 linked", tone: "teal" },
  { label: "High-friction steps", value: "5", delta: "Identity, funding, alert setup", tone: "rose" },
  { label: "Roadmap confidence", value: "78%", delta: "after risk and effort adjustment", tone: "indigo" },
];

export const completionTrend = [
  { week: "W1", consumer: 61, smallBusiness: 55, advisor: 66 },
  { week: "W2", consumer: 63, smallBusiness: 58, advisor: 67 },
  { week: "W3", consumer: 66, smallBusiness: 59, advisor: 68 },
  { week: "W4", consumer: 65, smallBusiness: 62, advisor: 70 },
  { week: "W5", consumer: 68, smallBusiness: 63, advisor: 72 },
  { week: "W6", consumer: 70, smallBusiness: 65, advisor: 73 },
];

export const stepFriction = [
  { step: "Verify identity", effort: 76, completion: 58, escalations: 22 },
  { step: "Link funding source", effort: 69, completion: 63, escalations: 18 },
  { step: "Select product goal", effort: 43, completion: 79, escalations: 8 },
  { step: "Schedule transfer", effort: 61, completion: 66, escalations: 15 },
  { step: "Configure alerts", effort: 72, completion: 60, escalations: 19 },
  { step: "Confirm relationship", effort: 52, completion: 73, escalations: 11 },
];

export const stakeholderSignals = [
  { role: "Customers", need: "Fewer repeated verification prompts", priority: "High", evidence: 84 },
  { role: "Branch operations", need: "Clear handoff reason codes", priority: "Medium", evidence: 71 },
  { role: "Risk and compliance", need: "Control evidence before launch", priority: "High", evidence: 88 },
  { role: "Design", need: "Journey copy that explains required steps", priority: "High", evidence: 80 },
  { role: "Engineering", need: "Acceptance criteria with API states", priority: "Medium", evidence: 74 },
  { role: "Support", need: "Reduced status-check contacts", priority: "High", evidence: 78 },
];

export const requirementCoverage = [
  { category: "Identity and eligibility", mustHave: 12, traced: 11, open: 1 },
  { category: "Funding and transfers", mustHave: 10, traced: 9, open: 1 },
  { category: "Alerts and servicing", mustHave: 8, traced: 7, open: 1 },
  { category: "Controls and audit", mustHave: 9, traced: 9, open: 0 },
  { category: "Experience analytics", mustHave: 7, traced: 6, open: 1 },
];

export const roadmapCandidates = [
  {
    id: "OPP-03",
    name: "Guided identity recovery",
    segment: "Consumer onboarding",
    score: 86,
    effort: "M",
    metric: "workflow completion",
    rationale: "Combines top friction step with high customer effort and escalation pressure.",
  },
  {
    id: "OPP-07",
    name: "Funding status transparency",
    segment: "Small business setup",
    score: 81,
    effort: "M",
    metric: "transaction activation",
    rationale: "Clarifies money movement states and reduces support contacts during setup.",
  },
  {
    id: "OPP-02",
    name: "Alert bundle recommendations",
    segment: "Relationship deepening",
    score: 74,
    effort: "S",
    metric: "feature adoption",
    rationale: "Uses product goals to suggest servicing alerts without blocking activation.",
  },
  {
    id: "OPP-11",
    name: "Branch-to-digital reason codes",
    segment: "Assisted servicing",
    score: 69,
    effort: "L",
    metric: "handoff resolution",
    rationale: "Improves stakeholder collaboration but depends on operational rollout.",
  },
];

export const recommendations = [
  "Prioritize guided identity recovery first because it addresses the highest customer-effort step and protects risk-control evidence.",
  "Ship funding status transparency as the second roadmap item, paired with event tracking for transaction activation and support-contact reduction.",
  "Keep alert bundle recommendations in the next release because the feature has smaller effort and gives a clean adoption metric after activation.",
  "Defer branch-to-digital reason codes until operations confirms owner coverage and service taxonomy changes.",
];
