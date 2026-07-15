# SQLite Schema V0

## Purpose

Define the first SQLite/Ecto persistence shape for the Elixir/Phoenix Agentic Business Appliance runtime.

This spec turns the data dictionary and bounded contexts into a migration-ready table plan for the first usable Consulting Starter Pack demo.

## Non-Goals

- This is not executable migration code.
- This is not the final production schema.
- This does not define every command or event payload.
- This does not define the full Legacy Defenders vertical data model.
- This does not replace the command catalog, event catalog, or capability policy.

## Source Docs

- [README.md](README.md)
- [data-dictionary-v0.md](data-dictionary-v0.md)
- [bounded-contexts-v0.md](bounded-contexts-v0.md)
- [../contracts/command-contract.md](../contracts/command-contract.md)
- [../contracts/event-ledger-contract.md](../contracts/event-ledger-contract.md)
- [../contracts/workflow-event-contract.md](../contracts/workflow-event-contract.md)
- Archived prototype reference: `archive/prototypes/elixir-streaming-chat/` (evidence only; current contracts govern implementation)

## SQLite Operating Assumptions

V0 is a local-first appliance database.

Required runtime pragmas:

```sql
PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;
PRAGMA synchronous = NORMAL;
PRAGMA journal_mode = WAL;
```

Recommended runtime behavior:

- Use Ecto with `Ecto.Adapters.SQLite3`.
- Keep write transactions short.
- Run long AI, tool, and human work outside transactions through workflow jobs.
- Use event and command rows as the durable state-change boundary.
- Never rely on prompts, chat messages, or UI state as the source of truth.
- Prefer append, version, archive, supersede, quarantine, and compensate over hard delete.
- Use generated projections for fast UI reads, but keep projections rebuildable.

Prototype carry-forward:

- The existing prototype already configures WAL, `foreign_keys`, `busy_timeout`, and `synchronous: :normal`.
- Keep those defaults in the real runtime.
- The prototype's auth/chat tables are useful proof, but v0 expands them to support anonymous sessions, work matters, artifacts, workflows, ledgers, referrals, and policy.

## ID And Type Conventions

| Concept | V0 Decision |
| --- | --- |
| Primary keys | Use text IDs suitable for UUID/ULID-style IDs. |
| Foreign keys | Use text references to primary IDs. |
| Timestamps | Use UTC microsecond timestamps. In Ecto, prefer `:utc_datetime_usec`. |
| JSON payloads | Use Ecto `:map` fields for validated JSON-like payloads. |
| Enum values | Store as constrained strings where the set is stable; otherwise validate in application/domain code. |
| Money/cost | Store integer minor units or decimal string values, never floats. |
| Token counts | Store integers. |
| Privacy class | Store as string using the classes from `data-dictionary-v0.md`. |
| Status fields | Store as strings plus domain/application transition checks. |
| Hashes | Store checksums, token hashes, request hashes, and content hashes as strings. |

## Deletion And Retention Rules

- Default: no hard delete for business records.
- Use `status`, `archived_at`, `revoked_at`, `superseded_at`, `quarantined_at`, or compensation events.
- Credentials and sessions may be revoked or expired.
- Sensitive payloads may need later redaction/anonymization flows, but redaction must write events.
- Event ledger rows must not be deleted in normal operation.
- Files may be physically removed only through a recovery/privacy procedure that leaves audit metadata.

## Migration Order

Create tables in this rough order:

1. `users`
2. `credentials`
3. `user_sessions`
4. `anonymous_sessions`
5. `business_packs`
6. `approved_runtime_snapshots`
7. `role_assignments`
8. `capability_grants`
9. `referral_sources`
10. `attribution_records`
11. `conversations`
12. `conversation_messages`
13. `work_matters`
14. `work_matter_participants`
15. `qualification_profiles`
16. `artifacts`
17. `artifact_versions`
18. `artifact_specs`
19. `artifact_patches`
20. `render_targets`
21. `commands`
22. `event_ledger`
23. `workflow_runs`
24. `workflow_jobs`
25. `review_decisions`
26. `handoff_packets`
27. `prompt_packets`
28. `model_calls`
29. `tool_invocations`
30. `credit_actions`
31. `usage_metrics`
32. `notifications`
33. `outbox_entries`
34. `file_assets`
35. `memory_summaries`
36. `projections`
37. `recovery_records`

Some circular references should be nullable at first and filled after related rows exist. For example, `work_matters.current_primary_artifact_id` and `artifacts.current_version_id`.

