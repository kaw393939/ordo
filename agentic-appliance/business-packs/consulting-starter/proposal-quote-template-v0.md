# Proposal / Quote Template V0

Status: `draft`

Pack: `consulting_starter`

Artifact type: `proposal`

Template key: `consulting.simple_proposal.v0`

Primary output contract: `proposal_spec_draft.v0`

Primary workflows:

- `consulting.proposal.draft.v0`
- `consulting.proposal.revise.v0`
- `consulting.offer.publish.v0`

Depends on:

- `agentic-appliance/business-packs/consulting-starter/README.md`
- `agentic-appliance/business-packs/consulting-starter/personas-v0.md`
- `agentic-appliance/business-packs/consulting-starter/golden-demo-scenario-v0.md`
- `agentic-appliance/business-packs/consulting-starter/opportunity-briefing-template-v0.md`
- `agentic-appliance/runtime-specs/artifact-proposal-spec-v0.md`
- `agentic-appliance/runtime-specs/workflow-executor-v0.md`
- `agentic-appliance/runtime-specs/llm-gateway-tool-registry-v0.md`

Next packet:

- `agentic-appliance/business-packs/consulting-starter/referral-qr-workflow-v0.md`

## Purpose

This template defines the simple proposal or quote artifact that follows an
Opportunity Briefing in the Consulting Starter Pack.

The first implementation should prove the smallest useful service-business
loop:

```text
conversation
-> Opportunity Briefing
-> proposal draft
-> deterministic pricing
-> staff review
-> customer offer
-> accept or request changes
-> versioned negotiation history
```

The proposal is not just generated text. It is a structured, versioned artifact
with visibility rules, deterministic totals, review gates, render targets, and
commands that connect it to chat, dashboards, queues, notifications, and KPIs.

## Scope

This V0 proposal template supports:

- a customer-visible summary of the problem
- a recommended solution
- scope, deliverables, assumptions, exclusions, and customer responsibilities
- deterministic line items and totals
- optional add-ons or simple phases
- customer-visible terms and next actions
- internal staff review notes
- immutable versions and customer-safe compare
- staff-only compare, revert, and publish flows
- chat-driven change requests
- dashboard and printable render targets

Out of scope for V0:

- binding legal contract language
- live payment collection
- tax calculation beyond an explicit `not_calculated` status
- discount engines
- multi-currency pricing
- formal e-signature
- procurement workflows for enterprise buyers
- unrestricted model-written pricing

## Template Identity

| Field | Value |
| --- | --- |
| Pack ID | `consulting_starter` |
| Artifact type | `proposal` |
| Template key | `consulting.simple_proposal.v0` |
| Output contract | `proposal_spec_draft.v0` |
| Primary matter type | `opportunity` |
| Primary owner | customer |
| Draft authority | workflow executor |
| Pricing authority | deterministic pricing tool |
| Review authority | staff reviewer |
| Publish authority | staff reviewer or owner/admin capability |
| Customer response authority | authenticated customer |

## Source Material

The proposal draft can use only cited runtime state:

- Opportunity matter fields
- Opportunity Briefing sections
- chat transcript excerpts selected by the workflow
- referral/source context that is allowed for the current actor
- customer profile fields
- staff-entered scope or pricing notes
- registered pricing catalog entries
- deterministic tool outputs
- prior proposal versions for revision workflows

Every customer-visible claim should be traceable to a source reference, staff
input, or tool result. When the system cannot cite a claim, it should either ask
for more information, mark the field as uncertain, or route the draft to staff
review.

## Visibility Model

| Visibility | Who can see it | Examples |
| --- | --- | --- |
| `customer_visible` | customer, assigned staff, admin/owner | problem, scope, deliverables, totals, terms |
| `staff_internal` | assigned staff and admin/owner | review notes, risk notes, staff to-do items |
| `admin_internal` | admin/owner only | internal cost assumptions, margin notes, governance flags |
| `system_internal` | runtime only | source hashes, tool invocation IDs, validation metadata |

