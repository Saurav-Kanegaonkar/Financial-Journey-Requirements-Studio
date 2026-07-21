# Data Dictionary

The dataset is synthetic and designed to resemble source-style discovery, journey, and roadmap inputs for a financial-services product team. It contains no real customer, bank, account, or JPMorganChase internal data.

## `data/requirements.csv`

- `requirement_id`: Stable synthetic requirement identifier.
- `category`: Requirement family such as identity, funding, controls, or analytics.
- `stakeholder`: Stakeholder source associated with the requirement.
- `source`: Discovery source type.
- `priority`: Must, should, or could.
- `acceptance_criteria_count`: Number of acceptance criteria drafted for the requirement.
- `journey_step`: User journey step connected to the requirement.
- `trace_status`: Traced, partial, or open.
- `customer_effort_score`: Synthetic 20-100 score.
- `control_risk_score`: Synthetic 20-100 score.

## `data/journey_events.csv`

- `event_id`: Stable synthetic journey-event identifier.
- `segment`: User or stakeholder segment.
- `channel`: Mobile, web, branch handoff, or contact center.
- `journey_step`: Journey step represented by the event.
- `week`: Synthetic observation week.
- `completed`: Whether the step was completed.
- `minutes_to_complete`: Synthetic time-to-complete estimate.
- `customer_effort_score`: Synthetic friction score.
- `support_contact`: Whether the event created support contact pressure.
- `product_depth_signal`: Synthetic indicator for deeper product usage.

## `data/stakeholder_inputs.csv`

- `input_id`: Stable stakeholder-input identifier.
- `stakeholder`: Stakeholder group.
- `segment`: Product segment.
- `theme`: Discovery theme.
- `urgency_score`: Synthetic urgency score.
- `confidence_score`: Synthetic evidence confidence score.
- `decision_needed`: Next decision owner or decision type.

## `data/roadmap_candidates.csv`

- `candidate_id`: Opportunity identifier.
- `opportunity`: Candidate roadmap item.
- `primary_segment`: Segment primarily served.
- `target_metric`: Metric the opportunity should move.
- `reach_score`, `evidence_score`, `confidence_score`: Synthetic prioritization inputs.
- `effort_points`: Relative effort estimate.
- `control_risk_score`: Synthetic risk signal.
- `weighted_priority_score`: Risk-aware priority score.
- `priority_band`: Now, Next, or Later.

## `data/experiment_plan.csv`

- `experiment_id`: Experiment identifier.
- `candidate_id`: Linked roadmap candidate.
- `hypothesis`: Testable product hypothesis.
- `guardrail_metric`: Risk, quality, or support metric to protect.
- `minimum_detectable_effect_pts`: Synthetic planning assumption.
- `sample_size_estimate`: Synthetic sample size estimate.
- `launch_readiness`: Ready, needs evidence, or blocked.
