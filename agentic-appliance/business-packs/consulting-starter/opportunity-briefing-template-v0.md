# Opportunity Briefing Template V0

Status: Phase 2 source spec
Pack ID: `consulting_starter`
Artifact type: `opportunity_briefing`
Template key: `consulting.opportunity_briefing.v0`
Output contract: `opportunity_briefing_spec.v0`
Workflow: `consulting.opportunity_briefing.generate.v0`
Depends on: `README.md`, `personas-v0.md`, `golden-demo-scenario-v0.md`
Next packet: `proposal-quote-template-v0.md`

## Purpose

The Opportunity Briefing is the Consulting Starter Pack's first personalized golden artifact.

It proves that a managed chat has become structured business work before the system asks for deeper trust, staff time, or a proposal review. It should help both the potential client and the business owner understand:

- what problem the visitor is trying to solve
- where the opportunity came from
- what is known, assumed, and missing
- whether the business is a good fit
- what risks or boundaries matter
- what next action should happen

The briefing is not a sales brochure, raw transcript, or free-form AI note. It is a validated Artifact Spec with render targets, source references, visibility rules, workflow hooks, and acceptance tests.

## Source Material

- `agentic-appliance/business-packs/consulting-starter/README.md`
- `agentic-appliance/business-packs/consulting-starter/personas-v0.md`
- `agentic-appliance/business-packs/consulting-starter/golden-demo-scenario-v0.md`
- `agentic-appliance/mvps/consulting-business-mvp.md`
- `agentic-appliance/runtime-spec/artifact-proposal-spec-v0.md`
- `agentic-appliance/runtime-spec/workflow-executor-v0.md`
- `agentic-appliance/runtime-spec/llm-gateway-tool-registry-v0.md`
- `agentic-appliance/runtime-spec/command-catalog-v0.md`
- `agentic-appliance/runtime-spec/event-catalog-v0.md`
- `agentic-appliance/runtime-spec/acceptance-test-plan-v0.md`
- `agentic-appliance/patterns/golden-artifact.md`
- `agentic-appliance/patterns/artifact-spec-renderer.md`
- `agentic-appliance/patterns/qualified-handoff.md`

## Template Role In The Demo

The golden scenario uses this briefing to convert anonymous chat into a concrete opportunity:

```text
anonymous referral visitor
-> chat intake
-> Opportunity work matter
-> Opportunity Briefing
-> signup/login conversion
-> proposal draft
-> staff review
```

The first demo may allow an anonymous visitor to see a limited preview, but the durable customer-owned briefing should attach to the authenticated account after conversion.

## Template Identity

| Field | Value |
| --- | --- |
| Business pack | `consulting_starter` |
| Artifact type | `opportunity_briefing` |
| Template key | `consulting.opportunity_briefing.v0` |
| Output contract | `opportunity_briefing_spec.v0` |
| Primary workflow | `consulting.opportunity_briefing.generate.v0` |
| Primary render targets | `web_page`, `chat_card`, `dashboard_card`, `staff_view`, `print_packet`, `handoff_packet` |
| Primary audience | potential client and staff reviewer |
| Default publication state | customer-visible after ownership/visibility checks |
| Review posture | low-risk briefings can be generated automatically; risky or low-confidence cases route to staff review |

## Input Requirements

The template can generate a useful briefing with incomplete data, but each field must be explicit about confidence and missing facts.

### Required Inputs

| Input | Source | Required | Notes |
| --- | --- | --- | --- |
| `conversation_id` | managed conversation | yes | The briefing must trace to the conversation that produced it. |
| `work_matter_id` | Opportunity matter | yes | The briefing belongs to one Opportunity matter. |
| `business_pack_id` | runtime snapshot | yes | Must be `consulting_starter` for this template. |
| `source_context` | referral/direct/session context | yes | Direct traffic may use `source_type = direct`. |
| `problem_statement` | customer chat | yes | Must be customer-provided or visibly inferred. |
| `desired_outcome` | customer chat or staff input | yes | Can be tentative. |
| `urgency_signal` | customer chat or source context | yes | Must allow `unknown`. |
| `authority_signal` | customer chat or source context | yes | Must allow `unknown`. |
| `known_facts` | conversation/source/tool/staff | yes | At least one sourced fact is required. |
| `missing_facts` | model/runtime/staff | yes | Empty only when the scenario is unusually complete. |
| `recommended_next_step` | model suggestion plus runtime validation | yes | Must use an allowed enum value. |

