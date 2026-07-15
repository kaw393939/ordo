# Data Dictionary V0

## Purpose

Define the runtime data the first Elixir/Phoenix appliance must remember, protect, test, and project.

This dictionary is the bridge between architecture contracts and the future SQLite schema. It names the business entities, their minimum fields, privacy expectations, source of truth, lifecycle events, required capabilities, and UI/generated-doc projections.

## Non-Goals

- This is not the final database schema.
- This does not define exact Ecto modules or migrations.
- This does not define every vertical field for Legacy Defenders.
- This does not replace the command catalog, event catalog, or capability policy.

Those docs refine this dictionary.

## Source Docs

- [../FRAMEWORK-SHAPE.md](../FRAMEWORK-SHAPE.md)
- [../vocabulary.md](../vocabulary.md)
- [../contracts/README.md](../contracts/README.md)
- [../contracts/work-matter-contract.md](../contracts/work-matter-contract.md)
- [../contracts/artifact-contract.md](../contracts/artifact-contract.md)
- [../contracts/artifact-spec-contract.md](../contracts/artifact-spec-contract.md)
- [../contracts/command-contract.md](../contracts/command-contract.md)
- [../contracts/event-ledger-contract.md](../contracts/event-ledger-contract.md)
- [../contracts/business-pack-contract.md](../contracts/business-pack-contract.md)
- [../contracts/prompt-packet-contract.md](../contracts/prompt-packet-contract.md)
- [../contracts/notification-contract.md](../contracts/notification-contract.md)
- [README.md](README.md)

## Dictionary Entry Standard

Each data entity should eventually document:

- business meaning
- bounded context
- source of truth
- minimum fields
- privacy class
- lifecycle states
- events that create or update it
- capabilities required to create, view, change, approve, or delete/archive it
- projections and render targets that use it
- positive and negative test expectations

## Privacy Classes

| Class | Meaning | Examples | Default Handling |
| --- | --- | --- | --- |
| `public` | Safe for public docs or marketing pages. | Approved service names, public framework docs. | May render publicly after approval. |
| `customer_visible` | Visible to the owning customer and authorized staff. | Proposal text, opportunity briefing. | Hide from other customers and anonymous visitors. |
| `staff_internal` | Internal operator context. | Staff notes, QA comments, internal review flags. | Never render to customer targets unless explicitly copied into an approved customer field. |
| `admin_internal` | Owner/admin operational context. | Cost data, model usage, policy overrides. | Admin/owner only. |
| `sensitive` | Personal, financial, legal, credential, or private business data. | Email, phone, address, uploaded documents, raw transcripts. | Protect through capability checks and privacy policies; avoid unnecessary prompt exposure. |
| `secret` | Credentials or provider secrets. | API keys, password hashes, signing keys. | Never render, log, place in specs, or pass to prompts. |

## Common Field Conventions

Most persisted entities should include:

- `id`: stable runtime ID.
- `schema_version`: version of the entity payload/shape.
- `business_pack_id`: pack that owns or contextualizes the data when applicable.
- `created_at` and `updated_at`: UTC timestamps.
- `created_by_actor_id` and `created_by_actor_type`: human, anonymous session, agent, workflow, or system.
- `privacy_class`: default privacy classification.
- `status`: current lifecycle state when relevant.
- `metadata`: constrained JSON object for future extension.

Event-sourced or audited entities should also include:

- `aggregate_type`
- `aggregate_id`
- `aggregate_sequence`
- `causation_id`
- `correlation_id`
- `idempotency_key`

## Core Actors And Identity

### User Account

Business meaning: an authenticated person using the appliance.

Bounded context: Identity / Capability.

Source of truth: account table plus credential and role/capability assignments.

Minimum fields:

- `id`
- `display_name`
- `email`
- `phone` when provided
- `status`: `active`, `disabled`, `pending_verification`, `archived`
- `primary_role`: `customer`, `staff`, `admin`, `owner`, `dev_tester`
- `profile_id`
- `created_at`, `updated_at`, `last_seen_at`

Privacy class: `sensitive`.

Events:

- `user.registered`
- `user.profile_updated`
- `user.disabled`
- `user.role_assigned`

Capabilities:

- Create: anonymous or staff/admin through registration/invite.
- View: self, staff/admin with need-to-know.
- Change: self for profile fields; admin for role/status.

Projections:

- account page
- customer dashboard
- staff/admin user view
- referral KPI view

Tests:

- Users cannot view other customer accounts.
- Disabled users cannot access protected actions.
- Role changes write events.

### Credential

Business meaning: authentication material for a user.

