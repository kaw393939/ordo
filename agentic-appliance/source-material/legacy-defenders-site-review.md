# Legacy Defenders Site Review

## Purpose

Capture what the current Legacy Defenders mock and Estate Strategy Brief teach the Agentic Business Appliance. Future agents should not need to re-review the site to understand why it matters.

Reference material lives outside this folder in `content/`, `templates/`, `static/`, `docs/`, and `project-docs/`. Treat those as reference unless a later task explicitly edits the site.

## What The Site Proves

The current Legacy mock is not final frontend code, but it is a strong product proof.

It proves that the appliance should not center on chat transcripts. It should center on reviewable business artifacts that a human can understand, correct, approve, share, print, or hand off.

The homepage sells the output first: a sample estate strategy with concrete numbers and next actions. The chat is the entry and revision surface. The report is the durable artifact.

## Canonical Artifact

The Estate Strategy Brief is the first golden artifact.

It includes:

- abstract and first-read summary
- estate math and path comparison
- property protection priorities
- belongings routes
- house / real estate planning
- cash and vehicle review
- records for professional review
- confidence, evidence, assumptions, and missing facts
- credit actions for deeper work
- human review paths
- print/share version
- audio summaries and progressive disclosure

## Domain Lanes

Legacy currently organizes the estate into six customer-legible lanes:

- Protect: grass, insurance, access, utilities, water, authority.
- Estate Math: cash, vehicle, mortgage, carry, offer, likely value.
- Belongings: keep, sell, store, donate, discard, ship, return, research.
- Real Estate: sell fast, clear and list, rent-ready, market-ready, restomod, hold.
- Timeline: first 48 hours, first week, first 30 days, provider/professional records.
- Report: shareable strategy, records, approvals, revisions, and review.

These lanes should become part of the Legacy Business Pack, not hard-coded core runtime behavior.

## UI Lessons

- The page is the artifact.
- The AI is the operator.
- Chat is the control surface.
- The user should see the useful output before being asked to trust the system.
- Dense output should become a briefing page with sections, cards, evidence drawers, and actions.
- Audio summaries and progressive disclosure support users with low attention or high stress.
- Handoff should produce a packet, not just a contact form.
- Credit offers should appear beside the artifact they deepen.

## Runtime Lessons

The mock implies several runtime primitives:

- artifact lifecycle: sample, free personalized, draft, reviewed, approved, printable/shareable
- managed conversation as the estate relationship container
- workflow progress for long-running AI work
- Quality DAG for high-value output
- qualified handoff packet for human review
- credit, cost, work, value, and sponsorship events
- source/evidence/confidence tracking
- professional-boundary policy
- Privacy Vault checks for sensitive identifiers
- notification routing for async completion and human response

## Trust Lessons

The site is careful about boundaries. Legacy organizes records, photos, scopes, costs, and practical work. It does not provide legal, tax, appraisal, lending, insurance, real estate brokerage, or licensed trade advice.

That boundary must become executable governance:

- policy gates
- prompt slots
- artifact warnings
- handoff rules
- professional packet labels
- tests that prevent unsupported advice

## Most Important Product Sentence

The Legacy site proves this framework shape:

`sample strategy -> free estate strategy -> recommended next service -> specialist AI draft -> quality review -> human review -> approved packet/work`

