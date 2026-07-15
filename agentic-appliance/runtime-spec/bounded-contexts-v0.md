# Bounded Contexts V0

## Purpose

Define the first runtime boundaries for the Elixir/Phoenix Agentic Business Appliance.

Bounded contexts keep the system understandable as AI agents add code. Each context owns a clear part of the model, exposes commands or application services, writes events for durable changes, and avoids direct mutation of another context.

## Non-Goals

- This is not the final Elixir module tree.
- This is not the SQLite schema.
- This does not list every command or event.
- This does not define every UI route.
- This does not freeze future business-pack extension points.

Those details belong in later Phase 1 specs and the Elixir runtime skeleton.

## Source Docs

- [README.md](README.md)
- [data-dictionary-v0.md](data-dictionary-v0.md)
- [../FRAMEWORK-SHAPE.md](../FRAMEWORK-SHAPE.md)
- [../architecture/overview.md](../architecture/overview.md)
- [../software-design/clean-architecture.md](../software-design/clean-architecture.md)
- [../software-design/domain-driven-design.md](../software-design/domain-driven-design.md)
- [../software-design/ports-and-adapters.md](../software-design/ports-and-adapters.md)
- [../software-design/command-event-workflow.md](../software-design/command-event-workflow.md)
- [../software-design/design-pattern-map.md](../software-design/design-pattern-map.md)

## Architectural Rule

Every important runtime action follows:

```text
command
-> authorize capability
-> validate input
-> domain change
-> event
-> projection
-> workflow/job when needed
-> notification/outbox when needed
-> recovery
```

Contexts communicate through commands, events, read-model queries, and explicit application services. They do not reach into each other's tables or mutate each other's state directly.

## Layer Rule

Dependencies point inward.

```text
Presentation / LiveView / Controllers
-> Application services / command handlers
-> Domain rules and policies
-> Ports
-> Infrastructure adapters
```

Phoenix, LiveView, SQLite/Ecto, OpenAI SDKs, email clients, QR libraries, and external APIs are outer-layer concerns. Domain rules should be testable without live external services.

## Candidate Elixir Context Names

These names are guidance for the runtime skeleton, not a final commitment.

| Runtime Area | Candidate Context | Owns |
| --- | --- | --- |
| Identity | `Appliance.Identity` | users, credentials, anonymous sessions |
| Capability / Policy | `Appliance.Policy` | roles, capability grants, policy checks |
| Business Packs | `Appliance.BusinessPacks` | pack source references, approved runtime snapshots |
| Conversation | `Appliance.Conversations` | managed conversations, messages, chat projections |
| Work Matter | `Appliance.Matters` | opportunities, estate cases, qualification profiles |
| Artifact | `Appliance.Artifacts` | artifacts, versions, specs, patches, render targets |
| Workflow | `Appliance.Workflows` | workflow runs, jobs, queue state, progress |
| Review / Handoff | `Appliance.Reviews` | review decisions, handoff packets, pit stops |
| LLM Gateway / Prompt | `Appliance.LLM` | prompt packets, model calls, generation routing |
| Tools / Ports | `Appliance.Tools` | deterministic tools, external tool invocation records |
| Ledgers / KPIs | `Appliance.Ledgers` | credit, usage, cost, work, value records |
| Referral / Attribution | `Appliance.Referrals` | referral sources, QR context, attribution records |
| Notification / Outbox | `Appliance.Notifications` | notifications, in-app inbox, external outbox entries |
| Files / Privacy | `Appliance.Files` | file assets, privacy classifications, processing status |
| Memory / Projections | `Appliance.Memory` | memory summaries, graph projections, generated read models |
| Recovery | `Appliance.Recovery` | recovery records, compensation, quarantine, replay guidance |
| Presentation | `ApplianceWeb` | pages, LiveViews, components, controllers |

## Context Map

### Identity

Owns:

- User Account
- Credential
- Anonymous Session
- Actor resolution

Responsibilities:

- Register and authenticate users.
- Manage credentials without exposing secrets.
- Maintain anonymous sessions before login.
- Convert anonymous sessions to authenticated accounts.
- Resolve actors for commands and events.

Does not own:

- Authorization decisions beyond identity facts.
- Conversation content.
- Business-pack policy.
- Token/cost analytics.

Collaborates with:

- Policy for capability checks.
- Conversations for anonymous-to-user transfer.
- Referrals for attribution transfer.
- Ledgers for token-before-conversion KPIs.

Main events:

- `anonymous_session.started`
- `anonymous_session.converted`
- `user.registered`
- `credential.created`
- `credential.login_succeeded`
- `credential.login_failed`

Testing focus:

- Anonymous session tokens are not stored raw.
- Converted sessions cannot be hijacked.
- Login failures do not leak account existence.
- Disabled users cannot perform protected actions.

### Policy / Capability

Owns:

- Role Assignment
- Capability Grant
- Policy evaluation rules
- Capability-aware prompt summary

Responsibilities:

- Decide whether an actor can perform a command.
- Define protected actions for anonymous, customer, staff, admin, owner, dev tester, agents, workflows, and tools.
- Produce a prompt-safe capability summary for LLM calls.
- Keep prompt capability context aligned with runtime authorization.

Does not own:

- User credentials.
- Business artifact lifecycle.
- UI routing.

Collaborates with:

- Every command handler.
- LLM Gateway for capability-aware prompting.
- Business Packs for pack-specific policy defaults.

Main events:

- `role.assigned`
- `role.revoked`
- `capability.granted`
- `capability.revoked`
- `capability.checked`

Testing focus:

- Missing capability rejects protected commands.
- Prompt context never grants more than runtime policy.
- Dev tester account switching is limited to development mode.

### Business Packs

Owns:

- Business Pack
- Approved Runtime Snapshot
- Pack-specific templates, workflows, prompt slots, examples, and tests.

Responsibilities:

- Keep Consulting Starter Pack as the default business pack.
- Keep Legacy Defenders as the hard vertical proof.
- Validate editable source material into approved runtime snapshots.
- Provide pack-specific terms, templates, workflows, and policies without forking core runtime.

Does not own:

- Core command/event infrastructure.
- User credentials.
- Provider adapters.

Collaborates with:

- Artifacts for artifact templates and render rules.
- Policy for pack-specific capabilities.
- LLM Gateway for prompt slots.
- Workflows for pack-specific workflow definitions.

Main events:

- `business_pack.created`
- `business_pack.source_updated`
- `runtime_snapshot.validated`
- `runtime_snapshot.approved`
- `runtime_snapshot.activated`

Testing focus:

- Unapproved source changes do not affect live runtime behavior.
- Pack-specific language does not leak into framework core.
- Approved snapshots remain replayable and recoverable.

### Conversations

Owns:

- Managed Conversation
- Conversation Message
- Chat history projections
- Conversation summaries

Responsibilities:

- Maintain durable relationship threads.
- Store visible and internal messages with visibility rules.
- Attach conversations to anonymous sessions, user accounts, and work matters.
- Support shared full-screen and FAB chat surfaces.

Does not own:

- Artifact versioning.
- Work matter lifecycle.
- Model provider calls.
- Authorization policy.

Collaborates with:

- Identity for anonymous/user ownership.
- Matters for work matter linkage.
- Artifacts for artifact-linked chat actions.
- LLM Gateway for model-generated messages.
- Notifications for chat-relevant updates.

Main events:

- `conversation.started`
- `conversation.message_added`
- `conversation.attached_to_user`
- `conversation.attached_to_matter`
- `conversation.closed`

Testing focus:

- Anonymous conversation transfer preserves history.
- Staff/internal messages do not render to customer chat.
- Chat actions route through commands/events.

### Work Matters

Owns:

- Work Matter
- Qualification Profile
- Matter status projection

Responsibilities:

- Represent durable business subjects: Consulting Opportunity, Legacy EstateCase, BusinessSetupMatter, and future pack-specific matters.
- Attach conversations, artifacts, files, workflows, handoffs, credits, referrals, and notifications to the correct subject.
- Track qualification, status, risk flags, and missing facts.

Does not own:

- Artifact content.
- Conversation message storage.
- Workflow execution internals.

Collaborates with:

- Conversations for intake.
- Artifacts for briefings/proposals.
- Referrals for source context.
- Reviews for staff queue and pit stops.
- Ledgers for matter-level KPIs.

Main events:

- `work_matter.created`
- `work_matter.updated`
- `work_matter.status_changed`
- `qualification.created`
- `qualification.updated`

Testing focus:

- Matter projection can replay from events and references.
- Customer cannot access another customer's matter.
- Status transitions reject invalid negotiation flow changes.

### Artifacts

Owns:

- Artifact
- Artifact Version
- Artifact Spec
- Artifact Patch
- Render Target

Responsibilities:

- Validate structured artifact specs.
- Version artifacts.
- Apply safe patches.
- Generate render targets from approved or allowed specs.
- Preserve approval, publication, and archive history.

Does not own:

- Chat transcript storage.
- Model generation.
- External side effects.
- Customer identity.

Collaborates with:

- Work Matters for subject linkage.
- LLM Gateway for generated specs and patches.
- Workflows for large generation/regeneration.
- Reviews for approval and pit stops.
- Policy for action visibility and protected actions.

Main events:

- `artifact.created`
- `artifact.version_created`
- `artifact_spec.validated`
- `artifact_patch.applied`
- `render_target.generated`
- `artifact.approved`
- `artifact.published`

Testing focus:

- Specs reject invalid sections and unsafe links.
- Patches against stale versions fail.
- Customer render targets hide internal notes, admin costs, and secrets.
- Revert creates a new version instead of erasing history.

### Workflows

Owns:

- Workflow Run
- Workflow Job
- Queue state
- Progress state

Responsibilities:

- Run durable async work.
- Coordinate deterministic steps, LLM jobs, tool jobs, QA jobs, and human waits.
- Enforce dependencies, retries, progress events, and recovery hooks.
- Keep long-running quote/proposal work out of request/response chat latency.

Does not own:

- Artifact validation rules.
- Model provider details.
- Notification delivery implementation.

Collaborates with:

- Commands/events to start and record work.
- Artifacts for generation and patch targets.
- LLM Gateway for model jobs.
- Tools for deterministic and external work.
- Reviews for human pit stops.
- Notifications for progress routing.
- Recovery for failed or partial workflows.

Main events:

- `workflow.started`
- `workflow.step_started`
- `workflow.step_completed`
- `workflow.waiting_for_human`
- `workflow.succeeded`
- `workflow.failed`
- `workflow.recovering`

Testing focus:

- Workflow progress is visible.
- Safe retries are idempotent.
- Failed steps do not silently lose work.
- Human waits do not block unrelated jobs.

### Reviews / Handoff

Owns:

- Review Decision
- Qualified Handoff Packet
- Human review queue projections when they are review-specific

Responsibilities:

- Represent pit stops.
- Route consequential decisions to staff/humans.
- Record why review was required and what decision was made.
- Prepare context packets for staff, callbacks, and human operator action.

Does not own:

- The artifact itself.
- Staff identity.
- Notification transport.

Collaborates with:

- Artifacts for artifact review and approval.
- Work Matters for queue context.
- Notifications for customer/staff awareness.
- Policy for who may review.

Main events:

- `review.requested`
- `review.completed`
- `handoff.requested`
- `handoff.assigned`
- `handoff.closed`

Testing focus:

- Consequential work cannot proceed when review is required.
- Handoff packets preserve context without leaking hidden fields.
- Review decisions attach to the exact artifact/version/workflow target.

### LLM Gateway / Prompt

Owns:

- Prompt Packet
- Model Call
- Provider/model routing decision
- Context Budget Router decision records