Bounded context: Identity.

Source of truth: credential store.

Minimum fields:

- `id`
- `user_id`
- `credential_type`: `password`, `magic_link`, `oauth`, `recovery_code`
- `credential_identifier`
- `password_hash` or provider reference
- `status`: `active`, `rotated`, `revoked`
- `last_used_at`

Privacy class: `secret`.

Events:

- `credential.created`
- `credential.rotated`
- `credential.revoked`
- `credential.login_succeeded`
- `credential.login_failed`

Capabilities:

- View: never expose secret material.
- Change: self credential management or admin reset flow.

Tests:

- Password hashes never render to UI, logs, prompts, fixtures, or generated docs.
- Login failures do not reveal whether an email exists.

### Anonymous Session

Business meaning: durable pre-login visitor identity that can own chat history, referral context, token usage, and an opportunity before signup.

Bounded context: Identity / Conversation.

Source of truth: anonymous session table and events.

Minimum fields:

- `id`
- `signed_session_token_hash`
- `status`: `active`, `converted`, `expired`, `blocked`
- `converted_user_id`
- `source_context_id`
- `first_seen_at`, `last_seen_at`
- `expires_at`

Privacy class: `sensitive`.

Events:

- `anonymous_session.started`
- `anonymous_session.updated`
- `anonymous_session.converted`
- `anonymous_session.expired`

Capabilities:

- Create conversations with anonymous-safe limits.
- View only own session data.
- Convert only through signup/login proof.

Projections:

- anonymous chat
- conversion KPI
- token-before-conversion KPI

Tests:

- Anonymous conversations transfer to the authenticated account after signup.
- Anonymous session tokens are not stored raw.
- Expired or converted sessions cannot be hijacked.

### Actor

Business meaning: normalized representation of who or what caused an action.

Bounded context: Cross-cutting.

Source of truth: derived from user, anonymous session, workflow, agent, external tool, or system context.

Minimum fields:

- `actor_type`: `anonymous`, `user`, `agent`, `workflow`, `system`, `external_tool`
- `actor_id`
- `display_label`
- `capability_context`

Privacy class: inherits from actor source.

Events:

- Stored on command and event records as `actor_id` and `actor_type`.

Tests:

- Every command and event records an actor.
- Agent actors cannot gain capabilities beyond runtime policy.

## Business Pack And Runtime Configuration

### Business Pack

Business meaning: source package that adapts the appliance to a business.

Bounded context: Business Pack.

Source of truth: pack source files plus approved runtime snapshots.

Minimum fields:

- `id`
- `slug`
- `name`
- `pack_type`: `framework`, `consulting_starter`, `legacy_defenders`, `custom`
- `source_version`
- `status`: `draft`, `approved`, `superseded`, `archived`
- `current_approved_snapshot_id`

Privacy class: `public` or `staff_internal` depending on pack.

Events:

- `business_pack.created`
- `business_pack.source_updated`
- `business_pack.snapshot_approved`
- `business_pack.superseded`

Capabilities:

- View public pack docs: public.
- Edit source: staff/admin.
- Approve runtime snapshot: owner/admin.

Projections:

- framework docs
- footer documentation links
- pack admin view
- generated pack catalog

Tests:

- Unapproved source changes do not affect live runtime behavior.

### Approved Runtime Snapshot

Business meaning: validated, approved pack configuration used by live runtime behavior.

Bounded context: Business Pack / Policy.

Source of truth: approved snapshot table/file plus approval event.

Minimum fields:

- `id`
- `business_pack_id`
- `snapshot_version`
- `schema_version`
- `approval_artifact_id`
- `approved_by_user_id`
- `approved_at`
- `content_hash`
- `snapshot_payload`
- `rollback_target_id`

Privacy class: `staff_internal` unless public docs are included.

Events:

- `runtime_snapshot.validated`
- `runtime_snapshot.approved`
- `runtime_snapshot.activated`
- `runtime_snapshot.superseded`

Capabilities:

- Approve/activate: owner/admin only.

Tests:

- Runtime reads approved snapshots, not editable source drafts.
- Superseded snapshots remain recoverable.

## Conversation And Messages

### Managed Conversation

Business meaning: durable relationship thread for messages, files, agents, humans, jobs, artifacts, approvals, handoffs, callbacks, and history.

Bounded context: Conversation.

Source of truth: conversation record plus messages/events.

Minimum fields:

- `id`
- `business_pack_id`
- `owner_user_id` when authenticated
- `anonymous_session_id` when pre-login
- `primary_work_matter_id`
- `status`: `active`, `waiting_for_user`, `waiting_for_staff`, `closed`, `archived`
- `source_context_id`
- `summary`
- `memory_summary_id`
- `privacy_class`

