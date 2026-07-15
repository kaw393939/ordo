# Artifact And Proposal Spec V0

Define the first concrete artifact shape for the Elixir/Phoenix Agentic Business Appliance runtime, with the Consulting Starter Pack proposal/quote as the default usable demo artifact.

This spec turns chat into a versioned business document that can be rendered, discussed, patched, reviewed, offered, accepted, reverted, compared, and recovered without letting model prose become business state.

## Purpose

V0 must define:

- the abstract artifact contract the chat UI and workflow engine operate on
- the concrete Consulting proposal/quote artifact template
- the minimal Opportunity Briefing artifact that precedes a proposal
- required sections, fields, states, math rules, render targets, and visibility rules
- how artifact versions, patches, reviews, approvals, offers, and customer changes work
- how deterministic tools own pricing math
- tests future agents can use to rebuild the feature safely

The first usable demo journey depends on this artifact loop:

```text
chat intake
-> Opportunity work matter
-> Opportunity Briefing artifact
-> Proposal artifact draft
-> deterministic pricing
-> staff review
-> versioned offer
-> customer accepts or requests changes
-> event-backed dashboards and KPIs
```

## Non-Goals

- This does not implement the workflow queue or executor. The workflow packet defines queues, retries, long-running jobs, and notifications next.
- This does not define a full PDF engine. V0 may render print-friendly web output.
- This does not define payments, e-signature, CRM sync, or real email/SMS delivery.
- This does not define every future Legacy Defenders artifact.
- This does not let the AI calculate authoritative totals, approve offers, publish offers, or bypass staff review.
- This does not replace the generic Artifact, Artifact Spec, Artifact Patch, and Render Target contracts.

## Source Docs

- [README.md](README.md)
- [data-dictionary-v0.md](data-dictionary-v0.md)
- [bounded-contexts-v0.md](bounded-contexts-v0.md)
- [sqlite-schema-v0.md](sqlite-schema-v0.md)
- [command-catalog-v0.md](command-catalog-v0.md)
- [event-catalog-v0.md](event-catalog-v0.md)
- [capability-policy-v0.md](capability-policy-v0.md)
- [../contracts/artifact-contract.md](../contracts/artifact-contract.md)
- [../contracts/artifact-spec-contract.md](../contracts/artifact-spec-contract.md)
- [../contracts/artifact-patch-contract.md](../contracts/artifact-patch-contract.md)
- [../contracts/render-target-contract.md](../contracts/render-target-contract.md)
- [../architecture/reviewable-artifact-runtime.md](../architecture/reviewable-artifact-runtime.md)
- [../architecture/realtime-artifact-runtime.md](../architecture/realtime-artifact-runtime.md)
- [../patterns/artifact-spec-renderer.md](../patterns/artifact-spec-renderer.md)
- [../patterns/reviewable-artifact-workflow.md](../patterns/reviewable-artifact-workflow.md)
- [../project-control/definition-of-usable-demo.md](../project-control/definition-of-usable-demo.md)

## Design Principles

- Artifacts are durable work products, not chat messages.
- Artifact Specs are structured intent, not final HTML.
- Render targets are views of a specific artifact version.
- Every revision creates a new version or a tracked patch that results in a new version.
- Approval applies to one exact version.
- Published offers reference an approved or explicitly allowed version.
- Customer-visible output hides staff notes, admin costs, secrets, and internal quality concerns.
- Pricing totals are calculated by deterministic tools or runtime code.
- Model output can propose facts, sections, line items, and patches, but validation decides whether they become state.
- Missing facts and assumptions are first-class sections, not hidden caveats.
- A future business pack can change templates through approved runtime snapshots.

## Domain Terms

| Term | Meaning |
| --- | --- |
| Artifact | Durable work product such as Opportunity Briefing or Proposal. |
| Artifact Spec | JSON-like structured intent attached to an artifact version. |
| Artifact Version | Immutable point in the document history. |
| Artifact Patch | Small proposed change against a base version. |
| Render Target | Generated view such as web page, chat card, staff view, or print packet. |
| Opportunity Briefing | Short structured summary of the customer problem, fit, missing facts, risk, and recommended next step. |
| Proposal / Quote | Customer-visible offer document with scope, assumptions, options, line items, deterministic totals, terms, and actions. |
| Offer | A proposal version approved and published by staff/admin to the customer. |
| Change Request | Customer response asking for a revised proposal. |
| Acceptance | Customer response accepting a published offer. |
| Pricing Snapshot | Deterministic calculation result used by one proposal version. |