Responsibilities:

- Centralize all model calls.
- Assemble prompt packets from governed slots.
- Apply privacy preflight and output checks.
- Record tokens, cost, provenance, eval hooks, and output contracts.
- Use fake adapters for tests and real adapters for dev/prod configuration.

Does not own:

- Business state mutation.
- Artifact approval.
- Tool side effects outside approved ports.

Collaborates with:

- Policy for capability-aware prompt context.
- Privacy/Files for sensitive data handling.
- Business Packs for prompt slots and boundaries.
- Artifacts for output contracts.
- Ledgers for usage/cost events.

Main events:

- `prompt_packet.created`
- `prompt_packet.sent`
- `prompt_packet.rejected_by_policy`
- `model_call.started`
- `model_call.completed`
- `model_call.failed`
- `usage.tokens_recorded`

Testing focus:

- No model call happens without a Prompt Packet.
- Secrets do not enter prompts.
- Fake adapter supports deterministic application tests.
- Model output cannot mutate state except through validated commands/specs/patches.

### Tools / Ports

Owns:

- Tool Invocation
- Tool registry entries
- Port contracts for deterministic and external tools

Responsibilities:

- Provide deterministic math and quote calculations.
- Provide adapter boundaries for external APIs such as eBay later.
- Record tool input/output references, cost, and failure state.
- Keep vendor quirks outside domain/application logic.

Does not own:

- Command authorization policy.
- Artifact lifecycle.
- External side-effect delivery outside outbox.

Collaborates with:

- Workflows for async tool jobs.
- LLM Gateway when model output requests a tool.
- Ledgers for cost/value tracking.
- Recovery for failed external tools.

Main events:

- `tool.invocation_requested`
- `tool.invocation_completed`
- `tool.invocation_failed`

Testing focus:

- Proposal math is deterministic.
- External API failures are recoverable.
- Tool adapters obey port contracts.

### Ledgers / KPIs

Owns:

- Credit Action
- Usage Metric
- AI Cost Ledger records
- Work Ledger records
- Value Ledger records
- KPI projections

Responsibilities:

- Track credits, holds, burns, refunds, subsidies, sponsorships, provider cost, token usage, work produced, and value signals.
- Maintain global, per-user, per-matter, and pre-conversion usage KPIs.
- Keep actual AI cost separate from customer-visible value.

Does not own:

- Model calls themselves.
- Referral source creation.
- Proposal content.

Collaborates with:

- LLM Gateway for tokens/cost.
- Workflows for work produced.
- Referrals for referral KPIs.
- Artifacts for value-producing deliverables.
- Admin projections for KPI displays.

Main events:

- `credit.estimated`
- `credit.hold_created`
- `credit.burned`
- `credit.refunded`
- `usage.tokens_recorded`
- `usage.cost_recorded`
- `usage.work_recorded`
- `usage.value_recorded`

Testing focus:

- Token usage before conversion remains attributable after signup.
- Customers cannot view other users' metrics.
- Expensive work does not run before required credit hold.

### Referrals / Attribution

Owns:

- Referral Source
- Attribution Record
- QR/referral context records

Responsibilities:

- Generate signed referral/QR context for any eligible user.
- Attach source context to anonymous sessions, conversations, matters, and conversions.
- Support user-visible referral performance and admin aggregate KPIs.

Does not own:

- User identity beyond references.
- Token usage metrics.
- Campaign billing rules beyond attribution facts.

Collaborates with:

- Identity for user/referrer lookup.
- Conversations and Matters for source attachment.
- Ledgers for referral KPIs and credit.
- Policy for who can generate or inspect referral data.

Main events:

- `referral.source_created`
- `referral.link_used`
- `referral.attributed`
- `attribution.created`
- `attribution.converted`
- `attribution.credited`

Testing focus:

- Signed context does not expose sensitive raw data.
- Attribution survives anonymous-to-auth conversion.
- Users see only their own referral performance.

