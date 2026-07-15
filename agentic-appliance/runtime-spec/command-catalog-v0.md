# Command Catalog V0

## Purpose

Define the first state-changing commands for the Elixir/Phoenix Agentic Business Appliance runtime.

Commands are the safe intent boundary. UI, chat, agents, tools, LiveViews, and adapters do not mutate business state directly. They submit commands. Command handlers authorize, validate, write domain changes, append events, update projections, and start workflows when needed.

## Non-Goals

- This is not the full final command list.
- This does not define final event payload schemas.
- This does not define final role/capability policy.
- This does not define executable Elixir command modules.
- This does not include read/query APIs.

The event catalog, capability policy, workflow spec, and implementation tests refine this catalog.

## Source Docs

- [README.md](README.md)
- [data-dictionary-v0.md](data-dictionary-v0.md)
- [bounded-contexts-v0.md](bounded-contexts-v0.md)
- [sqlite-schema-v0.md](sqlite-schema-v0.md)
- [../contracts/command-contract.md](../contracts/command-contract.md)
- [../contracts/event-ledger-contract.md](../contracts/event-ledger-contract.md)
- [../software-design/command-event-workflow.md](../software-design/command-event-workflow.md)

## Command Flow

Every command follows:

```text
receive command
-> resolve actor
-> authorize capability
-> validate input
-> check target state
-> write domain state
-> append event ledger entry
-> update or mark projection stale
-> start workflow or notification/outbox when needed
-> return command result
```

Commands must not:

- call model providers directly
- send email/SMS directly
- invoke external APIs directly
- mutate another bounded context's state without an explicit service/command boundary
- approve consequential work without a reviewable artifact, decision, or structured intent

## Command Record Standard

Each command stored in `commands` should include:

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
- `status`

## Naming Convention

Use lower snake case:

```text
context.verb_target
```

Examples:

- `identity.register_user`
- `conversation.add_message`
- `matter.create_opportunity`
- `artifact.apply_patch`
- `workflow.start_run`
- `referral.create_source`

Generated catalogs may also expose Elixir module-style names later.

## Capability Naming Convention

Capabilities use:

```text
context:action
```

Examples:

- `conversation:create`
- `artifact:approve`
- `staff_queue:review`
- `admin:kpi:view`
- `referral:create`

The capability policy v0 spec will define role mappings. This catalog names the capability each command must request.

## Idempotency

Every command requires an idempotency key.

V0 default:

- `commands.idempotency_key` is globally unique.
- Retrying the same command returns the first result and does not duplicate events.
- The command catalog may later scope idempotency by actor/target/command type if needed.

## Command Statuses

- `received`
- `authorized`
- `rejected`
- `validated`
- `handled`
- `failed`

Rejected or failed commands should preserve a validation/recovery reason without leaking secrets or private policy internals to unauthorized actors.

## V0 Command Summary

