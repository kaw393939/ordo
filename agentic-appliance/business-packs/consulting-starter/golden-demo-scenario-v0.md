# Golden Demo Scenario V0

Status: Phase 2 source spec
Pack ID: `consulting_starter`
Depends on: `README.md`, `personas-v0.md`
Next packet: `opportunity-briefing-template-v0.md`

## Purpose

This document defines the first end-to-end Consulting Starter Pack scenario.

It is the durable demo script future agents should use to implement, seed, test, and explain the first usable Consulting app. It is not final UI copy and it is not a replacement for the runtime acceptance test plan. It turns the personas into one concrete business loop:

```text
referral or direct visitor
-> anonymous managed chat
-> Opportunity work matter
-> signup/login conversion
-> Opportunity Briefing
-> proposal draft
-> staff review
-> offer sent
-> customer accepts or requests changes
-> owner/admin sees referral and token KPIs
-> dev tester verifies role-specific views
```

The scenario must prove that chat is a control surface for governed artifacts, not a place where the model directly mutates business state.

## Source Material

- `agentic-appliance/business-packs/consulting-starter/README.md`
- `agentic-appliance/business-packs/consulting-starter/personas-v0.md`
- `agentic-appliance/mvps/consulting-business-mvp.md`
- `agentic-appliance/project-control/definition-of-usable-demo.md`
- `agentic-appliance/runtime-spec/command-catalog-v0.md`
- `agentic-appliance/runtime-spec/event-catalog-v0.md`
- `agentic-appliance/runtime-spec/artifact-proposal-spec-v0.md`
- `agentic-appliance/runtime-spec/workflow-executor-v0.md`
- `agentic-appliance/runtime-spec/acceptance-test-plan-v0.md`
- `content/pages/consulting-appliance.md`

## Scenario Identity

| Field | Value |
| --- | --- |
| Scenario ID | `consulting_golden_city_training_v0` |
| Scenario name | City AI training proposal |
| Primary path | Accepted offer |
| Required variant | Customer change request and revised offer |
| Primary artifact | Opportunity Briefing |
| Reviewed artifact | Simple proposal/quote |
| Business pack | `consulting_starter` |
| Matter type | `opportunity` |
| Test IDs | `E2E-GOLDEN-CONSULTING-ACCEPTED`, `E2E-GOLDEN-CONSULTING-CHANGE-REQUEST`, `E2E-DEV-SWITCHER` |

## Cast

Use fake local seed data. Do not use real customer data, private transcripts, or live provider credentials.

| Seed Label | Persona | Demo Name | Runtime Role / Actor | Scenario Job |
| --- | --- | --- | --- | --- |
| `owner_admin_demo` | Owner/operator | Keith Demo Owner | `owner`, `admin` | Sees aggregate KPIs, can approve pack behavior, and can inspect the final review package. |
| `staff_reviewer_demo` | Staff/admin reviewer | Sam Reviewer | `staff` | Reviews proposal, fixes scope/price language, approves and publishes the offer. |
| `referral_partner_demo` | Referral partner | Jordan Partner | `authenticated`, `customer`, referral capability | Creates or owns the referral source that brings the visitor in. |
| `anonymous_session_demo` | Potential client before login | Anonymous city-program visitor | `anonymous` actor | Starts chat from QR/referral context and uses tokens before conversion. |
| `customer_demo` | Potential client after login | Maya Rivera | `authenticated`, `customer` | Owns the converted conversation, Opportunity Briefing, proposal, change request, and acceptance. |
| `dev_tester_demo` | Future builder / dev tester | Dev Tester | `dev_tester` in dev/test only | Switches among seeded views to verify role visibility and production fail-closed behavior. |
| `workflow_system` | Workflow/system actor | Workflow System | `workflow`, `system` | Runs background jobs through registered workflows and delegated capabilities. |
| `fake_llm_adapter` | Fake model adapter | Fake Adapter | `agent` / adapter actor | Streams deterministic test responses and records token usage. |
| `pricing_tool` | Deterministic tool actor | Proposal Pricing Tool | `external_tool` | Calculates proposal totals from line-item inputs. |

## Initial Seed Context

### Referral Source

The accepted path begins with a referral or QR context that already exists.