### Optional Inputs

| Input | Source | Notes |
| --- | --- | --- |
| `budget_signal` | customer chat | Use `unknown` when absent; do not invent a budget. |
| `timeline_window` | customer chat | Can be explicit date, relative urgency, or unknown. |
| `audience_or_stakeholders` | customer chat/source | Useful for training, workshops, governance, and implementation work. |
| `constraints` | customer chat/staff | May include budget, approval, calendar, access, policy, or venue constraints. |
| `files_or_links` | uploads/imports | V0 can reference file metadata without requiring file processing. |
| `staff_hint` | staff/admin | Staff-scoped context only. |
| `referral_metadata` | referral system | Customer-safe source label; referrer-private details stay scoped. |

## Source Reference Rules

Every fact, assumption, risk note, and recommendation should include source references or explicitly mark itself as inferred.

Allowed source reference types:

- `conversation_message`
- `referral_source`
- `anonymous_session`
- `user_profile`
- `work_matter`
- `artifact`
- `model_call`
- `staff_note`
- `tool_invocation`
- `workflow_run`

Customer render targets may show human-readable source summaries, but they should not expose internal IDs unless the UI intentionally includes diagnostic mode for staff/dev.

## Output Contract Shape

Future implementation can translate this shape into JSON Schema, Elixir structs, or both. This source spec defines the required meaning.

```text
opportunity_briefing_spec:
  artifact_type: opportunity_briefing
  template_key: consulting.opportunity_briefing.v0
  business_pack_id: consulting_starter
  matter_id: work_matter_id
  conversation_id: conversation_id
  source_context:
    source_type
    source_label
    referral_source_id
    campaign_id
    audience
    visibility
  lifecycle:
    generation_status
    review_status
    publication_status
    confidence_level
  sections:
    problem_summary
    current_state
    desired_outcome
    fit_assessment
    missing_facts
    risk_notes
    recommended_next_step
    staff_notes
  source_references:
    - source_reference
  render_targets:
    - render_target_request
  action_cards:
    - action_card
```

## Section Contract

### `problem_summary`

Purpose: state the customer's problem in plain language.

Default visibility: `customer_visible`

Required fields:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `headline` | string | yes | Short title for dashboard/card views. |
| `summary` | string | yes | Two to four sentences. |
| `customer_language_quote` | string | no | Short customer-safe phrase from conversation. |
| `source_references` | list | yes | At least one conversation or source reference. |
| `confidence` | enum | yes | `high`, `medium`, `low`, or `unknown`. |

Golden sample:

```text
headline: City AI training proposal
summary: A city small-business program needs practical AI training for about 25 local owners and staff this month. The requested next step is a scoped workshop proposal with useful examples and safe expectations.
customer_language_quote: practical AI training this month
confidence: high
```

### `current_state`

Purpose: separate known facts from assumptions so the proposal path does not blur certainty.

Default visibility: `customer_visible`

Required fields:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `known_facts` | list | yes | Sourced facts only. |
| `assumptions` | list | yes | Can be empty, but field must exist. |
| `urgency` | enum | yes | `now`, `this_week`, `this_month`, `exploring`, `unknown`. |
| `authority` | enum | yes | `decision_maker`, `influencer`, `shared`, `unknown`. |
| `budget_signal` | enum/string | yes | `known`, `range_known`, `approval_pending`, `unknown`, or short source-backed summary. |
| `source_context_summary` | object | yes | Customer-safe source and campaign summary. |

Golden sample facts:

- Audience is about 25 local business owners and staff.
- Desired format is a two-hour workshop.
- Maya can approve scope.
- Finance approval is needed for final amount.
- The request came through the City Small Business AI Program referral/QR context.

Golden sample assumptions:

- The city can provide a room or online meeting platform.
- The workshop should include practical examples rather than abstract AI theory.

### `desired_outcome`

Purpose: define what success looks like before drafting proposal scope.

Default visibility: `customer_visible`

Required fields:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `outcome_statement` | string | yes | Customer-visible description of the desired result. |
| `deliverable_hint` | string | no | Early hint for the proposal artifact. |
| `success_signals` | list | yes | What would make the work useful. |
| `source_references` | list | yes | Conversation or staff references. |
| `confidence` | enum | yes | Confidence in outcome interpretation. |