Customer render targets must reject `staff_internal`, `admin_internal`, and
`system_internal` fields.

Staff render targets may include `customer_visible` and `staff_internal` fields.

Admin render targets may include all fields except raw provider credential
values or other protected runtime configuration.

## Lifecycle

The proposal lifecycle should be derived from events and artifact state, not from
free-form labels.

| State | Meaning | Typical transition |
| --- | --- | --- |
| `draft` | A proposal version exists but has not passed review. | created by `consulting.proposal.draft.v0` |
| `pending_staff_review` | Staff must review before it can be offered. | `artifact.request_review` |
| `approved` | Staff approved this exact version. | `artifact.approve_version` |
| `offer_sent` | Customer-visible offer was published. | `artifact.publish_version` |
| `changes_requested` | Customer requested edits or clarification. | customer action command |
| `accepted` | Customer accepted a published offer version. | customer acceptance command |
| `superseded` | A newer offer version replaced this one. | new published version |
| `withdrawn` | Staff withdrew the offer before acceptance. | staff command |

Versions are immutable. Any staff edit, model-assisted patch, customer change
request, or revert creates a new artifact version. Acceptance always references
one exact published version.

## Version Behavior

The runtime should support these version operations:

- create first draft version from the proposal workflow
- create revised version from a patch
- compare two versions in customer-safe mode
- compare two versions in staff mode
- mark a version as approved
- publish one approved version as the active offer
- revert by creating a new version from a previous version
- supersede older published offers when a new offer is sent
- preserve all events, tool outputs, and review decisions

Customer-safe compare should show changes to customer-visible fields only.

Staff compare should show customer-visible changes, staff notes, validation
changes, pricing tool inputs, and review status.

## Input Requirements

The draft workflow can create a proposal when the following facts exist:

| Field | Required | Source |
| --- | --- | --- |
| `customer_name_or_label` | yes | profile, session, or staff input |
| `business_problem` | yes | Opportunity Briefing |
| `desired_outcome` | yes | Opportunity Briefing |
| `recommended_solution` | yes | Opportunity Briefing or staff input |
| `scope_summary` | yes | staff input or approved template |
| `deliverables` | yes | staff input or pack defaults |
| `pricing_basis` | yes | registered pricing catalog or staff input |
| `timeline_or_window` | yes | briefing, staff input, or template default |
| `assumptions` | yes | briefing and staff input |
| `exclusions` | yes | pack defaults and staff input |
| `next_action_set` | yes | template defaults |
| `source_reference_ids` | yes | matter, briefing, chat, or tool refs |

Optional fields:

- referral source context
- campaign or event context
- preferred contact channel
- customer budget signal
- urgency signal
- optional add-on selections
- staff risk notes
- admin cost notes

If required fields are missing, the workflow should pause in `waiting_for_input`
or create a staff-visible incomplete draft that cannot be published.

## Output Contract

The first implementation can use this shape as the concrete artifact spec:

```text
proposal_spec:
  artifact_type: proposal
  template_key: consulting.simple_proposal.v0
  matter_id: <opportunity matter id>
  owner_account_id: <customer account id or pending conversion identity>
  version_label: <human-readable label>
  status: draft
  currency: USD
  source_reference_ids:
    - <opportunity briefing artifact version id>
    - <selected chat turn ids>
    - <pricing tool invocation id>
  sections:
    cover: {...}
    client_problem: {...}
    recommended_solution: {...}
    scope_of_work: {...}
    deliverables: {...}
    line_items: [...]
    totals: {...}
    options: [...]
    timeline: {...}
    assumptions: [...]
    exclusions: [...]
    client_responsibilities: [...]
    terms: {...}
    next_actions: [...]
    source_notes: [...]
    staff_review_notes: [...]
    admin_cost_notes: [...]
  validation:
    required_sections_present: true
    customer_visibility_clean: true
    pricing_calculated_by_tool: true
    publication_blockers: []
```