| Command | Context | Capability | Main Event | Workflow |
| --- | --- | --- | --- | --- |
| `identity.start_anonymous_session` | Identity | `anonymous_session:create` | `anonymous_session.started` | none |
| `identity.register_user` | Identity | `user:register` | `user.registered` | optional welcome/setup |
| `identity.login_user` | Identity | `user:login` | `credential.login_succeeded` | none |
| `identity.logout_session` | Identity | `user:logout` | `session.revoked` | none |
| `identity.convert_anonymous_session` | Identity | `anonymous_session:convert` | `anonymous_session.converted` | projection refresh |
| `identity.update_profile` | Identity | `profile:update` | `user.profile_updated` | none |
| `policy.assign_role` | Policy | `role:assign` | `role.assigned` | none |
| `policy.grant_capability` | Policy | `capability:grant` | `capability.granted` | none |
| `business_pack.approve_snapshot` | Business Packs | `business_pack:approve` | `runtime_snapshot.approved` | projection refresh |
| `referral.create_source` | Referrals | `referral:create` | `referral.source_created` | QR render optional |
| `referral.record_visit` | Referrals | `referral:record_visit` | `referral.link_used` | none |
| `conversation.start` | Conversations | `conversation:create` | `conversation.started` | none |
| `conversation.add_message` | Conversations | `conversation:message:create` | `conversation.message_added` | optional LLM response |
| `conversation.attach_to_user` | Conversations | `conversation:attach_user` | `conversation.attached_to_user` | projection refresh |
| `matter.create_opportunity` | Work Matters | `matter:create` | `work_matter.created` | qualification optional |
| `matter.update_qualification` | Work Matters | `matter:qualify` | `qualification.updated` | none |
| `matter.change_status` | Work Matters | `matter:status:update` | `work_matter.status_changed` | notification optional |
| `artifact.create` | Artifacts | `artifact:create` | `artifact.created` | generation optional |
| `artifact.create_version` | Artifacts | `artifact:version:create` | `artifact.version_created` | render optional |
| `artifact.validate_spec` | Artifacts | `artifact_spec:validate` | `artifact_spec.validated` | render optional |
| `artifact.apply_patch` | Artifacts | `artifact:patch:apply` | `artifact_patch.applied` | render optional |
| `artifact.request_review` | Artifacts | `artifact:review:request` | `artifact.review_requested` | staff notification |
| `artifact.approve_version` | Artifacts | `artifact:approve` | `artifact.approved` | render/notification |
| `artifact.publish_version` | Artifacts | `artifact:publish` | `artifact.published` | notification/outbox optional |
| `artifact.revert_version` | Artifacts | `artifact:version:revert` | `artifact.version_reverted` | render optional |
| `workflow.start_run` | Workflows | `workflow:start` | `workflow.started` | workflow run |
| `workflow.retry_job` | Workflows | `workflow:retry` | `workflow_job.retried` | workflow run |
| `workflow.cancel_run` | Workflows | `workflow:cancel` | `workflow.cancelled` | notification optional |
| `review.request_human_review` | Reviews | `review:request` | `review.requested` | staff queue |
| `review.record_decision` | Reviews | `review:decide` | `review.completed` | follow-up workflow |
| `handoff.create_packet` | Reviews | `handoff:create` | `handoff.requested` | staff notification |
| `handoff.assign_packet` | Reviews | `handoff:assign` | `handoff.assigned` | notification optional |
| `llm.create_prompt_packet` | LLM Gateway | `llm:prompt:create` | `prompt_packet.created` | model call optional |
| `llm.record_model_call` | LLM Gateway | `llm:model_call:record` | `model_call.completed` | usage ledger |
| `tool.invoke` | Tools | `tool:invoke` | `tool.invocation_requested` | tool job |
| `ledger.start_credit_action` | Ledgers | `credit_action:start` | `credit.estimated` | funding flow |
| `ledger.hold_credit` | Ledgers | `credit:hold` | `credit.hold_created` | none |
| `ledger.record_usage` | Ledgers | `usage:record` | `usage.tokens_recorded` | projection refresh |
| `notification.route` | Notifications | `notification:route` | `notification.routed` | outbox optional |
| `outbox.enqueue` | Notifications | `outbox:enqueue` | `outbox.entry_created` | delivery job |
| `file.attach` | Files | `file:attach` | `file.attached` | processing optional |
| `memory.refresh_summary` | Memory | `memory:refresh` | `memory_summary.refreshed` | none |
| `projection.rebuild` | Memory | `projection:rebuild` | `projection.rebuilt` | none |
| `recovery.start` | Recovery | `recovery:start` | `recovery.started` | recovery workflow |

## Identity Commands

### `identity.start_anonymous_session`

Purpose: create or resume a durable pre-login visitor identity.

Actor: anonymous/system.

Required capability: `anonymous_session:create`.

Target: none or existing anonymous session.

Required input:

- signed session token hash or request to create one
- source context ID when present
- user-agent/IP metadata in privacy-safe form
- expiry policy

Validation:

- Token hash is unique for new sessions.
- Existing session is active and not expired.
- Source context exists when supplied.

Events:

- `anonymous_session.started`
- `referral.link_used` when source context is present

Workflow:

- None.

Recovery:

- Expired sessions create a new session; do not reactivate expired rows silently.

Negative tests:

- Raw session token is never stored.
- Converted sessions cannot be reused as anonymous.

### `identity.register_user`

Purpose: create an authenticated account.

Actor: anonymous, staff, admin, or system invite flow.

Required capability: `user:register`.

Target: user.

Required input:

- email
- display name
- credential payload or external credential reference
- optional anonymous session ID to convert

Validation:

- Email normalizes to unique value.
- Credential meets policy.
- Anonymous session, if supplied, belongs to current visitor and is active.

Events:

- `user.registered`
- `credential.created`
- `anonymous_session.converted` when applicable

Workflow:

- Optional welcome/setup notification after event commit.

Recovery:

- Duplicate retry with same idempotency key returns created user.
- Failed credential creation rolls back user creation.

Negative tests:

- Duplicate email rejected.
- Registration does not leak password/secret into events.

### `identity.login_user`

Purpose: authenticate a user and create a session.

Actor: anonymous/user.

Required capability: `user:login`.

Target: user session.

Required input:

- credential identifier
- credential proof
- optional anonymous session ID for conversion after successful login

Validation:

- Credential is active.
- User is active.
- Proof verifies.

Events:

- `credential.login_succeeded`
- `credential.login_failed`
- `session.created`
- `anonymous_session.converted` when login converts a session

Workflow:

- None.

Recovery:

- Failed login does not reveal whether account exists.

Negative tests:

- Disabled users cannot log in.
- Converted anonymous session cannot attach to the wrong user.

### `identity.logout_session`

Purpose: revoke an authenticated session.

Actor: authenticated user/system.

Required capability: `user:logout`.

Target: user session.

Required input:

- session ID or token hash reference

Validation:

- Session exists and belongs to actor, unless admin/system revocation.

Events:

- `session.revoked`

Workflow:

- None.

Recovery:

- Repeated logout is idempotent.

### `identity.convert_anonymous_session`

Purpose: attach anonymous session, conversations, usage, and attribution to an authenticated account.

Actor: authenticated user/system after signup or login.

Required capability: `anonymous_session:convert`.

Target: anonymous session.

Required input:

- anonymous session ID
- user ID
- transfer policy

Validation:

- Anonymous session is active.
- User is authenticated.
- Session token proof matches current visitor.
- Session has not already converted to another user.

Events:

- `anonymous_session.converted`
- `conversation.attached_to_user`
- `attribution.converted`
- `usage.pre_conversion_attached`

Workflow:

- Projection refresh for dashboard/KPIs.

Recovery:

- If partial transfer fails, retry must be idempotent and preserve prior attachments.

Negative tests:

- Cannot convert an expired or hijacked anonymous session.

### `identity.update_profile`

Purpose: update user profile fields.

Actor: authenticated user, staff, admin.

Required capability: `profile:update`.

Target: user account/profile.

Required input:

- profile fields
- target user ID

Validation:

- Actor can update self or has admin/staff scope.
- Restricted fields such as role/status are not changed here.

Events:

- `user.profile_updated`

Workflow:

- None.

Negative tests:

- User cannot update another user's profile.
- Role cannot be escalated through profile payload.

## Policy And Business Pack Commands

### `policy.assign_role`

Purpose: assign or revoke a scoped role.

Actor: admin/owner.

Required capability: `role:assign`.

Target: user.

Required input:

- user ID
- role
- scope type and scope ID
- status

Validation:

- Actor can manage roles in scope.
- Role is recognized.
- Scope exists where applicable.

Events:

- `role.assigned`
- `role.revoked`

Workflow:

- Projection refresh for account/admin views.

Negative tests:

- Customer cannot grant self staff/admin.

### `policy.grant_capability`

Purpose: grant, revoke, or expire explicit capability access.

Actor: admin/owner/system policy workflow.

Required capability: `capability:grant`.

Target: subject receiving capability.

Required input:

- subject type and ID
- capability
- scope type and ID
- conditions
- expiry
- status

Validation:

- Capability is registered.
- Subject is valid.
- Grant does not violate non-overridable policy.

Events:

- `capability.granted`
- `capability.revoked`

Workflow:

- None.

Negative tests:

- Prompt/agent cannot grant itself runtime capability.

### `business_pack.approve_snapshot`

Purpose: approve and activate validated business-pack runtime behavior.

Actor: owner/admin.

Required capability: `business_pack:approve`.

Target: approved runtime snapshot.

Required input:

- business pack ID
- snapshot payload/hash
- approval artifact ID
- version metadata

Validation:

- Snapshot validates against pack schema.
- Approval artifact exists when customer/operator-visible behavior changes.
- Actor can approve this pack.

Events:

- `runtime_snapshot.validated`
- `runtime_snapshot.approved`
- `runtime_snapshot.activated`

Workflow:

- Projection/catalog refresh.

Recovery:

- Previous snapshot remains recoverable.

Negative tests:

- Editable source changes do not alter runtime behavior without this command.

## Referral Commands

### `referral.create_source`

Purpose: create a signed referral or QR source for a user, campaign, event, or page.

Actor: authenticated user, staff, admin.

Required capability: `referral:create`.

Target: referral source.

Required input:

- source type
- referrer user ID when applicable
- campaign/event/page context
- landing path

Validation:

- Actor may create referral source for self or managed campaign.
- Signed context contains no raw sensitive data.

Events:

- `referral.source_created`

Workflow:

- Optional QR render job.

Negative tests:

- User cannot create referral source credited to another user without permission.

### `referral.record_visit`

Purpose: record that a signed referral/QR source was used.

Actor: anonymous/system.

Required capability: `referral:record_visit`.

Target: referral source.

Required input:

- signed context
- anonymous session ID
- landing path

Validation:

- Signature/hash is valid.
- Referral source is active.

Events:

- `referral.link_used`
- `attribution.created`

Workflow:

- None.

Recovery:

- Duplicate visits with same session/source should not duplicate conversion credit.

## Conversation Commands

### `conversation.start`

Purpose: create a managed conversation.

Actor: anonymous, authenticated user, staff/admin.

Required capability: `conversation:create`.

Target: conversation.

Required input:

- business pack ID
- anonymous session or user ID
- source context ID when present
- initial title/context

Validation:

- Actor has a valid identity/session.
- Business pack is active.

Events:

- `conversation.started`

Workflow:

- None.

Negative tests:

- Anonymous visitor cannot create conversation without anonymous session.

### `conversation.add_message`

Purpose: add a customer, staff, system, assistant, workflow, or tool-result message.

Actor: anonymous, user, staff, agent, workflow, system.

Required capability: `conversation:message:create`.

Target: conversation.

Required input:

- conversation ID
- message type
- body or structured payload
- visibility
- optional prompt packet/tool reference

Validation:

- Actor may view/write to conversation.
- Visibility is allowed for actor type.
- Body or structured payload is present.

Events:

- `conversation.message_added`

Workflow:

- Optional LLM response workflow for user messages.
- Optional notification for staff/customer relevant messages.

Negative tests:

- Customer cannot write staff-internal messages.
- Message cannot bypass conversation ownership.

### `conversation.attach_to_user`

Purpose: attach a conversation to a user after registration/login or staff action.

Actor: system, authenticated user, staff/admin.

Required capability: `conversation:attach_user`.

Target: conversation.

Required input:

- conversation ID
- user ID
- anonymous session ID when conversion-related

Validation:

- Conversion proof or staff/admin authority exists.
- Conversation is not owned by another unrelated user.

Events:

- `conversation.attached_to_user`

Workflow:

- Projection refresh.

Negative tests:

- Cannot attach another visitor's anonymous conversation.

## Work Matter Commands

### `matter.create_opportunity`

Purpose: create the Consulting Starter Pack Opportunity work matter.

Actor: anonymous, customer, staff, system.

Required capability: `matter:create`.

Target: work matter.

Required input:

- business pack ID
- conversation ID
- source context ID
- owner/anonymous session reference
- initial qualification facts

Validation:

- Business pack supports `opportunity` matter type.
- Conversation exists and actor can access it.
- Duplicate matter check for conversation when applicable.

Events:

- `work_matter.created`
- `work_matter.conversation_attached`

Workflow:

- Optional qualification or opportunity briefing workflow.

Negative tests:

- Customer cannot create matter under another customer's conversation.

### `matter.update_qualification`

Purpose: create or update a qualification profile.

Actor: customer, staff, agent/workflow, system.

Required capability: `matter:qualify`.

Target: qualification profile/work matter.

Required input:

- work matter ID
- fit, urgency, authority, budget, readiness, risk, missing facts, recommendation
- source event IDs

Validation:

- Actor can update this matter.
- Staff/internal notes are separated from customer-visible payload.

Events:

- `qualification.created`
- `qualification.updated`

Workflow:

- None, unless update triggers review/notification.

Negative tests:

- Staff-internal risk note does not render in customer briefing.

### `matter.change_status`

Purpose: change work matter lifecycle status.

Actor: customer, staff, admin, system/workflow.

Required capability: `matter:status:update`.

Target: work matter.

Required input:

- work matter ID
- from status
- to status
- reason

Validation:

- Current status matches expected from status.
- Transition is allowed by matter type and role.
- Required artifact/review state exists for consequential transitions.

Events:

- `work_matter.status_changed`

Workflow:

- Notification optional.
- Staff queue projection update.

Negative tests:

- Customer cannot skip from draft to staff-approved offer.

## Artifact Commands

### `artifact.create`

Purpose: create an artifact shell such as Opportunity Briefing or Proposal.

Actor: customer, staff, agent/workflow, system.

Required capability: `artifact:create`.

Target: artifact.

Required input:

- artifact type
- business pack ID
- work matter ID
- conversation ID
- origin
- initial visibility/review status

Validation:

- Actor can create artifact for matter.
- Artifact type is allowed by business pack.

Events:

- `artifact.created`

Workflow:

- Optional generation workflow.

Negative tests:

- Artifact cannot be created for inaccessible matter.

### `artifact.create_version`

Purpose: create a new immutable artifact version.

Actor: staff, customer, workflow, system.

Required capability: `artifact:version:create`.

Target: artifact.

Required input:

- artifact ID
- base version ID when applicable
- created-from reason
- spec ID or spec payload
- summary of changes

Validation:

- Base version exists and is current when required.
- Actor can revise this artifact.
- Spec validates or is marked draft pending validation.

Events:

- `artifact.version_created`
- `artifact_spec.versioned` when applicable

Workflow:

- Optional render target generation.

Negative tests:

- Version number conflict fails.

### `artifact.validate_spec`

Purpose: validate an Artifact Spec before render/approval.

Actor: workflow, system, staff.

Required capability: `artifact_spec:validate`.

Target: artifact spec.

Required input:

- artifact spec ID or payload
- schema version
- business pack ID

Validation:

- Section types are registered.
- Links resolve through registry.
- Visibility rules are valid.
- Protected actions are declared but not executed.

Events:

- `artifact_spec.validated`
- `artifact_spec.rejected`

Workflow:

- Render workflow may start after validation.

Negative tests:

- Unsafe links fail.
- Hidden/internal fields cannot render to customer target.

### `artifact.apply_patch`

Purpose: apply a small validated change to an artifact version/spec.

Actor: customer, staff, agent/workflow.

Required capability: `artifact:patch:apply`.

Target: artifact/version.

Required input:

- artifact ID
- base version ID
- patch operations
- affected paths
- reason
- review requirement

Validation:

- Base version is current or mergeable.
- Patch operations are valid.
- Patch does not bypass review for money/risk/boundary/professional claims.

Events:

- `artifact_patch.proposed`
- `artifact_patch.applied`
- `artifact.version_created`

Workflow:

- Render target refresh optional.
- Review workflow required for consequential patches.

Negative tests:

- Stale patches fail.
- Approved/published artifact cannot be silently changed.

### `artifact.request_review`

Purpose: request quality or human review for an artifact version.

Actor: customer, staff, workflow, system.

Required capability: `artifact:review:request`.

Target: artifact version.

Required input:

- artifact ID
- artifact version ID
- review type
- reason
- risk/missing fact summary

Validation:

- Version exists.
- Actor can request review.
- Review type is registered.

Events:

- `artifact.review_requested`
- `review.requested`

Workflow:

- Staff queue notification.

Negative tests:

- Review request cannot target nonexistent/stale version.

### `artifact.approve_version`

Purpose: approve a specific artifact version.

Actor: staff/admin/owner depending on policy.

Required capability: `artifact:approve`.

Target: artifact version.

Required input:

- artifact ID
- artifact version ID
- approval decision/reference
- review decision ID when required

Validation:

- Actor can approve.
- Version exists and is reviewable.
- Required quality/human reviews are complete.

Events:

- `artifact.approved`
- `artifact.version_approved`

