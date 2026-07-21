-- SQL-style checks for the Financial Journey Requirements Studio source tables.
-- These are written to be portable to DuckDB, SQLite with minor boolean casting, or a warehouse QA notebook.

-- 1. Requirement traceability by category.
SELECT
  category,
  COUNT(*) AS requirements,
  SUM(CASE WHEN trace_status = 'traced' THEN 1 ELSE 0 END) AS traced_requirements,
  ROUND(100.0 * SUM(CASE WHEN trace_status = 'traced' THEN 1 ELSE 0 END) / COUNT(*), 1) AS trace_coverage_pct
FROM requirements
GROUP BY category
ORDER BY trace_coverage_pct ASC;

-- 2. Journey friction and support pressure by step.
SELECT
  journey_step,
  COUNT(*) AS events,
  ROUND(100.0 * SUM(CASE WHEN completed = 'true' THEN 1 ELSE 0 END) / COUNT(*), 1) AS completion_rate_pct,
  ROUND(AVG(customer_effort_score), 1) AS avg_customer_effort_score,
  ROUND(100.0 * SUM(CASE WHEN support_contact = 'true' THEN 1 ELSE 0 END) / COUNT(*), 1) AS support_contact_rate_pct
FROM journey_events
GROUP BY journey_step
ORDER BY avg_customer_effort_score DESC;

-- 3. Roadmap candidates that are strong but need risk review.
SELECT
  candidate_id,
  opportunity,
  target_metric,
  weighted_priority_score,
  control_risk_score,
  priority_band
FROM roadmap_candidates
WHERE priority_band IN ('Now', 'Next')
ORDER BY weighted_priority_score DESC, control_risk_score DESC;

-- 4. Experiment readiness guardrail.
SELECT
  launch_readiness,
  COUNT(*) AS experiments
FROM experiment_plan
GROUP BY launch_readiness
ORDER BY experiments DESC;
