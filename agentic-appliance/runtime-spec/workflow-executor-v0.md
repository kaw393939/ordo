# Workflow Executor V0

Define the first durable workflow executor for the Elixir/Phoenix Agentic Business Appliance runtime.

The executor is the local-first background work harness that keeps long-running AI, deterministic tool, QA, notification, and human-review work out of request/response chat latency while preserving event-backed visibility and recovery.

## Purpose

V0 must define:

- durable workflow runs and jobs
- queue claiming and execution rules
- dependency and stage behavior
- executor types
- retry, backoff, cancellation, pause, and human-wait semantics
- progress events and projections
- notification and outbox hooks
- recovery records and stuck-job repair
- first Consulting demo workflows
- tests for positive, negative, retry, recovery, and replay behavior

The first usable Consulting demo depends on workflows for:

- generating an Opportunity Briefing after chat intake
- drafting a simple proposal/quote
- validating deterministic pricing
- routing staff review
- refreshing render targets
- publishing an offer and notifying the customer
- handling customer change requests without losing version history

## Non-Goals

- This does not implement model adapter details. The LLM gateway spec owns provider, fake adapter, OpenAI adapter, prompt packet, and model-call behavior.
- This does not implement deterministic tool internals. The LLM gateway/tool registry spec owns tool contracts and external adapter details.
- This does not replace command handlers. Workflows submit commands or call application services that preserve command/event rules.
- This does not require Temporal, Oban, Broadway, RabbitMQ, Redis, Kafka, or any external workflow service in the core.
- This does not define real email/SMS delivery. V0 stages external delivery through outbox rows only.
- This does not make a workflow event ledger the only source of every read model. Tables and projections still exist.

## Source Docs

- [README.md](README.md)
- [data-dictionary-v0.md](data-dictionary-v0.md)
- [bounded-contexts-v0.md](bounded-contexts-v0.md)
- [sqlite-schema-v0.md](sqlite-schema-v0.md)
- [command-catalog-v0.md](command-catalog-v0.md)
- [event-catalog-v0.md](event-catalog-v0.md)
- [capability-policy-v0.md](capability-policy-v0.md)
- [artifact-proposal-spec-v0.md](artifact-proposal-spec-v0.md)
- [../contracts/workflow-event-contract.md](../contracts/workflow-event-contract.md)
- [../contracts/notification-contract.md](../contracts/notification-contract.md)
- [../software-design/command-event-workflow.md](../software-design/command-event-workflow.md)
- [../architecture/realtime-artifact-runtime.md](../architecture/realtime-artifact-runtime.md)
- [../patterns/workflow-dag.md](../patterns/workflow-dag.md)
- [../patterns/notification-workflow.md](../patterns/notification-workflow.md)
- [../patterns/two-speed-artifact-engine.md](../patterns/two-speed-artifact-engine.md)
- [../patterns/value-ladder-workflow.md](../patterns/value-ladder-workflow.md)
- [../project-control/definition-of-usable-demo.md](../project-control/definition-of-usable-demo.md)

## Design Principles

- Workflows orchestrate work; they do not hide domain rules.
- Every state-changing effect goes through commands, event-writing application services, or explicit workflow job records.
- Jobs are small, durable, retryable when safe, and visible.
- Long model/tool/human work never holds a database transaction open.
- External side effects are staged through the outbox.
- Human review is a first-class wait state, not an error.
- Failed work is inspectable and recoverable.
- Progress is visible without flooding chat.
- Workflow definitions come from approved runtime snapshots or core registered definitions, not ad hoc prompt text.
- Replaying events and reading persisted job rows must reconstruct the visible progress state.

## Runtime Shape

```text
command accepted
-> domain event committed
-> workflow run created when needed
-> workflow jobs queued
-> worker claims due job
-> executor performs one bounded step
-> step writes events/output references
-> projection/notification observers update UI
-> next jobs become due
-> workflow succeeds, waits, fails, cancels, or recovers
```