## Artifact Types

V0 supports two concrete Consulting artifact types.

| Artifact Type | Purpose | Default Audience | First Demo Required |
| --- | --- | --- | --- |
| `opportunity_briefing` | Summarize intake facts, qualification, missing facts, risk, and recommendation. | customer plus staff | yes |
| `proposal` | Quote/offer document used for negotiation and acceptance/change requests. | customer plus staff | yes |

Future packs may add artifact types through approved runtime snapshots.

## Abstract Artifact Shape

Every artifact follows the generic records defined by the SQLite spec:

- `artifacts`
- `artifact_versions`
- `artifact_specs`
- `artifact_patches`
- `render_targets`
- `review_decisions`

V0 does not require new proposal-specific tables. Proposal-specific data lives inside the validated `artifact_specs` payload and deterministic tool outputs referenced by that payload.

### Artifact Record Rules

Required artifact values:

- `artifact_type`: `opportunity_briefing` or `proposal`
- `business_pack_id`: Consulting pack ID for first demo
- `work_matter_id`: owning Opportunity matter
- `conversation_id`: primary intake/chat conversation
- `origin`: `free_personalized`, `specialist_draft`, `generated_internal`, or `imported`
- `review_status`: separate from publication and archive status
- `publication_status`: `private`, `customer_visible`, `printable_shareable`, or future value
- `archive_status`: `active`, `superseded`, `archived`, or `quarantined`

Required invariant:

- `current_version_id` points to the latest active version, not necessarily the latest approved or published version.

### Artifact Version Rules

Version numbers start at `1` and increase by one per artifact.

Allowed `created_from` values:

- `initial_generation`
- `patch`
- `workflow_regeneration`
- `staff_edit`
- `customer_revision`
- `revert`
- `imported`

Version invariants:

- A version is immutable after creation.
- A version has at most one current spec.
- Approval metadata belongs to the approved version.
- Reverting creates a new version from a prior version.
- Comparing versions must respect visibility rules.
- Staff/admin can compare full versions.
- Customers can compare only customer-visible fields and versions they are allowed to see.

## Artifact Spec Envelope

Every Artifact Spec payload should validate against this envelope:

```text
artifact_spec:
  schema_version: proposal_spec.v0
  artifact_type: proposal
  template_key: consulting.simple_proposal.v0
  template_version: 0.1.0
  business_pack_id: ...
  work_matter_id: ...
  conversation_id: ...
  title: ...
  summary: ...
  sections: [...]
  facts: {...}
  assumptions: [...]
  missing_facts: [...]
  pricing: {...}
  options: [...]
  risk: {...}
  confidence: {...}
  source_references: [...]
  actions: [...]
  render_target_requests: [...]
  privacy_visibility_rules: {...}
  quality_review_requirements: {...}
```

All IDs in the spec must refer to persisted runtime records or approved template references. Do not store raw prompt text, raw transcripts, raw file paths, or secret values in the spec.

## Common Field Requirements

### `facts`

Facts are claims used by the document.

Each fact should include:

- `fact_id`
- `label`
- `value`
- `source_reference_ids`
- `confidence`: `high`, `medium`, `low`, or `unknown`
- `visibility`: `customer_visible`, `staff_internal`, or `admin_internal`
- `status`: `observed`, `customer_provided`, `staff_provided`, `tool_derived`, or `inferred`

Inferred facts must be visible as assumptions or risk, not silently presented as known.

### `assumptions`

Assumptions are statements used to make a draft useful despite incomplete data.

Each assumption should include:

- `assumption_id`
- `statement`
- `impact`: `scope`, `price`, `timeline`, `risk`, `fit`, or `other`
- `visibility`
- `requires_customer_confirmation`
- `source_reference_ids`

Customer-visible assumptions should be plain and practical.

### `missing_facts`

Missing facts are unanswered questions.

Each missing fact should include:

- `missing_fact_id`
- `question`
- `why_it_matters`
- `blocks_offer`: boolean
- `owner`: `customer`, `staff`, `system`, or `external_tool`
- `visibility`

V0 should allow a draft proposal with missing facts, but publishing an offer may require staff review when blocking facts remain.

### `source_references`

Source references point back to runtime records:

- conversation message IDs
- event IDs
- file asset IDs
- tool invocation IDs
- prompt packet IDs
- model call IDs when relevant for provenance
- staff review decision IDs

Customer render targets may show human-readable source summaries, but not raw internal IDs unless intentionally exposed.

## Opportunity Briefing Spec

The Opportunity Briefing is the small document that proves chat became useful structured work before a proposal exists.

### Template Key

`consulting.opportunity_briefing.v0`

### Required Sections

| Section Key | Purpose | Required | Default Visibility |
| --- | --- | --- | --- |
| `problem_summary` | What the customer is trying to solve. | yes | customer_visible |
| `current_state` | What is true now. | yes | customer_visible |
| `desired_outcome` | What success would look like. | yes | customer_visible |
| `fit_assessment` | Whether the Consulting pack can help. | yes | customer_visible |
| `missing_facts` | Questions needed for proposal confidence. | yes | customer_visible |
| `risk_notes` | Risk, urgency, constraints, and low-confidence areas. | yes | mixed |
| `recommended_next_step` | Proposal, handoff, more intake, or decline. | yes | customer_visible |
| `staff_notes` | Internal concerns or review notes. | no | staff_internal |

### Briefing Validation

The briefing is valid when:

- required sections exist
- facts and assumptions have sources or are marked as inferred
- staff/internal notes are not customer visible
- recommendation is one of `draft_proposal`, `ask_more_questions`, `handoff_to_staff`, `decline_or_refer`, or `manual_review`
- any customer action maps to a registered command/action

## Proposal Spec

The proposal is the concrete quote/offer document for the first Consulting demo.

### Template Key

`consulting.simple_proposal.v0`

### Required Sections

| Section Key | Purpose | Required | Default Visibility |
| --- | --- | --- | --- |
| `cover` | Title, customer, business pack, version, offer status, expiration when applicable. | yes | customer_visible |
| `client_problem` | Concise restatement of the customer's problem. | yes | customer_visible |
| `recommended_solution` | Plain-language proposed approach. | yes | customer_visible |
| `scope_of_work` | Included work, deliverables, and boundaries. | yes | customer_visible |
| `deliverables` | Concrete outputs the customer will receive. | yes | customer_visible |
| `line_items` | Deterministic pricing inputs. | yes | customer_visible |
| `totals` | Deterministic pricing output snapshot. | yes | customer_visible |
| `options` | Optional alternatives, add-ons, or packages. | no | customer_visible |
| `timeline` | Expected schedule, milestones, and dependencies. | yes | customer_visible |
| `assumptions` | Explicit assumptions that affect work, price, or timing. | yes | customer_visible |
| `exclusions` | What is not included. | yes | customer_visible |
| `client_responsibilities` | What the customer must provide or decide. | no | customer_visible |
| `terms` | Payment, expiration, revision, and cancellation terms. | yes | customer_visible |
| `next_actions` | Accept, request changes, ask a question, or schedule handoff. | yes | customer_visible |
| `source_notes` | Optional customer-safe provenance summary. | no | customer_visible |
| `staff_review_notes` | Internal QA, risk, margin, and negotiation notes. | no | staff_internal |
| `admin_cost_notes` | Internal cost/margin details. | no | admin_internal |

The first demo can keep the text short. The structure matters more than length.

### Proposal State

Do not create a single overloaded proposal lifecycle field. Derive proposal state from:

- artifact `review_status`
- artifact `publication_status`
- artifact `archive_status`
- artifact version `review_status`
- work matter `status`
- review decisions
- published render targets

Recommended projection values:

| Projection State | Derived From |
| --- | --- |
| `drafting` | matter `drafting`, artifact private, version draft |
| `submitted` | customer or workflow requested review |
| `in_staff_review` | review requested and not completed |
| `needs_revision` | review decision requires changes or customer requested changes |
| `approved_offer` | exact version approved |
| `offer_sent` | exact approved version published to customer |
| `accepted` | customer accepted published version |
| `closed` | matter closed or artifact archived |

