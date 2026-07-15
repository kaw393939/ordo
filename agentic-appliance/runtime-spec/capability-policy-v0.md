# Capability Policy V0

Define the first role and capability policy for the Elixir/Phoenix Agentic Business Appliance runtime.

This policy is the shared contract between command handlers, prompt packets, UI actions, workflow jobs, tools, generated catalogs, and tests. It must be enforceable in runtime code and summarize safely for prompts without letting prompt text become the source of authority.

## Purpose

V0 policy answers five questions:

1. Who or what is acting?
2. What capability is required?
3. What target and scope are involved?
4. Is the action allowed, denied, or allowed only after review?
5. What safe summary may be shown to the model, UI, staff, or generated docs?

The first implementation must support:

- anonymous chat and anonymous session conversion
- authenticated customer accounts
- customer profile, dashboard, conversations, and proposals
- staff review and negotiation
- admin/owner user, policy, KPI, and recovery access
- development-only account switching for testing roles
- agent, workflow, system, and external tool actors
- prompt/runtime capability parity
- strategic positive and negative tests

## Non-Goals

- This does not replace command validation. Authorization happens before validation, and command validation still owns state and payload rules.
- This does not define final production security hardening, rate limits, fraud controls, or enterprise tenancy.
- This does not define the full UI navigation model.
- This does not give LLM prompts authority to grant access, approve artifacts, publish offers, or bypass review.
- This does not define every future Legacy Defenders vertical capability. V0 defines the generic framework and Consulting Starter Pack defaults.

## Source Docs

- [README.md](README.md)
- [data-dictionary-v0.md](data-dictionary-v0.md)
- [bounded-contexts-v0.md](bounded-contexts-v0.md)
- [sqlite-schema-v0.md](sqlite-schema-v0.md)
- [command-catalog-v0.md](command-catalog-v0.md)
- [event-catalog-v0.md](event-catalog-v0.md)
- [../FRAMEWORK-SHAPE.md](../FRAMEWORK-SHAPE.md)
- [../context-reset-brief.md](../context-reset-brief.md)
- [../project-control/definition-of-usable-demo.md](../project-control/definition-of-usable-demo.md)

## Design Principles

- Least privilege is the default.
- Every state-changing command declares one required capability.
- Every command handler asks policy before validating or mutating state.
- Role defaults may grant common capabilities, but scoped capability grants are the escape hatch.
- Customer access is ownership-based.
- Staff access is queue, assignment, pack, or matter scoped.
- Admin/owner access is broad but still audited.
- Agents, workflows, tools, and prompts are delegated actors, not trusted users.
- Prompt capability context must never exceed runtime authorization.
- Consequential decisions use review states, not model confidence alone.
- Secrets never enter prompts, generated docs, render targets, or customer-visible projections.

## Authorization Flow

Every protected command follows this sequence:

```text
resolve actor
-> resolve target scope
-> lookup active role assignments
-> lookup active explicit capability grants
-> apply non-overridable deny rules
-> apply role defaults and grants
-> apply scope, ownership, status, privacy, and condition checks
-> return allow, deny, or review_required
-> record command result and selected capability audit facts
```

The command handler must not validate the business payload until the policy decision is `allow` or the command is specifically allowed to create a review request.

### Policy Decision

Policy evaluation returns a structured decision:

- `decision`: `allow`, `deny`, or `review_required`
- `capability`: required capability
- `actor_type`
- `actor_id`
- `effective_roles`
- `target_type`
- `target_id`
- `scope_type`
- `scope_id`
- `reason_code`
- `safe_reason`
- `review_type` when review is required
- `conditions_applied`
- `visibility_limit`
- `audit_level`: `none`, `denied_only`, `protected`, or `always`

`safe_reason` is suitable for UI/prompt context. It must not reveal sensitive internals such as whether another customer record exists.

## Actor Types

Runtime actors are normalized before policy checks.

| Actor Type | Meaning | Policy Source |
| --- | --- | --- |
| `anonymous` | Durable pre-login visitor session. | Anonymous session status plus scoped grants. |
| `user` | Authenticated human account. | User status, role assignments, explicit grants. |
| `agent` | Internal AI agent or assistant runner. | Delegated capability grants and workflow context. |
| `workflow` | Durable workflow run/job. | Workflow type, target scope, delegated grants. |
| `system` | Trusted runtime service. | Narrow allowlist and internal command path. |
| `external_tool` | Registered deterministic or vendor adapter. | Tool registry grant, workflow/prompt reference. |

