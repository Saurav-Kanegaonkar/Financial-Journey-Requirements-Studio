# Financial Journey Requirements Studio

## Motivation

Financial product teams often have plenty of signals: stakeholder requests, journey drop-offs, support contacts, risk controls, and roadmap ideas. The hard Product Manager work is turning those signals into a clear decision: which user journey problem should move next, what requirements must be traced before launch, and how the team will know whether the change improved product functionality and user experience.

## What This Project Is

Financial Journey Requirements Studio is a Vite, React, Tailwind CSS, and shadcn/ui product decision workbench. It models a financial-services PM workflow for requirements gathering, journey analysis, stakeholder mapping, prioritization, and roadmap recommendations.

The artifact is intentionally framed as a product studio rather than a generic dashboard. It is built to answer a PM question: which journey improvements deserve roadmap priority, and what evidence should be ready before delivery?

## Why This Problem Matters

In banking and financial-services products, a confusing onboarding or servicing step can create more than a UX issue. It can reduce workflow completion, slow transaction activation, increase support contacts, weaken control evidence, and make roadmap discussions harder across product, design, engineering, risk, compliance, operations, and support.

## Data Or Evidence Used

The project uses documented synthetic data because real bank journey records, account behavior, risk reviews, and customer servicing histories are private. The generated source-style tables are designed to be inspectable:

- `data/requirements.csv`
- `data/journey_events.csv`
- `data/stakeholder_inputs.csv`
- `data/roadmap_candidates.csv`
- `data/experiment_plan.csv`

The data model and assumptions are documented in `data_dictionary.md`, `analysis/analysis_plan.md`, and `analysis/executive_findings.md`.

## How The Project Works

1. `npm run analyze` generates deterministic synthetic source tables and analysis outputs.
2. The web app presents five PM views: overview, journey friction, requirements traceability, roadmap, and methodology.
3. `npm run build` compiles the shadcn/ui React app.
4. `npm run screenshots` starts a short-lived local static server on `127.0.0.1` with an ephemeral port, captures screenshots with Playwright, and shuts the server down.

## Outputs Or Views

### Overview

![Overview view](docs/images/overview.png)

The overview ties journey completion, traced requirements, friction steps, and roadmap confidence to a stakeholder map.

### Journey Friction

![Journey friction view](docs/images/journey-friction.png)

The journey view compares completion and customer effort across financial-product setup and servicing steps.

### Roadmap Recommendations

![Roadmap recommendations view](docs/images/roadmap-recommendations.png)

The roadmap view ranks improvements by target metric, evidence, effort, and control risk.

### Responsive Requirements View

![Mobile responsive requirements view](docs/images/mobile-responsive.png)

The responsive view verifies the requirements traceability workflow on a narrow viewport.

## What The Analysis Says

The synthetic discovery pack points to identity recovery, funding visibility, and alert setup as the highest-value journey problems. Requirement coverage is strong enough for prioritization discussion, but several categories still have open or partial traceability that should be closed before launch.

## Recommendations

Prioritize guided identity recovery first because it addresses the highest-friction step and gives the team a measurable workflow completion target.

Sequence funding status transparency second because unclear money-movement states can increase support pressure and reduce transaction activation.

Keep alert bundle recommendations as a smaller follow-on adoption bet after activation improves.

Defer branch-to-digital reason codes until operational ownership and taxonomy changes are confirmed.

## Repository Structure

```text
.
├── analysis/
│   ├── analysis_plan.md
│   ├── executive_findings.md
│   ├── outputs/
│   └── sql_checks.sql
├── data/
├── docs/images/
├── scripts/
│   ├── capture_screenshots.js
│   └── generate_data_and_analysis.js
├── src/
│   ├── components/ui/
│   ├── App.tsx
│   └── data.ts
├── data_dictionary.md
├── package.json
└── STATUS.md
```

## How To Run Or Inspect

```bash
npm install
npm run analyze
npm run build
npm run screenshots
```

For local exploration:

```bash
npm run dev
```

Vite will bind to `127.0.0.1`; the screenshot command uses its own temporary local server and records the resolved port in terminal output.

## Caveats And Limitations

This project does not use JPMorganChase internal data, does not process real customer information, and does not claim production banking impact. It demonstrates a Product Manager artifact pattern for gathering requirements, developing user journeys, collaborating with stakeholders, and improving financial-services product functionality and UX.