Workflow:

- Render/notification workflow optional.

Negative tests:

- Customer cannot approve staff-only offer.
- Approval does not apply to other versions.

### `artifact.publish_version`

Purpose: make an artifact version visible/shareable for a target audience.

Actor: staff/admin/system after approval.

Required capability: `artifact:publish`.

Target: artifact version/render target.

Required input:

- artifact ID
- version ID
- publication target/audience
- render target IDs

Validation:

- Version is approved or explicitly allowed by policy.
- Render targets respect audience visibility.

Events:

- `artifact.published`
- `render_target.published`

Workflow:

- Notification/outbox optional.

Negative tests:

- Customer publication target cannot include staff-only fields.

### `artifact.revert_version`

Purpose: create a new version from a previous version.

Actor: staff/admin; customer only when policy allows customer-safe version resubmission.

Required capability: `artifact:version:revert`.

Target: artifact.

Required input:

- artifact ID
- source version ID
- reason

Validation:

- Source version exists.
- Actor can view/revert source version.
- Artifact is not final/locked unless policy permits.

Events:

- `artifact.version_reverted`
- `artifact.version_created`

Workflow:

- Render refresh optional.

Negative tests:

- Revert cannot erase intervening versions.

## Workflow, Review, And Handoff Commands

### `workflow.start_run`

Purpose: start durable async work.

Actor: command handler, staff, system.

Required capability: `workflow:start`.

Target: workflow run.

Required input:

- workflow type
- target references
- input payload
- dependencies
- notification policy
- credit action ID when relevant

Validation:

- Workflow type registered.
- Required target entities exist.
- Credit hold exists when required.

Events:

- `workflow.started`

Workflow:

- Creates workflow run/jobs.

Negative tests:

- Workflow cannot start expensive work without required funding/policy.

### `workflow.retry_job`

Purpose: retry a failed job when safe.

Actor: staff/admin/system.

Required capability: `workflow:retry`.

Target: workflow job.

Required input:

- workflow job ID
- reason

Validation:

- Job is retryable.
- Retry limit not exceeded unless admin override.

Events:

- `workflow_job.retried`

Workflow:

- Requeues job.

Negative tests:

- Non-idempotent job cannot retry without recovery plan.

### `workflow.cancel_run`

Purpose: cancel or stop workflow.

Actor: customer, staff/admin/system depending on workflow.

Required capability: `workflow:cancel`.

Target: workflow run.

Required input:

- workflow run ID
- reason

Validation:

- Workflow is cancellable.
- Actor can cancel in scope.

Events:

- `workflow.cancelled`

Workflow:

- Notification/recovery optional.

### `review.request_human_review`

Purpose: create a human review pit stop.

Actor: customer, staff, workflow, system.

Required capability: `review:request`.

Target: artifact, matter, workflow, or handoff packet.

Required input:

- target type and ID
- review type
- reason
- urgency/risk flags

Validation:

- Target exists.
- Review is allowed/required.

Events:

- `review.requested`

Workflow:

- Staff queue and notification.

### `review.record_decision`

Purpose: record review outcome.

Actor: staff/admin/owner.

Required capability: `review:decide`.

Target: review decision target.

Required input:

- target type and ID
- decision
- reason
- required changes
- visibility

Validation:

- Actor can decide this review type.
- Decision is valid for target state.

Events:

- `review.completed`
- follow-up domain event such as `artifact.approved` when command also performs approval

Workflow:

- Follow-up notification or revision workflow.

Negative tests:

- Customer-visible output does not expose internal review notes.

### `handoff.create_packet`

Purpose: prepare human/operator context packet.

Actor: customer, staff, workflow, system.

Required capability: `handoff:create`.

Target: handoff packet.

Required input:

- conversation ID
- matter/artifact references
- summary
- risk/missing facts
- customer message/callback preference
- recommended human action

Validation:

- Actor can request handoff.
- Packet visibility payload separates customer/staff data.

Events:

- `handoff.requested`

Workflow:

- Staff notification.

### `handoff.assign_packet`

Purpose: assign handoff/review packet to staff.

Actor: staff/admin/system.

Required capability: `handoff:assign`.

Target: handoff packet.

Required input:

- packet ID
- assigned user ID