Disabled, expired, converted, or blocked actor sources deny all non-recovery actions.

## Roles

Roles apply to `user` actors through `role_assignments`. Non-user actors use explicit grants and allowlisted system rules.

| Role | Meaning | Default Scope |
| --- | --- | --- |
| `anonymous` | Not a persisted role assignment. Derived from active anonymous session. | own anonymous session |
| `authenticated` | Baseline active account after login. | self |
| `customer` | User who owns conversations, opportunities, proposals, referrals, and profile data. | self plus owned matters |
| `staff` | Reviewer/operator who manages assigned or queue-visible work. | business pack or assigned matters |
| `admin` | Operational administrator who manages users, queues, KPIs, recovery, and grants. | business pack or global |
| `owner` | Business owner with final authority over pack behavior and policy. | global or business pack |
| `dev_tester` | Development/test helper for role switching and seed data QA. | dev/test only |

`owner` includes `admin` capabilities unless a future business pack splits them.

## Scopes

Scopes keep grants narrow and readable.

| Scope Type | Scope ID | Meaning |
| --- | --- | --- |
| `self` | actor/user/session ID | Actor may act only on its own account or anonymous session. |
| `conversation` | conversation ID | Actor may act only in a specific conversation. |
| `work_matter` | work matter ID | Actor may act only on one opportunity/case and its attached artifacts. |
| `artifact` | artifact ID | Actor may act only on one artifact or version chain. |
| `business_pack` | business pack ID | Actor may act across one pack, such as Consulting. |
| `workflow_run` | workflow run ID | Workflow/agent/tool may act inside a specific run. |
| `global` | null | Runtime-wide access. Reserved for owner/admin/system. |

When two scopes apply, use the narrower one for explicit grants and audit the broader business context separately.

## Capability Naming

Capabilities use the command catalog convention:

```text
context:action
```

Examples:

- `conversation:create`
- `artifact:approve`
- `workflow:retry`
- `admin:kpi:view`

V0 capabilities are the capabilities listed by [command-catalog-v0.md](command-catalog-v0.md). Generated code should later produce a capability catalog from command handlers, policy defaults, tests, and docs.

## Non-Overridable Deny Rules

These rules cannot be bypassed by explicit grants:

- Disabled users cannot perform protected actions.
- Expired or converted anonymous sessions cannot continue as anonymous actors.
- Customers cannot access another customer's private conversation, matter, artifact, usage ledger, referral credit, or profile.
- Customers cannot assign roles, grant capabilities, approve staff-only artifacts, publish staff-reviewed offers, rebuild projections, or start recovery.
- Staff cannot grant themselves admin/owner roles or global grants.
- Agents, prompts, workflows, and external tools cannot grant capabilities to themselves.
- Agents and workflows cannot approve consequential business decisions unless a human review decision already exists and the command is an approved system follow-up.
- External tools cannot read unrelated runtime state or mutate domain records directly.
- Prompt text cannot expand capability context.
- `secret` data never enters prompts, render targets, generated docs, or customer-visible projections.
- Development account switching is denied unless the runtime is in dev/test mode and the actor has `dev_tester`.

## Privacy Classes

Policy must enforce the privacy classes from the data dictionary:

| Privacy Class | Prompt Access | Customer Access | Staff/Admin Access |
| --- | --- | --- | --- |
| `public` | allowed when relevant | allowed | allowed |
| `customer_visible` | allowed with ownership/scope | owner customer only | staff/admin in scope |
| `staff_internal` | only staff-scoped prompts | denied | staff/admin in scope |
| `admin_internal` | denied except admin diagnostic prompts | denied | admin/owner only |
| `sensitive` | allowed only after privacy preflight and minimization | owner customer when designed visible | staff/admin need-to-know |
| `secret` | denied | denied | never shown directly |

Prompt access means inclusion in a prompt packet. It does not mean the model may mutate the underlying record.

## Default Role Matrix

Legend:

- `own`: allowed only for actor-owned or conversion-proven targets
- `assigned`: allowed for assigned matters, queue work, or pack-scoped staff work
- `review`: allowed only as a review request or after review requirement is satisfied
- `admin`: admin/owner only
- `system`: system/workflow/internal path only
- `dev`: dev/test only
- `-`: denied by default

| Capability | Anonymous | Customer | Staff | Admin/Owner | Dev Tester | Agent/Workflow | External Tool |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `anonymous_session:create` | own | own | - | admin | dev | system | - |
| `user:register` | own | - | assigned | admin | dev | system | - |
| `user:login` | own | own | own | own | dev | - | - |
| `user:logout` | - | own | own | own | dev | system | - |
| `anonymous_session:convert` | - | own | assigned | admin | dev | system | - |
| `profile:update` | - | own | assigned | admin | dev | - | - |
| `role:assign` | - | - | - | admin | dev | - | - |
| `capability:grant` | - | - | - | admin | dev | system | - |
| `business_pack:approve` | - | - | - | admin | dev | - | - |
| `referral:create` | - | own | assigned | admin | dev | - | - |
| `referral:record_visit` | own | own | system | system | dev | system | - |
| `conversation:create` | own | own | assigned | admin | dev | system | - |
| `conversation:message:create` | own | own | assigned | admin | dev | delegated | delegated |
| `conversation:attach_user` | - | own | assigned | admin | dev | system | - |
| `matter:create` | own | own | assigned | admin | dev | delegated | - |
| `matter:qualify` | own | own | assigned | admin | dev | delegated | - |
| `matter:status:update` | review | review | assigned | admin | dev | delegated | - |
| `artifact:create` | review | own | assigned | admin | dev | delegated | - |
| `artifact:version:create` | - | own | assigned | admin | dev | delegated | - |
| `artifact_spec:validate` | - | - | assigned | admin | dev | delegated | - |
| `artifact:patch:apply` | review | review | assigned | admin | dev | delegated | - |
| `artifact:review:request` | own | own | assigned | admin | dev | delegated | - |
| `artifact:approve` | - | - | assigned | admin | dev | system_after_review | - |
| `artifact:publish` | - | - | assigned | admin | dev | system_after_approval | - |
| `artifact:version:revert` | - | review | assigned | admin | dev | - | - |
| `workflow:start` | - | review | assigned | admin | dev | delegated | - |
| `workflow:retry` | - | - | assigned | admin | dev | system | - |
| `workflow:cancel` | own | own | assigned | admin | dev | system | - |
| `review:request` | own | own | assigned | admin | dev | delegated | - |
| `review:decide` | - | - | assigned | admin | dev | - | - |
| `handoff:create` | own | own | assigned | admin | dev | delegated | - |
| `handoff:assign` | - | - | assigned | admin | dev | system | - |
| `llm:prompt:create` | - | - | assigned | admin | dev | delegated | - |
| `llm:model_call:record` | - | - | - | admin | dev | system | - |
| `tool:invoke` | - | - | - | admin | dev | delegated | delegated |
| `credit_action:start` | review | review | assigned | admin | dev | delegated | - |
| `credit:hold` | - | - | assigned | admin | dev | system | - |
| `usage:record` | - | - | - | admin | dev | system | - |
| `notification:route` | - | - | assigned | admin | dev | system | - |
| `outbox:enqueue` | - | - | assigned | admin | dev | system | - |
| `file:attach` | own | own | assigned | admin | dev | delegated | - |
| `memory:refresh` | - | own | assigned | admin | dev | system | - |
| `projection:rebuild` | - | - | - | admin | dev | system | - |
| `recovery:start` | - | - | - | admin | dev | system | - |

`delegated` means the actor needs an explicit grant tied to a workflow, conversation, work matter, artifact, or prompt packet.

## Anonymous Visitor Policy

Anonymous visitors may:

- start or resume an active anonymous session
- record referral visits against their own session
- create their own conversation
- add customer-visible messages to their own conversation
- create or update their own early opportunity matter
- request review or handoff for their own matter
- attach files to their own conversation/matter within anonymous-safe limits
- consume limited model/tool work through system-delegated workflows

Anonymous visitors may not:

- view other anonymous sessions
- access staff/admin views
- assign roles or grants
- approve, publish, or finalize proposals
- see staff-internal or admin-internal notes
- continue using a converted, expired, or blocked session