V0 may model customer acceptance/change request through `matter.change_status`, `artifact.request_review`, and conversation messages until dedicated offer commands are introduced.

## Pricing And Deterministic Math

Pricing is part of the proposal spec, but totals are not authored by the model.

### Money Representation

Use this representation inside pricing inputs and snapshots:

- `currency`: ISO currency code such as `USD`
- `amount_minor`: integer amount in minor units, such as cents
- `display`: derived render value, not source of truth

Runtime code may use `Decimal` internally for intermediate calculations, but persisted authoritative money values should avoid binary floating point.

### Line Item Input

Each line item should include:

- `line_item_id`
- `label`
- `description`
- `quantity`
- `unit`: `hour`, `fixed`, `project`, `month`, `item`, or pack-defined value
- `unit_price_minor`
- `currency`
- `pricing_method`: `fixed`, `hourly_estimate`, `range`, `included`, `optional`, or `pass_through`
- `tax_category`: `service`, `product`, `exempt`, `not_calculated`, or pack-defined value
- `discountable`: boolean
- `optional`: boolean
- `selected`: boolean
- `phase_id` when tied to a milestone
- `source_reference_ids`
- `visibility`

The model may propose line item labels, descriptions, quantities, and unit prices. The deterministic quote calculator validates and computes all totals.

### Pricing Snapshot

Each proposal version with pricing must include a pricing snapshot:

- `pricing_snapshot_id`
- `tool_invocation_id`
- `input_hash`
- `output_hash`
- `currency`
- `subtotal_minor`
- `discounts`: list
- `fees`: list
- `taxes`: list
- `total_minor`
- `selected_option_ids`
- `rounding_policy`
- `calculated_at`
- `calculation_status`: `valid`, `needs_review`, `failed`, or `not_applicable`
- `warnings`

### Calculation Formula

V0 formula:

```text
subtotal = sum(selected non-optional line item extended amounts)
optional_total = sum(selected optional line item extended amounts)
discount_total = sum(valid discounts)
fee_total = sum(valid fees)
tax_total = sum(valid taxes)
total = subtotal + optional_total - discount_total + fee_total + tax_total
```

Extended amount:

```text
extended_amount = quantity * unit_price
```

All rounding must be explicit. V0 default is round half up to the nearest minor unit after each line item extension and final total.

### Tax And External Data

For the first Consulting demo, tax may be:

- `not_calculated` with a customer-visible note
- `exempt`
- `included`
- deterministic fixed rate from pack config

External tax or market lookups are out of scope for V0. Future tools such as eBay or tax adapters must appear as tool invocations with referenced outputs.

### Pricing Review Triggers

Pricing requires staff review when:

- total changes after offer publication
- discount or fee is added
- line item price is manually overridden
- tax status is anything other than explicit `not_calculated`, `included`, or approved pack default
- model proposes totals without calculator output
- low confidence or missing facts affect price
- admin margin or cost note would leak to customer

## Options

Options allow simple negotiation without rebuilding the whole proposal.

Each option should include:

- `option_id`
- `label`
- `summary`
- `line_item_ids`
- `recommended`: boolean
- `selected_by_default`: boolean
- `customer_selectable`: boolean
- `requires_staff_approval`: boolean
- `pricing_snapshot_id` when selected

First demo recommendation:

- one base option is enough
- one optional add-on is useful but not required

## Actions

Actions render as buttons or menu items, but they must map to commands and capability checks.

Allowed V0 proposal actions:

| Action Key | Actor | Command Path |
| --- | --- | --- |
| `ask_question` | customer/staff | `conversation.add_message` |
| `request_changes` | customer | `artifact.request_review` and/or `matter.change_status` |
| `accept_offer` | customer | `matter.change_status` until dedicated command exists |
| `submit_for_review` | customer/workflow/staff | `artifact.request_review` |
| `staff_apply_patch` | staff/agent workflow | `artifact.apply_patch` |
| `staff_approve_version` | staff/admin | `artifact.approve_version` |
| `staff_publish_offer` | staff/admin | `artifact.publish_version` |
| `compare_versions` | customer/staff | read projection with policy filtering |
| `revert_version` | staff/admin, customer when policy allows | `artifact.revert_version` |