Golden sample:

```text
outcome_statement: The city wants a scoped workshop proposal that teaches local business owners how to use AI safely through practical examples and artifacts.
deliverable_hint: Scoped workshop proposal
success_signals:
  - participants leave with concrete examples they can adapt
  - public promises stay realistic
  - finance has enough scope and cost detail to approve
confidence: medium
```

### `fit_assessment`

Purpose: tell the customer and staff whether this opportunity fits the Consulting pack and why.

Default visibility: `customer_visible`

Required fields:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `fit_level` | enum | yes | `strong_fit`, `good_fit_needs_sponsor`, `needs_qualification`, `not_fit`, `refer_out`. |
| `fit_rationale` | string | yes | Customer-safe explanation. |
| `service_lane` | enum | yes | `training`, `workflow_automation`, `governance_review`, `legacy_module`, `other`. |
| `urgency_level` | enum | yes | `high`, `medium`, `low`, `unknown`. |
| `authority_level` | enum | yes | `clear`, `partial`, `unknown`. |
| `confidence` | enum | yes | Confidence in fit judgment. |
| `disqualifier_flags` | list | yes | Empty when none are present. |

Golden sample:

```text
fit_level: strong_fit
service_lane: training
urgency_level: medium
authority_level: partial
fit_rationale: The request fits an artifact-centered AI workshop, but final amount and public outcome language need staff review before an offer.
disqualifier_flags: []
confidence: medium
```

### `missing_facts`

Purpose: make unanswered questions visible and actionable.

Default visibility: `customer_visible`, unless a staff-only missing fact is explicitly marked `staff_internal`

Required fields:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `questions` | list | yes | List of missing fact objects. |
| `blocking_summary` | string | yes | Plain summary of what blocks proposal or offer confidence. |
| `can_draft_proposal` | boolean | yes | Whether a draft can proceed with assumptions. |
| `can_publish_offer` | boolean | yes | Usually false until staff review for this scenario. |

Each missing fact object:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `question` | string | yes | Human-readable question. |
| `owner` | enum | yes | `customer`, `staff`, `system`, or `external_tool`. |
| `priority` | enum | yes | `blocking`, `important`, `nice_to_have`. |
| `blocks_proposal` | boolean | yes | True when draft should wait. |
| `blocks_offer` | boolean | yes | True when offer publication should wait. |
| `visibility` | enum | yes | `customer_visible` or `staff_internal`. |

Golden sample questions:

- What final budget cap should finance expect?
- What date window or delivery date should the proposal use?
- Will the city provide room, screen, audio, and registration support?
- Are there accessibility needs or language needs for the audience?
- Who signs off on public workshop outcome language?

### `risk_notes`

Purpose: make risk, boundaries, uncertainty, and review triggers explicit.

Default visibility: mixed; customer-safe risk notes are visible, staff-only risk notes are hidden from customer render targets.

Required fields:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `customer_visible_notes` | list | yes | Plain and reassuring, not alarmist. |
| `staff_internal_notes` | list | yes | Can be empty, but field must exist. |
| `risk_flags` | list | yes | Structured flags for review and queue filtering. |
| `review_required` | boolean | yes | True when staff review is needed. |
| `review_reason` | string | yes when review required | Customer-safe or staff-safe depending on visibility. |

Allowed V0 risk flags:

- `public_claims`
- `pricing_review`
- `budget_unknown`
- `authority_unclear`
- `schedule_unclear`
- `professional_boundary`
- `low_confidence`
- `high_value`
- `external_dependency`
- `needs_handoff`

Golden sample:

```text
customer_visible_notes:
  - The workshop should avoid promises of job placement, legal outcomes, or guaranteed model performance.
  - Final pricing should wait for staff review and finance approval context.
staff_internal_notes:
  - Review public promise language and delivery date before publishing an offer.
risk_flags:
  - public_claims
  - pricing_review
  - budget_unknown
review_required: true
review_reason: Staff should review price, public promise, training outcomes, delivery date, and finance approval assumptions.
```

### `recommended_next_step`

Purpose: turn the briefing into the next command-safe action.

Default visibility: `customer_visible`