```text
referral_source_id: ref_city_training_2026_demo
source_type: qr_referral
referrer_user_id: referral_partner_demo
campaign_id: city_ai_training_workshop_2026_demo
event_label: City Small Business AI Program
landing_path: /projects/consulting/?ref=opaque-signed-demo-token
audience: city-program-lead
created_by: referral_partner_demo
visibility: aggregate_only_for_referrer
```

The exact token value is not part of the seed docs. Runtime implementation should use a signed or opaque token and store only safe token hashes/references.

### Customer Problem

The potential client is a city-program lead exploring practical AI training for a small-business cohort.

Known at arrival:

- source: City AI training program QR/referral
- need: practical AI training for a team
- urgency: help this month
- authority: decision maker with a budget approval path
- audience: 25 local business owners and staff
- desired artifact: scoped workshop proposal
- boundary: no promises of job placement, legal outcomes, guaranteed model performance, or unsupported public claims

The scenario intentionally stresses the human review boundary: the AI may draft workshop scope and proposal language, but staff must approve price, public promises, delivery dates, and customer-visible offer text.

## Happy Path: Accepted Offer

### 0. Referral Link Exists

Precondition: `referral_partner_demo` or `owner_admin_demo` has created a referral source.

Expected command/event relationship:

```text
referral.create_source
-> referral.source_created
```

Visible result:

- referral partner can see the referral source and a minimal KPI panel
- owner/admin can see the referral source in aggregate reporting
- no customer conversation exists yet

### 1. Anonymous Visitor Arrives

Maya scans the QR/referral link from the city-program context and lands on the Consulting entry page.

Expected command/event relationship:

```text
identity.start_anonymous_session
-> anonymous_session.started
referral.record_visit
-> referral.link_used
-> attribution.created
conversation.start
-> conversation.started
```

Visible result:

- chat starts in anonymous mode
- the UI may show a customer-safe source hint such as "City AI training program"
- staff/admin can later see source context
- referral partner sees only aggregate visit/conversation counts

### 2. Chat Intake Captures The Problem

The visitor describes the training need in natural language. The fake adapter streams a helpful response while the runtime records messages, model calls, and usage.

Minimum intake transcript shape:

```text
visitor: I help run a city small-business program. We need practical AI training this month.
assistant: I can help turn that into an Opportunity Briefing. What audience, outcome, timing, and decision path should I assume?
visitor: About 25 local owners and staff. We want a two-hour workshop with examples they can use. I can approve scope, but finance approves the final amount.
assistant: I will summarize the known facts, missing budget approval detail, and a safe next step.
```

Expected command/event relationship:

```text
conversation.add_message
-> conversation.message_added
llm.create_prompt_packet
-> prompt_packet.created
llm.record_model_call
-> model_call.started
-> model_call.completed
ledger.record_usage
-> usage.tokens_recorded
matter.create_opportunity
-> work_matter.created
matter.update_qualification
-> qualification.updated
```

Visible result:

- customer sees chat response and progress
- staff/admin sees qualification context only in scoped views
- token usage remains attached to `anonymous_session_demo` with `pre_conversion = true`

### 3. Opportunity Briefing Is Drafted

The briefing workflow turns the intake into a structured golden artifact.

Workflow type:

```text
consulting.opportunity_briefing.generate.v0
```

Minimum workflow jobs:

```text
collect_intake_context
create_prompt_packet
draft_briefing_spec
validate_briefing_spec
create_artifact_version
generate_render_targets
route_completion_notification
```

Expected artifact type:

```text
opportunity_briefing
```

Required briefing sections for this scenario:

| Section | Demo Content |
| --- | --- |
| `problem_summary` | City program needs practical AI training for local businesses this month. |
| `current_state` | Audience size and desired workshop format are known; final finance approval is not yet confirmed. |
| `desired_outcome` | A scoped workshop proposal with practical examples and safe boundaries. |
| `fit_assessment` | Strong fit if scope, outcome language, and budget approval path are reviewed. |
| `missing_facts` | Final budget cap, preferred date, room/online format, accessibility needs, and finance approval step. |
| `risk_notes` | Avoid promises of job placement, legal outcomes, guaranteed model performance, or unsupported public claims. |
| `recommended_next_step` | `draft_proposal` with staff review before offer publication. |
| `staff_notes` | Review price, public promise, training outcomes, delivery date, and finance approval assumptions. |

