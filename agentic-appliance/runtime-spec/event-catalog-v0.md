# Event Catalog V0

## Purpose

Define the first durable event catalog for the Elixir/Phoenix Agentic Business Appliance runtime.

Events are facts that already happened. They are the audit, replay, projection, recovery, generated-doc, and KPI backbone of the appliance.

## Non-Goals

- This is not executable Elixir code.
- This is not the final event list.
- This does not define every final payload field.
- This does not replace the SQLite schema, command catalog, workflow spec, or capability policy.
- This does not make the event ledger the only storage for every read need; projections and tables still exist.

## Source Docs

- [README.md](README.md)
- [data-dictionary-v0.md](data-dictionary-v0.md)
- [bounded-contexts-v0.md](bounded-contexts-v0.md)
- [sqlite-schema-v0.md](sqlite-schema-v0.md)
- [command-catalog-v0.md](command-catalog-v0.md)
- [../contracts/event-ledger-contract.md](../contracts/event-ledger-contract.md)
- [../contracts/workflow-event-contract.md](../contracts/workflow-event-contract.md)
- [../contracts/notification-contract.md](../contracts/notification-contract.md)
- [../agent-rules/testing-contract.md](../agent-rules/testing-contract.md)

## Event Flow

```text
command accepted
-> domain state changes
-> event appended
-> projection updated or marked stale
-> workflow/job observers react
-> notification/outbox observers react
-> recovery views remain reconstructable
```

Events must not:

- express future intent
- request work
- mutate state by themselves outside an event handler/projection process
- contain raw secrets, live API keys, password hashes, or unnecessary private payloads
- be deleted to "fix" history

## Event Envelope Standard

Every row in `event_ledger` should include:

- `id`: globally unique event ID
- `event_type`: lower snake/dot event name
- `aggregate_type`: owning aggregate type
- `aggregate_id`: owning aggregate ID
- `aggregate_sequence`: monotonic sequence for this aggregate
- `business_pack_id`: when event occurs in pack context
- `conversation_id`: when event relates to conversation
- `actor_type`: `anonymous`, `user`, `agent`, `workflow`, `system`, `external_tool`
- `actor_id`: actor ID when available
- `causation_id`: command ID or event ID that directly caused this event
- `correlation_id`: chain ID for the whole user/workflow/action path
- `idempotency_key`: copied from command when applicable
- `schema_version`: event schema version, starting at `v0`
- `payload`: validated JSON-like object
- `privacy_class`: `public`, `customer_visible`, `staff_internal`, `admin_internal`, `sensitive`, or `secret`
- `before_reference`: optional reference to prior version/snapshot/state
- `after_reference`: optional reference to new version/snapshot/state
- `occurred_at`: UTC timestamp

## Naming Convention

Use lower snake case plus dot-separated context:

```text
context.noun_past_tense
```

Examples:

- `conversation.message_added`
- `artifact.version_created`
- `workflow.step_completed`
- `usage.tokens_recorded`

Events are past tense facts. Commands use verbs such as `artifact.apply_patch`; events use facts such as `artifact_patch.applied`.

## Aggregate Sequence Rules

- Sequence is scoped to `aggregate_type` + `aggregate_id`.
- The first event for an aggregate uses sequence `1`.
- Appending an event must fail if the expected next sequence is not available.
- A command that changes multiple aggregates writes one event per affected aggregate.
- Causation and correlation connect those events without pretending they share one sequence.

Example:

```text
identity.convert_anonymous_session
-> anonymous_session.converted aggregate=anonymous_session sequence=4
-> conversation.attached_to_user aggregate=conversation sequence=9
-> attribution.converted aggregate=attribution_record sequence=2
-> usage.pre_conversion_attached aggregate=usage_metric sequence=2
```

## Privacy Rules

- Event payloads should contain references and summaries, not raw sensitive blobs.
- Credentials, API keys, provider secrets, and password hashes must never appear in event payloads.
- Customer-visible projections may derive from event payloads only when event privacy permits it.
- Staff/admin projections may include richer payloads, but generated docs and public artifacts must not.
- If an event contains sensitive data by necessity, it must be marked `sensitive` and excluded from prompt context unless privacy policy allows it.