Required fields:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `recommendation` | enum | yes | Allowed values below. |
| `rationale` | string | yes | Why this is the next step. |
| `customer_actions` | list | yes | Action cards visible to customer when allowed. |
| `staff_actions` | list | yes | Staff-scoped actions. |
| `workflow_to_start` | string | no | Registered workflow type. |
| `handoff_needed` | boolean | yes | True when human context packet is needed. |

Allowed recommendations:

- `draft_proposal`
- `ask_more_questions`
- `handoff_to_staff`
- `decline_or_refer`
- `manual_review`

Golden sample:

```text
recommendation: draft_proposal
rationale: The need, audience, urgency, and workshop direction are clear enough to draft a proposal, but staff should review scope, pricing, public claims, and final approval assumptions before an offer is sent.
customer_actions:
  - answer_missing_facts
  - register_or_login
  - request_callback
staff_actions:
  - draft_proposal
  - review_public_claims
  - request_budget_cap
workflow_to_start: consulting.proposal.draft.v0
handoff_needed: false
```

### `staff_notes`

Purpose: give staff and owner the internal review surface without leaking it to customers or referral partners.

Default visibility: `staff_internal`

Required: no, but the field should exist as an empty list or omitted only by explicit template rule.

Recommended fields:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `notes` | list | no | Staff-only notes. |
| `queue_priority` | enum | no | `normal`, `elevated`, `urgent`. |
| `suggested_owner` | string | no | Staff/admin routing hint. |
| `review_checklist` | list | no | Review items before proposal or offer. |

Golden sample:

```text
queue_priority: elevated
review_checklist:
  - confirm finance approval path
  - confirm date window
  - confirm accessibility needs
  - review price and public claims
```

## Render Targets

The same validated Artifact Spec should support multiple render targets.

| Render Target | Audience | Required Content | Hidden Content |
| --- | --- | --- | --- |
| `chat_card` | anonymous/customer | headline, fit, missing fact count, next action | staff notes, internal risk notes |
| `dashboard_card` | customer | headline, status, recommendation, next action | staff notes, internal risk notes |
| `web_page` | customer | all customer-visible sections | staff/internal fields |
| `staff_view` | staff/admin | full briefing, risk flags, source context, staff notes | provider credential values |
| `handoff_packet` | staff/admin | summary, risks, missing facts, customer message, recommended action | fields outside staff scope |
| `print_packet` | customer/staff depending on mode | customer-safe briefing or staff packet | fields above target visibility |

Anonymous preview rule:

- Before signup/login, V0 may render a reduced `chat_card` or `web_page_preview`.
- The full customer-owned web view should require a durable account or an approved share token.
- Anonymous preview must not expose staff notes or unrelated referral details.

## Action Cards

Action cards are UI affordances that map to commands or workflows. They are not arbitrary links invented by model prose.

Customer-visible actions:

| Action | When Allowed | Command/Workflow Mapping |
| --- | --- | --- |
| `register_or_login` | anonymous session has useful briefing/proposal context | `identity.register_user` or `identity.login_user`, then `identity.convert_anonymous_session` |
| `answer_missing_facts` | missing facts owned by customer exist | `conversation.add_message` and matter/qualification update path |
| `request_callback` | handoff or staff follow-up is appropriate | `handoff.create_packet` or registered scheduling workflow |
| `view_proposal_when_ready` | proposal workflow has started | dashboard/proposal projection link |

Staff-visible actions:

| Action | When Allowed | Command/Workflow Mapping |
| --- | --- | --- |
| `draft_proposal` | briefing recommends `draft_proposal` | `workflow.start_run consulting.proposal.draft.v0` |
| `request_more_information` | missing facts block proposal confidence | `conversation.add_message`, `matter.change_status`, notification |
| `create_handoff_packet` | risk or urgency needs human follow-up | `handoff.create_packet` |
| `decline_or_refer` | fit is poor or outside boundaries | `matter.change_status` and customer-safe response |

## Workflow Integration

Generation workflow:

```text
workflow.start_run consulting.opportunity_briefing.generate.v0
-> collect_intake_context
-> create_prompt_packet
-> draft_briefing_spec
-> validate_briefing_spec
-> create_artifact_version
-> generate_render_targets
-> route_completion_notification
```

Wait states:

- `waiting_for_input` when required intake facts are missing and no useful draft can be produced.
- `waiting_for_human` when risk flags require staff review before customer-visible output or next workflow.

