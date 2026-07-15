# Implementation Plan: Scenario-Based Estate Strategy Reports

Date: 2026-07-13  
Owner context: Legacy Defenders / Agentic Business Appliance workspace  
Source artifact: `estate-strategy-report.html`  
Goal: turn the Preliminary Estate Strategy into a scenario-adaptive report system with development-friendly example reports.

## Summary

The estate report should not be one static Keith-style example. It should be a generated-feeling preliminary strategy that changes based on the customer's intake, photos, assets, records, cash position, authority, and goals.

The next implementation should create a family of scenario report examples using the same design system:

- Hidden equity / bad offer
- Cash poor, equity rich
- Belongings blocking value
- Estate at risk / nearly insolvent
- Preserve / rent / keep
- Fast sale may be safest

Each example should answer quickly: what is happening, what to do first, what not to do yet, what Legacy could price, what the customer can do alone, and what needs professional or human review.

## Product Decision

Use separate static scenario report URLs for development and QA.

Recommended URLs:

- `estate-strategy-report.html` - default public sample, hidden equity / bad offer
- `estate-strategy-hidden-equity.html`
- `estate-strategy-cash-poor.html`
- `estate-strategy-belongings-blocked.html`
- `estate-strategy-at-risk.html`
- `estate-strategy-preserve-rent-keep.html`
- `estate-strategy-fast-sale.html`

Why separate pages:

- Easier to open the exact state during development.
- Easier to run visual QA by scenario.
- Easier to test each persona against the right report.
- Avoids making the customer-facing report feel like a generic scenario picker.
- Maps cleanly to future generated artifacts where each customer gets their own report site.

The production product can still generate a personalized report at one customer-specific URL. These static pages are fixtures for development, demos, testing, and content QA.

## Phase 1: Scenario Data Model

Extend `content/data/sample-estate-pack.yaml` with a first-class `strategy_scenarios` object.

Each scenario needs:

- `id`
- `title`
- `persona_fit`
- `verdict_label`
- `headline`
- `short_answer`
- `hope_line`
- `four_numbers`
- `next_move`
- `sequence`
- `do_not_do_yet`
- `what_legacy_could_do`
- `what_customer_controls`
- `intake_needed`
- `records_needed`
- `photo_needed`
- `service_fit`
- `draft_scope`
- `asset_offset`
- `source_confidence`
- `review_boundaries`
- `ask_prompts`
- `handoff_packet`
- `print_summary`

Keep the current Keith data as the `hidden-equity` scenario, but normalize it into the shared schema.

Acceptance criteria:

- No numbers drift between homepage preview, default report, module links, and scenario pages.
- Every material number has a source/confidence label.
- Every scenario includes a human/professional review boundary.

## Phase 2: Report Template Refactor

Refactor `templates/estate_strategy_report.html` so it can render from `page.scenario_key`.

Recommended rendering logic:

- If `page.scenario_key` exists, render that scenario.
- If not, render `hidden-equity` as the default public example.
- Keep shared sections consistent across scenarios.
- Make scenario-specific sections conditional.

Shared first screen:

- Verdict label
- One headline
- Short answer
- Four numbers
- One next move
- One primary CTA: `Talk to Keith`
- One secondary CTA: `See what Legacy could do`

Do not show a scenario picker on the report itself. This is a generated report, not a chooser. Development scenario links should live in UX/internal navigation.

Acceptance criteria:

- Each report shows value in under ten seconds.
- No first screen contains a wall of text.
- The customer sees one recommended path before optional detail.

## Phase 3: Create Scenario Report Pages

Add Markdown source pages under `content/projects/legacy-defenders/pages/`.

Suggested files:

- `estate-strategy-hidden-equity.md`
- `estate-strategy-cash-poor.md`
- `estate-strategy-belongings-blocked.md`
- `estate-strategy-at-risk.md`
- `estate-strategy-preserve-rent-keep.md`
- `estate-strategy-fast-sale.md`

Each page should use:

```yaml
layout: estate_strategy_report
project: legacy-defenders
scenario_key: cash-poor
permalink: "/estate-strategy-cash-poor.html"
seo:
  robots: "noindex, nofollow"
```

Keep `estate-strategy-report.md` as the canonical public sample route.

Acceptance criteria:

- All scenario pages build.
- Existing `estate-strategy-report.html` still works.
- Public search should not promote development scenario pages.