Render targets must never expose actions the actor cannot attempt. Server commands still enforce policy.

## Visibility Rules

Each section and field must declare visibility:

- `public`
- `customer_visible`
- `staff_internal`
- `admin_internal`
- `sensitive`
- `secret`

Proposal customer targets may render:

- `public`
- `customer_visible`
- selected minimized `sensitive` fields only when ownership and purpose allow it

Proposal customer targets must not render:

- `staff_internal`
- `admin_internal`
- `secret`
- raw prompt packets
- raw model output
- raw internal cost/margin fields
- unrelated customer data

Staff targets may render customer-visible and staff-internal fields within scope.

Admin targets may render admin-internal fields, but still never raw secrets.

## Render Targets

### Required Targets

| Target Type | Audience | Purpose |
| --- | --- | --- |
| `web_page` | customer | Main proposal/quote page. |
| `chat_card` | customer/staff | Compact summary inside full-screen or FAB chat. |
| `staff_view` | staff | Review/edit/QA view with internal notes and version controls. |
| `print_packet` | customer/staff | Print-friendly offer view. PDF can wait. |

### Optional Targets

| Target Type | Audience | Purpose |
| --- | --- | --- |
| `handoff_packet` | staff/provider | Context for human callback or specialist review. |
| `api_export` | admin/system | Future integration/export shape. |

### Render Target Rules

- Render targets are generated from a specific artifact version and spec.
- Render targets include a checksum or version hash.
- Customer render targets hide internal fields.
- Staff render targets show diff, source, quality warnings, and review controls.
- Chat cards summarize and link; they do not carry the whole proposal.
- Print packets include version, expiration, assumptions, exclusions, terms, and source notes when useful.
- Actions in render targets map to commands and capability checks.

## Patch Rules

Patch operations should be small and path-based.

Allowed V0 patch types:

- `fact_update`
- `section_replace`
- `section_insert`
- `section_remove`
- `line_item_update`
- `pricing_option_update`
- `timeline_update`
- `terms_update`
- `action_update`
- `visibility_update`
- `render_target_update`

Patch requirements:

- base artifact version ID
- affected paths
- before hash or expected value for conflict detection
- operations
- author actor
- reason
- source command/event IDs
- review requirement

Patch validation rejects:

- stale base versions unless merge is explicitly supported
- operations against hidden fields by unauthorized actors
- totals edited without calculator output
- customer patches to staff/admin fields
- removal of required sections
- silently changing approved or published versions
- patches that would make render targets leak internal data

## Version Compare

Version compare is a projection over two artifact versions.

Compare should show:

- version numbers
- created timestamps
- created_from reason
- summary of changes
- section-level changes
- line item and pricing differences
- approval/publication status
- review decision references

Customer compare hides:

- staff notes
- admin costs/margins
- internal risk notes not intentionally copied into customer language
- raw prompt/model/tool internals

Staff compare includes:

- customer-visible diff
- internal field diff
- review decisions
- pricing snapshot changes
- source/tool references

## Revert Rules

Revert creates a new version from a previous version.

Rules:

- Staff/admin may revert any visible-in-scope version unless artifact is locked/final by policy.
- Customer may request resubmission of a previous customer-visible version only when the proposal is not accepted/final.
- Revert must not delete or rewrite intervening versions.
- Revert must record source version ID and reason.
- Reverted version must be revalidated and rerendered.
- Reverted offer requires review/approval before publication unless policy explicitly allows immediate customer-safe resubmission.

## Review And Approval

### Required Review Types

V0 review types:

- `quality`
- `human`
- `pricing`
- `risk`
- `policy`

### Quality Review Requirements

A proposal version needs review when:

- required sections are missing
- blocking missing facts remain
- pricing snapshot is absent, failed, or stale
- risk is high
- claims have low confidence
- customer-visible wording could imply professional/legal/financial advice beyond the business pack's authority
- staff/admin fields appear in customer render target preflight
- offer publication is requested

### Approval Rules

- Staff/admin approve one exact version.
- Approval requires completed review decisions when required by policy.
- Approval does not approve later versions.
- Publishing an offer requires approved version and valid customer render target.
- Customer acceptance refers to the exact published version.