## Schema Versioning

V0 event schema version is `v0`.

When event payload shape changes:

- Add a new schema version.
- Keep replay support for older versions.
- Add migration/replay notes.
- Add tests that replay both old and new event versions.

## V0 Event Summary

| Event | Aggregate | Primary Producer | Main Consumers |
| --- | --- | --- | --- |
| `command.received` | command | command handler | audit, recovery |
| `command.rejected` | command | command handler | audit, security, UI |
| `anonymous_session.started` | anonymous_session | Identity | conversation, referrals |
| `anonymous_session.converted` | anonymous_session | Identity | conversations, ledgers, referrals |
| `anonymous_session.expired` | anonymous_session | Identity/system | cleanup, analytics |
| `user.registered` | user | Identity | dashboard, notifications |
| `user.profile_updated` | user | Identity | account projection |
| `user.disabled` | user | Identity/admin | policy, security |
| `credential.created` | credential | Identity | audit |
| `credential.rotated` | credential | Identity | audit |
| `credential.revoked` | credential | Identity | security |
| `credential.login_succeeded` | credential | Identity | session, audit |
| `credential.login_failed` | credential | Identity | security audit |
| `session.created` | user_session | Identity | auth projection |
| `session.revoked` | user_session | Identity | auth projection |
| `role.assigned` | role_assignment | Policy | account/admin views |
| `role.revoked` | role_assignment | Policy | account/admin views |
| `capability.granted` | capability_grant | Policy | policy cache |
| `capability.revoked` | capability_grant | Policy | policy cache |
| `capability.checked` | capability_check | Policy | audit, parity tests |
| `business_pack.created` | business_pack | Business Packs | pack catalog |
| `business_pack.source_updated` | business_pack | Business Packs | pack review |
| `runtime_snapshot.validated` | runtime_snapshot | Business Packs | approval flow |
| `runtime_snapshot.approved` | runtime_snapshot | Business Packs | live config |
| `runtime_snapshot.activated` | runtime_snapshot | Business Packs | live config, generated docs |
| `runtime_snapshot.superseded` | runtime_snapshot | Business Packs | recovery |
| `referral.source_created` | referral_source | Referrals | QR, KPI |
| `referral.link_used` | referral_source | Referrals | attribution |
| `referral.attributed` | referral_source | Referrals | KPI |
| `attribution.created` | attribution_record | Referrals | KPI |
| `attribution.converted` | attribution_record | Referrals | KPI |
| `attribution.credited` | attribution_record | Referrals/Ledgers | user/admin KPI |
| `attribution.disputed` | attribution_record | Referrals/admin | recovery |
| `conversation.started` | conversation | Conversations | chat, dashboard |
| `conversation.message_added` | conversation | Conversations | chat, memory, LLM |
| `conversation.attached_to_user` | conversation | Conversations/Identity | dashboard |
| `conversation.attached_to_matter` | conversation | Conversations/Matters | matter projection |
| `conversation.closed` | conversation | Conversations | dashboard |
| `work_matter.created` | work_matter | Matters | dashboard, staff queue |
| `work_matter.updated` | work_matter | Matters | dashboard |
| `work_matter.status_changed` | work_matter | Matters | dashboard, staff queue, notifications |
| `qualification.created` | qualification_profile | Matters | briefing |
| `qualification.updated` | qualification_profile | Matters | briefing, staff queue |
| `qualification.reviewed` | qualification_profile | Matters/Reviews | staff queue |
| `artifact.created` | artifact | Artifacts | artifact page |
| `artifact.version_created` | artifact | Artifacts | versions, compare |
| `artifact_spec.created` | artifact_spec | Artifacts | validation |
| `artifact_spec.validated` | artifact_spec | Artifacts | render |
| `artifact_spec.rejected` | artifact_spec | Artifacts | correction |
| `artifact_spec.versioned` | artifact_spec | Artifacts | versions |
| `artifact_patch.proposed` | artifact_patch | Artifacts | review |
| `artifact_patch.applied` | artifact_patch | Artifacts | versions/render |
| `artifact_patch.rejected` | artifact_patch | Artifacts | review |
| `render_target.generated` | render_target | Artifacts | UI, print, chat card |
| `render_target.published` | render_target | Artifacts | customer/provider view |
| `render_target.invalidated` | render_target | Artifacts | render refresh |
| `artifact.review_requested` | artifact | Artifacts/Reviews | staff queue |
| `artifact.quality_reviewed` | artifact | Reviews | approval |
| `artifact.human_reviewed` | artifact | Reviews | approval |
| `artifact.approved` | artifact | Reviews/Artifacts | offer/publish |
| `artifact.rejected` | artifact | Reviews/Artifacts | revision |
| `artifact.published` | artifact | Artifacts | notifications |
| `artifact.superseded` | artifact | Artifacts | recovery/history |
| `artifact.archived` | artifact | Artifacts | archive |
| `artifact.quarantined` | artifact | Recovery | safety |
| `artifact.version_reverted` | artifact | Artifacts/Recovery | versions |
| `workflow.started` | workflow_run | Workflows | progress |
| `workflow.step_started` | workflow_run | Workflows | progress |
| `workflow.step_completed` | workflow_run | Workflows | progress |
| `workflow.waiting_for_input` | workflow_run | Workflows | notifications |
| `workflow.waiting_for_human` | workflow_run | Workflows/Reviews | staff queue |
| `workflow.succeeded` | workflow_run | Workflows | projections |
| `workflow.failed` | workflow_run | Workflows | recovery |
| `workflow.recovering` | workflow_run | Recovery | recovery |
| `workflow.cancelled` | workflow_run | Workflows | notifications |
| `workflow_job.queued` | workflow_job | Workflows | queue |
| `workflow_job.started` | workflow_job | Workflows | queue |
| `workflow_job.completed` | workflow_job | Workflows | queue |
| `workflow_job.failed` | workflow_job | Workflows | recovery |
| `workflow_job.retried` | workflow_job | Workflows | queue |
| `review.requested` | review_decision | Reviews | staff queue |
| `review.completed` | review_decision | Reviews | artifact/matter |
| `handoff.requested` | handoff_packet | Reviews | staff queue |
| `handoff.assigned` | handoff_packet | Reviews | staff notification |
| `handoff.closed` | handoff_packet | Reviews | dashboard |
| `prompt_packet.created` | prompt_packet | LLM Gateway | model call |
| `prompt_packet.sent` | prompt_packet | LLM Gateway | audit |
| `prompt_packet.rejected_by_policy` | prompt_packet | LLM Gateway | safety |
| `model_call.started` | model_call | LLM Gateway | usage |
| `model_call.completed` | model_call | LLM Gateway | usage, workflow |
| `model_call.failed` | model_call | LLM Gateway | workflow recovery |
| `tool.invocation_requested` | tool_invocation | Tools | tool queue |
| `tool.invocation_completed` | tool_invocation | Tools | workflow |
| `tool.invocation_failed` | tool_invocation | Tools | recovery |
| `credit.estimated` | credit_action | Ledgers | funding |
| `credit.hold_created` | credit_action | Ledgers | workflow |
| `credit.burned` | credit_action | Ledgers | customer/admin ledger |
| `credit.released` | credit_action | Ledgers | customer/admin ledger |
| `credit.refunded` | credit_action | Ledgers | customer/admin ledger |
| `usage.tokens_recorded` | usage_metric | Ledgers | KPI |
| `usage.cost_recorded` | usage_metric | Ledgers | admin KPI |
| `usage.work_recorded` | usage_metric | Ledgers | value KPI |
| `usage.value_recorded` | usage_metric | Ledgers | value KPI |
| `usage.pre_conversion_attached` | usage_metric | Ledgers | conversion KPI |
| `notification.routed` | notification | Notifications | inbox/outbox |
| `notification.delivered` | notification | Notifications | inbox |
| `notification.read` | notification | Notifications | inbox |
| `notification.failed` | notification | Notifications | recovery |
| `outbox.entry_created` | outbox_entry | Notifications | delivery job |
| `outbox.delivery_succeeded` | outbox_entry | Notifications | audit |
| `outbox.delivery_failed` | outbox_entry | Notifications | retry/recovery |
| `outbox.compensated` | outbox_entry | Recovery | audit |
| `file.uploaded` | file_asset | Files | processing |
| `file.processed` | file_asset | Files | artifacts/memory |
| `file.attached` | file_asset | Files | matter/artifact |
| `file.quarantined` | file_asset | Files/Recovery | safety |
| `memory_summary.created` | memory_summary | Memory | prompt/projection |
| `memory_summary.refreshed` | memory_summary | Memory | prompt/projection |
| `memory_summary.invalidated` | memory_summary | Memory | rebuild |
| `projection.rebuilt` | projection | Memory | UI/generated docs |
| `projection.marked_stale` | projection | Memory | rebuild |
| `recovery.started` | recovery_record | Recovery | recovery UI |
| `recovery.completed` | recovery_record | Recovery | audit |
| `recovery.failed` | recovery_record | Recovery | escalation |