## Phase 4: Scenario-Specific Content Improvements

### Hidden Equity / Bad Offer

Primary message: pause before accepting the low offer.

Add:

- Remote-executor checklist.
- "Offer is a floor, not the answer."
- Clear + price as the first paid scope.

### Cash Poor, Equity Rich

Primary message: do not spend personal money blindly.

Add:

- Runway gauge.
- Bridge gap.
- Stop/pause spending warning.
- Fast-cash buyer as a legitimate safety path.

### Belongings Blocking Value

Primary message: belongings are blocking value.

Add:

- Photo -> QR/tag -> route -> status -> record flow.
- Heir/family visibility.
- Cleaning as diagnostic, not cosmetic.
- Rachel as the primary specialist.

### Estate At Risk / Nearly Insolvent

Primary message: review before spending.

Add:

- Debt/repair/authority stoplight.
- Minimal stabilization.
- Records/risk triage as the first service.
- Strong professional-review boundaries.

### Preserve / Rent / Keep

Primary message: keeping may be possible, but the market ceiling matters.

Add:

- Rent-ready model.
- Market ceiling warning.
- Mike concept + ROI review.
- Asset funding and cash reserve cautions.

### Fast Sale May Be Safest

Primary message: fast sale is not failure.

Add:

- Offer comparison.
- Clean exit checklist.
- Minimal belongings/records path.
- Speed-versus-upside tradeoff.

## Phase 5: Footer And Development Navigation

Add development-facing links in UX/internal footer sections:

- `Report Scenarios` -> `ux-report-scenarios.html`
- `Report Implementation Plan` -> source report library entry or future implementation-plan page

Do not add internal UX links to the customer-facing Legacy footer unless we intentionally create a development mode. The actual estate report currently hides the normal footer because it behaves like a standalone app artifact. If we want dev links on that page, add a small development-only link in the report shell later, not in the customer content.

Acceptance criteria:

- Root/project hub footer exposes research/scenario links.
- UX Research footer exposes scenario links.
- Legacy customer footer remains customer-safe.

## Phase 6: Ask Companion Integration

Make Ask prompts scenario-aware.

Examples:

- Hidden equity: "What if I need speed?"
- Cash poor: "What should I not pay for yet?"
- Belongings blocked: "How do I explain this to siblings?"
- Estate at risk: "Is this a stop-spending estate?"
- Preserve/rent/keep: "What would Mike improve first?"
- Fast sale: "Is speed worth giving up upside?"

Acceptance criteria:

- Each section has the right specialist: Keith, Rachel, Mike, or Rodlena/professional review.
- Ask actions carry section context through `data-specialist`, `data-ask-topic`, and `data-context-summary`.

## Phase 7: Visual QA And Persona QA

Add the scenario URLs to visual QA coverage.

Run each persona against the matching scenario:

- Erin -> hidden equity.
- Denise -> cash poor.
- Marcus -> belongings blocked.
- Tom -> estate at risk.
- Erin / Keith proof story -> preserve/rent/keep.
- Denise or Tom -> fast sale safest.

Acceptance criteria:

- Each persona can answer "what do I do first?" in under two minutes.
- Mobile first screen shows verdict, next move, key numbers, and CTA.
- Scenario pages do not feel like six copies of the same report.
- No scenario implies legal, tax, appraisal, lending, brokerage, insurance, or licensed-trade advice.

## Phase 8: Final Cleanup

Update:

- `project-docs/page-inventory.md`
- `content/projects/ux-research/pages/ux-report-library.md`
- `content/projects/ux-research/pages/ux-report-scenarios.md`
- `AGENTS.md` only if workflow rules change.

Run:

- `.\.venv\Scripts\python.exe site.py check`
- `.\.venv\Scripts\python.exe site.py visual-qa`

## Implementation Prompt

Use this prompt for the next build pass:

> Implement the scenario-based Preliminary Estate Strategy reports from `project-docs/ux-research/reports/2026-07-13-estate-report-scenario-implementation-plan.md`. Create first-class scenario data, refactor the report template to render by `scenario_key`, add the six static scenario pages, add footer/internal links, update visual QA coverage, and run `site.py check` plus `site.py visual-qa`. Keep the default `estate-strategy-report.html` as the public hidden-equity sample and keep all scenario pages noindex.