## Core Tables

### `users`

Purpose: authenticated user accounts.

Columns:

- `id` text primary key
- `email` text not null
- `email_normalized` text not null
- `display_name` text not null
- `phone` text nullable
- `status` text not null default `active`
- `primary_role` text not null default `customer`
- `profile` map not null default `{}`
- `last_seen_at` utc nullable
- `inserted_at`, `updated_at`

Indexes:

- unique `email_normalized`
- `status`
- `primary_role`

Notes:

- Do not store password hashes here in the real runtime. Use `credentials`.
- `primary_role` is a convenience only; policy uses role assignments and capabilities.

### `credentials`

Purpose: authentication material.

Columns:

- `id` text primary key
- `user_id` references `users.id` not null
- `credential_type` text not null
- `credential_identifier` text not null
- `secret_hash` text nullable
- `provider_reference` text nullable
- `status` text not null default `active`
- `last_used_at` utc nullable
- `revoked_at` utc nullable
- `inserted_at`, `updated_at`

Indexes:

- `user_id`
- unique `credential_type`, `credential_identifier`
- `status`

Notes:

- `secret_hash` may hold password hash or token hash. Never expose it.
- Use separate recovery/magic-link flows later if needed.

### `user_sessions`

Purpose: authenticated browser/API sessions.

Columns:

- `id` text primary key
- `user_id` references `users.id` not null
- `token_hash` text not null
- `user_agent` text nullable
- `ip_address_hash` text nullable
- `expires_at` utc not null
- `revoked_at` utc nullable
- `inserted_at`, `updated_at`

Indexes:

- unique `token_hash`
- `user_id`
- `expires_at`
- `revoked_at`

### `anonymous_sessions`

Purpose: durable pre-login visitor session that can later convert.

Columns:

- `id` text primary key
- `signed_session_token_hash` text not null
- `status` text not null default `active`
- `converted_user_id` references `users.id` nullable
- `source_context_id` references `referral_sources.id` nullable
- `first_seen_at` utc not null
- `last_seen_at` utc not null
- `expires_at` utc not null
- `metadata` map not null default `{}`
- `inserted_at`, `updated_at`

Indexes:

- unique `signed_session_token_hash`
- `converted_user_id`
- `source_context_id`
- `status`, `expires_at`

Tests:

- Converted session can no longer be claimed by another user.
- Token hash is unique and raw token is never stored.

## Business Pack And Policy Tables

### `business_packs`

Purpose: pack source identity and approved snapshot pointer.

Columns:

- `id` text primary key
- `slug` text not null
- `name` text not null
- `pack_type` text not null
- `source_version` text not null
- `status` text not null default `draft`
- `current_approved_snapshot_id` references `approved_runtime_snapshots.id` nullable
- `metadata` map not null default `{}`
- `inserted_at`, `updated_at`

Indexes:

- unique `slug`
- `pack_type`
- `status`

### `approved_runtime_snapshots`

Purpose: validated pack configuration used by live runtime behavior.

Columns:

- `id` text primary key
- `business_pack_id` references `business_packs.id` not null
- `snapshot_version` text not null
- `schema_version` text not null
- `approval_artifact_id` references `artifacts.id` nullable
- `approved_by_user_id` references `users.id` nullable
- `approved_at` utc nullable
- `content_hash` text not null
- `snapshot_payload` map not null
- `rollback_target_id` references `approved_runtime_snapshots.id` nullable
- `status` text not null default `approved`
- `inserted_at`, `updated_at`

Indexes:

- `business_pack_id`, `snapshot_version`
- unique `business_pack_id`, `content_hash`
- `status`

### `role_assignments`

Purpose: scoped user roles.

Columns:

- `id` text primary key
- `user_id` references `users.id` not null
- `role` text not null
- `scope_type` text not null default `global`
- `scope_id` text nullable
- `assigned_by_user_id` references `users.id` nullable
- `status` text not null default `active`
- `inserted_at`, `updated_at`

Indexes:

- `user_id`
- `role`
- `scope_type`, `scope_id`
- unique active role assignment by `user_id`, `role`, `scope_type`, `scope_id` when possible.

### `capability_grants`

Purpose: scoped capability grants for users, roles, anonymous sessions, agents, workflows, or tools.

Columns:

- `id` text primary key
- `subject_type` text not null
- `subject_id` text not null
- `capability` text not null
- `scope_type` text not null default `global`
- `scope_id` text nullable
- `conditions` map not null default `{}`
- `status` text not null default `active`
- `expires_at` utc nullable
- `inserted_at`, `updated_at`

