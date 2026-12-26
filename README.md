# Enterprise AI Transformation Command Centre

**Executive decision support · AI adoption · portfolio governance · transformation economics**  
Liam Worthington-Eyre | Independent, AI-assisted portfolio prototype

[Open the interactive demonstration](https://liamwjeyre.github.io/ai-transformation-command-centre/)

## Personal project case study

[Read the full case study](https://liamwjeyre.github.io/ai-transformation-command-centre/case-study.html) · [Open the interactive prototype](https://liamwjeyre.github.io/ai-transformation-command-centre/)

**Make AI adoption an accountable business transformation.**

- **Business problem:** Useful ideas can remain isolated when there is no consistent way to assess value, readiness, risk or ownership. Equally, a high-potential initiative may be rolled out before teams, processes or controls are prepared.
- **Experience informing the design:** I have developed eight internal AI-enabled solutions used across multiple lines of business at Shopify. This has shaped my interest in adoption beyond a single team. My previous experience covering multiple teams during staffing gaps and my postgraduate digital transformation studies inform the operating-model perspective. The lab is a proposed portfolio framework, not a claim that I have already owned an enterprise-wide transformation programme.
- **Solution decision:** I separated weighted prioritisation from non-negotiable governance gates. A high score cannot bypass data, accountability, quality or oversight requirements. Readiness is evaluated as a team/process capability, while the roadmap connects baseline discovery, controlled pilot, training, review and a scale-or-stop decision.
- **Enterprise implementation proposal:** Establish a cross-functional sponsor group, define ownership and collect use cases with baseline data and delivery hypotheses. Run a prioritisation and readiness workshop; identify dependencies, change champions, affected roles and control requirements. Use a 90-day staged roadmap to test a narrow initiative, support its users and reconcile quality, adoption and costs before a documented scale-or-stop decision.
- **Success measures:** Adoption, Operational outcomes, Delivery readiness, Benefit realisation.

**Prototype evidence (not production results):** The prototype models eight fictional initiatives in five departments. Three are initially eligible for human pilot review and five are held; 67.2% is the modelled average readiness. All scores, cost and capacity scenarios are synthetic and no deployment approval or realised outcome is represented.

## Business objective

AI adoption programmes need to link opportunities to operational outcomes, accountable ownership, implementation readiness and risk controls. This original planning prototype simulates those decisions for eight fictional enterprise initiatives across five business areas. It represents the type of transformation operating model I am interested in applying to real enterprise challenges; it is not an employer system, production AI deployment or claim of achieved results.

## Walkthrough

- **Executive overview:** review fictional readiness, gate eligibility, capacity and investment; identify top-ranked opportunities.
- **Initiative portfolio:** change relative weights for value, feasibility, strategic alignment and inverse risk. Filter by department and inspect accountable roles, checkpoint and quality measures.
- **Readiness & adoption:** inspect five maturity dimensions and suggested change interventions. Assess teams and processes, not employees.
- **90-day roadmap:** plan baseline discovery, controlled pilot, training, evaluation and scale/stop decision. A governance hold prevents pilot eligibility even when priority is high.
- **Business case:** vary adoption assumptions, review capacity hours, loaded-cost value, investment, capacity-equivalent payback and gate-complete portfolio scenario.
- **Governance gates:** simulate completing or reopening five checks. Decisions update across views; the session log is illustrative, not a durable audit record. No actual authorisation occurs.
- **Methodology:** inspect formulas, boundaries and implementation considerations. Export the entire scenario portfolio as CSV.

## Default synthetic scenario

| Measure | Illustrative result |
|---|---:|
| Fictional initiatives / departments | 8 / 5 |
| Initiatives eligible for human pilot review | 3 |
| Initiatives on governance hold | 5 |
| Average department readiness | 67.2% |
| Monthly capacity potential (gate-complete portfolio) | 411.15 h |
| Year-one capacity-equivalent value | €218,891 |
| Year-one build + running costs | €102,000 |
| Year-one net capacity-equivalent value | €116,891 |

These are hand-built assumptions and deterministic calculations, not realised performance, measured ROI or guaranteed cash savings. Portfolio totals assume no overlapping work; confirm that in an actual business case. The prototype does not call any AI model, execute a workflow or make real approval decisions.

## Architecture

```mermaid
flowchart LR
 A[Eight fictional use cases] --> B[Weighted prioritisation]
 A --> C[Capacity scenario]
 A --> D[Five governance gates]
 B --> E[Executive dashboard]
 C --> E
 D --> E
 D --> F[Conditional 90-day roadmap]
 E --> G[Scenario CSV export]
```

| File | Purpose |
|---|---|
| `index.html` | Standalone, interactive browser demo; no dependencies or API calls |
| `engine.js` | Fictional fixtures, deterministic ranking, readiness, governance, economics, roadmap and CSV calculations |
| `app.js` | Interactive views, filters, scenario controls, session review and CSV export |
| `template.html` | Responsive HTML/CSS interface shell |
| `build.js` | Reproducibly generates the standalone demo |
| `test.js` | Unit and invariant tests for the decision engine |
| `test-browser.js` | Optional Playwright UI acceptance tests (requires a browser installation) |

## Build and test

Open `index.html` in a browser to use the demo offline. For development, Node.js 18+:

```sh
node build.js
node test.js
```

The local engine tests pass. For optional UI testing, provide Playwright and its installed Chromium browser (or set `CHROMIUM_PATH` to an existing executable), then run `node test-browser.js`. The local Chromium executable was unavailable; live website checks are independent of the automated browser suite.

## Decision model

All initiative ratings and readiness dimensions are fictional 1–5 inputs. The priority score is `(weighted mean − 1) × 25`, where risk contributes `6 − risk` and other criteria contribute their raw values. Weights are normalised by total weight. With default weights (35 value, 25 feasibility, 25 alignment, 15 inverse risk), the leading knowledge search initiative scores 90/100. Readiness is an equally weighted percentage of five maturity criteria. Neither score is a compliance or employment decision.

Five governance checks are independent of ranking: owner, authorised data/access, privacy/security review, quality/rollback criteria and human oversight/training. All five must be marked complete before an initiative is eligible for **human pilot approval**, not deployment. The model never treats a high value score as automatic clearance.

Monthly candidate volume = volume × eligible share × effective adoption. Adoption = baseline adoption × scenario multiplier, capped at 100%. Monthly capacity hours = candidate volume × (baseline minutes − assisted minutes) / 60. Year-one capacity value = hours × loaded hourly effort cost × 12; spend = one-off build + annual running cost. Net value = capacity value − spend. Capacity-equivalent payback = build / (monthly capacity value − monthly running cost) when the denominator is positive. If assisted time is longer, capacity is negative. The scenario excludes ramp-up, implementation uncertainty, tax, double-counting, churn, technology cost changes and unmeasured quality effects.

## Real enterprise pilot proposal

1. Validate candidate workflow scope and baseline workload with accountable stakeholders.
2. Assess authorised data, security, privacy, process maturity, skills and sponsor alignment. Identify adoption barriers and affected roles.
3. Set acceptance thresholds, test cases, quality metrics, user training, escalation and rollback. Review with appropriate governance owners.
4. Pilot a narrow low-risk workflow with representative users and an appropriate comparison. Measure time, adoption, quality, rework, safety, and actual net capacity. Monitor unintended impacts.
5. Reconcile investment and operating costs, validate that capacity is actually redeployed or cost removed, then make an explicit human scale/stop decision. Retain secure evidence and durable audit.

## Portfolio integrity

This independent project was built with AI assistance. All fixtures, scores, business volumes, owner roles, budgets and outcomes are synthetic. No real employer code, data, confidential documents, credentials, employee records or customer records are included. No model or network call, persistent storage, employee scoring or automated decision is implemented. A production system would require secure identity and data handling, qualified legal/security/privacy review, monitored integration, robust validation and accountable human decisions.

## Visual assets

Project-specific vector artwork, SVG navigation icons, favicons and social preview graphics are maintained in the central [portfolio assets directory](https://github.com/liamwjeyre/liamwjeyre.github.io/tree/main/assets). The published project uses the sibling <code>../assets/</code> path on GitHub Pages; for a fully offline visual preview, place that directory alongside the cloned project folder (the application logic remains independent of the artwork).