The model may draft section content and propose line item intent. The final
totals must come from a registered deterministic tool.

## Section Contracts

### Cover

Visibility: `customer_visible`

Required: yes

Purpose: name the offer, customer, provider, proposal date, and current version.

Minimum fields:

- `title`
- `customer_label`
- `provider_label`
- `proposal_date`
- `valid_until`
- `version_label`
- `status_label`

Golden example:

```text
title: Proposal for City Small Business AI Workshop
customer_label: City economic development program
provider_label: Consulting Starter Demo
status_label: Draft for staff review
```

### Client Problem

Visibility: `customer_visible`

Required: yes

Purpose: confirm the customer's stated situation in plain language.

Minimum fields:

- `summary`
- `known_facts`
- `open_questions`
- `source_reference_ids`

Golden example:

```text
summary: The city program needs practical, low-risk AI training for local
businesses this month.
```

### Recommended Solution

Visibility: `customer_visible`

Required: yes

Purpose: describe the recommended service approach without overselling.

Minimum fields:

- `summary`
- `why_this_fit`
- `success_criteria`
- `source_reference_ids`

Golden example:

```text
summary: Run one artifact-centered workshop with examples, guardrails, and a
short follow-up path.
```

### Scope Of Work

Visibility: `customer_visible`

Required: yes

Purpose: define what the provider will do.

Minimum fields:

- `included_work`
- `process_steps`
- `meeting_or_delivery_format`
- `source_reference_ids`

Golden included work:

- planning call
- two-hour workshop
- demo artifacts
- short follow-up summary

### Deliverables

Visibility: `customer_visible`

Required: yes

Purpose: list concrete things the customer will receive.

Minimum fields:

- `deliverable_key`
- `label`
- `description`
- `delivery_format`
- `required_for_acceptance`

Golden deliverables:

- workshop outline
- live session
- example artifact pack
- follow-up recommendations

### Line Items

Visibility: `customer_visible`

Required: yes

Purpose: expose the priced items used by the deterministic pricing tool.

Minimum fields:

- `key`
- `label`
- `description`
- `quantity`
- `unit`
- `unit_amount_minor`
- `subtotal_amount_minor`
- `optional`
- `category`
- `tax_behavior`
- `source_reference_ids`

Rules:

- `amount_minor` values are integer minor currency units.
- Display formatting is derived from stored integers.
- The model may propose a `key` or line item intent.
- A pricing tool must confirm the catalog match and calculate subtotals.
- Floating point money values are not authoritative.
- A customer-visible proposal must show whether each line item is included or
  optional.

Golden fixture:

```text
currency: USD
line_items:
  - key: workshop_package
    label: Artifact-centered AI workshop package
    quantity: 1
    unit: package
    unit_amount_minor: 250000
    optional: false
  - key: optional_followup_office_hours
    label: Optional follow-up office hours
    quantity: 1
    unit: package
    unit_amount_minor: 75000
    optional: true
```

### Totals

Visibility: `customer_visible`

Required: yes

Purpose: show deterministic pricing totals.

Minimum fields:

- `currency`
- `subtotal_amount_minor`
- `discount_amount_minor`
- `tax_status`
- `tax_amount_minor`
- `total_due_now_amount_minor`
- `total_offer_amount_minor`
- `pricing_tool_invocation_id`
- `pricing_input_hash`
- `calculated_at`
- `warnings`

Golden fixture:

```text
currency: USD
subtotal_amount_minor: 325000
discount_amount_minor: 0
tax_status: not_calculated
tax_amount_minor: 0
total_due_now_amount_minor: 0
total_offer_amount_minor: 325000
warnings:
  - Sales tax is not calculated in the V0 demo.
```

Revision fixture:

```text
currency: USD
subtotal_amount_minor: 300000
discount_amount_minor: 0
tax_status: not_calculated
tax_amount_minor: 0
total_due_now_amount_minor: 0
total_offer_amount_minor: 300000
warnings:
  - Sales tax is not calculated in the V0 demo.
```