Indexes:

- `subject_type`, `subject_id`
- `capability`
- `scope_type`, `scope_id`
- `status`, `expires_at`

Notes:

- Use this table for explicit grants. Role default capabilities may also live in pack/policy config.

## Referral Tables

### `referral_sources`

Purpose: signed QR/referral/campaign source context.

Columns:

- `id` text primary key
- `source_type` text not null
- `referrer_user_id` references `users.id` nullable
- `campaign_id` text nullable
- `signed_context_hash` text not null
- `landing_path` text nullable
- `status` text not null default `active`
- `metadata` map not null default `{}`
- `inserted_at`, `updated_at`

Indexes:

- unique `signed_context_hash`
- `referrer_user_id`
- `campaign_id`
- `source_type`, `status`

### `attribution_records`

Purpose: link source context to anonymous session, user, conversation, matter, and conversion.

Columns:

- `id` text primary key
- `referral_source_id` references `referral_sources.id` not null
- `anonymous_session_id` references `anonymous_sessions.id` nullable
- `user_id` references `users.id` nullable
- `conversation_id` references `conversations.id` nullable
- `work_matter_id` references `work_matters.id` nullable
- `conversion_event_id` references `event_ledger.id` nullable
- `attribution_status` text not null default `started`
- `credit_status` text not null default `not_credited`
- `metadata` map not null default `{}`
- `inserted_at`, `updated_at`

Indexes:

- `referral_source_id`
- `anonymous_session_id`
- `user_id`
- `conversation_id`
- `work_matter_id`
- `attribution_status`

## Conversation And Matter Tables

### `conversations`

Purpose: durable relationship threads.

Columns:

- `id` text primary key
- `business_pack_id` references `business_packs.id` nullable
- `owner_user_id` references `users.id` nullable
- `anonymous_session_id` references `anonymous_sessions.id` nullable
- `primary_work_matter_id` references `work_matters.id` nullable
- `source_context_id` references `referral_sources.id` nullable
- `status` text not null default `active`
- `title` text nullable
- `summary` text nullable
- `memory_summary_id` references `memory_summaries.id` nullable
- `privacy_class` text not null default `sensitive`
- `last_message_at` utc nullable
- `metadata` map not null default `{}`
- `inserted_at`, `updated_at`

Indexes:

- `owner_user_id`, `status`
- `anonymous_session_id`, `status`
- `primary_work_matter_id`
- `business_pack_id`
- `last_message_at`

Tests:

- A conversation may begin anonymous and later attach to `owner_user_id`.

### `conversation_messages`

Purpose: chat, staff, system, workflow, and tool-result messages.

Columns:

- `id` text primary key
- `conversation_id` references `conversations.id` not null
- `sender_actor_type` text not null
- `sender_actor_id` text nullable
- `message_type` text not null
- `body` text nullable
- `structured_payload` map not null default `{}`
- `visibility` text not null default `customer_visible`
- `source_event_id` references `event_ledger.id` nullable
- `prompt_packet_id` references `prompt_packets.id` nullable
- `inserted_at`, `updated_at`

Indexes:

- `conversation_id`, `inserted_at`
- `sender_actor_type`, `sender_actor_id`
- `source_event_id`
- `prompt_packet_id`
- `visibility`

Constraints:

- `body` or `structured_payload` must contain content.

### `work_matters`

Purpose: durable business subjects.

Columns:

- `id` text primary key
- `matter_type` text not null
- `business_pack_id` references `business_packs.id` not null
- `owner_user_id` references `users.id` nullable
- `primary_conversation_id` references `conversations.id` nullable
- `current_primary_artifact_id` references `artifacts.id` nullable
- `source_context_id` references `referral_sources.id` nullable
- `qualification_profile_id` references `qualification_profiles.id` nullable
- `status` text not null default `new`
- `risk_flags` map not null default `{}`
- `privacy_class` text not null default `sensitive`
- `projection_version` integer not null default `0`
- `metadata` map not null default `{}`
- `inserted_at`, `updated_at`

Indexes:

- `business_pack_id`, `matter_type`
- `owner_user_id`, `status`
- `primary_conversation_id`
- `current_primary_artifact_id`
- `source_context_id`
- `status`

### `work_matter_participants`

Purpose: many-to-many stakeholder access for a matter.

Columns:

- `id` text primary key
- `work_matter_id` references `work_matters.id` not null
- `user_id` references `users.id` not null
- `participant_role` text not null
- `visibility_scope` text not null default `customer_visible`
- `status` text not null default `active`
- `inserted_at`, `updated_at`

Indexes:

- unique `work_matter_id`, `user_id`, `participant_role`
- `user_id`, `status`
- `work_matter_id`, `status`

### `qualification_profiles`

Purpose: fit, urgency, authority, readiness, risk, missing facts, and recommendation.

Columns:

- `id` text primary key
- `work_matter_id` references `work_matters.id` not null
- `fit` text not null default `unknown`
- `urgency` text nullable
- `authority_status` text nullable
- `budget_signal` text nullable
- `readiness` text nullable
- `risk_flags` map not null default `{}`
- `missing_facts` map not null default `{}`
- `recommended_next_action` text nullable
- `confidence` text nullable
- `source_event_ids` map not null default `[]`
- `customer_visible_payload` map not null default `{}`
- `staff_internal_payload` map not null default `{}`
- `inserted_at`, `updated_at`

Indexes:

- `work_matter_id`
- `fit`

## Artifact Tables

### `artifacts`

Purpose: durable work products.

Columns:

- `id` text primary key
- `artifact_type` text not null
- `business_pack_id` references `business_packs.id` not null
- `work_matter_id` references `work_matters.id` nullable
- `conversation_id` references `conversations.id` nullable
- `current_version_id` references `artifact_versions.id` nullable
- `origin` text not null
- `review_status` text not null default `draft`
- `publication_status` text not null default `private`
- `archive_status` text not null default `active`
- `visibility_rules` map not null default `{}`
- `metadata` map not null default `{}`
- `inserted_at`, `updated_at`

Indexes:

- `business_pack_id`, `artifact_type`
- `work_matter_id`
- `conversation_id`
- `current_version_id`
- `review_status`
- `publication_status`

### `artifact_versions`

Purpose: immutable artifact versions.

Columns:

- `id` text primary key
- `artifact_id` references `artifacts.id` not null
- `version_number` integer not null
- `base_version_id` references `artifact_versions.id` nullable
- `current_spec_id` references `artifact_specs.id` nullable
- `created_from` text not null
- `summary_of_changes` text nullable
- `review_status` text not null default `draft`
- `approved_by_user_id` references `users.id` nullable
- `approved_at` utc nullable
- `inserted_at`, `updated_at`

Indexes:

- unique `artifact_id`, `version_number`
- `artifact_id`, `review_status`
- `base_version_id`
- `current_spec_id`

### `artifact_specs`

Purpose: validated JSON-like structured intent for artifact versions.

Columns:

- `id` text primary key
- `artifact_id` references `artifacts.id` not null
- `artifact_version_id` references `artifact_versions.id` nullable
- `work_matter_id` references `work_matters.id` nullable
- `business_pack_id` references `business_packs.id` not null
- `artifact_type` text not null
- `schema_version` text not null
- `title` text not null
- `summary` text nullable
- `sections` map not null
- `facts` map not null default `{}`
- `assumptions` map not null default `{}`
- `missing_facts` map not null default `{}`
- `confidence` text nullable
- `risk` map not null default `{}`
- `actions` map not null default `[]`
- `credit_actions` map not null default `[]`
- `handoff_actions` map not null default `[]`
- `source_references` map not null default `[]`
- `render_target_requests` map not null default `[]`
- `privacy_visibility_rules` map not null default `{}`
- `quality_review_requirements` map not null default `{}`
- `validation_status` text not null default `draft`
- `content_hash` text nullable
- `inserted_at`, `updated_at`

Indexes:

- `artifact_id`
- `artifact_version_id`
- `work_matter_id`
- `business_pack_id`, `artifact_type`
- `validation_status`
- `content_hash`

### `artifact_patches`

Purpose: proposed/applied changes to artifact specs or projections.

Columns:

- `id` text primary key
- `artifact_id` references `artifacts.id` not null
- `base_artifact_version_id` references `artifact_versions.id` not null
- `target_artifact_version_id` references `artifact_versions.id` nullable
- `work_matter_id` references `work_matters.id` nullable
- `patch_type` text not null
- `affected_paths` map not null default `[]`
- `operations` map not null
- `reason` text nullable
- `source_command_id` references `commands.id` nullable
- `source_event_id` references `event_ledger.id` nullable
- `author_actor_type` text not null
- `author_actor_id` text nullable
- `generation_level` text nullable
- `confidence_delta` text nullable
- `risk_delta` map not null default `{}`
- `review_requirement` text nullable
- `status` text not null default `proposed`
- `inserted_at`, `updated_at`