Expected command/event path:

```text
conversation.add_message
-> conversation.message_added
matter.create_opportunity
-> work_matter.created
matter.update_qualification
-> qualification.updated
workflow.start_run
-> workflow.started
llm.create_prompt_packet
-> prompt_packet.created
llm.record_model_call
-> model_call.completed
ledger.record_usage
-> usage.tokens_recorded
artifact.create
-> artifact.created
artifact.create_version
-> artifact.version_created
artifact.validate_spec
-> artifact_spec.validated
render_target.generated
```

## Prompt And Model Boundaries

The model may:

- summarize customer-provided problem context
- identify missing facts
- propose fit level and rationale
- propose risk notes and review triggers
- draft customer-safe explanations
- suggest an allowed `recommended_next_step`
- produce `opportunity_briefing_spec.v0` structured output

The model may not:

- create final business state directly
- invent facts without marking them as assumptions
- invent a budget, date, authority, credential, or approval path
- expose staff/internal fields in customer-visible sections
- create new capabilities or actions
- approve, publish, accept, or finalize an offer
- trigger proposal generation outside registered workflow/command paths

Prompt packet requirements:

- output contract must be `opportunity_briefing_spec.v0`
- capability context must not exceed runtime policy
- customer-scoped prompt packets must not include staff/internal fields
- source material should be referenced and minimized
- fake adapter fixture must exist for the golden scenario
- token usage must be recorded against anonymous session before conversion and attached after signup/login

## Validation Rules

Template validation fails when:

- `artifact_type` is not `opportunity_briefing`
- `template_key` is not `consulting.opportunity_briefing.v0`
- required sections are missing
- section visibility is missing or invalid
- required source references are absent
- a fact lacks a source reference and is not marked as an assumption
- `recommended_next_step.recommendation` is not an allowed enum value
- action card does not map to a registered command or workflow
- staff/internal fields appear in customer render targets
- referral partner render target includes customer conversation or artifact details
- risk notes omit `review_required` when risk flags require review
- an unsupported service lane or fit level appears
- the spec references another customer's conversation, matter, artifact, or profile

Template validation warns when:

- confidence is low but the recommendation is `draft_proposal`
- `budget_signal` is `unknown` and the recommendation is `draft_proposal`
- `authority` is `unknown` and the recommendation is `draft_proposal`
- `missing_facts.questions` is empty after a short intake
- all source references are model-derived
- customer action cards would create a confusing mobile experience

## Golden Fixture

The first fake adapter fixture should return a structured briefing equivalent to this sample.

```text
artifact_type: opportunity_briefing
template_key: consulting.opportunity_briefing.v0
business_pack_id: consulting_starter
source_context:
  source_type: qr_referral
  source_label: City Small Business AI Program
  referral_source_id: ref_city_training_2026_demo
  campaign_id: city_ai_training_workshop_2026_demo
  audience: city-program-lead
  visibility: customer_safe_summary
lifecycle:
  generation_status: drafted
  review_status: review_not_required_for_briefing
  publication_status: customer_visible_after_conversion
  confidence_level: medium
sections:
  problem_summary:
    headline: City AI training proposal
    summary: A city small-business program needs practical AI training for about 25 local owners and staff this month. The requested next step is a scoped workshop proposal with useful examples and safe expectations.
    customer_language_quote: practical AI training this month
    confidence: high
  current_state:
    urgency: this_month
    authority: shared
    budget_signal: approval_pending
    known_facts:
      - Audience is about 25 local business owners and staff.
      - Desired format is a two-hour workshop.
      - Maya can approve scope.
      - Finance approval is needed for final amount.
    assumptions:
      - The city can provide a room or online meeting platform.
      - The workshop should include practical examples rather than abstract AI theory.
  desired_outcome:
    outcome_statement: The city wants a scoped workshop proposal that teaches local business owners how to use AI safely through practical examples and artifacts.
    deliverable_hint: Scoped workshop proposal
    success_signals:
      - participants leave with concrete examples they can adapt
      - public promises stay realistic
      - finance has enough scope and cost detail to approve
    confidence: medium
  fit_assessment:
    fit_level: strong_fit
    service_lane: training
    urgency_level: medium
    authority_level: partial
    fit_rationale: The request fits an artifact-centered AI workshop, but final amount and public outcome language need staff review before an offer.
    disqualifier_flags: []
    confidence: medium
  missing_facts:
    can_draft_proposal: true
    can_publish_offer: false
    blocking_summary: A proposal can be drafted with assumptions, but offer publication needs budget cap, date window, and staff review.
    questions:
      - question: What final budget cap should finance expect?
        owner: customer
        priority: important
        blocks_proposal: false
        blocks_offer: true
        visibility: customer_visible
      - question: What date window should the proposal use?
        owner: customer
        priority: important
        blocks_proposal: false
        blocks_offer: true
        visibility: customer_visible
      - question: Are there accessibility needs or language needs for the audience?
        owner: customer
        priority: important
        blocks_proposal: false
        blocks_offer: true
        visibility: customer_visible
  risk_notes:
    customer_visible_notes:
      - The workshop should avoid promises of job placement, legal outcomes, or guaranteed model performance.
      - Final pricing should wait for staff review and finance approval context.
    staff_internal_notes:
      - Review public promise language and delivery date before publishing an offer.
    risk_flags:
      - public_claims
      - pricing_review
      - budget_unknown
    review_required: true
    review_reason: Staff should review price, public promise, training outcomes, delivery date, and finance approval assumptions.
  recommended_next_step:
    recommendation: draft_proposal
    rationale: The opportunity is clear enough to draft a proposal, but the offer should wait for staff review.
    customer_actions:
      - answer_missing_facts
      - register_or_login
      - request_callback
    staff_actions:
      - draft_proposal
      - review_public_claims
      - request_budget_cap
    workflow_to_start: consulting.proposal.draft.v0
    handoff_needed: false
  staff_notes:
    queue_priority: elevated
    review_checklist:
      - confirm finance approval path
      - confirm date window
      - confirm accessibility needs
      - review price and public claims
```