## Event Payload Standards

### Identity Payloads

`anonymous_session.started`

- `anonymous_session_id`
- `source_context_id`
- `expires_at`
- `session_status`

`anonymous_session.converted`

- `anonymous_session_id`
- `converted_user_id`
- `transferred_conversation_ids`
- `transferred_work_matter_ids`
- `transferred_attribution_ids`
- `pre_conversion_usage_metric_ids`

`user.registered`

- `user_id`
- `email_normalized_hash_or_reference`
- `display_name`
- `registration_source`
- `anonymous_session_id`

`credential.login_succeeded`

- `user_id`
- `credential_id`
- `session_id`
- `login_method`

`credential.login_failed`

- `credential_identifier_hash`
- `failure_reason_class`
- `rate_limit_bucket`

Privacy:

- Do not store raw passwords, raw session tokens, password hashes, OAuth tokens, or full IP addresses in payloads.

### Policy And Pack Payloads

`role.assigned`

- `user_id`
- `role`
- `scope_type`
- `scope_id`
- `assigned_by_user_id`

`capability.granted`

- `subject_type`
- `subject_id`
- `capability`
- `scope_type`
- `scope_id`
- `conditions`
- `expires_at`

`runtime_snapshot.approved`

- `business_pack_id`
- `snapshot_id`
- `snapshot_version`
- `content_hash`
- `approval_artifact_id`
- `approved_by_user_id`