### Options

Visibility: `customer_visible`

Required: no

Purpose: let staff offer a small number of choices without making the proposal
feel like a complex configurator.

Minimum fields:

- `option_key`
- `label`
- `description`
- `included_line_item_keys`
- `selection_behavior`
- `requires_recalculation`

V0 should support only simple add-on or phase options. Selecting an option starts
`consulting.proposal.revise.v0` and requires a new pricing calculation.

### Timeline

Visibility: `customer_visible`

Required: yes

Purpose: explain when the work can happen and what it depends on.

Minimum fields:

- `start_condition`
- `estimated_duration`
- `target_window`
- `customer_dependencies`
- `provider_dependencies`

Golden example:

```text
target_window: This month, subject to final approval and scheduling.
```

### Assumptions

Visibility: `customer_visible`

Required: yes

Purpose: make the proposal honest about the facts it relies on.

Golden assumptions:

- audience size is around 25 people
- city provides the venue or video platform
- finance approval is still pending
- workshop examples should stay practical and low-risk

### Exclusions

Visibility: `customer_visible`

Required: yes

Purpose: prevent accidental promises.

Golden exclusions:

- legal advice
- job placement guarantees
- custom software build
- model-performance guarantee
- long-term support unless added in a revised offer

### Client Responsibilities

Visibility: `customer_visible`

Required: no

Purpose: list what the customer must do for the offer to succeed.

V0 examples:

- confirm audience and date
- provide venue or video platform
- identify one program contact
- review the offer before the valid-until date

### Terms

Visibility: `customer_visible`

Required: yes

Purpose: include plain-language demo terms suitable for a first implementation.

Minimum fields:

- `valid_until`
- `payment_note`
- `change_request_note`
- `cancellation_note`
- `non_legal_note`

The terms must be visibly marked as demo terms until replaced by reviewed
production language.

### Next Actions

Visibility: `customer_visible`

Required: yes

Purpose: expose the available customer actions.

Supported customer actions:

- `accept_offer`
- `request_changes`
- `ask_question`
- `schedule_handoff`
- `view_versions`

Each action must map to a registered command or workflow. A customer action that
does not map to an allowed command should fail validation before rendering.

### Source Notes

Visibility: `staff_internal`

Required: no

Purpose: show staff which matter, briefing, chat turns, and tools informed the
draft.

Customer render targets must hide this section.

### Staff Review Notes

Visibility: `staff_internal`

Required: no for draft, yes before publish

Purpose: capture review decisions and staff reasoning.

Minimum fields:

- `reviewer_account_id`
- `review_status`
- `reviewed_at`
- `risk_notes`
- `required_changes`
- `approval_note`

Staff should review public claims, schedule, pricing, assumptions, exclusions,
and customer-visible terms before publication.

### Admin Cost Notes

Visibility: `admin_internal`

Required: no

Purpose: allow owner/admin users to record internal cost or margin notes without
exposing them to customers or ordinary staff.

Customer and staff render targets must hide this section unless the actor has
admin/owner capability.

## Pricing Rules

Pricing is a deterministic tool responsibility.

The proposal workflow should follow this sequence:

```text
collect proposal context
-> ask model for proposal sections and proposed line item intent
-> validate proposed line item keys
-> call pricing tool
-> attach pricing snapshot
-> validate proposal spec
-> create artifact version
-> request staff review
```

Rules:

- totals must come from a pricing tool invocation
- totals must include a tool invocation ID and input hash
- money values are stored as integer minor units
- display money is derived at render time
- price-changing patches require recalculation
- a proposal with model-authored totals must fail validation
- published offers cannot be silently changed
- replacing a published offer requires a new approved version

## Prompt And Tool Boundaries

The model may:

- summarize the customer problem from approved context
- draft customer-visible prose
- propose line item intent
- identify missing facts
- propose artifact patches during revision
- suggest questions for staff review