Anonymous usage must be attributable to `anonymous_session_id` so `usage.pre_conversion_attached` can later support the global and per-user token-before-conversion KPI.

## Authenticated Customer Policy

Customers may:

- update their own profile and credentials through Identity commands
- view their own conversations, work matters, artifacts, render targets, referral sources, notifications, and usage summaries
- create referral sources credited to themselves
- continue a converted anonymous conversation
- request opportunity/proposal generation within policy budgets
- request review, handoff, or changes on their own proposal
- create customer revisions or resubmit an allowed previous customer-visible version when the artifact is not final/locked
- accept or request changes through matter/artifact status commands once those commands exist in implementation

Customers may not:

- access another customer's data
- change roles, grants, status, approval, publication, or internal review decisions
- write staff-internal messages
- apply money/risk/professional-claim patches without review when policy requires review
- cancel workflows that are already in staff-only review or irreversible external delivery stages

Customer dashboard queries must always be filtered by ownership and visibility.

## Staff Policy

Staff may:

- view queue-visible or assigned conversations, matters, artifacts, files, reviews, and handoff packets
- add staff or customer-visible messages according to visibility rules
- update qualifications, proposal drafts, and review notes in assigned scope
- apply validated artifact patches
- decide assigned reviews
- approve versions when policy and review requirements are satisfied
- publish/send staff-approved offers
- retry/cancel assigned workflows when safe
- route notifications and create outbox entries through approved command paths

Staff may not:

- manage global policy unless explicitly granted by admin/owner
- view unrelated staff/admin data outside scope
- grant themselves roles or capabilities
- access raw secrets
- silently alter a published or accepted proposal without versioning

Staff access should be scoped by `business_pack`, queue assignment, `work_matter`, or `artifact`.

## Admin And Owner Policy

Admins/owners may:

- manage users, disabled states, roles, capability grants, and business-pack snapshots
- view staff/admin queues and KPI dashboards
- run projection rebuilds and recovery workflows
- inspect global token/cost/referral/work/value metrics
- approve runtime snapshots and business-pack behavior
- manage staff assignments and high-risk workflow retries

Admins/owners may not:

- bypass event recording
- expose secrets to prompt packets or generated docs
- mutate artifacts without versioning
- let editable source changes become live behavior without approved runtime snapshots

Owner is treated as admin plus final business-pack approval authority for V0.

## Dev Tester Policy

The dev tester role exists to make development fast without weakening production.

Dev tester may:

- switch effective actor among seeded accounts in development and test environments
- exercise seeded roles and flows
- generate policy matrix fixtures and demo scripts
- reset local seed/demo state through approved dev tooling when that tooling exists

Dev tester may not:

- exist as an active production role
- bypass command/event/policy code paths
- modify production-like secrets or provider credentials
- suppress audit logs for role switching

Implementation requirements:

- Enable only when `MIX_ENV` is `dev` or `test`, or an equivalent signed local config flag is active.
- Show a visible development banner when actor switching is active.
- Store the real user and effective actor in command metadata.
- Record a policy/audit event or security log entry for each switch.
- Fail closed in production if a `dev_tester` role assignment or switch token is present.

## Agent And Workflow Policy

Agents and workflows may act only through explicit delegation.

They may:

- create prompt packets
- record model call results through the adapter/system path
- propose artifact specs and patches
- invoke deterministic tools or registered external adapters
- update qualifications or artifacts only through validated commands
- start or continue workflows when delegated by an allowed command
- request review when risk, confidence, price, authority, policy, or missing facts require it

They may not:

- grant themselves capabilities
- approve, publish, or finalize consequential work without a completed human review path
- access secrets
- read unrelated customer state
- perform hidden external side effects
- convert anonymous sessions without proof and identity command path
- decide that review is unnecessary when policy says review is required

Prompt output is structured intent. Runtime commands decide whether that intent becomes state.

## External Tool Policy

External tools are adapters behind ports, not domain actors.

They may:

- receive validated input for one registered invocation
- return structured output through `tool.invocation_completed`
- record failure state through `tool.invocation_failed`

They may not:

- query arbitrary database state
- read or store secrets outside configured adapter boundaries
- mutate artifacts, ledgers, conversations, matters, reviews, or users directly
- decide policy
- expand prompt or workflow authority

Examples:

- Proposal math tool: deterministic totals, taxes, discounts, and option pricing.
- Future eBay adapter: external market lookup through registered inputs and output references.

## Prompt Runtime Parity

Prompt packets include a capability context that is derived from the same policy evaluator used by command handlers.

Prompt packets may include:

- `actor_summary`: type, safe label, role names, and current scope
- `allowed_intents`: structured action intents the model may suggest
- `blocked_intents`: high-level forbidden action categories
- `review_required_intents`: actions that can only become review requests
- `visibility_limit`: max privacy class and audience
- `target_scope`: conversation, matter, artifact, workflow, or business pack
- `tool_allowlist`: deterministic or external tools available in this prompt
- `output_contract`: schema the model must follow
- `budget`: token/cost/work budget for this packet
- `safe_reason_codes`: terse policy reasons

Prompt packets must not include:

- live API keys
- credential material
- password hashes
- raw session tokens
- another customer's private records
- staff/admin fields in customer-scoped prompts
- capability grants that runtime policy would deny

Runtime must re-check policy when the model returns an intent. Prompt context is advisory to the model, not authority.

## Review-Required Actions

The policy evaluator may return `review_required` instead of `deny` when the action is reasonable but consequential.

V0 review triggers:

- proposal price, discount, fee, term, or scope changes that affect the offer
- professional/legal/financial claims in customer-visible artifacts
- staff/internal risk flags that should not be shown directly to customer
- low confidence with high customer impact
- irreversible workflow actions
- external outbox delivery to a customer/provider
- customer attempt to resubmit or revert a previous proposal version
- anonymous action that would exceed anonymous-safe usage or data limits

Review-required actions should usually create `review.requested`, `artifact.review_requested`, `workflow.waiting_for_human`, or a customer-safe status response.

## Capability Grants

Explicit grants use `capability_grants`.

Grant fields:

- `subject_type`: `anonymous_session`, `user`, `role`, `agent`, `workflow`, or `external_tool`
- `subject_id`
- `capability`
- `scope_type`
- `scope_id`
- `conditions`
- `status`
- `expires_at`

Supported V0 conditions:

- `owning_user_id`
- `anonymous_session_id`
- `business_pack_id`
- `conversation_id`
- `work_matter_id`
- `artifact_id`
- `workflow_run_id`
- `review_type`
- `max_privacy_class`
- `expires_after_command_id`
- `requires_review_decision_id`
- `environment`: `dev`, `test`, or `prod`

Expired, revoked, unsupported, or malformed grants deny access.

## Command Audit Rules

Every command stores `requested_capability`. Policy should also support emitting or recording `capability.checked`.

V0 audit recommendation:

- Always record denied checks for protected commands.
- Always record role/grant management checks.
- Always record artifact approval, publication, recovery, projection rebuild, and business-pack approval checks.
- Record successful low-risk checks in command metadata even if no separate `capability.checked` event is emitted.

This resolves the event catalog open question for V0 without forcing high-volume events for every chat message.

## Capability Catalog Seeds

The first generated capability catalog should group capabilities by product area.

### Identity

- `anonymous_session:create`
- `user:register`
- `user:login`
- `user:logout`
- `anonymous_session:convert`
- `profile:update`

### Policy And Pack Governance

- `role:assign`
- `capability:grant`
- `business_pack:approve`

### Referral And Attribution

- `referral:create`
- `referral:record_visit`

### Conversation And Matters

- `conversation:create`
- `conversation:message:create`
- `conversation:attach_user`
- `matter:create`
- `matter:qualify`
- `matter:status:update`

### Artifacts And Reviews

- `artifact:create`
- `artifact:version:create`
- `artifact_spec:validate`
- `artifact:patch:apply`
- `artifact:review:request`
- `artifact:approve`
- `artifact:publish`
- `artifact:version:revert`
- `review:request`
- `review:decide`
- `handoff:create`
- `handoff:assign`

### Workflows, LLM, Tools, Ledgers, And Operations