Validation:

- Staff user can receive assignment.
- Packet is assignable.

Events:

- `handoff.assigned`

Workflow:

- Notification optional.

## LLM And Tool Commands

### `llm.create_prompt_packet`

Purpose: assemble governed prompt context before model call.

Actor: workflow/system.

Required capability: `llm:prompt:create`.

Target: prompt packet.

Required input:

- conversation/target references
- slot manifest
- output contract
- capability context
- privacy class
- generation level
- token/cost budget

Validation:

- Capability context matches runtime policy.
- Privacy preflight passes.
- Output contract is registered.
- Provider secrets are not in payload.

Events:

- `prompt_packet.created`
- `prompt_packet.rejected_by_policy`

Workflow:

- Optional model call job.

Negative tests:

- No raw API keys/secrets enter prompt packet.

### `llm.record_model_call`

Purpose: record model call result and usage.

Actor: LLM adapter/system.

Required capability: `llm:model_call:record`.

Target: model call.

Required input:

- prompt packet ID
- provider/model/adapter
- token counts
- cost estimate/actual cost
- response reference
- status/error

Validation:

- Prompt packet exists.
- Token/cost values are non-negative.

Events:

- `model_call.completed`
- `model_call.failed`
- `usage.tokens_recorded`
- `usage.cost_recorded`

Workflow:

- Usage ledger/projection refresh.

Negative tests:

- Adapter cannot write artifact state directly.

### `tool.invoke`

Purpose: request a deterministic or external tool invocation.

Actor: workflow/system/agent through approved path.

Required capability: `tool:invoke`.

Target: tool invocation.

Required input:

- tool name/type
- input payload
- target references
- workflow/prompt reference when applicable

Validation:

- Tool is registered.
- Actor/workflow has tool capability.
- Input payload validates.

Events:

- `tool.invocation_requested`
- `tool.invocation_completed`
- `tool.invocation_failed`

Workflow:

- Tool job or synchronous deterministic call depending on tool type.

Negative tests:

- Proposal math cannot be accepted from model prose without deterministic tool output.

## Ledger Commands

### `ledger.start_credit_action`

Purpose: estimate/start funded business action.

Actor: customer, staff, admin, workflow.

Required capability: `credit_action:start`.

Target: credit action.

Required input:

- business pack ID
- conversation/matter/artifact/workflow target
- estimated credit cost
- payer/sponsor
- disclosure requirement

Validation:

- Actor can request funded action.
- Estimate exists before expensive work.
- Sponsorship policy is valid.

Events:

- `credit.estimated`

Workflow:

- Funding hold workflow optional.

### `ledger.hold_credit`

Purpose: hold credits/subsidy/sponsorship before expensive work.

Actor: customer, staff/admin/system.

Required capability: `credit:hold`.

Target: credit action.

Required input:

- credit action ID
- hold amount
- payer/sponsor reference

Validation:

- Credit action is estimable/approvable.
- Payer or sponsor has authority.

Events:

- `credit.hold_created`

Workflow:

- Starts funded workflow when applicable.

Negative tests:

- Expensive workflow cannot start without required hold.

### `ledger.record_usage`

Purpose: record token, cost, work, value, or referral metrics.

Actor: system/workflow/adapter.

Required capability: `usage:record`.

Target: usage metric.

Required input:

- usage type
- metric name/value/unit
- user/anonymous/conversation/matter refs
- source event ID
- pre-conversion flag

Validation:

- Metric value is valid.
- Source event exists when required.
- User/anonymous references are consistent.

Events:

- `usage.tokens_recorded`
- `usage.cost_recorded`
- `usage.work_recorded`
- `usage.value_recorded`

Workflow:

- KPI projection refresh.

Negative tests:

- Pre-conversion usage is not lost on signup.

## Notification, File, Projection, And Recovery Commands

### `notification.route`

Purpose: route an event-backed notification.

Actor: system/workflow.

Required capability: `notification:route`.

Target: notification.

Required input:

- source event ID
- recipient
- destination
- priority
- message summary
- action required
- related references

Validation:

- Routing policy permits destination.
- Recipient can view message summary.

Events:

- `notification.routed`

Workflow:

- Outbox enqueue optional.

Negative tests:

- Staff-only summary does not route to customer.