### Notifications / Outbox

Owns:

- Notification
- Outbox Entry
- In-app inbox projections

Responsibilities:

- Route event-backed updates to inline status, bell/inbox, chat mention, owner console, human inbox, or external outbox.
- Avoid flooding chat with irrelevant workflow details.
- Stage external effects such as email/SMS/webhook/calendar through the outbox.

Does not own:

- Workflow state.
- External provider SDK details beyond adapters.
- Review decisions.

Collaborates with:

- Workflows for progress updates.
- Reviews for staff/customer review events.
- Policy for routing and visibility.
- Outbox adapters for external delivery.

Main events:

- `notification.routed`
- `notification.delivered`
- `notification.read`
- `notification.failed`
- `outbox.entry_created`
- `outbox.delivery_succeeded`
- `outbox.delivery_failed`

Testing focus:

- Notifications respect policy and preference.
- Command handlers do not send external messages directly.
- Failed outbox entries can retry or compensate.

### Files / Privacy

Owns:

- File Asset
- File processing status
- Privacy classification helpers
- Privacy preflight support for prompts and render targets

Responsibilities:

- Store uploaded/generated file metadata.
- Enforce access through owning conversation/matter/artifact plus stricter file privacy.
- Support privacy checks before model calls and render output.
- Avoid raw path leakage in artifacts and prompts.

Does not own:

- Artifact structure.
- Model prompt assembly.
- Domain policy decisions beyond privacy helpers.

Collaborates with:

- Conversations, Matters, and Artifacts for file attachment.
- LLM Gateway for privacy preflight.
- Tools for OCR/document extraction later.

Main events:

- `file.uploaded`
- `file.processed`
- `file.attached`
- `file.quarantined`

Testing focus:

- Files inherit or tighten owning access rules.
- Sensitive files are not passed into prompts without policy approval.
- Generated artifacts reference files by ID, not raw file paths.

### Memory / Projections

Owns:

- Memory Summary
- Projection
- Generated read models for dashboards, queues, generated docs, and recovery views

Responsibilities:

- Build compact memory from events, conversations, artifacts, and files.
- Build UI/read projections from event ledger entries.
- Mark projections stale and rebuildable.
- Support generated catalogs for future coding agents.

Does not own:

- Source-of-truth events.
- Raw chat transcript mutation.
- Authorization policy, though projections must carry visibility metadata.

Collaborates with:

- Event Ledger for source facts.
- Conversations for summaries.
- Matters and Artifacts for dashboard/read models.
- Policy for projection visibility.

Main events:

- `memory_summary.created`
- `memory_summary.refreshed`
- `memory_summary.invalidated`
- projection updates derived from source events

Testing focus:

- Projections can rebuild from events and artifact/file references.
- Memory summaries do not replace source facts.
- Stale projections are detected.

### Recovery

Owns:

- Recovery Record
- Compensation and quarantine records
- Recovery views and drills

Responsibilities:

- Record retries, compensation, rollback-to-snapshot, quarantine, and manual review.
- Preserve audit history when business actions fail or need repair.
- Define recovery guidance for workflows, outbox effects, snapshots, and projections.

Does not own:

- Primary domain lifecycle of each context.
- External provider implementation.

Collaborates with:

- Event Ledger for source facts.
- Workflows for failed jobs.
- Outbox for failed external side effects.
- Business Packs for snapshot rollback.
- Artifacts for version revert.

Main events:

- `recovery.started`
- `recovery.completed`
- `recovery.failed`

Testing focus:

- Recovery does not delete history.
- Failed workflow/outbox scenarios are inspectable.
- Revert/compensation writes new events.

### Presentation

Owns:

- Phoenix routes, controllers, LiveViews, components, layouts, and UI state.

Responsibilities:

- Render entry points for Framework, Consulting Starter Pack, and Legacy Defenders.
- Provide shared full-screen chat and FAB chat surfaces.
- Render customer dashboard, staff queue, admin KPI view, proposal pages, docs footer links, and review surfaces.
- Send user actions as commands.