Replay:

- Pack projections use snapshot events to choose live behavior.
- Source update events alone must not change live behavior.

### Referral And Attribution Payloads

`referral.source_created`

- `referral_source_id`
- `source_type`
- `referrer_user_id`
- `campaign_id`
- `landing_path`
- `signed_context_hash`

`referral.link_used`

- `referral_source_id`
- `anonymous_session_id`
- `landing_path`
- `used_at`

`attribution.converted`

- `attribution_record_id`
- `referral_source_id`
- `anonymous_session_id`
- `user_id`
- `conversation_id`
- `work_matter_id`

Replay:

- Referral KPI projections rebuild from `referral.*` and `attribution.*` events plus usage/value events.

### Conversation Payloads

`conversation.started`

- `conversation_id`
- `business_pack_id`
- `owner_user_id`
- `anonymous_session_id`
- `source_context_id`
- `status`

`conversation.message_added`

- `conversation_id`
- `message_id`
- `message_type`
- `sender_actor_type`
- `sender_actor_id`
- `visibility`
- `prompt_packet_id`
- `tool_invocation_id`
- `body_preview`

`conversation.attached_to_user`

- `conversation_id`
- `user_id`
- `anonymous_session_id`
- `transfer_reason`

Privacy:

- `body_preview` should be short and redacted where needed. Full message body belongs in `conversation_messages`.