Visible result:

- anonymous visitor can see a limited customer-visible briefing or briefing preview
- after signup/login, customer sees the full customer-visible briefing
- staff/admin sees internal notes in scoped review views
- referral partner cannot see the briefing

### 4. Visitor Registers Or Logs In

The visitor creates or uses an authenticated account so the conversation, briefing, attribution, and pre-conversion usage become durable customer-owned records.

Expected command/event relationship:

```text
identity.register_user or identity.login_user
-> user.registered or credential.login_succeeded
identity.convert_anonymous_session
-> anonymous_session.converted
-> conversation.attached_to_user
-> attribution.converted
-> usage.pre_conversion_attached
projection.rebuild
-> projection.rebuilt
```

Visible result:

- customer dashboard shows the converted conversation and Opportunity matter
- anonymous session cannot continue as a separate active actor
- owner/admin KPI can count tokens used before conversion globally and for `customer_demo`
- referral attribution remains attached to the customer and matter

### 5. Proposal Draft Is Created

The proposal workflow creates a simple quote from the briefing, conversation, and deterministic pricing.

Workflow type:

```text
consulting.proposal.draft.v0
```

Minimum workflow jobs:

```text
collect_proposal_context
create_prompt_packet
draft_proposal_spec
validate_line_items
calculate_pricing
validate_proposal_spec
create_artifact_version
generate_render_targets
request_staff_review
```

Expected artifact type:

```text
proposal
```

Minimum proposal content:

| Section | Demo Content |
| --- | --- |
| `cover` | Proposal for City Small Business AI Workshop. |
| `client_problem` | The city program needs practical, low-risk AI training for local businesses this month. |
| `recommended_solution` | One artifact-centered workshop with examples, guardrails, and follow-up options. |
| `scope_of_work` | Planning call, two-hour workshop, demo artifacts, and short follow-up summary. |
| `deliverables` | Workshop outline, live session, example artifact pack, follow-up recommendations. |
| `line_items` | Fixed workshop package plus optional follow-up office hours. |
| `totals` | Deterministic pricing snapshot from registered pricing tool. |
| `timeline` | Draft date window and dependency on final approval. |
| `assumptions` | Audience size around 25; city provides venue or video platform; finance approval is pending. |
| `exclusions` | No legal advice, job placement guarantees, custom software build, or model-performance guarantee. |
| `terms` | Demo terms suitable for first implementation, not production legal copy. |
| `next_actions` | Accept offer, request changes, ask question, or schedule handoff. |
| `staff_review_notes` | Review public claims, date, price, and approval path. |

Required pricing fixture:

```text
currency: USD
line_items:
  - key: workshop_package
    label: Artifact-centered AI workshop package
    quantity: 1
    unit_amount_minor: 250000
  - key: optional_followup_office_hours
    label: Optional follow-up office hours
    quantity: 1
    unit_amount_minor: 75000
totals:
  subtotal_amount_minor: 325000
  tax_status: not_calculated
  total_due_now_amount_minor: 0
  total_offer_amount_minor: 325000
```

The totals must come from `pricing_tool`, not model prose.

Visible result:

- customer dashboard shows proposal status as submitted/under review, not final offer
- staff queue shows the proposal with missing facts, pricing warnings, and staff notes
- customer cannot approve or publish the offer

### 6. Staff Reviews And Publishes Offer

The staff reviewer opens the queue item, reviews the proposal, edits language, confirms deterministic pricing, and approves the exact proposal version.

Expected command/event relationship:

```text
artifact.request_review
-> artifact.review_requested
review.request_human_review
-> review.requested
workflow.waiting_for_human
notification.route
-> notification.routed
review.record_decision
-> review.completed
artifact.apply_patch
-> artifact_patch.applied
artifact.create_version
-> artifact.version_created
artifact.validate_spec
-> artifact_spec.validated
artifact.approve_version
-> artifact.approved
artifact.publish_version
-> artifact.published
notification.route
-> notification.routed
```

Workflow types:

```text
consulting.proposal.revise.v0
consulting.offer.publish.v0
```

Staff edit requirements:

- preserve customer-visible scope and pricing structure
- remove or rewrite unsafe public claims
- keep staff notes staff-internal
- create a new immutable version rather than mutating the draft
- publish only the reviewed version

