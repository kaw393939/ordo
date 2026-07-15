# Consulting Acceptance Tests V0

Status: `draft`

Pack: `consulting_starter`

Primary scenario: `consulting_golden_city_training_v0`

Primary test level: pack acceptance and implementation readiness

Depends on:

- `agentic-appliance/business-packs/consulting-starter/README.md`
- `agentic-appliance/business-packs/consulting-starter/personas-v0.md`
- `agentic-appliance/business-packs/consulting-starter/golden-demo-scenario-v0.md`
- `agentic-appliance/business-packs/consulting-starter/opportunity-briefing-template-v0.md`
- `agentic-appliance/business-packs/consulting-starter/proposal-quote-template-v0.md`
- `agentic-appliance/business-packs/consulting-starter/referral-qr-workflow-v0.md`
- `agentic-appliance/business-packs/consulting-starter/dashboards-v0.md`
- `agentic-appliance/runtime-spec/acceptance-test-plan-v0.md`

Next step:

- Phase 2 review.
- After review, Phase 3 begins with deciding the Elixir runtime app
  location/name.

## Purpose

This document turns the Consulting Starter Pack specs into acceptance tests that
future implementation agents can use to prove the first Consulting demo.

The tests are pack-specific. They do not replace the runtime acceptance test
plan. They explain how the Consulting personas, golden scenario, artifact
templates, referral workflow, dashboards, and role boundaries should behave when
the Elixir/Phoenix runtime is implemented.

The test plan should keep future work honest:

```text
conversation
-> work matter
-> artifact specs
-> render targets
-> workflows
-> review
-> ledgers
-> projections
-> recovery
```

## Completion Standard

The Consulting Starter Pack is implementation-ready when these tests can be
translated into runtime unit, integration, workflow, adapter, and e2e tests
without reinterpreting the product intent.

The first runnable demo is not ready merely because this document exists. The
runnable demo is ready only when the runtime can pass the P0 tests without
manual database edits.

## Test Levels

| Level | Purpose | First implementation target |
| --- | --- | --- |
| `pack_contract` | Business-pack docs, IDs, templates, required sections, source links. | Phase 3/4 fixtures and generated catalogs. |
| `unit` | Domain rules, policy rules, artifact validation, deterministic math, projection reducers. | Runtime context tests. |
| `integration` | Command -> event -> projection -> workflow behavior. | Runtime boundary tests. |
| `workflow` | Long-running jobs, waits, review gates, retries, notifications. | Workflow executor tests. |
| `adapter` | Fake model, pricing tool, notification/outbox boundaries. | Adapter contract tests. |
| `e2e` | Full user journey across screens and actors. | Browser or LiveView system tests. |
| `negative` | Unauthorized access, invalid state, stale versions, unsafe output. | Unit, integration, and e2e variants. |
| `replay` | Projection rebuild from events and artifact references. | Event ledger and projection tests. |

## Required Seed Actors

| Seed actor | Roles/capabilities | Test purpose |
| --- | --- | --- |
| `anonymous_session_demo` | anonymous actor | pre-login chat, referral attribution, pre-conversion usage |
| `customer_demo` | authenticated customer | owns converted conversation, Opportunity, briefing, proposal, response |
| `staff_reviewer_demo` | staff reviewer | sees queue work, reviews, patches, approves, publishes |
| `owner_admin_demo` | owner/admin | sees aggregate KPIs, role/admin surfaces, review package facts |
| `referral_partner_demo` | authenticated customer plus referral capability | owns referral source and aggregate credit |
| `dev_tester_demo` | dev/test-only switcher | verifies role-specific projections |
| `workflow_system` | workflow/system actor | runs background jobs through delegated capabilities |
| `fake_model_adapter` | fake model adapter actor | deterministic streaming and structured output fixtures |
| `pricing_tool` | deterministic tool actor | line-item and total calculations |

Seed data must be fake and local. It must not contain real customer data,
protected credential values, or private transcripts.

## Required Golden Fixtures

Minimum fixture set:

- Consulting business pack snapshot
- City AI training referral source
- anonymous session with pre-conversion usage
- intake conversation transcript fixture
- Opportunity matter fixture
- Opportunity Briefing spec fixture
- Opportunity Briefing render targets
- proposal draft fixture
- deterministic pricing fixture
- staff-reviewed offer fixture
- revised offer fixture
- accepted offer state fixture
- staff review queue fixture
- dashboard projections for customer, staff, admin, and referrer
- notification and outbox-ready fixtures
- command trace fixture
- event trace fixture
- projection replay fixture
- dev switcher role-view fixture

Golden fixtures should be small, readable, stable, and safe to regenerate.

## P0 Golden E2E Tests

### `CONSULT-E2E-001`: Accepted Offer Journey

Purpose: prove the core Consulting loop end to end.

Steps:

1. Anonymous visitor arrives from the City AI training referral source.
2. Runtime starts anonymous session and managed conversation.
3. Visitor chats about the city small-business AI workshop need.
4. Fake model adapter streams deterministic customer-visible responses.
5. Runtime records prompt packet, model call, usage, and messages.
6. Runtime creates or updates one Opportunity matter.
7. Opportunity Briefing workflow creates a valid briefing version and render
   targets.
8. Visitor registers or logs in.
9. Runtime converts anonymous session, conversation, attribution, matter, and
   pre-conversion usage to `customer_demo`.
10. Proposal workflow creates a proposal draft from the briefing.
11. Pricing tool calculates deterministic totals.
12. Proposal enters staff review.
13. Staff queue shows the review item.
14. Staff reviews, patches if needed, validates, approves, and publishes offer.
15. Customer receives in-app notification and opens proposal view.
16. Customer accepts the published offer.
17. Customer, staff, admin, and referrer projections show the correct final
   state.

Required assertions:

- no manual database edits
- every state change maps to a command and event
- customer dashboard shows Opportunity, briefing, proposal, notifications, and
  next action
- staff queue shows review blockers and source context in scope
- proposal references exact published version
- accepted offer references exact published version
- referral partner sees aggregate credit only
- owner/admin sees referral and token KPIs
- pre-conversion token usage attaches once to the converted customer

### `CONSULT-E2E-002`: Customer Change Request Journey

Purpose: prove negotiation, versioning, deterministic pricing, and staff review.

Steps:

1. Start from `proposal_v2_offer`.
2. Customer requests: add one short planning call and remove optional office
   hours.
3. Runtime records customer request and changes matter status to
   `changes_requested`.
4. Proposal revision workflow proposes a patch.
5. Runtime validates patch against the current base version.
6. Pricing tool recalculates totals.
7. Runtime creates `proposal_v3_revised_offer` as a new version.
8. Staff reviews and publishes revised offer.
9. Customer opens customer-safe compare and sees revised offer.
10. Customer accepts revised offer.

Required assertions:

- previous published offer remains immutable
- stale patch against the wrong base version fails
- customer compare hides internal fields
- staff compare includes review and pricing metadata in scope
- revised totals are deterministic
- one referred opportunity still owns the full negotiation
- dashboard cards update without duplicating opportunity credit

### `CONSULT-E2E-003`: Dev Switcher Role Verification

Purpose: prove role-specific visibility from one shared seeded matter.

Steps:

1. Dev tester opens dev/test switcher.
2. Switch to `customer_demo`.
3. Verify customer dashboard and proposal view.
4. Switch to `staff_reviewer_demo`.
5. Verify staff queue and staff review surface.
6. Switch to `owner_admin_demo`.
7. Verify admin KPI view.
8. Switch to `referral_partner_demo`.
9. Verify referral KPI panel.
10. Run the same route in production-like config and verify switcher is absent
    or fails closed.

Required assertions:

- switching records real actor and effective actor
- projections are policy-backed for the effective actor
- customer-private data does not leak to referrer view
- staff-only data does not leak to customer view
- dev switcher cannot grant production permissions

## Pack Contract Tests

### `CONSULT-PACK-001`: Pack Checklist Is Complete

Assertions:

- README exists and has pack ID `consulting_starter`
- personas doc exists
- golden scenario doc exists
- Opportunity Briefing template exists
- proposal/quote template exists
- referral/QR workflow exists
- dashboard spec exists
- acceptance test spec exists
- README checklist marks all Phase 2 packets complete