Privacy class: `sensitive`.

Events:

- `conversation.started`
- `conversation.message_added`
- `conversation.attached_to_user`
- `conversation.attached_to_matter`
- `conversation.closed`

Capabilities:

- Anonymous can create and view own active conversation.
- Customer can view own conversations.
- Staff/admin can view conversations assigned or governed by policy.

Projections:

- full-screen chat
- FAB chat
- customer dashboard
- staff conversation view
- handoff packet

Tests:

- Chat UI actions route through commands/events.
- Conversation transfer preserves message history and source context.
- Staff-only notes do not appear in customer chat.

### Conversation Message

Business meaning: one chat, system, staff, agent, or workflow message.

Bounded context: Conversation.

Source of truth: message table and message events.

Minimum fields:

- `id`
- `conversation_id`
- `sender_actor_type`
- `sender_actor_id`
- `message_type`: `user`, `assistant`, `staff`, `system`, `workflow`, `tool_result`
- `body`
- `structured_payload`
- `visibility`: `customer_visible`, `staff_internal`, `admin_internal`
- `source_event_id`
- `prompt_packet_id` when model-generated
- `created_at`

Privacy class: usually `sensitive`.

Events:

- `conversation.message_added`
- `conversation.message_hidden`
- `conversation.message_corrected`

Capabilities:

- View depends on visibility and conversation ownership/assignment.

Tests:

- Internal messages never render in customer views.
- Model-generated messages link to Prompt Packet and cost metadata when available.

## Work Matter And Qualification

### Work Matter

Business meaning: durable business subject such as Consulting Opportunity or Legacy EstateCase.

Bounded context: Work Matter.

Source of truth: work matter record plus events/artifacts/workflows.

Minimum fields:

- `id`
- `matter_type`: `opportunity`, `estate_case`, `business_setup`, `house_project`, `inventory_batch`
- `business_pack_id`
- `owner_user_id`
- `stakeholder_user_ids`
- `primary_conversation_id`
- `current_primary_artifact_id`
- `source_context_id`
- `qualification_profile_id`
- `status`: `new`, `qualifying`, `drafting`, `submitted`, `in_review`, `offered`, `accepted`, `changes_requested`, `closed`, `archived`
- `risk_flags`
- `privacy_class`
- `projection_version`

Privacy class: `sensitive`.

Events:

- `work_matter.created`
- `work_matter.updated`
- `work_matter.status_changed`
- `work_matter.conversation_attached`
- `work_matter.artifact_attached`

Capabilities:

- Create: anonymous/customer/staff through allowed commands.
- View/change: owning customer or authorized staff/admin.

Projections:

- customer dashboard
- staff queue
- admin KPI view
- graph memory
- recovery view

Tests:

- Related conversations, artifacts, workflows, handoffs, credits, and notifications attach to the correct matter.
- Matter projection can replay from events and references.

### Qualification Profile

Business meaning: structured summary of fit, urgency, authority, readiness, risk, missing facts, and recommended next action.

Bounded context: Work Matter / Business Pack.

Source of truth: profile record linked to matter and artifact.

Minimum fields:

- `id`
- `work_matter_id`
- `fit`: `good_fit`, `possible_fit`, `poor_fit`, `unknown`
- `urgency`
- `authority_status`
- `budget_signal`
- `readiness`
- `risk_flags`
- `missing_facts`
- `recommended_next_action`
- `confidence`
- `source_event_ids`

Privacy class: `customer_visible` plus possible `staff_internal` notes.

Events:

- `qualification.created`
- `qualification.updated`
- `qualification.reviewed`

Capabilities:

- Customer may view customer-visible qualification.
- Staff/admin may review and override with events.

Tests:

- Missing facts remain visible.
- Staff overrides preserve previous AI/system version.

## Artifacts And Rendering

### Artifact

Business meaning: durable work product such as Opportunity Briefing, Proposal, Estate Strategy Brief, packet, or report.

Bounded context: Artifact.

Source of truth: artifact record plus versions/specs/render targets/events.

Minimum fields:

- `id`
- `artifact_type`: `opportunity_briefing`, `proposal`, `estate_strategy_brief`, `handoff_packet`, `owner_onboarding_brief`
- `business_pack_id`
- `work_matter_id`
- `conversation_id`
- `current_version_id`
- `origin`: `sample`, `free_personalized`, `specialist_draft`, `owner_onboarding`, `imported`, `generated_internal`
- `review_status`
- `publication_status`
- `archive_status`
- `visibility_rules`