## Negotiation Flow

V0 supports a simple back-and-forth negotiation:

```text
draft proposal
-> submit for staff review
-> staff edits and versions
-> staff approves exact version
-> staff publishes offer
-> customer accepts
```

Change request path:

```text
published offer
-> customer requests changes
-> matter status changes to changes_requested
-> staff or workflow creates revised version
-> staff approves revised version
-> staff publishes revised offer
```

Previous-version path:

```text
customer views version history
-> customer requests previous customer-visible version
-> policy returns review_required
-> staff reviews and creates reverted/rebased version
-> staff publishes if approved
```

## LLM And Tool Boundaries

The LLM may:

- summarize customer problem
- draft sections
- propose assumptions and missing facts
- propose line items
- propose patch operations
- recommend review triggers
- produce customer-safe explanations from approved facts

The LLM may not:

- invent unsupported facts without marking assumptions
- create authoritative totals
- approve, publish, accept, or finalize an offer
- hide missing facts
- insert staff/internal content into customer fields
- mutate artifacts outside commands
- call external tools directly

The runtime/tool layer must:

- validate specs and patches
- calculate totals
- render targets
- record model and tool provenance
- enforce privacy and capability policy
- route review-required work to workflow/review

## Concrete Minimal Demo Proposal

The first Consulting demo can use this content shape:

```text
title: "Proposal for [customer problem]"
summary: short customer-visible summary
sections:
  cover
  client_problem
  recommended_solution
  scope_of_work
  deliverables
  line_items
  totals
  timeline
  assumptions
  exclusions
  terms
  next_actions
pricing:
  one fixed-fee base line item
  optional add-on line item
  tax status not_calculated with explicit note
actions:
  accept_offer
  request_changes
  ask_question
render targets:
  web_page
  chat_card
  staff_view
  print_packet
```

This is enough to prove the core workflow without pretending to be a complete proposal automation suite.

## Command And Event Relationships

### Draft Generation

```text
matter.create_opportunity
-> artifact.create
-> artifact.create_version
-> artifact.validate_spec
-> render_target.generated
```

Expected events:

- `work_matter.created`
- `artifact.created`
- `artifact.version_created`
- `artifact_spec.created`
- `artifact_spec.validated`
- `render_target.generated`

### Staff Review And Offer

```text
artifact.request_review
-> review.request_human_review
-> review.record_decision
-> artifact.approve_version
-> artifact.publish_version
```

Expected events:

- `artifact.review_requested`
- `review.requested`
- `review.completed`
- `artifact.approved`
- `artifact.published`
- `render_target.published`

### Revision

```text
conversation.add_message
-> artifact.apply_patch
-> artifact.create_version
-> artifact.validate_spec
-> render_target.generated
```

Expected events:

- `conversation.message_added`
- `artifact_patch.proposed`
- `artifact_patch.applied`
- `artifact.version_created`
- `artifact_spec.validated`
- `render_target.generated`

## Projection Requirements

Customer dashboard projection:

- active proposal cards
- current offer state
- customer-visible latest version
- customer-visible version history
- accept/request changes actions when available
- chat card linking to proposal

Staff queue projection:

- submitted proposals needing review
- version and diff summary
- pricing warnings
- missing facts and risk flags
- staff notes
- review/approve/publish actions

Admin KPI projection:

- proposal counts by state
- review queue age
- accepted/change-requested/closed counts
- token usage tied to proposal generation
- pre-conversion usage after account conversion

Generated artifact catalog:

- artifact type
- template key/version
- required sections
- render targets
- actions
- capabilities
- validation tests

## Validation Rules

Spec validation must fail when:

- schema version is unsupported
- template key is not registered in the approved runtime snapshot
- required section is missing
- section key or block type is unregistered
- required field is empty
- field visibility is missing or invalid
- customer target includes staff/admin/secret fields
- action does not map to a registered command/capability
- source reference is malformed
- pricing exists without calculator output
- pricing snapshot input hash does not match current line items
- amount fields use floating point source of truth
- render target request is unsupported
- artifact type is not allowed by business pack
- spec references another customer's conversation, matter, artifact, or files