Indexes:

- `artifact_id`
- `base_artifact_version_id`
- `target_artifact_version_id`
- `source_command_id`
- `status`

### `render_targets`

Purpose: generated views of artifact versions.

Columns:

- `id` text primary key
- `artifact_id` references `artifacts.id` not null
- `artifact_version_id` references `artifact_versions.id` not null
- `target_type` text not null
- `audience` text not null
- `visibility_policy` map not null default `{}`
- `section_inclusion_rules` map not null default `{}`
- `layout_template` text not null
- `action_mapping` map not null default `{}`
- `render_payload` map nullable
- `render_storage_key` text nullable
- `checksum` text nullable
- `generated_at` utc not null
- `status` text not null default `generated`
- `inserted_at`, `updated_at`

Indexes:

- `artifact_id`, `artifact_version_id`
- `target_type`, `audience`
- `status`
- `checksum`

## Command And Event Tables

### `commands`

Purpose: durable command requests and idempotency boundary.

Columns:

- `id` text primary key
- `command_type` text not null
- `actor_type` text not null
- `actor_id` text nullable
- `business_pack_id` references `business_packs.id` nullable
- `conversation_id` references `conversations.id` nullable
- `target_type` text nullable
- `target_id` text nullable
- `requested_capability` text not null
- `input_payload` map not null default `{}`
- `validation_result` map not null default `{}`
- `idempotency_key` text not null
- `expected_events` map not null default `[]`
- `expected_workflow_type` text nullable
- `recovery_behavior` map not null default `{}`
- `status` text not null default `received`
- `handled_at` utc nullable
- `inserted_at`, `updated_at`

Indexes:

- unique `idempotency_key`
- `command_type`
- `actor_type`, `actor_id`
- `conversation_id`
- `target_type`, `target_id`
- `status`

Notes:

- Later command catalog may refine idempotency uniqueness to include actor/scope.

### `event_ledger`

Purpose: append-only durable fact ledger.

Columns:

- `id` text primary key
- `event_type` text not null
- `aggregate_type` text not null
- `aggregate_id` text not null
- `aggregate_sequence` integer not null
- `business_pack_id` references `business_packs.id` nullable
- `conversation_id` references `conversations.id` nullable
- `actor_type` text not null
- `actor_id` text nullable
- `causation_id` text nullable
- `correlation_id` text nullable
- `idempotency_key` text nullable
- `schema_version` text not null
- `payload` map not null default `{}`
- `privacy_class` text not null default `sensitive`
- `before_reference` text nullable
- `after_reference` text nullable
- `occurred_at` utc not null
- `inserted_at`, `updated_at`

Indexes:

- unique `aggregate_type`, `aggregate_id`, `aggregate_sequence`
- `event_type`
- `business_pack_id`
- `conversation_id`
- `actor_type`, `actor_id`
- `causation_id`
- `correlation_id`
- `idempotency_key`
- `occurred_at`

Rules:

- Append only.
- No hard delete.
- Sequence conflicts fail.
- Bad facts are corrected by compensation/quarantine events.

## Workflow, Review, And Recovery Tables

### `workflow_runs`

Purpose: durable async workflow state.

Columns:

- `id` text primary key
- `workflow_type` text not null
- `started_by_command_id` references `commands.id` nullable
- `business_pack_id` references `business_packs.id` nullable
- `conversation_id` references `conversations.id` nullable
- `work_matter_id` references `work_matters.id` nullable
- `artifact_id` references `artifacts.id` nullable
- `status` text not null default `queued`
- `current_step` text nullable
- `progress_summary` text nullable
- `retry_count` integer not null default `0`
- `failure_reason` text nullable
- `recovery_action` map not null default `{}`
- `notification_policy` map not null default `{}`
- `credit_action_id` references `credit_actions.id` nullable
- `inserted_at`, `updated_at`

Indexes:

- `workflow_type`, `status`
- `conversation_id`
- `work_matter_id`
- `artifact_id`
- `started_by_command_id`
- `credit_action_id`

### `workflow_jobs`

Purpose: executable workflow stages.

Columns:

- `id` text primary key
- `workflow_run_id` references `workflow_runs.id` not null
- `job_type` text not null
- `executor_type` text not null
- `dependencies` map not null default `[]`
- `input_payload` map not null default `{}`
- `output_reference` text nullable
- `status` text not null default `queued`
- `attempt_count` integer not null default `0`
- `scheduled_at` utc nullable
- `started_at` utc nullable
- `finished_at` utc nullable
- `last_error` text nullable
- `inserted_at`, `updated_at`

Indexes:

- `workflow_run_id`, `status`
- `job_type`
- `executor_type`
- `scheduled_at`

### `review_decisions`

Purpose: quality, human, policy, pricing, or risk review decisions.

Columns:

- `id` text primary key
- `target_type` text not null
- `target_id` text not null
- `review_type` text not null
- `decision` text not null
- `reviewer_actor_type` text not null
- `reviewer_actor_id` text nullable
- `reason` text nullable
- `required_changes` map not null default `{}`
- `visibility` text not null default `staff_internal`
- `decided_at` utc not null
- `inserted_at`, `updated_at`

Indexes:

- `target_type`, `target_id`
- `review_type`
- `decision`
- `reviewer_actor_type`, `reviewer_actor_id`

### `handoff_packets`

Purpose: structured packet for human review/callback/operator action.

Columns:

- `id` text primary key
- `conversation_id` references `conversations.id` not null
- `work_matter_id` references `work_matters.id` nullable
- `artifact_id` references `artifacts.id` nullable
- `customer_summary` text nullable
- `qualification_profile_id` references `qualification_profiles.id` nullable
- `risk_flags` map not null default `{}`
- `missing_facts` map not null default `{}`
- `urgency` text nullable
- `customer_message` text nullable
- `callback_preference` map not null default `{}`
- `source_context_id` references `referral_sources.id` nullable
- `recommended_human_action` text nullable
- `assigned_user_id` references `users.id` nullable
- `status` text not null default `prepared`
- `visibility_payload` map not null default `{}`
- `inserted_at`, `updated_at`

Indexes:

- `conversation_id`
- `work_matter_id`
- `artifact_id`
- `assigned_user_id`, `status`
- `status`

### `recovery_records`

Purpose: compensation, retry, rollback, quarantine, or manual repair.

Columns:

- `id` text primary key
- `recovery_type` text not null
- `target_type` text not null
- `target_id` text not null
- `reason` text not null
- `initiated_by_actor_type` text not null
- `initiated_by_actor_id` text nullable
- `source_event_id` references `event_ledger.id` nullable
- `recovery_event_ids` map not null default `[]`
- `status` text not null default `started`
- `completed_at` utc nullable
- `inserted_at`, `updated_at`

Indexes:

- `target_type`, `target_id`
- `source_event_id`
- `status`

## LLM, Tools, And Ledger Tables

### `prompt_packets`

Purpose: logged prompt assembly before any model call.

Columns:

- `id` text primary key
- `conversation_id` references `conversations.id` nullable
- `target_type` text nullable
- `target_id` text nullable
- `slot_manifest` map not null default `{}`
- `provider_request` map not null default `{}`
- `privacy_class` text not null default `sensitive`
- `capability_context` map not null default `{}`
- `business_pack_context` map not null default `{}`
- `user_preference_context` map not null default `{}`
- `output_contract` map not null default `{}`
- `generation_level` text nullable
- `token_budget` integer nullable
- `cost_budget` text nullable
- `source_references` map not null default `[]`
- `eval_hooks` map not null default `{}`
- `status` text not null default `created`
- `inserted_at`, `updated_at`

Indexes:

- `conversation_id`
- `target_type`, `target_id`
- `generation_level`
- `status`

### `model_calls`

Purpose: provider/local model request and usage record.

Columns:

- `id` text primary key
- `prompt_packet_id` references `prompt_packets.id` not null
- `provider` text not null
- `model` text not null
- `adapter` text not null
- `request_hash` text nullable
- `response_reference` text nullable
- `input_tokens` integer not null default `0`
- `output_tokens` integer not null default `0`
- `cached_tokens` integer not null default `0`
- `cost_estimate` text nullable
- `actual_cost` text nullable
- `latency_ms` integer nullable
- `status` text not null default `started`
- `error_class` text nullable
- `inserted_at`, `updated_at`

Indexes:

- `prompt_packet_id`
- `provider`, `model`
- `status`
- `inserted_at`

### `tool_invocations`

Purpose: deterministic or external tool call records.

Columns:

- `id` text primary key
- `tool_name` text not null
- `tool_type` text not null
- `requested_by_actor_type` text not null
- `requested_by_actor_id` text nullable
- `workflow_run_id` references `workflow_runs.id` nullable
- `prompt_packet_id` references `prompt_packets.id` nullable
- `input_payload` map not null default `{}`
- `output_payload_reference` text nullable
- `status` text not null default `requested`
- `cost` text nullable
- `error_class` text nullable
- `inserted_at`, `updated_at`

Indexes:

- `tool_name`, `tool_type`
- `workflow_run_id`
- `prompt_packet_id`
- `status`

### `credit_actions`

Purpose: funded business action lifecycle.

Columns:

- `id` text primary key
- `business_pack_id` references `business_packs.id` nullable
- `conversation_id` references `conversations.id` nullable
- `work_matter_id` references `work_matters.id` nullable
- `artifact_id` references `artifacts.id` nullable
- `workflow_run_id` references `workflow_runs.id` nullable
- `estimated_credit_cost` text nullable
- `actual_ai_tool_cost` text nullable
- `payer_type` text nullable
- `payer_id` text nullable
- `sponsor_id` text nullable
- `disclosure_required` boolean not null default false
- `state` text not null default `estimated`
- `work_produced_reference` text nullable
- `value_signal` map not null default `{}`
- `failure_recovery_status` text nullable
- `inserted_at`, `updated_at`

Indexes:

- `business_pack_id`
- `conversation_id`
- `work_matter_id`
- `artifact_id`
- `workflow_run_id`
- `state`
- `payer_type`, `payer_id`

### `usage_metrics`

Purpose: normalized token, cost, work, value, and referral metrics.

Columns:

- `id` text primary key
- `usage_type` text not null
- `user_id` references `users.id` nullable
- `anonymous_session_id` references `anonymous_sessions.id` nullable
- `conversation_id` references `conversations.id` nullable
- `work_matter_id` references `work_matters.id` nullable
- `business_pack_id` references `business_packs.id` nullable
- `source_event_id` references `event_ledger.id` nullable
- `metric_name` text not null
- `metric_value` text not null
- `unit` text not null
- `period_bucket` text nullable
- `pre_conversion` boolean not null default false
- `inserted_at`, `updated_at`

Indexes:

- `usage_type`, `metric_name`
- `user_id`
- `anonymous_session_id`
- `conversation_id`
- `work_matter_id`
- `business_pack_id`
- `period_bucket`
- `pre_conversion`

## Notification, Files, Memory, And Projection Tables

### `notifications`

Purpose: routed update or action request.

Columns:

- `id` text primary key
- `source_event_id` references `event_ledger.id` nullable
- `recipient_type` text not null
- `recipient_id` text nullable
- `destination` text not null
- `priority` text not null default `normal`
- `message_summary` text not null
- `action_required` boolean not null default false
- `conversation_id` references `conversations.id` nullable
- `artifact_id` references `artifacts.id` nullable
- `workflow_run_id` references `workflow_runs.id` nullable
- `delivery_status` text not null default `pending`
- `read_at` utc nullable
- `inserted_at`, `updated_at`

Indexes:

- `recipient_type`, `recipient_id`, `delivery_status`
- `source_event_id`
- `conversation_id`
- `artifact_id`
- `workflow_run_id`
- `priority`

### `outbox_entries`

Purpose: durable staging area for external side effects.

Columns:

- `id` text primary key
- `source_event_id` references `event_ledger.id` nullable
- `destination_type` text not null
- `recipient_reference` text nullable
- `payload_reference` text nullable
- `payload` map not null default `{}`
- `status` text not null default `pending`
- `attempt_count` integer not null default `0`
- `next_attempt_at` utc nullable
- `last_error` text nullable
- `inserted_at`, `updated_at`

Indexes:

- `source_event_id`
- `destination_type`, `status`
- `next_attempt_at`

### `file_assets`

Purpose: uploaded or generated file metadata.

Columns:

- `id` text primary key
- `storage_key` text not null
- `original_filename` text nullable
- `mime_type` text nullable
- `size_bytes` integer nullable
- `checksum` text nullable
- `uploaded_by_actor_type` text nullable
- `uploaded_by_actor_id` text nullable
- `conversation_id` references `conversations.id` nullable
- `work_matter_id` references `work_matters.id` nullable
- `artifact_id` references `artifacts.id` nullable
- `privacy_class` text not null default `sensitive`
- `processing_status` text not null default `pending`
- `metadata` map not null default `{}`
- `inserted_at`, `updated_at`