Privacy class: `customer_visible`, `staff_internal`, or `sensitive`.

Events:

- `artifact.created`
- `artifact.version_created`
- `artifact.review_requested`
- `artifact.approved`
- `artifact.published`
- `artifact.superseded`
- `artifact.archived`

Capabilities:

- Create draft: customer/staff/agent through command.
- Approve/publish: staff/admin when policy requires.
- View: by ownership and visibility.

Projections:

- artifact page
- customer dashboard
- staff review view
- print/export target
- generated artifact catalog

Tests:

- Approval applies to one version.
- Published output references an approved or explicitly allowed version.

### Artifact Version

Business meaning: immutable version of an artifact at a point in review/negotiation.

Bounded context: Artifact.

Source of truth: artifact version table plus spec/render references.

Minimum fields:

- `id`
- `artifact_id`
- `version_number`
- `base_version_id`
- `current_spec_id`
- `created_from`: `initial_generation`, `patch`, `workflow_regeneration`, `staff_edit`, `customer_revision`
- `summary_of_changes`
- `review_status`
- `approved_by_user_id`
- `approved_at`

Privacy class: inherits from artifact.

Events:

- `artifact.version_created`
- `artifact.version_approved`
- `artifact.version_superseded`
- `artifact.version_reverted`

Capabilities:

- Compare: customer for visible versions; staff/admin for full versions.
- Revert: staff/admin unless customer-safe prior version is policy-approved.

Tests:

- Version compare respects visibility.
- Revert creates a new version; it does not erase history.

### Artifact Spec

Business meaning: structured JSON-like intent used to render an artifact version.

Bounded context: Artifact.

Source of truth: validated spec payload attached to artifact version.

Minimum fields:

- `id`
- `artifact_id`
- `artifact_version_id`
- `work_matter_id`
- `business_pack_id`
- `artifact_type`
- `schema_version`
- `title`
- `summary`
- `sections`
- `facts`
- `assumptions`
- `missing_facts`
- `confidence`
- `risk`
- `actions`
- `credit_actions`
- `handoff_actions`
- `source_references`
- `render_target_requests`
- `privacy_visibility_rules`
- `quality_review_requirements`

Privacy class: mixed; sections must declare visibility.

Events:

- `artifact_spec.created`
- `artifact_spec.validated`
- `artifact_spec.rejected`
- `artifact_spec.versioned`

Capabilities:

- Create/propose: agent/workflow/staff through command.
- Validate/render: system.
- Approve: staff/admin when required.

Tests:

- Invalid sections fail.
- Unsafe links fail.
- Hidden/internal fields do not render to customer targets.

### Artifact Patch

Business meaning: small validated change to an Artifact Spec or artifact projection.

Bounded context: Artifact / Workflow.

Source of truth: patch record and resulting artifact version/event.

Minimum fields:

- `id`
- `artifact_id`
- `base_artifact_version_id`
- `target_artifact_version_id`
- `work_matter_id`
- `patch_type`
- `affected_paths`
- `operations`
- `reason`
- `source_command_id`
- `source_event_id`
- `author_actor_type`
- `author_actor_id`
- `generation_level`
- `confidence_delta`
- `risk_delta`
- `review_requirement`

Privacy class: inherits from affected fields.

Events:

- `artifact_patch.proposed`
- `artifact_patch.applied`
- `artifact_patch.rejected`
- `artifact.version_created`

Capabilities:

- Propose: customer/staff/agent depending on artifact state.
- Apply: runtime after validation and policy check.

Tests:

- Stale patches fail.
- Consequential money/risk/boundary patches route to review.

### Render Target

Business meaning: generated view of an artifact version.

Bounded context: Artifact / UI.

Source of truth: render target record plus generated output/hash.

Minimum fields:

- `id`
- `artifact_id`
- `artifact_version_id`
- `target_type`: `web_page`, `mini_brief`, `print_packet`, `chat_card`, `handoff_packet`, `staff_view`, `api_export`
- `audience`: `customer`, `staff`, `admin`, `provider`, `public`
- `visibility_policy`
- `section_inclusion_rules`
- `layout_template`
- `action_mapping`
- `generated_at`
- `checksum`

Privacy class: determined by audience.

Events:

- `render_target.generated`
- `render_target.published`
- `render_target.invalidated`

Capabilities:

- View depends on audience and artifact visibility.

Tests:

- Render targets do not invent content outside approved spec.
- Customer targets hide internal notes and admin cost fields.