Does not own:

- Domain state mutation.
- Model calls.
- Authorization beyond calling policy/context APIs.

Collaborates with:

- All application contexts through explicit APIs.

Testing focus:

- UI actions route through commands/events.
- Mobile-first screens do not hide critical actions.
- Role/account switching works only in development/test mode.

## Cross-Context Ownership Rules

| Rule | Reason |
| --- | --- |
| A context owns its writes. | Prevents silent cross-context mutation. |
| Other contexts may read through public query APIs or projections. | Keeps dependencies visible. |
| Durable changes write events. | Supports audit, replay, generated catalogs, and recovery. |
| Commands name required capabilities. | Keeps policy enforceable outside prompts. |
| Workflows orchestrate; they do not hide domain rules. | Keeps long-running work recoverable and testable. |
| Business packs configure and extend; they do not fork core. | Keeps Consulting and Legacy reusable proofs. |
| Adapters translate vendor details behind ports. | Protects domain/application code from provider churn. |
| Render targets come from validated specs. | Stops AI from mutating DOM or inventing hidden business state. |
| External side effects go through outbox. | Allows retries, inspection, and compensation. |

## Aggregate Roots

V0 aggregate roots:

- User Account
- Anonymous Session
- Managed Conversation
- Work Matter
- Artifact
- Workflow Run
- Business Pack / Approved Runtime Snapshot
- Credit Action
- Referral Source
- Handoff Packet

Event aggregates should use `aggregate_type`, `aggregate_id`, and `aggregate_sequence` to prevent conflicting writes.

## First Demo Context Trace

The Consulting Starter Pack first demo should exercise contexts in this order:

```text
Referral -> Identity -> Conversation -> LLM Gateway
-> Work Matter -> Artifact -> Workflow
-> Review -> Artifact Version -> Notification
-> Ledgers -> Referrals -> Projections
```

Concrete flow:

1. A visitor arrives from direct or referral/QR context.
2. Identity creates or resumes an Anonymous Session.
3. Conversations starts a Managed Conversation.
4. LLM Gateway produces chat responses through Prompt Packets.
5. Matters creates an Opportunity Work Matter.
6. Artifacts creates an Opportunity Briefing and Proposal draft.
7. Workflows runs long generation/QA jobs where needed.
8. Reviews routes submitted proposals to staff.
9. Artifacts versions the staff-reviewed proposal and render targets.
10. Notifications alerts customer/staff.
11. Ledgers records token/cost/work/value usage, including pre-conversion usage.
12. Referrals records attribution and conversion.
13. Projections update customer dashboard, staff queue, and admin KPI view.

## Context Boundary Tests

Every context should have tests that prove:

- It can run domain/application tests without live external services.
- It writes expected events for durable changes.
- It rejects unauthorized commands.
- It does not mutate another context's state directly.
- It exposes only approved query/projection APIs.
- It preserves privacy visibility rules.

Architecture checks should eventually fail:

- Direct provider calls outside LLM Gateway.
- External side effects outside outbox.
- UI-to-database mutation bypasses.
- Artifact rendering from unvalidated specs.
- Prompt assembly outside Prompt Slot Builder / LLM Gateway.
- Protected actions without capability checks.
- Business-specific terms hard-coded into framework core.

## Open Questions

- Should `Reviews` and `Handoff` be one context in v0 or split once queue behavior grows?
- Should `Files` and `Privacy` be one context in v0 or should Privacy become a pure policy service used by Files and LLM Gateway?
- Should `Memory` own all projections, or should each context own its own read models while Memory owns relationship summaries?
- Should `Ledgers` be one context for v0 or split into Credit, Usage, Cost, Work, Value, and Attribution ledgers later?
- How much Elixir context code should be generated from these specs during Phase 3?

## Next Spec

The next Phase 1 packet is [sqlite-schema-v0.md](sqlite-schema-v0.md).