The executor is not a second domain model. It is a durable coordinator around existing contexts.

## Storage Model

V0 uses the tables already planned in [sqlite-schema-v0.md](sqlite-schema-v0.md):

- `workflow_runs`
- `workflow_jobs`
- `review_decisions`
- `handoff_packets`
- `notifications`
- `outbox_entries`
- `recovery_records`
- `event_ledger`
- related domain tables for conversations, matters, artifacts, tools, model calls, usage, and files

### `workflow_runs`

Required fields from schema:

- `id`
- `workflow_type`
- `started_by_command_id`
- `business_pack_id`
- `conversation_id`
- `work_matter_id`
- `artifact_id`
- `status`
- `current_step`
- `progress_summary`
- `retry_count`
- `failure_reason`
- `recovery_action`
- `notification_policy`
- `credit_action_id`
- timestamps

V0 statuses:

- `queued`
- `running`
- `waiting_for_input`
- `waiting_for_human`
- `succeeded`
- `failed`
- `recovering`
- `cancelled`

### `workflow_jobs`

Required fields from schema:

- `id`
- `workflow_run_id`
- `job_type`
- `executor_type`
- `dependencies`
- `input_payload`
- `output_reference`
- `status`
- `attempt_count`
- `scheduled_at`
- `started_at`
- `finished_at`
- `last_error`
- timestamps

V0 job statuses:

- `queued`
- `running`
- `waiting`
- `completed`
- `failed`
- `retry_scheduled`
- `cancelled`
- `skipped`

The schema uses `queued` as the default. Implementation may represent `retry_scheduled` as `queued` with a future `scheduled_at` if it wants fewer persisted statuses, but projections should still show that a retry is scheduled.

### Queue Claiming

Job claiming must be atomic.

V0 local SQLite approach:

1. Find one due job with `status = queued`, `scheduled_at <= now` or `scheduled_at is null`, and satisfied dependencies.
2. In one transaction, update that job to `running`, increment `attempt_count`, set `started_at`, and write `workflow_job.started` plus `workflow.step_started`.
3. Commit before doing long work.
4. Run the executor step outside the transaction.
5. Write completion/failure events and update the row in a new transaction.

The implementation should prefer one atomic SQL update with a selected ID and a status guard. If the update affects zero rows, another worker claimed it.

V0 does not require distributed locks. A single-node Phoenix runtime can start with one supervised local worker pool. Multiple local workers are allowed if job claiming is atomic.

### Stuck Running Jobs

A job is stuck when:

- `status = running`
- `started_at` is older than the executor timeout
- no matching completion/failure event exists

Stuck job recovery:

- Mark job `failed` or `retry_scheduled` according to retry policy.
- Append `workflow.failed` when the step failure is known.
- Start `recovery.start` when manual repair, compensation, quarantine, or rollback is needed.
- Never delete the stuck job row.

## Workflow Definitions

A workflow definition is a registered DAG template.

Minimum fields:

- `workflow_type`
- `schema_version`
- `business_pack_id` or `core`
- `description`
- `start_conditions`
- `target_type`
- `required_capability`
- `input_contract`
- `jobs`
- `dependencies`
- `retry_policy`
- `cancellation_policy`
- `notification_policy`
- `recovery_policy`
- `privacy_class`
- `projection_policy`

Definitions may live in core code for framework workflows and in approved runtime snapshots for business-pack workflows.

Editable business-pack source must not affect live behavior until approved through `business_pack.approve_snapshot`.

## Job Definition

Each job definition includes:

- `job_key`
- `job_type`
- `executor_type`
- `input_contract`
- `output_contract`
- `dependencies`
- `timeout_seconds`
- `max_attempts`
- `retry_policy`
- `idempotency_key_strategy`
- `capability_context`
- `privacy_class`
- `on_success`
- `on_failure`
- `notification_rules`
- `recovery_hint`

Jobs should be small enough that a failure has an obvious recovery path.