Spec validation may produce warnings when:

- assumptions are high impact
- missing facts are non-blocking
- confidence is low
- timeline is approximate
- tax is not calculated
- optional line items are unselected

Warnings must be visible in staff review and may be summarized for customers when useful.

## Capability And Privacy Rules

Required capabilities:

- create artifact shell: `artifact:create`
- create version: `artifact:version:create`
- validate spec: `artifact_spec:validate`
- apply patch: `artifact:patch:apply`
- request review: `artifact:review:request`
- approve version: `artifact:approve`
- publish offer: `artifact:publish`
- revert version: `artifact:version:revert`
- add negotiation message: `conversation:message:create`
- update matter state: `matter:status:update`
- invoke pricing tool: `tool:invoke`

Privacy rules:

- Customer can view own customer-visible proposal versions.
- Customer cannot view staff/admin fields.
- Staff can view assigned or queue-visible proposal internals.
- Admin can view operational details and KPIs.
- Secrets never enter specs, prompts, render targets, generated catalogs, or logs.
- Tool invocation outputs are referenced, not blindly copied into customer render targets.

## Testing Expectations

### Unit Tests

- Proposal spec with all required sections validates.
- Missing required section fails.
- Unknown section/block type fails.
- Customer-visible target rejects staff/admin/secret fields.
- Line item totals are calculated deterministically.
- Floating point authoritative money values fail validation.
- Pricing snapshot hash mismatch fails validation.
- Proposal with model-authored total and no calculator output fails.
- Approval applies only to one version.
- Revert creates a new version.
- Customer compare hides internal fields.
- Staff compare includes internal fields in scope.
- Required action without registered command/capability fails.

### Integration Tests

- Chat intake creates Opportunity Briefing and proposal draft through command/event flow.
- Artifact creation creates expected artifact/version/spec/render target records.
- Proposal draft with missing non-blocking facts can render draft but cannot publish as offer without review.
- Staff review decision enables approval when requirements are met.
- Approved version can publish customer render target.
- Published offer references exact version and render target IDs.
- Customer change request creates review/matter status events.
- Staff patch creates new version and refreshed render targets.
- Customer-safe revert request routes to review instead of rewriting history.
- Customer cannot access another customer's proposal URL.

### E2E Tests

- Anonymous visitor chats, registers, conversation transfers, proposal appears on customer dashboard, staff reviews, offer is sent, customer accepts.
- Customer requests changes, staff revises, a new offer version is published, and version compare works.
- Staff uses dev account switcher in dev/test to verify customer and staff views share one artifact history with different visibility.

### Negative Tests

- AI output cannot mutate proposal without command validation.
- AI output cannot approve or publish offer.
- Stale patch fails.
- Price-changing patch requires pricing review.
- Published proposal cannot be silently changed.
- Customer cannot approve staff-only offer.
- Customer cannot view staff notes, admin costs, or raw prompt/model data.
- Tool output from an unregistered adapter cannot become pricing snapshot.
- Render target cannot include content not present in validated spec.

## Seed Data Requirements

First demo seed data should include:

- Consulting business pack
- sample anonymous session
- sample customer account
- staff reviewer account
- admin/owner account
- one Opportunity work matter
- one Opportunity Briefing artifact
- one draft proposal
- one staff-reviewed proposal version
- one published offer version
- one customer change request fixture
- one deterministic pricing tool output fixture

Seed data must not contain real private customer data, provider secrets, live API keys, or raw credentials.

## Open Questions

- Should customer acceptance and change request become dedicated commands and capabilities before implementation, or stay on `matter.change_status` and `artifact.request_review` for V0?
- Should proposal templates live as approved runtime snapshot JSON, Elixir structs, or both?
- Should pricing snapshots be embedded in `artifact_specs.pricing` or stored as first-class calculation records linked to tool invocations?
- Should the first proposal support multiple currencies, or require one currency per artifact?
- Should customer-visible version compare include all changed prose, or only summarized changes for mobile clarity?
- Should staff/admin margin fields be part of V0 proposal spec, or deferred until pricing strategy is clearer?

## Next Spec

The next Phase 1 packet is [workflow-executor-v0.md](workflow-executor-v0.md).