Visible result:

- customer receives in-app notification that an offer is ready
- customer sees only customer-visible proposal fields
- staff/admin can compare draft and approved offer versions
- referral partner still sees no private details

### 7. Customer Accepts Offer

The customer reads the offer and accepts it.

V0 may map acceptance through `matter.change_status`, a conversation/action command, or a future dedicated offer command. Until dedicated commands are approved, the scenario only requires that acceptance writes command/event-backed state and does not rely on model text.

Expected state transition:

```text
offer_sent
-> accepted
```

Expected records:

- customer action record or command record
- `work_matter.status_changed` or future `offer.accepted`
- notification routed to staff/admin
- customer dashboard shows accepted state
- staff queue removes the item from active review or marks it complete
- admin KPI counts accepted offer

Visible result:

- customer sees accepted/final state
- staff/admin sees accepted state and exact accepted version
- no proposal version changes during acceptance

### 8. Owner/Admin Sees KPIs

The owner/admin dashboard proves the ledgers and projections are useful without becoming a full analytics platform.

Minimum KPI cards:

| KPI | Expected Proof |
| --- | --- |
| Referral visits | Includes the city-program referral visit. |
| Referral conversations | Counts the anonymous chat started from referral context. |
| Referral conversions | Counts conversion from anonymous to `customer_demo`. |
| Opportunities created | Counts the Opportunity matter. |
| Proposals submitted | Counts the proposal submitted to staff review. |
| Offers accepted | Counts the accepted offer. |
| Tokens before conversion | Shows anonymous-session token usage attached to `customer_demo`. |
| Tokens overall | Shows total scenario model usage in aggregate and per user/matter. |

Referral partner view:

- may see aggregate credit for the referral
- may not see conversation text, proposal, price, staff notes, or customer profile details

### 9. Dev Tester Verifies Role Views

The dev tester switches among seeded actors in dev/test mode and verifies that one matter has role-specific visibility.

Required checks:

| Effective Actor | Must See | Must Not See |
| --- | --- | --- |
| `customer_demo` | Own conversation, briefing, proposal, customer-visible versions, accept/change actions. | Staff notes, admin cost notes, other customers, staff queue. |
| `staff_reviewer_demo` | Queue item, staff notes, proposal internals in scope, version compare. | Role-grant controls, unrelated business-pack data, raw credential values. |
| `owner_admin_demo` | Aggregate KPIs, scoped matter, role/admin controls, review package facts. | Raw provider credential values or unredacted credentials. |
| `referral_partner_demo` | Own referral source and aggregate referral performance. | Referred customer's conversation, profile, proposal, token details. |

Dev-switcher requirements:

- visible dev/test indicator
- audit event or command metadata records real actor and effective actor
- switcher absent or fail-closed in production

## Change-Request Variant

The change-request path starts from the published offer in the happy path.

### Variant Trigger

Customer asks:

```text
Can we add one short planning call before the workshop and remove the optional office-hours add-on for now?
```

### Expected Flow

```text
customer requests changes
-> matter status becomes changes_requested
-> proposal revision workflow starts
-> patch is proposed and validated
-> pricing is recalculated deterministically
-> new proposal version is created
-> staff reviews revised version
-> staff publishes revised offer
-> customer sees version compare and revised offer
```

Workflow type:

```text
consulting.proposal.revise.v0
```

Required version behavior:

- previous published offer remains immutable
- revised offer becomes a new version
- customer-visible compare hides staff/internal fields
- staff compare shows pricing, review, and internal notes in scope
- final acceptance references the exact revised version if accepted

Revised pricing fixture:

```text
currency: USD
line_items:
  - key: planning_call
    label: Pre-workshop planning call
    quantity: 1
    unit_amount_minor: 50000
  - key: workshop_package
    label: Artifact-centered AI workshop package
    quantity: 1
    unit_amount_minor: 250000
totals:
  subtotal_amount_minor: 300000
  tax_status: not_calculated
  total_due_now_amount_minor: 0
  total_offer_amount_minor: 300000
```

Required acceptance:

- no published version is silently mutated
- no stale patch can apply against the wrong base version
- customer notification links to revised customer-visible render target
- referral and token KPI projections still point to one opportunity/matter