## Executor Types

V0 executor types:

| Executor Type | Meaning | Allowed Work |
| --- | --- | --- |
| `deterministic` | Pure runtime/domain computation. | validation, pricing math, render refresh, projections. |
| `llm` | Prompt packet and model call orchestration. | create prompt packet, call fake/real adapter through LLM gateway, record usage. |
| `external_tool` | Registered deterministic or vendor adapter. | eBay future placeholder, market lookup, file processing, external data fetch through tool registry. |
| `qa` | Quality gates. | spec validation, privacy preflight, policy checks, price review trigger checks. |
| `human` | Wait for review/input. | create review or handoff packet and pause until decision/input. |
| `notification` | Route in-app notification or outbox work. | create notifications and outbox entries after source events commit. |
| `recovery` | Repair/compensate failed work. | retry, compensate, rollback snapshot, quarantine, manual review. |

Executors must not:

- bypass command authorization
- write external side effects directly
- mutate artifacts without validation/versioning
- call model providers without a prompt packet
- leak secrets into logs, events, prompts, notifications, or render targets
- run forever without timeout/recovery policy

## Dependency Rules

Dependencies are stored on `workflow_jobs.dependencies` as an ordered or unordered list of required job keys/IDs and expected statuses.

Rules:

- A job can start only when all required dependencies are `completed`.
- A job may be `skipped` only when its definition declares a skip condition.
- A failed required dependency blocks downstream jobs.
- Optional dependencies may produce warnings but should not hide failure.
- Dependency cycles are invalid at workflow definition validation time.
- Human wait jobs block only their downstream branch, not unrelated workflow runs or other queued jobs.

## Workflow Lifecycle

### Start

`workflow.start_run` creates a run and jobs.

Validation:

- workflow type is registered
- target references exist
- actor has `workflow:start` or command handler has delegated authority
- credit hold exists when required
- business pack snapshot is approved
- input payload validates
- dependency graph is acyclic

Events:

- `workflow.started`
- `workflow_job.queued` for each initial queued job

### Run

When a job starts:

- row status becomes `running`
- attempt count increments
- `workflow_job.started` event is appended
- `workflow.step_started` event is appended
- workflow run status becomes `running`
- `current_step` updates

### Complete Step

When a job succeeds:

- row status becomes `completed`
- output reference is stored
- `finished_at` is set
- `workflow_job.completed` event is appended
- `workflow.step_completed` event is appended
- downstream jobs with satisfied dependencies become due
- progress projection refreshes
- notification policy is evaluated

### Wait For Input

Use `waiting_for_input` when customer, staff, or external context is missing but not necessarily a human review decision.

Examples:

- customer needs to answer a blocking question
- file upload is needed
- source reference is unavailable

Events:

- `workflow.waiting_for_input`
- `notification.routed` when policy says the actor should know

### Wait For Human

Use `waiting_for_human` for pit stops requiring staff, admin, owner, or specialist judgment.

Examples:

- pricing review
- policy/risk review
- artifact approval
- handoff assignment
- professional/authority boundary

Required behavior:

- create `review.requested` or `handoff.requested`
- set workflow run status `waiting_for_human`
- mark the human job `waiting`
- route staff/admin notification
- resume only after `review.completed`, `handoff.assigned`, or an explicit command supplies the required input

### Succeed

A workflow succeeds when all required terminal jobs complete and no required branch is failed/waiting.

Events:

- `workflow.succeeded`
- optional `notification.routed`

### Fail

A workflow fails when a required job fails and no automatic retry/recovery remains.

Events:

- `workflow.failed`
- optional `recovery.started`
- optional `notification.routed`

### Cancel

`workflow.cancel_run` cancels a workflow when policy permits.

Rules:

- queued jobs become `cancelled`
- running jobs should observe cancellation before starting irreversible work
- jobs that already performed durable domain changes are not undone silently
- compensation/recovery handles partially completed effects
- cancellation emits `workflow.cancelled`
- notifications route when the user/staff needs to know