## Commands, Events, Workflows, And Recovery

### Command

Business meaning: safe request for a state change or workflow start.

Bounded context: Application / Cross-cutting.

Source of truth: command log and resulting events.

Minimum fields:

- `id`
- `command_type`
- `actor_type`
- `actor_id`
- `business_pack_id`
- `conversation_id`
- `target_type`
- `target_id`
- `requested_capability`
- `input_payload`
- `validation_result`
- `idempotency_key`
- `expected_events`
- `expected_workflow_type`
- `recovery_behavior`
- `status`: `received`, `authorized`, `rejected`, `validated`, `handled`, `failed`

Privacy class: inherits from payload.

Events:

- `command.received`
- `command.rejected`
- domain event on success

Capabilities:

- Every command names and checks one or more capabilities.

Tests:

- Duplicate idempotency keys do not duplicate effects.
- Missing capability rejects the command.

### Event Ledger Entry

Business meaning: append-only record of what happened.

Bounded context: Event Ledger.

Source of truth: event ledger.

Minimum fields:

- `id`
- `event_type`
- `aggregate_type`
- `aggregate_id`
- `aggregate_sequence`
- `business_pack_id`
- `conversation_id`
- `actor_type`
- `actor_id`
- `causation_id`
- `correlation_id`
- `idempotency_key`
- `schema_version`
- `payload`
- `privacy_class`
- `before_reference`
- `after_reference`
- `occurred_at`

Privacy class: explicit per event.

Events:

- Events are themselves append-only facts.
- Bad events are compensated or quarantined through additional events.

Capabilities:

- View raw ledger: admin/system.
- View projected customer facts: customer where visible.

Tests:

- Duplicate events are rejected.
- Aggregate sequence conflicts fail.
- Projections can replay.

### Workflow Run

Business meaning: durable async work that may involve jobs, model calls, tools, QA, humans, retries, and recovery.

Bounded context: Workflow.

Source of truth: workflow run record plus workflow events.

Minimum fields:

- `id`
- `workflow_type`
- `started_by_command_id`
- `business_pack_id`
- `conversation_id`
- `work_matter_id`
- `artifact_id`
- `status`: `queued`, `running`, `waiting_for_input`, `waiting_for_human`, `succeeded`, `failed`, `recovering`, `cancelled`
- `current_step`
- `progress_summary`
- `retry_count`
- `failure_reason`
- `recovery_action`
- `notification_policy`
- `credit_action_id`

Privacy class: usually `staff_internal`, with customer-visible progress projection.

Events:

- `workflow.started`
- `workflow.step_started`
- `workflow.step_completed`
- `workflow.waiting_for_human`
- `workflow.succeeded`
- `workflow.failed`
- `workflow.recovering`

Capabilities:

- Start: command-specific.
- Retry/cancel: staff/admin or system policy.

Tests:

- Progress is visible where appropriate.
- Safe retries are idempotent.
- Recovery path is documented.

### Workflow Job

Business meaning: one executable stage inside a workflow run.

Bounded context: Workflow.

Source of truth: workflow job table/queue and events.

Minimum fields:

- `id`
- `workflow_run_id`
- `job_type`
- `executor_type`: `deterministic`, `llm`, `human`, `external_tool`, `qa`
- `dependencies`
- `input_payload`
- `output_reference`
- `status`
- `attempt_count`
- `scheduled_at`
- `started_at`
- `finished_at`

Privacy class: inherits from workflow.

Events:

- `workflow_job.queued`
- `workflow_job.started`
- `workflow_job.completed`
- `workflow_job.failed`
- `workflow_job.retried`

Tests:

- Jobs do not perform external side effects except through approved ports/outbox.
- Dependency ordering is enforced.

### Recovery Record

Business meaning: record of compensation, rollback, replay, quarantine, or manual repair.

Bounded context: Recovery.

Source of truth: recovery record plus events.

Minimum fields:

- `id`
- `recovery_type`: `retry`, `compensate`, `rollback_snapshot`, `quarantine`, `manual_review`
- `target_type`
- `target_id`
- `reason`
- `initiated_by_actor`
- `source_event_id`
- `recovery_event_ids`
- `status`
- `completed_at`

Privacy class: `staff_internal` or `admin_internal`.

Events:

- `recovery.started`
- `recovery.completed`
- `recovery.failed`

Tests:

- Recovery preserves audit history.
- Irreversible external side effects require compensation notes.

## Capability, Policy, And Review

### Role Assignment

Business meaning: role attached to a user for coarse access.

Bounded context: Capability.

Minimum fields:

- `id`
- `user_id`
- `role`: `customer`, `staff`, `admin`, `owner`, `dev_tester`
- `scope_type`: `global`, `business_pack`, `work_matter`
- `scope_id`
- `assigned_by_user_id`
- `status`

Privacy class: `admin_internal`.

Events:

- `role.assigned`
- `role.revoked`

Tests:

- Role assignment changes require admin/owner capability.

### Capability Grant

Business meaning: scoped permission to perform a protected action.

Bounded context: Capability.

Minimum fields:

- `id`
- `subject_type`: `anonymous_session`, `user`, `role`, `agent`, `workflow`, `external_tool`
- `subject_id`
- `capability`
- `scope_type`
- `scope_id`
- `conditions`
- `expires_at`
- `status`

Privacy class: `admin_internal`.

Events:

- `capability.granted`
- `capability.revoked`
- `capability.checked`

Tests:

- Prompt capability context never grants more than runtime authorization.
- Expired grants fail.

### Review Decision

Business meaning: human or quality decision at a pit stop.

Bounded context: Quality / Review.

Minimum fields:

- `id`
- `target_type`
- `target_id`
- `review_type`: `quality`, `human`, `policy`, `pricing`, `risk`
- `decision`: `approved`, `rejected`, `needs_revision`, `escalated`
- `reviewer_actor_id`
- `reason`
- `required_changes`
- `visibility`
- `decided_at`

Privacy class: `staff_internal` by default; decision summary may be `customer_visible`.

Events:

- `review.requested`
- `review.completed`
- `artifact.approved`
- `artifact.rejected`

Tests:

- Consequential actions cannot proceed without required review.
- Customer-visible targets do not expose internal QA notes.

## LLM Gateway, Tools, And Usage

### Prompt Packet

Business meaning: logged prompt assembly artifact sent through the LLM Gateway.

Bounded context: LLM Gateway / Prompt.

Minimum fields:

- `id`
- `conversation_id`
- `target_type`
- `target_id`
- `slot_manifest`
- `provider_request`
- `privacy_class`
- `capability_context`
- `business_pack_context`
- `user_preference_context`
- `output_contract`
- `generation_level`
- `token_budget`
- `cost_budget`
- `source_references`
- `eval_hooks`

Privacy class: `sensitive`; may contain prompt context.

Events:

- `prompt_packet.created`
- `prompt_packet.sent`
- `prompt_packet.rejected_by_policy`

Capabilities:

- Create/send: system through LLM Gateway only.
- View: staff/admin with sensitive-data controls.

Tests:

- No model call occurs without a Prompt Packet.
- Secret values never enter prompt packets.

### Model Call

Business meaning: one provider/local model request through the LLM Gateway.

Bounded context: LLM Gateway.

Minimum fields:

- `id`
- `prompt_packet_id`
- `provider`
- `model`
- `adapter`
- `request_hash`
- `response_reference`
- `input_tokens`
- `output_tokens`
- `cached_tokens`
- `cost_estimate`
- `actual_cost`
- `latency_ms`
- `status`
- `error_class`

Privacy class: `admin_internal` plus `sensitive` response handling.

Events:

- `model_call.started`
- `model_call.completed`
- `model_call.failed`
- `usage.tokens_recorded`

Capabilities:

- Invoke only through LLM Gateway.

Tests:

- Fake adapter can satisfy application tests.
- Costs and tokens write usage events.

### Tool Invocation

Business meaning: deterministic or external tool call requested by AI, workflow, or user command.

Bounded context: Ports / Tools.

Minimum fields:

- `id`
- `tool_name`
- `tool_type`: `deterministic`, `internal_adapter`, `external_api`, `mcp_style`
- `requested_by_actor`
- `workflow_run_id`
- `prompt_packet_id`
- `input_payload`
- `output_payload_reference`
- `status`
- `cost`
- `error_class`

Privacy class: depends on tool payload.

Events:

- `tool.invocation_requested`
- `tool.invocation_completed`
- `tool.invocation_failed`

Capabilities:

- Tool access requires capability and adapter policy.

Tests:

- Math totals are deterministic and do not come directly from model text.
- External tool failures produce recoverable workflow state.

### Usage Metric

Business meaning: normalized token, cost, work, value, and pre-conversion usage tracking.

Bounded context: Ledgers / KPI.

Minimum fields:

- `id`
- `usage_type`: `tokens`, `cost`, `work`, `value`, `referral`
- `user_id`
- `anonymous_session_id`
- `conversation_id`
- `work_matter_id`
- `business_pack_id`
- `source_event_id`
- `metric_name`
- `metric_value`
- `unit`
- `period_bucket`
- `pre_conversion`: boolean