The model may not:

- calculate final totals
- approve a proposal
- publish an offer
- accept on behalf of a customer
- mutate an artifact directly
- expose staff or admin fields to the customer
- invent unsupported facts, dates, guarantees, or capabilities

The workflow executor and command catalog own state changes. The tool registry
owns deterministic calculations and external boundaries.

## Workflow Integration

### Draft Flow

```text
workflow.start_run consulting.proposal.draft.v0
-> collect_proposal_context
-> create_prompt_packet
-> draft_proposal_spec
-> validate_line_items
-> calculate_pricing
-> validate_proposal_spec
-> artifact.create_version
-> generate_render_targets
-> artifact.request_review
-> review.request_human_review
-> notification.route
```

Expected output:

- proposal draft version
- customer-safe preview if allowed
- staff review packet
- queued notification for staff

### Revision Flow

```text
customer request or staff edit
-> workflow.start_run consulting.proposal.revise.v0
-> parse_change_request
-> propose_artifact_patch
-> validate_patch
-> recalculate_pricing_if_needed
-> apply_patch_create_version
-> generate_render_targets
-> request_review_if_required
-> route_progress_notification
```

Expected output:

- new version
- compare target
- review request when required
- customer or staff notification

### Publish Flow

```text
review.record_decision
-> artifact.approve_version
-> workflow.start_run consulting.offer.publish.v0
-> verify_approved_version
-> verify_customer_render_target
-> publish_render_target
-> notification.route
```

Expected output:

- active customer-visible offer
- offer notification
- dashboard update
- event-backed KPI update

## Render Targets

| Target | Audience | Required content |
| --- | --- | --- |
| `web_page` | customer and staff | full customer-visible proposal |
| `dashboard_card` | customer, staff, admin | title, status, total, next action, updated time |
| `chat_card` | current chat actor | short summary, price, status, action buttons |
| `staff_view` | staff | proposal plus review notes, source notes, validation warnings |
| `print_packet` | customer and staff | customer-visible proposal formatted for PDF or print |
| `customer_compare` | customer | visible field differences only |
| `staff_compare` | staff | visible, staff, validation, and pricing input differences |

Full-screen chat and FAB chat should consume the same proposal preview and
action-card data. They should differ in layout, not in business behavior.

## Dashboard Behavior

Customer dashboard card:

- proposal title
- current status
- total offer amount
- valid-until date
- next action
- link to versions and compare

Staff queue card:

- customer label
- proposal status
- review blocker count
- total offer amount
- last customer action
- source/referral marker when visible to staff
- assigned reviewer

Admin/owner KPI view:

- proposal drafts created
- offers sent
- accepted offers
- change requests
- average review time
- token usage before signup conversion
- referral-sourced proposal count

The dashboard packet will define final layout and KPI rollups.

## Golden Demo Proposal

The golden scenario should seed this proposal:

```text
cover:
  title: Proposal for City Small Business AI Workshop
client_problem:
  summary: The city program needs practical, low-risk AI training for local
    businesses this month.
recommended_solution:
  summary: Run one artifact-centered workshop with examples, guardrails, and a
    short follow-up path.
scope_of_work:
  included_work:
    - planning call
    - two-hour workshop
    - demo artifacts
    - short follow-up summary
deliverables:
  - workshop outline
  - live session
  - example artifact pack
  - follow-up recommendations
assumptions:
  - audience size is around 25 people
  - city provides venue or video platform
  - finance approval is pending
exclusions:
  - legal advice
  - job placement guarantees
  - custom software build
  - model-performance guarantee
terms:
  note: Demo terms for first implementation, not production legal copy.
next_actions:
  - accept_offer
  - request_changes
  - ask_question
  - schedule_handoff
```

Required initial pricing:

```text
currency: USD
line_items:
  - key: workshop_package
    label: Artifact-centered AI workshop package
    quantity: 1
    unit_amount_minor: 250000
    optional: false
  - key: optional_followup_office_hours
    label: Optional follow-up office hours
    quantity: 1
    unit_amount_minor: 75000
    optional: true
totals:
  subtotal_amount_minor: 325000
  tax_status: not_calculated
  total_due_now_amount_minor: 0
  total_offer_amount_minor: 325000
```

Required revision pricing:

```text
currency: USD
line_items:
  - key: planning_call
    label: Pre-workshop planning call
    quantity: 1
    unit_amount_minor: 50000
    optional: false
  - key: workshop_package
    label: Artifact-centered AI workshop package
    quantity: 1
    unit_amount_minor: 250000
    optional: false
totals:
  subtotal_amount_minor: 300000
  tax_status: not_calculated
  total_due_now_amount_minor: 0
  total_offer_amount_minor: 300000
```

Expected versions:

| Version | State | Meaning |
| --- | --- | --- |
| `proposal_v1_draft` | `pending_staff_review` | initial workflow draft |
| `proposal_v2_offer` | `offer_sent` | reviewed customer offer |
| `proposal_v3_revised_offer` | `offer_sent` | revised offer after change request |

## Validation Rules

A proposal spec is valid when:

- all required sections are present
- customer-visible render targets contain no staff, admin, or system fields
- all customer-visible claims have source references or staff authorship
- every line item has a deterministic pricing basis
- totals are attached from a pricing tool result
- `amount_minor` fields are integers
- required next actions map to allowed commands or workflows
- publication has an approved version
- acceptance references a published version
- version compare does not expose hidden fields to the customer

A proposal spec is invalid when:

- required sections are missing
- a total appears without a pricing tool invocation ID
- floating point money is treated as authoritative
- model prose is used as the final price source
- a customer action lacks a command mapping
- staff notes appear in a customer render target
- a stale patch attempts to update a newer version
- a published version is changed in place
- a customer attempts to approve or publish an offer

## Acceptance Hooks

Positive tests:

- draft workflow creates `proposal_v1_draft` from a valid Opportunity Briefing
- line items are converted into deterministic totals by the pricing tool
- missing optional add-on is displayed as optional, not silently included
- staff review approves `proposal_v2_offer`
- publish workflow creates a customer-visible offer
- customer can accept the published offer
- customer can request changes and produce a new staff review packet
- staff can create `proposal_v3_revised_offer`
- customer compare hides internal fields
- staff compare includes review and pricing metadata
- dashboard cards reflect status and next actions
- full-screen chat and FAB chat show the same proposal state

Negative tests:

- model-authored totals are rejected
- missing scope blocks publication
- missing assumptions block publication
- price-changing patch without recalculation is rejected
- staff notes in customer render target are rejected
- customer cannot approve, publish, withdraw, or revert an offer directly
- customer cannot access another customer's proposal
- stale patch against an outdated version is rejected
- accepted proposal cannot be silently superseded
- action with no registered command is rejected
- provider credential values never appear in proposal output

## Seed Data Targets

The demo seed should include:

- one Opportunity Briefing that can generate the proposal
- one customer account
- one staff reviewer account
- one admin/owner account
- one referral source context
- one initial proposal draft
- one approved/published offer version
- one customer change request
- one revised offer version
- one accepted offer version reference
- pricing tool fixture for initial and revised pricing

## Open Questions

- Should V0 treat optional line items as included in the displayed total or show
  them in a separate optional total?
- What is the smallest acceptable staff review checklist before publication?
- Should acceptance create a separate final agreement artifact or mark the
  proposal version as accepted?
- How long should a demo proposal remain valid by default?
- Which notification channels belong in the first demo if email/SMS delivery is
  deferred to the outbox?

## Next Packet

Create `referral-qr-workflow-v0.md` for the Consulting Starter Pack.

That packet should define referral and QR attribution from anonymous visit
through signup conversion, Opportunity creation, proposal submission, offer
acceptance, user credit, and minimal owner/admin KPI rollups.