## Seed Data Requirements

The first implementation should seed:

- one Opportunity Briefing artifact using this template
- one anonymous pre-conversion conversation that produced it
- one converted customer account that owns it after signup/login
- one referral source attached to it
- one prompt packet fixture requesting `opportunity_briefing_spec.v0`
- one fake adapter fixture returning the golden briefing
- one staff view fixture with staff notes visible
- one customer view fixture with staff notes hidden
- one referral partner view fixture with only aggregate attribution

Seed data must be fake and local.

## Positive Tests

- Valid golden briefing spec passes template validation.
- Briefing can be generated from anonymous intake and attached to an Opportunity matter.
- Customer-visible render targets hide staff/internal fields.
- Staff view shows risk flags, missing facts, source context, and staff notes.
- Anonymous preview shows a limited briefing without unrelated referral details.
- Signup/login conversion transfers briefing ownership to customer account.
- Recommendation `draft_proposal` maps to `consulting.proposal.draft.v0`.
- Source references trace back to conversation, referral source, and matter.
- Token usage remains associated with the pre-conversion session and later attaches to the customer.

## Negative Tests

- Missing required section fails validation.
- Customer render target containing staff notes fails validation.
- Referral partner target containing briefing details fails validation.
- Recommendation outside allowed enum fails validation.
- Action card without registered command or workflow fails validation.
- Fact with no source reference and no assumption flag fails validation.
- Spec referencing another customer's matter fails validation.
- Prompt packet with staff-only context in customer scope fails validation.
- Model output that attempts to start proposal workflow directly is rejected or converted to structured intent requiring runtime command handling.
- Low-confidence briefing with `draft_proposal` and no review warning produces validation warning or review requirement.

## Open Questions

- Should anonymous users see the full customer-visible briefing before signup, or only a preview?
- Should `budget_signal` be a strict enum in V0 or allow short source-backed text?
- Should `staff_notes` be omitted entirely from customer-scoped specs or included only as hidden fields after validation?
- Should `handoff_needed = true` always create a Qualified Handoff Packet, or can V0 start with a staff review queue item?
- Should the first render target include a printable view, or should print/PDF remain deferred until after the first usable demo?
- Should recommendations split `draft_proposal` from `schedule_callback` or allow callback as an action under `draft_proposal`?

## Next Packet

Create `proposal-quote-template-v0.md`.

That packet should define the simple proposal/quote artifact that follows this briefing, including scope, assumptions, line items, deterministic totals, options, terms, next actions, staff review fields, version behavior, render targets, and acceptance tests.