## Retry Policy

A retry policy includes:

- `max_attempts`
- `retryable_error_classes`
- `non_retryable_error_classes`
- `backoff_strategy`: `none`, `fixed`, or `exponential`
- `base_delay_seconds`
- `max_delay_seconds`
- `jitter`: boolean
- `requires_manual_after_attempt`
- `idempotent`: boolean
- `recovery_type_after_exhaustion`

Default V0 values:

- deterministic jobs: `max_attempts = 1` unless explicitly idempotent
- llm jobs: `max_attempts = 2` for transient adapter failures
- external tool jobs: `max_attempts = 2` for transient adapter failures
- notification/outbox jobs: `max_attempts = 3`
- human jobs: no automatic retry; reminder notifications are separate jobs

Retry rules:

- Retry increments `attempt_count`.
- Retry appends `workflow_job.retried`.
- Retry sets `scheduled_at` according to backoff.
- Non-idempotent jobs cannot retry without a recovery plan.
- A retry must not duplicate domain events, artifact versions, model calls, usage metrics, notifications, or outbox entries.

## Idempotency

Workflow execution must preserve command and job idempotency.

Required strategies:

- workflow run created by command uses `started_by_command_id`
- job output references stable IDs
- model call job uses prompt packet ID and adapter request hash
- tool job uses tool invocation ID
- render job uses artifact version/spec checksum
- notification job uses source event and recipient/destination key
- outbox job uses source event and recipient/destination key

Duplicate retries should return or reference prior durable output when possible.

## Progress And Projection

Workflow progress should be visible through:

- proposal/artifact page inline status
- customer dashboard
- staff queue
- staff review view
- admin KPI/recovery view
- notification inbox
- optional chat message only when conversationally relevant

Progress projection fields:

- `workflow_run_id`
- `workflow_type`
- `target_type`
- `target_id`
- `status`
- `current_step`
- `percent_complete` when derivable
- `progress_summary`
- `waiting_on`
- `last_event_id`
- `updated_at`
- `customer_visible_summary`
- `staff_internal_summary`
- `recovery_status`

Do not flood chat with every step. Chat gets a message when:

- the user must answer
- work completed and changes what the user should do next
- a failure needs user-visible acknowledgement
- staff sent an offer or response

## Notification Hooks

Workflow jobs do not directly deliver external messages.

Notification flow:

```text
source event
-> notification.route
-> notification.routed
-> in-app projection update
-> outbox.enqueue when external delivery is enabled
-> outbox.entry_created
-> outbox delivery job
```

V0 destinations:

- `inline_status`
- `bell_inbox`
- `chat_mention`
- `owner_console`
- `human_inbox`
- `external_outbox`

Notification policy should consider:

- actor visibility
- privacy class
- user preferences when available
- destination appropriateness
- deduplication key
- urgency
- action required
- quiet/noise reduction

External email/SMS is not required for the first demo. Outbox rows are enough to prove the boundary.

## Recovery Model

Recovery starts when:

- retries are exhausted
- a non-retryable failure occurs
- a running job is stuck
- a partial external effect needs compensation
- an artifact, workflow, or outbox row is quarantined
- staff/admin manually starts recovery

Recovery types:

- `retry`
- `compensate`
- `rollback_snapshot`
- `quarantine`
- `manual_review`

Recovery rules:

- Recovery writes `recovery_records`.
- Recovery appends `recovery.started`, `recovery.completed`, or `recovery.failed`.
- Recovery never deletes history.
- Compensation writes new events instead of rewriting bad events.
- Manual review gets a staff/admin queue item.
- Recovery view should show source event, affected records, plan, status, and next action.

## Human Review And Staff Queue

Human review is represented by Reviews/Handoff plus workflow state.

When a workflow needs human review:

1. Create or reference a review target.
2. Create `review_decisions` row through `review.request_human_review`.
3. Optionally create `handoff_packets` through `handoff.create_packet`.
4. Set run `status = waiting_for_human`.
5. Set job `status = waiting`.
6. Route staff notification.
7. Staff records decision through `review.record_decision`.
8. Workflow resumes downstream jobs if decision permits.

Staff queue projection should include:

- target matter/artifact/conversation
- workflow type and current step
- review type
- urgency/risk flags
- missing facts
- assigned staff
- age
- required action
- safe customer summary
- staff-only context

## Credit And Usage Integration

Workflow start may require a credit action.

Rules:

- Expensive work needs a credit estimate and hold when business policy requires it.
- Workflow run stores `credit_action_id`.
- Model and tool jobs record usage/cost through LLM/tool/ledger commands.
- Failed jobs release, refund, or preserve credit according to credit policy.
- Pre-conversion usage remains attached to anonymous session and transfers after signup.

The workflow executor records work progress; ledgers own cost/value accounting.

## Privacy And Capability Rules

Required capabilities:

- start workflow: `workflow:start`
- retry job: `workflow:retry`
- cancel workflow: `workflow:cancel`
- request review: `review:request`
- decide review: `review:decide`
- create handoff: `handoff:create`
- assign handoff: `handoff:assign`
- route notification: `notification:route`
- enqueue outbox: `outbox:enqueue`
- start recovery: `recovery:start`
- invoke tool: `tool:invoke`
- create prompt packet: `llm:prompt:create`

Workflow actors:

- need delegated scoped grants
- cannot self-grant
- cannot approve consequential business decisions without completed human review
- cannot access unrelated customer state
- cannot expose secrets

Privacy rules:

- Workflow rows are usually `staff_internal`.
- Customer progress projections are minimized and customer-visible.
- Human handoff packets separate customer-safe and staff-only context.
- Notification summaries must be visibility-filtered per recipient.
- Outbox payloads must reference approved customer-visible render targets or sanitized payload references.

## First Demo Workflow Types

### `consulting.opportunity_briefing.generate.v0`

Purpose: turn chat intake into a structured Opportunity Briefing.

Typical jobs:

1. `collect_intake_context` - deterministic
2. `create_prompt_packet` - llm
3. `draft_briefing_spec` - llm
4. `validate_briefing_spec` - qa/deterministic
5. `create_artifact_version` - deterministic/application command path
6. `generate_render_targets` - deterministic
7. `route_completion_notification` - notification

Wait states:

- `waiting_for_input` when required intake facts are missing
- `waiting_for_human` when risk/policy flags require review

### `consulting.proposal.draft.v0`

Purpose: create a simple proposal/quote from briefing, conversation, and deterministic pricing.

Typical jobs:

1. `collect_proposal_context` - deterministic
2. `create_prompt_packet` - llm
3. `draft_proposal_spec` - llm
4. `validate_line_items` - qa
5. `calculate_pricing` - deterministic/tool
6. `validate_proposal_spec` - qa
7. `create_artifact_version` - deterministic/application command path
8. `generate_render_targets` - deterministic
9. `request_staff_review` - human

Wait states:

- `waiting_for_input` when blocking proposal facts are missing
- `waiting_for_human` for pricing, risk, policy, or offer publication review

### `consulting.proposal.revise.v0`

Purpose: apply chat-driven or staff-driven changes to a proposal without losing version history.

Typical jobs:

1. `parse_change_request` - deterministic or llm
2. `propose_artifact_patch` - llm or deterministic
3. `validate_patch` - qa
4. `recalculate_pricing_if_needed` - deterministic/tool
5. `apply_patch_create_version` - deterministic/application command path
6. `generate_render_targets` - deterministic
7. `request_review_if_required` - human/qa
8. `route_progress_notification` - notification

### `consulting.offer.publish.v0`

Purpose: publish an approved proposal version as an offer and notify the customer.

Typical jobs:

1. `verify_approved_version` - qa
2. `verify_customer_render_target` - qa
3. `publish_render_target` - deterministic/application command path
4. `route_customer_notification` - notification
5. `enqueue_external_outbox_if_enabled` - notification/outbox

V0 may stop after in-app notification/outbox staging.

### `workflow.recovery.run.v0`

Purpose: run retry, quarantine, compensation, rollback snapshot, or manual review plan.

Typical jobs:

1. `inspect_failure` - deterministic
2. `choose_recovery_plan` - deterministic or staff/admin input
3. `execute_safe_recovery_step` - recovery
4. `route_recovery_notification` - notification
5. `mark_recovery_complete` - recovery

## Fast Path Versus Workflow Path

Small artifact patches may use a fast path:

```text
command
-> event
-> artifact patch validation
-> artifact version/render target update
-> LiveView/PubSub update
```

Use workflow path when:

- generation level is 3 or 4
- model/tool call may take noticeable time
- dependencies or multiple stages exist
- QA/human review is likely
- external outbox may be involved
- retry/recovery needs durable visibility

The runtime should use the smallest safe path.

## Worker Supervision

V0 Elixir shape:

- `Appliance.Workflows.Supervisor`
- `Appliance.Workflows.Dispatcher`
- `Appliance.Workflows.Worker`
- executor modules by type, such as `DeterministicExecutor`, `LLMExecutor`, `ToolExecutor`, `QAExecutor`, `HumanWaitExecutor`, `NotificationExecutor`, `RecoveryExecutor`

Responsibilities:

- Dispatcher periodically finds due queued jobs.
- Worker claims one job atomically.
- Worker calls the registered executor.
- Executor returns `{:ok, output_reference}`, `{:wait, wait_reason}`, `{:retry, error}`, or `{:error, error}`.
- Worker writes outcome through a transaction and appends events.

This is a target shape, not an implementation requirement for the docs packet.

## Command And Event Relationships

### Start Workflow

```text
workflow.start_run
-> workflow.started
-> workflow_job.queued
```

### Execute Step

```text
worker claims job
-> workflow_job.started
-> workflow.step_started
-> executor runs
-> workflow_job.completed
-> workflow.step_completed
```

### Retry Step

```text
workflow.retry_job
-> workflow_job.retried
-> job status queued with future scheduled_at
```

### Wait For Human

```text
job detects review requirement
-> review.request_human_review or handoff.create_packet
-> workflow.waiting_for_human
-> notification.route
```

### Resume After Review

```text
review.record_decision
-> review.completed
-> waiting job marked queued or downstream job queued
-> workflow.step_completed or workflow.step_started
```

### Route Notification

```text
source event
-> notification.route
-> notification.routed
-> outbox.enqueue when needed
-> outbox.entry_created
```

### Recover

```text
workflow.failed
-> recovery.start
-> recovery.started
-> recovery workflow jobs
-> recovery.completed or recovery.failed
```

## Projection Requirements

Customer projections:

- visible workflow status for own matter/artifact
- customer-safe progress summary
- waiting-on-customer prompts
- completed proposal/offer links
- failure message only when customer action or awareness is useful

Staff projections:

- staff queue item for review/handoff/waiting workflows
- failed job/recovery indicators
- risk/missing fact summary
- current step and age
- retry/cancel/recover actions when permitted

Admin projections:

- workflow counts by type/status
- failed/recovering jobs
- retry exhaustion
- outbox failures
- review queue age
- workflow usage/cost signals
- pre-conversion usage context when relevant

Generated workflow catalog:

- workflow type
- version
- jobs
- dependencies
- executor types
- retry policy
- notification policy
- recovery policy
- commands/events emitted
- tests

## Validation Rules

Workflow definition validation fails when:

- workflow type is not registered
- schema version is unsupported
- job keys are duplicated
- dependency cycle exists
- job references unknown dependency
- executor type is not registered
- retry policy is missing for retryable executor
- human wait lacks review/handoff target rules
- notification policy references unsupported destination
- recovery policy is missing for non-idempotent or external-effect jobs
- required capability is missing
- workflow references unapproved business-pack snapshot behavior

