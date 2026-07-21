import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = path.join(root, "data");
const outputsDir = path.join(root, "analysis", "outputs");
fs.mkdirSync(dataDir, { recursive: true });
fs.mkdirSync(outputsDir, { recursive: true });

const segments = ["Consumer onboarding", "Small business setup", "Advisor-assisted servicing", "Relationship deepening"];
const channels = ["mobile", "web", "branch handoff", "contact center"];
const steps = [
  "discover product fit",
  "verify identity",
  "link funding source",
  "select product goal",
  "schedule transfer",
  "configure alerts",
  "confirm relationship",
];
const categories = [
  "Identity and eligibility",
  "Funding and transfers",
  "Alerts and servicing",
  "Controls and audit",
  "Experience analytics",
];
const stakeholders = ["Customer", "Product", "Design", "Engineering", "Risk", "Compliance", "Operations", "Support"];

function score(seed, offset) {
  return 20 + ((seed * 37 + offset * 19) % 81);
}

function csvEscape(value) {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function writeCsv(fileName, rows) {
  const headers = Object.keys(rows[0]);
  const lines = [headers.join(",")].concat(rows.map((row) => headers.map((key) => csvEscape(row[key])).join(",")));
  fs.writeFileSync(path.join(dataDir, fileName), `${lines.join("\n")}\n`);
}

function writeOutputCsv(fileName, rows) {
  const headers = Object.keys(rows[0]);
  const lines = [headers.join(",")].concat(rows.map((row) => headers.map((key) => csvEscape(row[key])).join(",")));
  fs.writeFileSync(path.join(outputsDir, fileName), `${lines.join("\n")}\n`);
}

const requirements = [];
for (let i = 1; i <= 460; i += 1) {
  const category = categories[i % categories.length];
  const stakeholder = stakeholders[(i + 3) % stakeholders.length];
  const priorityScore = score(i, 4);
  const riskScore = score(i, 9);
  requirements.push({
    requirement_id: `REQ-${String(i).padStart(4, "0")}`,
    category,
    stakeholder,
    source: ["interview", "journey workshop", "support theme", "control review", "analytics review"][i % 5],
    priority: priorityScore >= 75 ? "must" : priorityScore >= 55 ? "should" : "could",
    acceptance_criteria_count: 2 + (i % 5),
    journey_step: steps[(i + 1) % steps.length],
    trace_status: i % 17 === 0 ? "open" : i % 11 === 0 ? "partial" : "traced",
    customer_effort_score: score(i, 14),
    control_risk_score: riskScore,
  });
}

const journeyEvents = [];
for (let i = 1; i <= 980; i += 1) {
  const step = steps[i % steps.length];
  const segment = segments[(i + 2) % segments.length];
  const channel = channels[(i + 1) % channels.length];
  const effort = score(i, 22);
  const successBase = step === "verify identity" || step === "configure alerts" ? 58 : 72;
  const completionProbability = Math.max(35, Math.min(94, successBase + (score(i, 3) - 52) / 3 - effort / 12));
  const completed = score(i, 29) <= completionProbability;
  journeyEvents.push({
    event_id: `EVT-${String(i).padStart(5, "0")}`,
    segment,
    channel,
    journey_step: step,
    week: `2026-W${String(1 + (i % 6)).padStart(2, "0")}`,
    completed,
    minutes_to_complete: completed ? 3 + (score(i, 31) % 22) : 18 + (score(i, 33) % 47),
    customer_effort_score: effort,
    support_contact: !completed || effort > 78 || i % 19 === 0,
    product_depth_signal: step === "confirm relationship" && completed ? 1 + (i % 3) : i % 13 === 0 ? 1 : 0,
  });
}

const stakeholderInputs = [];
for (let i = 1; i <= 360; i += 1) {
  stakeholderInputs.push({
    input_id: `STK-${String(i).padStart(4, "0")}`,
    stakeholder: stakeholders[i % stakeholders.length],
    segment: segments[(i + 1) % segments.length],
    theme: [
      "repeated verification",
      "unclear funding state",
      "missing handoff context",
      "alert setup confusion",
      "audit evidence gap",
      "measurement ambiguity",
    ][i % 6],
    urgency_score: score(i, 41),
    confidence_score: score(i, 43),
    decision_needed: i % 5 === 0 ? "risk review" : i % 4 === 0 ? "design copy" : i % 3 === 0 ? "engineering sizing" : "product priority",
  });
}

const roadmapCandidates = [];
const names = [
  "Guided identity recovery",
  "Funding status transparency",
  "Product-goal recommendation prompt",
  "Alert bundle recommendations",
  "Branch-to-digital reason codes",
  "Servicing event taxonomy",
  "Control evidence launch checklist",
  "Advisor-assisted journey handoff",
  "Transfer schedule confirmation",
  "Mobile activation progress tracker",
  "Support status deflection",
  "Relationship-depth nudges",
];
for (let i = 0; i < names.length; i += 1) {
  const reach = score(i + 1, 47);
  const evidence = score(i + 1, 53);
  const confidence = score(i + 1, 59);
  const effort = 2 + ((i + 1) % 6);
  const risk = score(i + 1, 61);
  const weighted = Math.round(((reach * 0.3 + evidence * 0.3 + confidence * 0.25 - effort * 4 - risk * 0.05) * 10)) / 10;
  roadmapCandidates.push({
    candidate_id: `OPP-${String(i + 1).padStart(2, "0")}`,
    opportunity: names[i],
    primary_segment: segments[i % segments.length],
    target_metric: ["workflow completion", "transaction activation", "feature adoption", "customer effort", "roadmap throughput"][i % 5],
    reach_score: reach,
    evidence_score: evidence,
    confidence_score: confidence,
    effort_points: effort,
    control_risk_score: risk,
    weighted_priority_score: weighted,
    priority_band: weighted >= 70 ? "Now" : weighted >= 58 ? "Next" : "Later",
  });
}

const experiments = [];
for (let i = 1; i <= 220; i += 1) {
  const candidate = roadmapCandidates[i % roadmapCandidates.length];
  experiments.push({
    experiment_id: `EXP-${String(i).padStart(4, "0")}`,
    candidate_id: candidate.candidate_id,
    hypothesis: `Improve ${candidate.target_metric} for ${candidate.primary_segment}`,
    guardrail_metric: ["fraud review rate", "support contact rate", "complaint rate", "latency", "accessibility defect rate"][i % 5],
    minimum_detectable_effect_pts: 2 + (i % 6),
    sample_size_estimate: 1200 + ((i * 137) % 6800),
    launch_readiness: i % 9 === 0 ? "blocked" : i % 4 === 0 ? "needs evidence" : "ready",
  });
}

writeCsv("requirements.csv", requirements);
writeCsv("journey_events.csv", journeyEvents);
writeCsv("stakeholder_inputs.csv", stakeholderInputs);
writeCsv("roadmap_candidates.csv", roadmapCandidates);
writeCsv("experiment_plan.csv", experiments);

const frictionSummary = steps.map((step) => {
  const rows = journeyEvents.filter((row) => row.journey_step === step);
  const completion = rows.filter((row) => row.completed).length / rows.length;
  const contactRate = rows.filter((row) => row.support_contact).length / rows.length;
  const effort = rows.reduce((sum, row) => sum + row.customer_effort_score, 0) / rows.length;
  return {
    journey_step: step,
    events: rows.length,
    completion_rate_pct: Math.round(completion * 1000) / 10,
    support_contact_rate_pct: Math.round(contactRate * 1000) / 10,
    avg_customer_effort_score: Math.round(effort * 10) / 10,
  };
});

const traceabilitySummary = categories.map((category) => {
  const rows = requirements.filter((row) => row.category === category);
  const traced = rows.filter((row) => row.trace_status === "traced").length;
  const partial = rows.filter((row) => row.trace_status === "partial").length;
  const open = rows.filter((row) => row.trace_status === "open").length;
  return {
    category,
    requirements: rows.length,
    traced,
    partial,
    open,
    trace_coverage_pct: Math.round((traced / rows.length) * 1000) / 10,
  };
});

const rankedCandidates = roadmapCandidates
  .slice()
  .sort((a, b) => b.weighted_priority_score - a.weighted_priority_score)
  .map((row, index) => ({ rank: index + 1, ...row }))
  .slice(0, 8);

const readiness = {
  source_rows: requirements.length + journeyEvents.length + stakeholderInputs.length + roadmapCandidates.length + experiments.length,
  requirements_open_or_partial: requirements.filter((row) => row.trace_status !== "traced").length,
  highest_friction_step: frictionSummary.slice().sort((a, b) => b.avg_customer_effort_score - a.avg_customer_effort_score)[0],
  top_roadmap_candidate: rankedCandidates[0],
  blocked_experiments: experiments.filter((row) => row.launch_readiness === "blocked").length,
};

writeOutputCsv("journey_friction_summary.csv", frictionSummary);
writeOutputCsv("requirement_traceability_summary.csv", traceabilitySummary);
writeOutputCsv("roadmap_recommendations.csv", rankedCandidates);
fs.writeFileSync(path.join(outputsDir, "qa_summary.json"), `${JSON.stringify(readiness, null, 2)}\n`);
fs.writeFileSync(
  path.join(outputsDir, "analysis_summary.md"),
  [
    "# Generated Analysis Summary",
    "",
    `- Synthetic source rows generated: ${readiness.source_rows}.`,
    `- Highest-friction journey step: ${readiness.highest_friction_step.journey_step} with ${readiness.highest_friction_step.avg_customer_effort_score} average effort.`,
    `- Top roadmap candidate: ${readiness.top_roadmap_candidate.opportunity} with priority score ${readiness.top_roadmap_candidate.weighted_priority_score}.`,
    `- Requirements needing traceability cleanup: ${readiness.requirements_open_or_partial}.`,
    `- Blocked experiment plans: ${readiness.blocked_experiments}.`,
    "",
  ].join("\n"),
);

console.log(`Generated ${readiness.source_rows} source rows and 5 analysis outputs.`);