Replay:

- Chat history can be rebuilt from message rows plus message events.
- Dashboard conversation lists rebuild from started/attached/closed events.

### Work Matter And Qualification Payloads

`work_matter.created`

- `work_matter_id`
- `matter_type`
- `business_pack_id`
- `owner_user_id`
- `anonymous_session_id`
- `primary_conversation_id`
- `source_context_id`
- `initial_status`

`work_matter.status_changed`

- `work_matter_id`
- `from_status`
- `to_status`
- `reason`
- `required_artifact_id`
- `required_review_decision_id`

`qualification.updated`

- `qualification_profile_id`
- `work_matter_id`
- `fit`
- `urgency`
- `authority_status`
- `budget_signal`
- `risk_flag_count`
- `missing_fact_count`
- `recommended_next_action`
- `confidence`

Replay:

- Customer dashboard and staff queue projections rebuild from matter, qualification, artifact, and review events.

### Artifact Payloads

`artifact.created`

- `artifact_id`
- `artifact_type`
- `business_pack_id`
- `work_matter_id`
- `conversation_id`
- `origin`
- `review_status`
- `publication_status`

`artifact.version_created`

- `artifact_id`
- `artifact_version_id`
- `version_number`
- `base_version_id`
- `created_from`
- `current_spec_id`
- `summary_of_changes`

`artifact_spec.validated`

- `artifact_spec_id`
- `artifact_id`
- `artifact_version_id`
- `schema_version`
- `validation_status`
- `content_hash`
- `warnings`

`artifact_patch.applied`

- `artifact_patch_id`
- `artifact_id`
- `base_artifact_version_id`
- `target_artifact_version_id`
- `patch_type`
- `affected_paths`
- `review_requirement`

`artifact.approved`

- `artifact_id`
- `artifact_version_id`
- `review_decision_id`
- `approved_by_actor_type`
- `approved_by_actor_id`
- `approval_scope`

`artifact.published`

- `artifact_id`
- `artifact_version_id`
- `publication_status`
- `audiences`
- `render_target_ids`

`artifact.version_reverted`

- `artifact_id`
- `source_version_id`
- `new_version_id`
- `reason`

Replay:

- Artifact version history reconstructs from artifact created/version/patch/revert events.
- Published customer output always points to a specific version and render target.

### Workflow Payloads

`workflow.started`

- `workflow_run_id`
- `workflow_type`
- `started_by_command_id`
- `business_pack_id`
- `conversation_id`
- `work_matter_id`
- `artifact_id`
- `credit_action_id`

`workflow.step_started`

- `workflow_run_id`
- `step_name`
- `workflow_job_id`
- `executor_type`

`workflow.step_completed`

- `workflow_run_id`
- `step_name`
- `workflow_job_id`
- `output_reference`
- `progress_summary`

`workflow.failed`

- `workflow_run_id`
- `step_name`
- `workflow_job_id`
- `failure_reason_class`
- `retryable`
- `recovery_action`

`workflow.waiting_for_human`

- `workflow_run_id`
- `review_target_type`
- `review_target_id`
- `handoff_packet_id`
- `reason`

Replay:

- Workflow progress UI rebuilds from workflow and workflow job events.
- Failed workflow recovery views rebuild from failure/recovery events.

### Review And Handoff Payloads

`review.requested`

- `review_id`
- `target_type`
- `target_id`
- `review_type`
- `reason`
- `urgency`
- `risk_flags`

`review.completed`

- `review_id`
- `target_type`
- `target_id`
- `review_type`
- `decision`
- `reason_summary`
- `required_changes`
- `visibility`

`handoff.requested`

- `handoff_packet_id`
- `conversation_id`
- `work_matter_id`
- `artifact_id`
- `urgency`
- `recommended_human_action`
- `callback_requested`

`handoff.assigned`