### `outbox.enqueue`

Purpose: stage external side effect after events commit.

Actor: system/workflow.

Required capability: `outbox:enqueue`.

Target: outbox entry.

Required input:

- source event ID
- destination type
- recipient reference
- payload reference/payload

Validation:

- Source event exists.
- Payload visibility policy allows external delivery.

Events:

- `outbox.entry_created`

Workflow:

- Delivery job.

Negative tests:

- Command handlers do not send external messages directly.

### `file.attach`

Purpose: attach uploaded/generated file to conversation, matter, or artifact.

Actor: customer, staff, workflow/system.

Required capability: `file:attach`.

Target: file asset.

Required input:

- file asset ID or upload metadata
- target type and ID
- privacy class

Validation:

- Actor can access target.
- File privacy is equal or stricter than target.

Events:

- `file.attached`

Workflow:

- File processing/OCR optional.

### `memory.refresh_summary`

Purpose: refresh compact memory summary for conversation, matter, user, relationship, or artifact.

Actor: workflow/system/staff.

Required capability: `memory:refresh`.

Target: memory summary.

Required input:

- subject type and ID
- source event/artifact refs
- summary type

Validation:

- Actor/system can read sources.
- Summary privacy class is at least as restrictive as sources.

Events:

- `memory_summary.refreshed`

Workflow:

- None or summarization workflow.

### `projection.rebuild`

Purpose: rebuild a projection from events and references.

Actor: system/admin.

Required capability: `projection:rebuild`.

Target: projection.

Required input:

- projection type
- source aggregate type and ID
- target sequence

Validation:

- Projection type is registered.
- Actor/system can rebuild projection.

Events:

- `projection.rebuilt`

Workflow:

- None or background rebuild.

### `recovery.start`

Purpose: begin retry, compensation, rollback, quarantine, or manual repair.

Actor: staff/admin/system.

Required capability: `recovery:start`.

Target: recovery record.

Required input:

- recovery type
- target type and ID
- reason
- source event ID
- recovery plan

Validation:

- Actor can perform recovery type.
- Target exists.
- Recovery plan is compatible with target state.

Events:

- `recovery.started`

Workflow:

- Recovery workflow when required.

Negative tests:

- Recovery does not delete history.

## First Demo Command Trace

The Consulting Starter Pack golden path should use this command chain:

```text
identity.start_anonymous_session
-> referral.record_visit
-> conversation.start
-> conversation.add_message
-> llm.create_prompt_packet
-> llm.record_model_call
-> ledger.record_usage
-> matter.create_opportunity
-> matter.update_qualification
-> artifact.create
-> artifact.create_version
-> artifact.validate_spec
-> artifact.request_review
-> review.request_human_review
-> review.record_decision
-> artifact.approve_version
-> artifact.publish_version
-> notification.route
-> identity.register_user or identity.login_user
-> identity.convert_anonymous_session
-> projection.rebuild
```

The order may vary slightly in implementation, but every state change must map to a command and event.

## Global Positive Tests

- Every command requires an idempotency key.
- Every handled command writes at least one event or records a no-op/rejection reason.
- Every command checks a named capability.
- Retrying a command with the same idempotency key does not duplicate domain effects.
- Command handlers can run with fake model/tool/notification adapters.
- Customer dashboard and staff queue projections can be rebuilt from command-caused events.

## Global Negative Tests

- Missing capability rejects protected commands.
- Invalid target state rejects command.
- Stale artifact version rejects patch/review/approval commands.
- Model providers cannot be called from command handlers.
- External side effects cannot occur inside command transactions.
- A command cannot smuggle role/capability escalation in generic payload.
- Customer actors cannot access another customer's matter, conversation, artifact, usage, or referral data.

## Open Questions

- Should v0 command handlers be one module per bounded context, one module per command, or generated from this catalog into behaviours?
- Should command records be inserted before or after authorization for rejected command audit?
- Should failed authorization write full command rows, redacted command rows, or separate security audit events?
- Should `llm.record_model_call` be a command, an adapter callback, or an event-only append path?
- Should projection rebuilds be commands, workflow jobs, or both?

## Next Spec

The next Phase 1 packet is [event-catalog-v0.md](event-catalog-v0.md).