## Expected Command Chain

The exact order may vary by implementation, but the scenario must be explainable by the command catalog and every state change must map to a command and event.

```text
referral.create_source
-> identity.start_anonymous_session
-> referral.record_visit
-> conversation.start
-> conversation.add_message
-> llm.create_prompt_packet
-> llm.record_model_call
-> ledger.record_usage
-> matter.create_opportunity
-> matter.update_qualification
-> workflow.start_run consulting.opportunity_briefing.generate.v0
-> artifact.create
-> artifact.create_version
-> artifact.validate_spec
-> workflow.start_run consulting.proposal.draft.v0
-> tool.invoke pricing_tool
-> artifact.create_version
-> artifact.validate_spec
-> artifact.request_review
-> review.request_human_review
-> review.record_decision
-> artifact.apply_patch
-> artifact.create_version
-> artifact.approve_version
-> artifact.publish_version
-> notification.route
-> identity.register_user or identity.login_user
-> identity.convert_anonymous_session
-> projection.rebuild
-> matter.change_status accepted
```

Implementation may convert anonymous ownership before proposal draft or after briefing preview. The accepted demo must still prove that anonymous conversation, attribution, and pre-conversion usage transfer to the authenticated account.

## Expected Event Trace

The trace may include additional workflow job, message, and notification events. These events are the minimum expected proof points:

```text
referral.source_created
anonymous_session.started
referral.link_used
attribution.created
conversation.started
conversation.message_added
prompt_packet.created
model_call.started
model_call.completed
usage.tokens_recorded
work_matter.created
qualification.updated
workflow.started
artifact.created
artifact.version_created
artifact_spec.created
artifact_spec.validated
render_target.generated
tool.invocation_requested
tool.invocation_completed
artifact.review_requested
review.requested
workflow.waiting_for_human
notification.routed
review.completed
artifact_patch.applied
artifact.approved
artifact.published
notification.routed
user.registered or credential.login_succeeded
anonymous_session.converted
conversation.attached_to_user
attribution.converted
usage.pre_conversion_attached
projection.rebuilt
work_matter.status_changed
```

## Required Screens In The Scenario

| Screen | Scenario Moment | Required Proof |
| --- | --- | --- |
| Consulting entry page | Anonymous arrival | Source context starts chat without exposing token internals. |
| Full-screen chat | Intake | Streaming fake adapter response, conversation persistence, progress. |
| FAB/shared chat | Return path | Customer can resume same conversation from dashboard or proposal. |
| Registration/login | Conversion | Anonymous conversation, attribution, and pre-conversion usage transfer. |
| User profile/account | After conversion | Customer identity and referral eligibility exist. |
| Customer dashboard | Post-conversion | Opportunity, briefing, proposal, status, notifications, next action. |
| Proposal/quote view | Draft/offer/change | Customer-visible version, totals, accept/change actions, compare. |
| Staff queue | Review | Submitted proposal, age, missing facts, pricing warnings, risk flags. |
| Staff review view | Review/patch/publish | Internal notes, customer preview, deterministic pricing, version controls. |
| Admin KPI view | After conversion/acceptance | Referral and token KPIs overall and per user/matter. |
| Dev switcher | QA | Same matter seen through different role filters in dev/test only. |
| Documentation footer links | All app pages | Links to framework, Consulting, Legacy Defenders, runtime docs, data dictionary, and architecture. |

## Required Artifacts And Versions

| Artifact | Version | State | Visibility | Purpose |
| --- | --- | --- | --- | --- |
| Opportunity Briefing | `briefing_v1` | valid, customer-visible after conversion | customer plus staff | Proves chat became structured work. |
| Proposal | `proposal_v1_draft` | draft, pending staff review | staff plus limited customer status | AI-assisted draft, not an offer. |
| Proposal | `proposal_v2_offer` | approved and published | customer plus staff | Accepted happy-path offer. |
| Proposal | `proposal_v3_revised_offer` | approved and published in variant | customer plus staff | Change-request variant offer. |

Version rules:

- every version is immutable after creation
- staff edits create a new version
- customer requests changes create review/revision state, not direct mutation
- accepted offer points to one exact version
- revert, when implemented, creates a new version from a prior allowed version

## Required Notifications