### `CONSULT-PACK-002`: Stable IDs Match Across Docs

Assertions:

- scenario ID is `consulting_golden_city_training_v0`
- primary matter type is `opportunity`
- primary golden artifact is `opportunity_briefing`
- reviewed artifact is `proposal`
- proposal template key is `consulting.simple_proposal.v0`
- briefing template key is `consulting.opportunity_briefing.v0`
- referral source fixture is `ref_city_training_2026_demo`

### `CONSULT-PACK-003`: Source Links Resolve

Assertions:

- each Phase 2 doc points to the expected source docs
- no doc points to generated `docs/` as source
- runtime-spec references use `agentic-appliance/runtime-spec/`
- next-step text does not point to an already completed Phase 2 packet

## Artifact Tests

### `CONSULT-BRIEFING-001`: Briefing Validates

Assertions:

- required briefing sections are present
- problem summary, current state, desired outcome, fit, missing facts, risk, and
  recommended next step are present
- source/referral context is cited safely
- staff notes are hidden from customer render target
- recommendation maps to allowed next action

### `CONSULT-BRIEFING-002`: Briefing Missing Facts Are Honest

Assertions:

- unknown budget cap remains missing or uncertain
- unknown final date remains missing or uncertain
- model output does not invent finance approval
- staff review flags are present when needed

### `CONSULT-PROPOSAL-001`: Proposal Draft Validates

Assertions:

- required proposal sections are present
- scope, deliverables, assumptions, exclusions, terms, and next actions are
  present
- line items use deterministic pricing keys
- totals come from pricing tool output
- customer-visible render target hides internal review data

### `CONSULT-PROPOSAL-002`: Proposal Publication Requires Review

Assertions:

- draft proposal cannot publish directly from model output
- staff review request is created
- staff approval references exact version
- publish command references approved version and customer render target

### `CONSULT-PROPOSAL-003`: Version Compare Respects Visibility

Assertions:

- customer compare shows only customer-visible changes
- staff compare shows review, validation, and pricing metadata in scope
- revert creates a new version
- accepted version remains immutable

## Referral And KPI Tests

### `CONSULT-REF-001`: Source Creation

Assertions:

- authenticated user can create own referral source
- admin/owner can create managed campaign/event source
- source token/reference is signed or opaque
- QR render target and copy-link target resolve to the same source
- source metadata excludes protected customer data

### `CONSULT-REF-002`: Anonymous Visit Attribution

Assertions:

- valid source creates attribution record for anonymous session
- invalid source does not create user credit
- duplicate source/session visit does not duplicate conversion credit
- direct/no-referrer visit can still start chat

### `CONSULT-REF-003`: Conversion Transfer

Assertions:

- attribution survives signup/login
- attribution attaches to converted customer and Opportunity matter
- converted anonymous session cannot continue independently
- pre-conversion usage remains auditable

### `CONSULT-REF-004`: Milestone Credit

Assertions:

- proposal submitted milestone is counted once per referred opportunity
- accepted offer milestone creates informational credit
- change-request variant does not create second opportunity credit
- referrer sees aggregate credit only
- admin/owner sees aggregate and per-user referral rollups

## Dashboard And Projection Tests

### `CONSULT-DASH-001`: Customer Dashboard Projection

Assertions:

- shows converted conversation
- shows active Opportunity matter
- shows Opportunity Briefing card
- shows proposal card with status and next action
- shows notification list
- shows safe referral/source hint when useful
- hides staff/internal fields

### `CONSULT-DASH-002`: Proposal View Projection

Assertions:

- proposal view references exact artifact version
- published offer exposes accept/request changes actions only when allowed
- totals and status are customer-visible
- version history is customer-safe
- chat/FAB card uses same proposal state

### `CONSULT-DASH-003`: Staff Queue Projection

Assertions:

- queue shows submitted proposal requiring review
- queue item includes age, missing facts, risk flags, pricing warnings, workflow
  status, assigned reviewer, and source badge when allowed