Privacy class: `admin_internal`; user-visible aggregate may be `customer_visible`.

Events:

- `usage.tokens_recorded`
- `usage.cost_recorded`
- `usage.work_recorded`
- `usage.value_recorded`

Tests:

- Token usage before conversion remains attributable after signup.
- User cannot see another user's usage metrics.

## Ledgers, Referrals, And Notifications

### Credit Action

Business meaning: funded business action that may consume credits, subsidy, sponsorship, or admin grant.

Bounded context: Credit / Value.

Minimum fields:

- `id`
- `business_pack_id`
- `conversation_id`
- `work_matter_id`
- `artifact_id`
- `workflow_run_id`
- `estimated_credit_cost`
- `actual_ai_tool_cost`
- `payer_type`
- `payer_id`
- `sponsor_id`
- `disclosure_required`
- `state`: `estimated`, `approved`, `held`, `burned`, `released`, `refunded`, `failed`
- `work_produced_reference`
- `value_signal`
- `failure_recovery_status`

Privacy class: `customer_visible` for credit impact; `admin_internal` for actual AI cost.

Events:

- `credit.estimated`
- `credit.hold_created`
- `credit.burned`
- `credit.released`
- `credit.refunded`
- `value.recorded`

Tests:

- Expensive work cannot run before funding approval/hold when required.
- Actual provider cost remains internal.

### Referral Source

Business meaning: signed source context from QR, referral link, campaign, event, page, or partner.

Bounded context: Referral / Attribution.

Minimum fields:

- `id`
- `source_type`: `qr`, `referral_link`, `campaign`, `event`, `page`, `partner`, `manual`
- `referrer_user_id`
- `campaign_id`
- `signed_context_hash`
- `landing_path`
- `status`
- `created_at`

Privacy class: `customer_visible` for own referrals; `admin_internal` for aggregate attribution.

Events:

- `referral.source_created`
- `referral.link_used`
- `referral.attributed`

Capabilities:

- Any authenticated user can create/share own referral link.
- Admin can view aggregate and per-user performance.

Tests:

- Signed context does not expose sensitive raw data.
- Referrals survive anonymous-to-auth conversion.

### Attribution Record

Business meaning: event-backed link between a source/referrer and a visitor, conversation, opportunity, or conversion.

Bounded context: Referral / Ledger.

Minimum fields:

- `id`
- `referral_source_id`
- `anonymous_session_id`
- `user_id`
- `conversation_id`
- `work_matter_id`
- `conversion_event_id`
- `attribution_status`
- `credit_status`

Privacy class: `admin_internal`; user-facing summary is `customer_visible`.

Events:

- `attribution.created`
- `attribution.converted`
- `attribution.credited`
- `attribution.disputed`

Tests:

- Attribution is not lost when anonymous user registers.
- Users see only their own referral performance.

### Notification

Business meaning: routed update or action request for customer, staff, admin, owner, or external outbox.

Bounded context: Notification.

Minimum fields:

- `id`
- `source_event_id`
- `recipient_type`
- `recipient_id`
- `destination`: `inline_status`, `bell_inbox`, `chat_mention`, `owner_console`, `human_inbox`, `external_outbox`
- `priority`
- `message_summary`
- `action_required`
- `conversation_id`
- `artifact_id`
- `workflow_run_id`
- `delivery_status`

Privacy class: depends on summary and recipient.

Events:

- `notification.routed`
- `notification.delivered`
- `notification.read`
- `notification.failed`

Tests:

- Notifications are routed by policy/preference.
- Chat is not flooded by irrelevant workflow updates.

### Outbox Entry

Business meaning: durable staging record for external side effects.

Bounded context: Outbox / Ports.

Minimum fields:

- `id`
- `source_event_id`
- `destination_type`: `email`, `sms`, `webhook`, `calendar`, `payment`, `export`
- `recipient_reference`
- `payload_reference`
- `status`: `pending`, `sent`, `failed`, `cancelled`, `compensated`
- `attempt_count`
- `next_attempt_at`
- `last_error`

Privacy class: depends on payload.

Events:

- `outbox.entry_created`
- `outbox.delivery_succeeded`
- `outbox.delivery_failed`
- `outbox.compensated`

Tests:

- External side effects are not performed inside command handlers.
- Failed delivery is retryable or compensatable.

## Files, Memory, And Projections

### File Asset

Business meaning: uploaded or generated file attached to conversations, matters, artifacts, workflows, or packets.

Bounded context: Files / Privacy.