Indexes:

- unique `storage_key`
- `checksum`
- `conversation_id`
- `work_matter_id`
- `artifact_id`
- `processing_status`

### `memory_summaries`

Purpose: compressed memory derived from events, messages, artifacts, and files.

Columns:

- `id` text primary key
- `subject_type` text not null
- `subject_id` text not null
- `summary_type` text not null
- `content` text not null
- `source_event_ids` map not null default `[]`
- `source_artifact_ids` map not null default `[]`
- `freshness_at` utc nullable
- `privacy_class` text not null default `sensitive`
- `inserted_at`, `updated_at`

Indexes:

- `subject_type`, `subject_id`
- `summary_type`
- `freshness_at`

### `projections`

Purpose: rebuildable read models for UI, dashboards, generated docs, and recovery views.

Columns:

- `id` text primary key
- `projection_type` text not null
- `source_aggregate_type` text not null
- `source_aggregate_id` text not null
- `source_sequence` integer not null default `0`
- `payload` map not null default `{}`
- `privacy_class` text not null default `sensitive`
- `rebuilt_at` utc nullable
- `stale` boolean not null default false
- `inserted_at`, `updated_at`

Indexes:

- unique `projection_type`, `source_aggregate_type`, `source_aggregate_id`
- `projection_type`
- `source_aggregate_type`, `source_aggregate_id`
- `stale`

## Critical Transactions

### Command Acceptance

One transaction should:

1. Insert command with idempotency key.
2. Authorize and validate.
3. Write domain rows required for the command.
4. Append event ledger entry.
5. Update projections or mark projections stale.
6. Queue workflow job or notification/outbox row when needed.

Never call the model provider, send email/SMS, or invoke external APIs inside this transaction.

### Event Append

One transaction should:

1. Check aggregate sequence.
2. Insert `event_ledger` row.
3. Update aggregate row/current status when needed.
4. Update or mark projections stale.

### Artifact Patch

One transaction should:

1. Validate base artifact version.
2. Insert patch record.
3. Create new artifact version when applied.
4. Link new spec/render targets as needed.
5. Append events.

### Anonymous Conversion

One transaction should:

1. Create or attach user account.
2. Mark anonymous session converted.
3. Attach conversations to user.
4. Attach work matters to user where policy allows.
5. Attach attribution records to user.
6. Preserve pre-conversion usage metrics.
7. Append conversion events.

## Minimum Schema Tests

SQLite/runtime tests:

- `journal_mode` is `wal`.
- `foreign_keys` is `1`.
- `busy_timeout` is at least `5000`.
- `synchronous` is `NORMAL`.

Integrity tests:

- Required foreign keys reject invalid references.
- Event aggregate sequence uniqueness rejects conflicts.
- Command idempotency rejects duplicate effects.
- User email normalization uniqueness works.
- Anonymous session token hashes are unique.
- Artifact version numbers are unique per artifact.
- Projections are unique by projection/source aggregate.

Security tests:

- Credential secret hashes never appear in generated docs, prompts, render targets, or logs.
- API keys are not present in database fixtures.
- Customer queries cannot read another customer's matter/artifact/conversation.
- Customer render target queries do not return staff/internal fields.

Replay tests:

- Customer dashboard projection rebuilds from events and references.
- Staff queue projection rebuilds from events and references.
- Token-before-conversion KPI survives anonymous-to-user conversion.

## Seed Data For First Demo

V0 seed data should include:

- One `framework` business pack.
- One `consulting_starter` business pack.
- One approved Consulting runtime snapshot.
- Owner/admin account.
- Staff reviewer account.
- Customer account.
- Dev tester account with development-only switch permissions.
- One sample referral source for the customer or referral partner.
- One sample anonymous session flow fixture.

Seed data must not contain live provider keys or real private customer data.

## Open Questions

- Should all IDs be UUIDv7/ULID text IDs, or should SQLite integer IDs be used internally with public text IDs?
- Should event payloads be duplicated into specialized tables for faster queries, or should projections handle all read optimization?
- Should `commands.idempotency_key` be globally unique or scoped by actor/target/command type?
- Should `conversation_messages` duplicate message events, or should messages be a projection over `event_ledger`?
- Should `usage_metrics.metric_value` be text for decimal flexibility or split into integer/decimal columns?
- Which projections should be materialized in `projections` versus implemented as SQL views or context-specific tables?

## Next Spec

The next Phase 1 packet is [command-catalog-v0.md](command-catalog-v0.md).