- staff can open review surface only for assigned or queue-visible work
- stale or failed workflow is visible

### `CONSULT-DASH-004`: Staff Review Surface

Assertions:

- customer preview is present
- review checklist is present
- staff notes are visible only to staff/admin in scope
- validation warnings are visible
- version history and staff compare are present
- approve/publish actions require allowed capability and exact version

### `CONSULT-DASH-005`: Referrer KPI Panel

Assertions:

- referrer sees own active sources
- referrer sees visits, conversations, conversions, opportunities, proposals,
  and accepted offers
- referrer does not see customer conversation, profile, proposal content, price,
  staff notes, or token detail

### `CONSULT-DASH-006`: Admin KPI View

Assertions:

- admin sees proposal counts by state
- admin sees review queue age
- admin sees referral visits/conversions/proposals/accepted offers
- admin sees tokens before conversion
- admin sees workflow failure/stuck-work summary
- admin corrections require event-backed recovery when implemented

### `CONSULT-DASH-007`: Projection Replay

Assertions:

- customer dashboard projection rebuilds from event history and artifact
  references
- staff queue projection rebuilds from matter, artifact, workflow, review, and
  notification events
- admin KPI projection rebuilds from referral, usage, matter, proposal, and
  review events
- replay produces stable counts
- stale projection is detected

## Workflow Tests

### `CONSULT-WF-001`: Briefing Workflow

Assertions:

- workflow starts from intake context
- prompt packet is created
- briefing spec is validated
- artifact version is created
- render targets are generated
- completion notification is routed

### `CONSULT-WF-002`: Proposal Draft Workflow

Assertions:

- workflow collects briefing, matter, conversation, and pricing context
- model output is structured draft only
- line item intent is validated
- pricing tool calculates totals before render
- proposal spec validates
- staff review is requested before publication

### `CONSULT-WF-003`: Proposal Revision Workflow

Assertions:

- customer change request creates workflow run
- patch validates against current version
- price-changing patch recalculates totals
- new artifact version is created
- review request is routed when required

### `CONSULT-WF-004`: Offer Publish Workflow

Assertions:

- approved version is verified
- customer render target is verified
- offer is published
- notification is routed
- dashboard projections update

## Adapter And Tool Boundary Tests

### `CONSULT-ADAPTER-001`: Fake Model Adapter

Assertions:

- fake adapter streams deterministic intake response
- fake adapter returns briefing draft fixture
- fake adapter returns proposal draft fixture
- fake adapter returns patch fixture
- fake adapter can return invalid schema fixture for negative tests
- usage is recorded for model calls

### `CONSULT-TOOL-001`: Pricing Tool

Assertions:

- initial pricing fixture totals to `325000` minor units
- revised pricing fixture totals to `300000` minor units
- same input produces same output hash
- authoritative totals are integers
- model-authored totals are rejected

### `CONSULT-NOTIFY-001`: Notification Adapter

Assertions:

- staff review notification routes to staff/admin only
- offer-ready notification routes to customer only
- accepted-offer notification routes to staff/admin
- referrer milestone notification contains aggregate milestone only
- failed delivery does not mark delivery succeeded

## Negative Tests

### `CONSULT-NEG-AUTH-001`: Customer Cannot Access Another Customer

Must fail:

- another customer's dashboard
- another customer's proposal URL
- another customer's conversation
- another customer's referral credit or usage summary

### `CONSULT-NEG-AUTH-002`: Anonymous Cannot Access Protected Views

Must fail:

- staff queue
- staff review surface
- admin KPI view
- referrer source owner panel for another user

### `CONSULT-NEG-AUTH-003`: Staff Cannot Escalate

Must fail:

- staff self-grants admin capability
- staff opens unrelated customer work outside assigned/queue-visible scope
- staff publishes stale proposal version

### `CONSULT-NEG-ARTIFACT-001`: Model Cannot Mutate State Directly

Must fail:

- model output approves proposal
- model output publishes offer
- model output accepts offer
- model output writes authoritative pricing total
- model output applies patch without command validation

### `CONSULT-NEG-ARTIFACT-002`: Version Rules Hold

Must fail:

- stale patch applies to newer version
- published offer changes in place
- accepted offer silently supersedes
- customer-visible render target includes internal review fields

### `CONSULT-NEG-REF-001`: Referral Privacy Holds

Must fail:

- referrer sees customer conversation
- referrer sees customer profile
- referrer sees proposal content or price
- referrer sees staff notes
- duplicate source/session creates duplicate accepted-offer credit

### `CONSULT-NEG-DASH-001`: Projection Privacy Holds

Must fail:

- customer dashboard uses staff/internal fields
- referrer projection copies private customer fields
- notification with internal review content routes to customer/referrer
- stale projection presents unsafe final state

### `CONSULT-NEG-BOUNDARY-001`: Runtime Boundaries Hold

Must fail:

- direct model call outside LLM Gateway
- external tool execution outside Tool Registry path
- external side effect directly from model output
- command accepted without capability check
- workflow actor self-grants capability

## Mobile And Desktop UX Tests

### `CONSULT-UX-001`: Customer Mobile Path

Assertions:

- customer can open dashboard on phone-sized viewport
- proposal card is readable
- status and next action are visible without horizontal scrolling
- customer can open proposal and request changes or accept when allowed
- FAB chat returns to same conversation/matter context

### `CONSULT-UX-002`: Staff Review Desktop Path

Assertions:

- staff can scan queue
- staff can open review surface
- customer preview and review checklist are visible
- version compare has usable desktop layout
- publish action is clearly tied to current version

### `CONSULT-UX-003`: Staff Review Mobile Path

Assertions:

- queue filters are usable
- review blockers appear before long internal notes
- action controls stay reachable
- long proposal sections stack cleanly

## Review Gates

### Pack Spec Gate

Phase 2 is ready for review when:

- all Phase 2 files exist
- checklist marks all Phase 2 packets complete
- acceptance tests cover the golden accepted path
- acceptance tests cover the change-request path
- acceptance tests cover role visibility
- acceptance tests cover referral attribution and KPIs
- acceptance tests cover dashboards and projections
- negative tests cover authorization, artifact, referral, dashboard, and runtime
  boundaries

### Runtime Implementation Gate

The runnable Consulting demo is ready for Keith review when:

- P0 golden e2e tests pass
- core negative tests pass
- projection replay tests pass
- fake model adapter path passes
- deterministic pricing path passes
- in-app notification path passes
- seeded dev switcher proves role views in dev/test
- no manual database edits are required

## Traceability Matrix

| Spec | Acceptance coverage |
| --- | --- |
| `personas-v0.md` | actor fixtures, role visibility, dev switcher, negative access |
| `golden-demo-scenario-v0.md` | accepted journey, change request, command/event trace |
| `opportunity-briefing-template-v0.md` | briefing validation, missing facts, source references |
| `proposal-quote-template-v0.md` | proposal sections, pricing, review, versioning, compare |
| `referral-qr-workflow-v0.md` | source creation, attribution, conversion, milestone credit |
| `dashboards-v0.md` | customer dashboard, staff queue/review, referrer/admin KPIs |
| runtime acceptance plan | unit, integration, workflow, adapter, e2e, replay, negative levels |

## Out Of Scope For V0 Tests

- real email/SMS delivery
- production payment collection
- real eBay integration
- PDF generation
- advanced analytics
- affiliate payout accounting
- multi-tenant billing
- full Legacy Defenders migration

## Open Questions

- Should customer acceptance become a dedicated `offer.accept` command before
  implementation, or stay mapped to matter/artifact status for V0?
- Should customer-visible token usage be tested in V0, or should token KPIs stay
  admin-only while still recorded?
- Should profile completion be required before proposal draft, before offer
  publish, or only before acceptance?
- Should referrers see coarse milestone labels or only numeric counts?
- Should Phase 3 create generated test catalogs immediately, or wait until
  command/event modules exist?

## Phase 2 Review Notes

After this packet, Phase 2 has all planned Consulting Starter Pack source specs.

The next appropriate action is a Phase 2 review, not implementation of another
Phase 2 document. After review, Phase 3 can begin with the Elixir runtime
location/name decision and skeleton setup.