- `handoff_packet_id`
- `assigned_user_id`
- `status`

Replay:

- Staff queue projections rebuild from review/handoff/matter/artifact status events.

### LLM And Tool Payloads

`prompt_packet.created`

- `prompt_packet_id`
- `conversation_id`
- `target_type`
- `target_id`
- `generation_level`
- `slot_names`
- `output_contract`
- `token_budget`
- `cost_budget`
- `privacy_class`

`model_call.completed`

- `model_call_id`
- `prompt_packet_id`
- `provider`
- `model`
- `adapter`
- `input_tokens`
- `output_tokens`
- `cached_tokens`
- `cost_estimate`
- `actual_cost`
- `latency_ms`
- `response_reference`

`model_call.failed`

- `model_call_id`
- `prompt_packet_id`
- `provider`
- `model`
- `error_class`
- `retryable`

`tool.invocation_completed`

- `tool_invocation_id`
- `tool_name`
- `tool_type`
- `workflow_run_id`
- `prompt_packet_id`
- `output_payload_reference`
- `cost`

Privacy:

- Prompt payloads should reference source material; do not duplicate secrets or large sensitive blobs in events.

Replay:

- Token/cost metrics derive from model call events and usage events.

### Ledger And Usage Payloads

`credit.estimated`

- `credit_action_id`
- `business_pack_id`
- `conversation_id`
- `work_matter_id`
- `artifact_id`
- `estimated_credit_cost`
- `payer_type`
- `sponsor_id`
- `disclosure_required`

`credit.hold_created`

- `credit_action_id`
- `hold_amount`
- `payer_type`
- `payer_id`
- `sponsor_id`

`credit.burned`

- `credit_action_id`
- `burn_amount`
- `work_produced_reference`
- `value_signal`

`usage.tokens_recorded`

- `usage_metric_id`
- `user_id`
- `anonymous_session_id`
- `conversation_id`
- `work_matter_id`
- `model_call_id`
- `input_tokens`
- `output_tokens`
- `cached_tokens`
- `pre_conversion`

`usage.cost_recorded`

- `usage_metric_id`
- `model_call_id`
- `provider`
- `model`
- `actual_cost`
- `unit`
- `admin_only`

`usage.pre_conversion_attached`

- `anonymous_session_id`
- `user_id`
- `usage_metric_ids`
- `conversation_ids`
- `work_matter_ids`

Replay:

- Admin usage KPIs rebuild from usage events.
- User pre-conversion KPI rebuilds from anonymous usage plus conversion attachment event.

### Notification And Outbox Payloads

`notification.routed`

- `notification_id`
- `source_event_id`
- `recipient_type`
- `recipient_id`
- `destination`
- `priority`
- `action_required`
- `related_conversation_id`
- `related_artifact_id`
- `related_workflow_run_id`

`notification.delivered`

- `notification_id`
- `destination`
- `delivery_status`
- `delivered_at`

`outbox.entry_created`

- `outbox_entry_id`
- `source_event_id`
- `destination_type`
- `recipient_reference`
- `payload_reference`

`outbox.delivery_failed`

- `outbox_entry_id`
- `destination_type`
- `attempt_count`
- `error_class`
- `next_attempt_at`

Replay:

- Inbox and delivery views rebuild from notification/outbox events.

### File, Memory, Projection, And Recovery Payloads

`file.attached`

- `file_asset_id`
- `target_type`
- `target_id`
- `privacy_class`
- `processing_status`

`memory_summary.refreshed`

- `memory_summary_id`
- `subject_type`
- `subject_id`
- `summary_type`
- `source_event_ids`
- `source_artifact_ids`
- `freshness_at`

`projection.rebuilt`

- `projection_id`
- `projection_type`
- `source_aggregate_type`
- `source_aggregate_id`
- `source_sequence`
- `rebuilt_at`

`recovery.started`

- `recovery_record_id`
- `recovery_type`
- `target_type`
- `target_id`
- `source_event_id`
- `reason`

`recovery.completed`