- `workflow:start`
- `workflow:retry`
- `workflow:cancel`
- `llm:prompt:create`
- `llm:model_call:record`
- `tool:invoke`
- `credit_action:start`
- `credit:hold`
- `usage:record`
- `notification:route`
- `outbox:enqueue`
- `file:attach`
- `memory:refresh`
- `projection:rebuild`
- `recovery:start`

## Projections And UI Implications

The UI should query policy-backed read models instead of hiding forbidden buttons only in client code.

Required projections:

- customer dashboard: own conversations, matters, proposals, versions, notifications, referrals, and safe usage summaries
- staff queue: assigned or queue-visible matters, reviews, handoffs, proposal versions, and workflow status
- admin KPI view: aggregate usage, per-user usage, pre-conversion tokens, referrals, workflow failures, and review queue metrics
- dev switcher: seeded accounts and effective role only in dev/test mode
- prompt packet preview/debug: capability summary with no secrets and no customer-private data outside scope

Client UI affordances should match the policy decision, but server-side commands remain authoritative.

## Consulting Starter Pack Defaults

For the first usable Consulting demo:

- Anonymous visitors may discuss a business problem and create an opportunity draft.
- Signup/login converts anonymous conversation, attribution, and pre-conversion usage to the authenticated account.
- Customers can see their opportunity briefing and proposal.
- Customers can request changes or submit allowed customer-visible versions for staff review.
- Staff sees submitted proposals in a queue.
- Staff can chat with AI, edit/version proposals, request review, approve, and send offers.
- Customers can accept or request changes after an offer is sent.
- Admin/owner can see aggregate and per-user token/referral KPIs, including tokens before conversion.
- Dev tester can switch seeded accounts to verify anonymous, customer, staff, and admin flows.

## Test Expectations

### Unit Tests

- Anonymous role defaults allow own conversation/message and deny staff/admin actions.
- Customer role allows own profile/matter/artifact reads and denies another customer's data.
- Staff role allows assigned review work and denies global role/grant management.
- Admin/owner role allows role/grant/KPI/recovery commands.
- Disabled user denies all protected commands.
- Expired or converted anonymous session denies anonymous continuation.
- Explicit scoped grant allows the named capability only in scope.
- Expired/revoked/malformed grant denies access.
- Dev tester switch policy allows only dev/test.
- Prompt capability summary is never broader than runtime policy.
- Agents/workflows cannot self-grant or approve consequential work.
- `secret` privacy class denies prompt inclusion.

### Integration Tests

- Command handler rejects missing capability before domain validation.
- `identity.register_user` with anonymous session converts ownership, usage, and attribution.
- `conversation.add_message` rejects staff-internal visibility from a customer.
- `artifact.approve_version` requires staff/admin and completed review where required.
- `artifact.publish_version` refuses customer render targets with staff/internal fields.
- `artifact.revert_version` creates a new version and does not delete history.
- `workflow.start_run` requires delegated capability and funding/credit policy when applicable.
- `llm.create_prompt_packet` fails privacy preflight when prompt context exceeds policy.
- `tool.invoke` validates tool allowlist and target scope.
- Admin KPI projection includes anonymous pre-conversion usage after conversion.

### E2E And Negative Tests

- Golden Consulting journey passes with anonymous -> customer -> staff review -> offer -> accept/request changes.
- Customer cannot access another customer's proposal URL.
- Customer cannot approve or publish an offer.
- Staff cannot assign themselves admin.
- Agent output cannot mutate artifact without command validation.
- External tool cannot update proposal totals without deterministic tool invocation record.
- Dev account switcher is absent or fails closed in production config.
- Generated capability catalog includes every command capability and every role default has test coverage.

## Open Questions

- Should `authenticated` be a persisted role, or only a derived account state in implementation?
- Should staff review access default to all queue-visible work in a business pack, or only explicitly assigned work plus unassigned queue items?
- Should customer acceptance/change-request get dedicated capabilities such as `offer:accept` and `offer:changes:request`, or continue through `matter:status:update` and `artifact:review:request` in v0?
- Should read-side capabilities be separate from command capabilities in generated catalogs?
- How much successful low-risk capability checking should become `capability.checked` events versus command metadata?
- Should admin and owner split before production, or remain combined for the first usable demo?

## Next Spec

The next Phase 1 packet is [artifact-proposal-spec-v0.md](artifact-proposal-spec-v0.md).