Workflow start validation fails when:

- actor lacks required capability
- target references are missing or inaccessible
- credit hold is required but absent
- input payload fails contract
- workflow is already running for a mutually exclusive target
- cancellation/retry/recovery policy conflicts with target state

Job completion validation fails when:

- job is not running
- output contract fails
- output references inaccessible or wrong privacy class
- domain state changed without expected events
- downstream job would violate dependency or capability rules

## Testing Expectations

### Unit Tests

- Registered workflow definition with acyclic dependencies validates.
- Dependency cycle fails validation.
- Unknown executor type fails validation.
- Due queued job can be claimed once.
- Two workers cannot claim the same job.
- Job with unsatisfied dependency does not start.
- Retry policy schedules correct `scheduled_at`.
- Non-idempotent job without recovery plan cannot retry.
- Human wait marks workflow/job waiting and creates review/handoff requirement.
- Notification policy filters by destination and visibility.
- Stuck running job is detected after timeout.
- Cancellation does not erase completed job history.

### Integration Tests

- `workflow.start_run` creates run/jobs and emits `workflow.started`.
- Worker completes deterministic job and emits step/job completion events.
- Failed retryable job emits failure/retry events and requeues.
- Exhausted retry starts recovery when policy requires it.
- Opportunity Briefing workflow creates artifact version and render targets.
- Proposal draft workflow calculates pricing through deterministic output before render.
- Proposal draft workflow routes staff review before offer publication.
- Offer publish workflow stages notification/outbox after approved render target.
- Review completion resumes a waiting workflow.
- Projection rebuild shows queued/running/waiting/succeeded/failed/recovering states.

### E2E Tests

- Anonymous intake starts background briefing/proposal work, UI shows progress, user can leave/return, and dashboard shows resulting proposal after signup.
- Staff review workflow pauses in queue, staff approves, workflow resumes, and customer receives in-app notification.
- Customer requests changes, revision workflow creates a new version, and prior versions remain comparable.
- A transient LLM/tool failure retries without duplicate artifact versions, notifications, or usage metrics.

### Negative Tests

- Workflow job cannot call model provider without prompt packet.
- Workflow job cannot invoke unregistered tool.
- Workflow cannot publish offer without approved artifact version.
- Customer cannot retry staff-only workflow.
- Staff cannot recover unrelated business-pack workflow without scope.
- Failed outbox delivery does not mark customer notification delivered.
- Stuck job recovery does not delete or rewrite prior events.
- Notification summary with staff-internal data cannot route to customer.
- External side effect cannot happen directly from command handler or executor.

## Seed Data Requirements

First demo seed data should include:

- one queued Opportunity Briefing workflow
- one completed Opportunity Briefing workflow
- one proposal draft workflow waiting for staff review
- one offer publish workflow completed with in-app notification
- one failed retryable job fixture
- one recovery record fixture
- one outbox entry fixture with `pending` status

Seed data must not contain live provider keys, real customer data, raw credentials, or private transcripts.

## Open Questions

- Should v0 add explicit `priority`, `locked_by`, and `locked_until` columns to `workflow_jobs`, or keep the first implementation on status plus timestamps?
- Should workflow definitions be stored as approved snapshot payloads only, or also materialized into dedicated definition tables for inspection?
- Should retry scheduling use a simple periodic dispatcher or Phoenix process timers for near-term jobs?
- Should human waits be represented by `workflow_jobs.status = waiting`, or by leaving the job completed and queuing a separate resume job?
- Should workflow progress projections calculate percentage complete, or only current stage/status for v0?
- Should outbox delivery workers live in the workflow executor or in a separate notification supervisor?

## Next Spec

The next Phase 1 packet is [llm-gateway-tool-registry-v0.md](llm-gateway-tool-registry-v0.md).
