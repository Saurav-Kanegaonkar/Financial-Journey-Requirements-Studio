# Analysis Plan

## Product Question

Which financial-services onboarding and servicing improvements should a Product Manager prioritize when the job is to gather requirements, map user journeys, coordinate stakeholders, and improve product functionality and UX?

## Evidence Model

The project uses honest synthetic data shaped like source tables a financial product team could inspect during discovery:

- `requirements.csv` records requirement category, stakeholder source, acceptance criteria count, journey step, trace status, customer effort, and control risk.
- `journey_events.csv` records synthetic journey step completions, time to complete, effort, support contacts, and product-depth signals.
- `stakeholder_inputs.csv` records cross-functional discovery themes from customers, product, design, engineering, risk, compliance, operations, and support.
- `roadmap_candidates.csv` records candidate opportunity scores, target metrics, effort, risk, and priority band.
- `experiment_plan.csv` records hypotheses, guardrails, sample size estimates, and launch readiness.

## EDA Coverage Checklist

- Distribution check: completion, effort, support-contact, trace-status, and control-risk distributions are summarized in generated outputs.
- Segment check: source rows cover consumer onboarding, small business setup, advisor-assisted servicing, and relationship deepening.
- Outlier check: high-effort journey steps and open requirements are isolated through `journey_friction_summary.csv` and `requirement_traceability_summary.csv`.
- Data quality check: IDs are deterministic, source tables have stable headers, and total source rows exceed 1,000.
- Stakeholder coverage check: customer, product, design, engineering, risk, compliance, operations, and support perspectives are represented.
- Recommendation check: roadmap candidates are ranked with target metric, effort, confidence, evidence, and risk context.

## Decision Criteria

1. Prioritize user journey steps with high customer effort, lower completion, and elevated support contact.
2. Avoid shipping product functionality where requirements are not traced to acceptance criteria or control evidence.
3. Prefer roadmap items that connect to the JD-relevant metrics: workflow completion, transaction activation, feature adoption, customer effort, and roadmap confidence.
4. Pair every recommendation with a post-launch measure and guardrail.