- `recovery_record_id`
- `target_type`
- `target_id`
- `recovery_event_ids`
- `result_summary`

Replay:

- Recovery views rebuild from source event plus recovery events.
- Projection freshness is checked against latest aggregate sequence.

## Projection Expectations

V0 projections must be rebuildable from event ledger rows plus referenced artifacts/files.

Required first projections:

- Customer dashboard
- Staff queue
- Admin KPI view
- Conversation list
- Artifact version list
- Proposal offer status
- Referral performance view
- Token usage and pre-conversion token KPI
- Workflow progress view
- Notification inbox
- Generated command/event/capability/test catalogs later

Projection handlers should:

- use event type allowlists
- respect privacy classes
- store source aggregate sequence
- mark projections stale when replay cannot complete
- never invent business facts not present in events or referenced artifacts

## Replay Expectations

Replay must be able to reconstruct:

- a user's account and active role/capability projection
- anonymous session conversion history
- conversation ownership and message list metadata
- Opportunity work matter status
- qualification summary
- proposal artifact versions and publication state
- staff review queue
- workflow progress
- token/cost/work/value metrics
- referral attribution and conversion
- notifications and outbox state

Replay does not require storing every large body in the event payload. It may use referenced tables/files/artifacts, but those references must remain valid or be recoverable.

## Compensation And Quarantine

Events are not edited or deleted to fix mistakes.

Use:

- `recovery.started`
- `recovery.completed`
- `artifact.quarantined`
- `file.quarantined`
- `outbox.compensated`
- context-specific `*.superseded`, `*.revoked`, `*.refunded`, or `*.rejected` events

Compensation events must reference the original event through `causation_id`, `source_event_id`, or payload reference.

## First Demo Event Trace

The first Consulting Starter Pack demo should produce a trace like:

```text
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
qualification.created
artifact.created
artifact.version_created
artifact_spec.created
artifact_spec.validated
render_target.generated
artifact.review_requested
review.requested
workflow.waiting_for_human
notification.routed
review.completed
artifact.approved
artifact.published
notification.routed
user.registered
credential.created
anonymous_session.converted
conversation.attached_to_user
attribution.converted
usage.pre_conversion_attached
projection.rebuilt
```

The exact trace may include more workflow and message events, but it must remain explainable by the command catalog.

## Event Tests

Positive tests:

- Every handled command writes expected events.
- Events include aggregate type, aggregate ID, sequence, schema version, causation ID, and correlation ID.
- Aggregate sequence increments monotonically.
- Customer dashboard projection rebuilds from events.
- Staff queue projection rebuilds from events.
- Token-before-conversion KPI rebuilds after anonymous conversion.
- Artifact versions and approvals replay correctly.
- Workflow progress replay shows queued, running, waiting, succeeded/failed/recovering states.

Negative tests:

- Duplicate event IDs are rejected.
- Duplicate aggregate sequence is rejected.
- Events without schema version are rejected.
- Events without privacy class are rejected.
- Event payloads containing obvious secret fields are rejected or quarantined.
- Customer-visible projections cannot use staff/internal/admin events.
- Bad events are compensated or quarantined, not deleted.

Generated catalog tests:

- Event catalog generated from code must match this spec or explicitly mark differences.
- Every event type emitted by code appears in the generated event catalog.
- Every event type in this spec has at least one test or explicit deferred note.

## Open Questions

- Should `capability.checked` be recorded for every check, only denied checks, or only protected/high-risk checks?
- Should `command.received` and `command.rejected` live in `event_ledger`, a separate security audit log, or both?
- Should `conversation.message_added` duplicate message preview text or only reference `conversation_messages.id`?
- Should projection rebuild events be emitted for every rebuild or only manual/admin rebuilds?
- How aggressively should event payloads be redacted before being made available to generated docs and agent build packets?
- Should event schema definitions eventually live as JSON Schema, Elixir typespecs, or both?

## Next Spec

The next Phase 1 packet is [capability-policy-v0.md](capability-policy-v0.md).