Minimum fields:

- `id`
- `storage_key`
- `original_filename`
- `mime_type`
- `size_bytes`
- `checksum`
- `uploaded_by_actor`
- `conversation_id`
- `work_matter_id`
- `artifact_id`
- `privacy_class`
- `processing_status`

Privacy class: often `sensitive`.

Events:

- `file.uploaded`
- `file.processed`
- `file.attached`
- `file.quarantined`

Tests:

- Files inherit access from owning conversation/matter unless more restrictive.
- Generated artifacts reference files by ID, not raw paths.

### Memory Summary

Business meaning: compressed relationship/case memory derived from events, conversations, artifacts, and files.

Bounded context: Graph Memory.

Minimum fields:

- `id`
- `subject_type`: `conversation`, `work_matter`, `user`, `relationship`, `artifact`
- `subject_id`
- `summary_type`
- `content`
- `source_event_ids`
- `source_artifact_ids`
- `freshness_at`
- `privacy_class`

Privacy class: inherits from sources; usually `sensitive`.

Events:

- `memory_summary.created`
- `memory_summary.refreshed`
- `memory_summary.invalidated`

Tests:

- Memory summaries do not replace source events.
- Sensitive facts are not included in prompt context without policy approval.

### Projection

Business meaning: read model for UI, dashboards, generated docs, recovery, or reports.

Bounded context: Projections.

Minimum fields:

- `id`
- `projection_type`
- `source_aggregate_type`
- `source_aggregate_id`
- `source_sequence`
- `payload`
- `rebuilt_at`
- `stale`: boolean

Privacy class: depends on projection.

Events:

- Projection updates derive from event ledger entries.

Tests:

- Projections can rebuild from events and artifact/file references.
- Stale projections are detected.

## Consulting Starter Pack V0 Specializations

These are pack-specific meanings layered onto core entities.

| Consulting Term | Core Entity | Notes |
| --- | --- | --- |
| Opportunity | Work Matter | Default matter type for Consulting Starter Pack. |
| Opportunity Briefing | Artifact | First useful artifact after chat intake. |
| Proposal / Quote | Artifact | Versioned artifact used for negotiation. |
| Proposal Line Item | Artifact Spec section | Math is deterministic through tool/runtime, not model text. |
| Staff Queue Item | Projection | Derived from matter/artifact/workflow/review events. |
| Referral KPI | Projection / Usage Metric | Derived from referral and attribution events. |
| Tokens Before Conversion KPI | Usage Metric | Links anonymous usage to eventual user account. |

## Required First Demo Entities

The first usable Consulting demo requires these entities at minimum:

- User Account
- Credential
- Anonymous Session
- Role Assignment
- Capability Grant
- Business Pack
- Approved Runtime Snapshot
- Managed Conversation
- Conversation Message
- Work Matter
- Qualification Profile
- Artifact
- Artifact Version
- Artifact Spec
- Artifact Patch
- Render Target
- Command
- Event Ledger Entry
- Workflow Run
- Prompt Packet
- Model Call
- Tool Invocation
- Usage Metric
- Referral Source
- Attribution Record
- Notification

## Positive Test Expectations

- Anonymous visitor can start a conversation, produce usage records, and later transfer history to a registered user.
- Authenticated customer can view own matters, conversations, and proposal artifacts.
- Staff can view submitted proposals in queue and create reviewed versions.
- Admin can see aggregate token/referral KPIs.
- Proposal math comes from deterministic tool/runtime output.
- Events can rebuild customer dashboard and staff queue projections.

## Negative Test Expectations

- Customer cannot view another customer's matters, artifacts, conversations, usage, or referrals.
- Anonymous visitor cannot access staff/admin projections.
- Model adapters cannot write state without commands/events.
- Artifact patches against stale versions fail.
- Customer-visible render targets cannot include staff notes, admin costs, secrets, or hidden fields.
- External side effects cannot run directly from command handlers.
- Live API keys never appear in specs, fixtures, prompts, logs, or generated docs.

## Open Questions

- Should role assignments and capability grants be separate tables from the start, or should v0 use role-based defaults plus capability policy config?
- Should raw conversation messages be event-ledger-only, or duplicated into a message table for fast chat rendering?
- How much of the first data dictionary should be generated from Ecto schema modules once the Elixir runtime exists?
- Should generated artifacts be stored as render outputs, checksums plus templates, or regenerated from specs on demand?
- What retention policy should apply to anonymous sessions that do not convert?

## Next Spec

The next Phase 1 packet is [bounded-contexts-v0.md](bounded-contexts-v0.md).