V0 can stop at in-app notifications and outbox rows. Real email/SMS delivery is not required.

Minimum notification moments:

- staff notified when proposal requires review
- customer notified when offer is published
- staff/admin notified when customer accepts or requests changes
- customer notified when revised offer is ready
- owner/admin can see workflow/outbox failure if notification routing fails

Notification payloads must be visibility-filtered per recipient.

## Positive Acceptance Criteria

- Visitor can complete the happy path without manual database edits.
- Fake adapter streams deterministic customer-visible chat responses.
- Runtime creates or updates one Opportunity matter from intake.
- Anonymous conversation, referral attribution, and pre-conversion token usage transfer to the authenticated account.
- Opportunity Briefing validates against `consulting.opportunity_briefing.v0`.
- Proposal validates against `consulting.simple_proposal.v0`.
- Pricing totals come from deterministic tool output.
- Staff review pauses workflow and resumes after a review decision.
- Offer publication references an approved proposal version and customer-visible render target.
- Customer can accept the published offer.
- Customer can request changes and receive a revised offer in the variant.
- Customer-safe compare hides internal fields.
- Staff compare includes internal fields in scope.
- Referral partner sees aggregate referral credit only.
- Owner/admin sees referral and token KPIs, including tokens before conversion.
- Dev tester can verify seeded role views in dev/test mode.

## Negative Acceptance Criteria

- Anonymous visitor cannot access staff queue, proposal internals, or admin KPI view.
- Converted anonymous session cannot continue as an active anonymous actor.
- Customer cannot access another customer's conversation, matter, proposal, usage, referral credit, or files.
- Customer cannot see staff notes, admin cost notes, raw model/debug records, or provider details.
- Customer cannot approve, publish, or finalize staff-only offer actions.
- Referral partner cannot see referred customer's conversation, profile, proposal, price, or token details.
- Staff cannot assign themselves admin/owner access.
- Staff cannot publish a proposal with invalid pricing or unresolved required review.
- AI output cannot approve, publish, accept, or finalize an offer.
- Model-authored totals without deterministic pricing output fail validation.
- Stale patch or wrong-base revision fails.
- Published or accepted proposal is never silently mutated.
- Notification summary with staff-internal data cannot route to customer.
- Dev switcher is absent or fails closed outside dev/test mode.

## Traceability To Later Phase 2 Packets

| Later Packet | What This Scenario Provides |
| --- | --- |
| Opportunity briefing template | Required briefing sections, sample content, source/referral context, risk and recommendation rules. |
| Proposal/quote template | Minimal proposal sections, happy-path pricing fixture, revised pricing fixture, version behavior. |
| Referral/QR workflow | Signed/opaque source, referral visit, conversion attribution, privacy boundary, KPI moments. |
| Dashboards | Customer dashboard, staff queue, staff review, admin KPI, referral partner KPI, dev switcher proof. |
| Consulting acceptance tests | Positive path, change-request path, dev-switcher path, negative cases, event/command trace. |

## Out Of Scope For This Scenario

- Production payment collection.
- Real email, SMS, or calendar delivery.
- Real eBay API integration.
- Full PDF generation.
- Advanced analytics beyond minimal referral/token KPIs.
- Full Legacy Defenders migration.
- Production legal terms.
- Multi-tenant billing or franchise management.

## Open Questions

- Should customer acceptance/change request become dedicated commands such as `offer.accept` and `offer.request_changes`, or remain mapped to `matter.change_status` and `artifact.request_review` for V0?
- Should anonymous visitors see a complete Opportunity Briefing before signup, or only a preview with signup needed to persist and continue?
- Should the first demo require profile completion before proposal draft, before offer publication, or only before acceptance?
- Should the referral partner see coarse status labels like `conversation_started`, `proposal_submitted`, and `offer_accepted`, or only counts?
- Should staff review default to all queue-visible Consulting work or only explicitly assigned work plus unassigned queue items?
- Should the first demo seed an accepted offer only, or also seed the change-request variant as a parallel ready-to-open fixture?

## Next Packet

Create `opportunity-briefing-template-v0.md`.

That packet should turn the briefing portion of this scenario into a reusable artifact template with required sections, fields, sample content, validation rules, visibility rules, prompt/tool boundaries, render targets, and acceptance tests.
