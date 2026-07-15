# Acceptance Test Plan V0

Define the first strategic test plan for the Elixir/Phoenix Agentic Business Appliance runtime.

This plan converts the Phase 1 runtime specs into an implementation-ready test map. A future AI or human builder should be able to use it to create tests, fixtures, generated catalogs, and review gates for the Consulting Starter Pack vertical slice.

## Purpose

V0 must define:

- acceptance scope for the first usable Consulting demo
- strategic unit, contract, integration, e2e, negative, replay, and architecture tests
- golden flows and fixtures
- seed data expectations
- adapter and fake-provider expectations
- required generated catalogs
- review gates for Phase 1 specs, runtime skeleton, implementation, and usable demo
- traceability from specs to tests

The central acceptance rule is:

```text
No important feature is complete until it can be tested, inspected, and recovered.
```

## Non-Goals

- This does not implement tests.
- This does not choose a final Elixir test library stack beyond recommending expected categories.
- This does not require real OpenAI, eBay, email, SMS, payment, or PDF integrations for the first demo.
- This does not require full Legacy Defenders migration.
- This does not replace the Phase 2 Consulting Starter Pack specs.
- This does not make every listed P1/P2 test block the first usable demo.

## Source Docs

- [README.md](README.md)
- [data-dictionary-v0.md](data-dictionary-v0.md)
- [bounded-contexts-v0.md](bounded-contexts-v0.md)
- [sqlite-schema-v0.md](sqlite-schema-v0.md)
- [command-catalog-v0.md](command-catalog-v0.md)
- [event-catalog-v0.md](event-catalog-v0.md)
- [capability-policy-v0.md](capability-policy-v0.md)
- [artifact-proposal-spec-v0.md](artifact-proposal-spec-v0.md)
- [workflow-executor-v0.md](workflow-executor-v0.md)
- [llm-gateway-tool-registry-v0.md](llm-gateway-tool-registry-v0.md)
- [../agent-rules/testing-contract.md](../agent-rules/testing-contract.md)
- [../software-design/command-event-workflow.md](../software-design/command-event-workflow.md)
- [../project-control/definition-of-usable-demo.md](../project-control/definition-of-usable-demo.md)

## Acceptance Levels

Use these levels to avoid treating every possible test as equally blocking.

| Level | Meaning | Blocks First Demo |
| --- | --- | --- |
| `P0` | Required for the first usable Consulting demo and safe runtime spine. | yes |
| `P1` | Required before serious external/customer use. | no, but should be planned |
| `P2` | Valuable hardening, generated coverage, or future vertical support. | no |

P0 tests should pass locally with fake adapters and deterministic tools. Real provider tests are smoke or configuration tests, not the first acceptance backbone.

## Test Taxonomy

| Test Type | Purpose |
| --- | --- |
| Unit | Pure domain, policy, validation, math, and parser behavior. |
| Contract | Command, event, adapter, tool, render, and output schemas. |
| Integration | Command -> event -> projection -> workflow paths across contexts. |
| Workflow | Durable jobs, dependencies, retries, waits, recovery, notifications. |
| Adapter | Fake adapter, provider adapter request building, tool adapter boundaries. |
| Replay | Rebuild projections, dashboards, queues, KPIs, and history from events. |
| E2E | User-visible journey through LiveView/web surfaces or API-level system flow. |
| Negative | Unauthorized access, stale versions, invalid states, privacy leaks, unsafe side effects. |
| Architecture | Static or runtime boundary checks that prevent direct provider/external calls and generated-doc drift. |
| Recovery Drill | Inspect, retry, compensate, quarantine, or manually repair failed work. |

## First Demo Acceptance Journey

The first usable demo is accepted when this works without manual database edits:

```text
anonymous visitor arrives from direct link or referral link
-> chats with the AI about a business problem
-> system creates or updates an Opportunity work matter
-> visitor registers or logs in
-> anonymous conversation transfers to the authenticated account
-> system drafts an Opportunity Briefing and simple proposal/quote
-> customer dashboard shows the proposal
-> staff/admin dashboard shows the submitted proposal in a queue
-> staff reviews and edits the proposal
-> system versions the proposal
-> staff sends the offer
-> customer accepts or requests changes
-> event, token, and referral KPIs are visible
```

The first e2e test may run with:

- fake LLM adapter
- deterministic pricing tool
- in-app notification only
- outbox row instead of real email/SMS
- print-friendly web view instead of PDF
- seeded accounts and referral link

## Required Actors

Seed and test these actors:

- anonymous visitor
- authenticated customer
- staff reviewer
- admin/owner
- dev tester
- workflow/system actor
- fake model adapter actor
- deterministic tool actor

## Required Seed Data

P0 seed data:

- `framework` business pack
- `consulting_starter` business pack
- approved Consulting runtime snapshot
- owner/admin account
- staff reviewer account
- customer account
- dev tester account with dev/test-only switch permission
- sample referral source
- sample anonymous session fixture
- sample conversation
- sample Opportunity work matter
- Opportunity Briefing artifact fixture
- proposal draft fixture
- staff-reviewed proposal version fixture
- published offer fixture
- deterministic pricing tool fixture
- fake adapter fixtures for chat, briefing, proposal, patch, refusal, invalid schema, transient failure
- queued/completed/waiting/failed workflow fixtures
- in-app notification fixture
- pending outbox entry fixture
- pre-conversion usage fixture

Seed data must not contain live API keys, passwords, raw credentials, real customer data, raw private transcripts, or provider secrets.

## Golden Data Sets

V0 golden sets:

- golden anonymous intake conversation
- golden anonymous-to-user conversion trace
- golden command chain
- golden event ledger trace
- golden Opportunity Briefing spec
- golden proposal spec with deterministic pricing snapshot
- golden artifact patch
- golden workflow trace with staff review wait
- golden notification and outbox trace
- golden pre-conversion usage KPI
- golden referral attribution trace
- golden customer dashboard projection
- golden staff queue projection
- golden admin KPI projection

Golden sets should be small, readable, and stable enough for future agents to regenerate or compare.

## P0 Unit Test Suites

### `UT-SCHEMA`

- `UT-SCHEMA-001`: SQLite config enforces WAL mode.
- `UT-SCHEMA-002`: SQLite config enables foreign keys.
- `UT-SCHEMA-003`: SQLite config sets busy timeout to at least 5000 ms.
- `UT-SCHEMA-004`: Event aggregate sequence uniqueness rejects conflicts.
- `UT-SCHEMA-005`: Command idempotency rejects duplicate effects.
- `UT-SCHEMA-006`: User email normalization uniqueness works.
- `UT-SCHEMA-007`: Anonymous session token hashes are unique.
- `UT-SCHEMA-008`: Artifact version numbers are unique per artifact.

### `UT-POLICY`

- `UT-POLICY-001`: Anonymous can create own session/conversation/message.
- `UT-POLICY-002`: Anonymous cannot access staff/admin projections.
- `UT-POLICY-003`: Customer can view own conversations, matters, proposal artifacts, usage summaries, and referrals.
- `UT-POLICY-004`: Customer cannot view another customer's data.
- `UT-POLICY-005`: Staff can access assigned or queue-visible review work.
- `UT-POLICY-006`: Staff cannot assign self admin.
- `UT-POLICY-007`: Admin/owner can manage roles, capabilities, KPIs, and recovery.
- `UT-POLICY-008`: Disabled user denies all protected commands.
- `UT-POLICY-009`: Expired or converted anonymous session denies anonymous continuation.
- `UT-POLICY-010`: Dev tester account switching works only in dev/test.
- `UT-POLICY-011`: Prompt capability summary is never broader than runtime authorization.
- `UT-POLICY-012`: `secret` privacy class denies prompt/render inclusion.

### `UT-ARTIFACT`

- `UT-ARTIFACT-001`: Proposal spec with all required sections validates.
- `UT-ARTIFACT-002`: Missing required proposal section fails.
- `UT-ARTIFACT-003`: Unknown section or block type fails.
- `UT-ARTIFACT-004`: Customer-visible render target rejects staff/admin/secret fields.
- `UT-ARTIFACT-005`: Approval applies to one exact version.
- `UT-ARTIFACT-006`: Revert creates a new version and preserves history.
- `UT-ARTIFACT-007`: Stale patch fails.
- `UT-ARTIFACT-008`: Customer compare hides internal fields.
- `UT-ARTIFACT-009`: Staff compare includes internal fields in scope.

### `UT-MATH`

- `UT-MATH-001`: Line item totals calculate deterministically.
- `UT-MATH-002`: Integer minor-unit money representation is accepted.
- `UT-MATH-003`: Floating point authoritative money values fail.
- `UT-MATH-004`: Pricing snapshot hash mismatch fails.
- `UT-MATH-005`: Model-authored total without pricing tool output fails.
- `UT-MATH-006`: Same pricing input produces same pricing output hash.

### `UT-WORKFLOW`

- `UT-WORKFLOW-001`: Registered workflow definition with acyclic dependencies validates.
- `UT-WORKFLOW-002`: Dependency cycle fails validation.
- `UT-WORKFLOW-003`: Unknown executor type fails validation.
- `UT-WORKFLOW-004`: Due queued job can be claimed once.
- `UT-WORKFLOW-005`: Two workers cannot claim the same job.
- `UT-WORKFLOW-006`: Job with unsatisfied dependency does not start.
- `UT-WORKFLOW-007`: Retry policy schedules correct `scheduled_at`.
- `UT-WORKFLOW-008`: Non-idempotent job without recovery plan cannot retry.
- `UT-WORKFLOW-009`: Stuck running job is detected after timeout.
- `UT-WORKFLOW-010`: Cancellation preserves completed job history.

### `UT-LLM`

- `UT-LLM-001`: Prompt packet with required slots validates.
- `UT-LLM-002`: Prompt packet missing policy/privacy/output contract fails.
- `UT-LLM-003`: Capability context broader than runtime policy fails.
- `UT-LLM-004`: Fake adapter returns deterministic `chat_response.v0`.
- `UT-LLM-005`: Fake adapter returns deterministic `proposal_spec_draft.v0`.
- `UT-LLM-006`: Fake adapter invalid schema fixture fails validation.
- `UT-LLM-007`: Fake adapter transient failure is classified retryable.
- `UT-LLM-008`: OpenAI adapter request builder omits secrets from persisted packet.
- `UT-LLM-009`: Tool registry rejects unknown tool.
- `UT-LLM-010`: Tool allowlist hides unauthorized tool from prompt packet.

## P0 Contract Test Suites

### `CT-COMMAND`

- `CT-COMMAND-001`: Every command declares a required capability.
- `CT-COMMAND-002`: Every command requires an idempotency key.
- `CT-COMMAND-003`: Every handled command writes expected events or records a no-op/rejection reason.
- `CT-COMMAND-004`: Command handlers can run with fake model/tool/notification adapters.
- `CT-COMMAND-005`: Model providers are not called from command handlers.
- `CT-COMMAND-006`: External side effects do not occur inside command transactions.

### `CT-EVENT`

- `CT-EVENT-001`: Events include aggregate type, aggregate ID, sequence, schema version, causation ID, and correlation ID.
- `CT-EVENT-002`: Aggregate sequence increments monotonically.
- `CT-EVENT-003`: Duplicate event IDs reject.
- `CT-EVENT-004`: Duplicate aggregate sequence rejects.
- `CT-EVENT-005`: Events without schema version reject.
- `CT-EVENT-006`: Events without privacy class reject.
- `CT-EVENT-007`: Obvious secret fields are rejected or quarantined.

### `CT-ADAPTER`

- `CT-ADAPTER-001`: No model call can be recorded without a Prompt Packet.
- `CT-ADAPTER-002`: Fake adapter writes `model_call.completed` and usage events.
- `CT-ADAPTER-003`: Provider failure writes `model_call.failed` and workflow retry/recovery state.
- `CT-ADAPTER-004`: Streaming fake adapter emits UI deltas but final output validates before state changes.
- `CT-ADAPTER-005`: Model tool intent creates `tool.invoke`, not direct execution.
- `CT-ADAPTER-006`: eBay placeholder cannot call real network adapter until enabled and configured.

### `CT-RENDER`

- `CT-RENDER-001`: Customer render target does not include staff notes, admin costs, secrets, or hidden fields.
- `CT-RENDER-002`: Render target cannot include content outside validated spec.
- `CT-RENDER-003`: Published offer references exact artifact version and render target IDs.
- `CT-RENDER-004`: Chat card summarizes and links without carrying full long-form output.

## P0 Integration Test Suites

### `IT-IDENTITY`

- `IT-IDENTITY-001`: Anonymous visitor starts session, conversation, and message.
- `IT-IDENTITY-002`: Registration creates user and credential without leaking secret material.
- `IT-IDENTITY-003`: Login failure does not reveal whether account exists.
- `IT-IDENTITY-004`: Anonymous session conversion attaches conversations, matters, attribution, and pre-conversion usage.
- `IT-IDENTITY-005`: Converted anonymous session cannot attach to the wrong user.

### `IT-COMMAND-EVENT-PROJECTION`

- `IT-CEP-001`: Command handler rejects missing capability before domain validation.
- `IT-CEP-002`: Successful command writes event and updates or marks projection stale.
- `IT-CEP-003`: Customer dashboard projection rebuilds from events and references.
- `IT-CEP-004`: Staff queue projection rebuilds from matter, artifact, workflow, review, and handoff events.
- `IT-CEP-005`: Admin KPI projection includes anonymous pre-conversion usage after conversion.

### `IT-ARTIFACT-PROPOSAL`

- `IT-ARTIFACT-001`: Chat intake creates Opportunity Briefing and proposal draft through command/event flow.
- `IT-ARTIFACT-002`: Artifact creation creates artifact/version/spec/render target records.
- `IT-ARTIFACT-003`: Proposal draft with non-blocking missing facts renders as draft but cannot publish without review.
- `IT-ARTIFACT-004`: Staff review decision enables approval when requirements are met.
- `IT-ARTIFACT-005`: Approved version publishes customer render target.
- `IT-ARTIFACT-006`: Customer change request creates review/matter status events.
- `IT-ARTIFACT-007`: Staff patch creates new version and refreshed render targets.
- `IT-ARTIFACT-008`: Customer-safe revert request routes to review instead of rewriting history.

### `IT-WORKFLOW`

- `IT-WORKFLOW-001`: `workflow.start_run` creates run/jobs and emits `workflow.started`.
- `IT-WORKFLOW-002`: Worker completes deterministic job and emits step/job completion events.
- `IT-WORKFLOW-003`: Failed retryable job emits failure/retry events and requeues.
- `IT-WORKFLOW-004`: Exhausted retry starts recovery when policy requires.
- `IT-WORKFLOW-005`: Opportunity Briefing workflow creates artifact version and render targets.
- `IT-WORKFLOW-006`: Proposal draft workflow calculates pricing before render.
- `IT-WORKFLOW-007`: Proposal draft workflow routes staff review before offer publication.
- `IT-WORKFLOW-008`: Review completion resumes waiting workflow.
- `IT-WORKFLOW-009`: Offer publish workflow creates in-app notification and optional outbox row.

### `IT-REFERRAL-KPI`

- `IT-REFERRAL-001`: Referral visit creates attribution record for anonymous session.
- `IT-REFERRAL-002`: Attribution survives anonymous-to-auth conversion.
- `IT-REFERRAL-003`: User referral KPI shows own referred visits/conversions.
- `IT-REFERRAL-004`: Admin referral KPI shows aggregate and per-user performance.
- `IT-REFERRAL-005`: Token-before-conversion KPI rebuilds after conversion.

## P0 E2E Suites

### `E2E-GOLDEN-CONSULTING-ACCEPTED`

Happy path:

1. Anonymous visitor lands from direct or referral link.
2. Visitor chats about a business problem.
3. Fake adapter streams customer-visible assistant response.
4. Runtime creates Opportunity work matter.
5. Visitor registers or logs in.
6. Anonymous conversation, attribution, and pre-conversion usage transfer.
7. Workflow drafts Opportunity Briefing and simple proposal.
8. Customer dashboard shows proposal.
9. Staff queue shows submitted proposal.
10. Staff reviews, patches, versions, approves, and publishes offer.
11. Customer receives in-app notification.
12. Customer accepts offer.
13. Customer, staff, and admin projections show correct state.
14. Event, token, and referral KPIs are visible.

Acceptance:

- no manual database edits
- fake adapter only
- deterministic pricing
- all state changes map to commands/events
- customer cannot see staff/admin fields

### `E2E-GOLDEN-CONSULTING-CHANGE-REQUEST`

Change path:

1. Start from published offer.
2. Customer requests changes.
3. Matter status changes to `changes_requested`.
4. Revision workflow creates validated patch/new version.
5. Staff reviews and publishes revised offer.
6. Customer sees version compare and revised offer.

Acceptance:

- previous versions remain visible according to policy
- customer-safe compare hides internals
- staff compare shows review/pricing changes
- no published version is silently mutated

### `E2E-DEV-SWITCHER`

Development-only test path:

1. Dev tester switches between seeded customer, staff, and admin views.
2. Each role sees the same matter/proposal history through different visibility filters.
3. Dev switcher is absent or fails closed in production config.

Acceptance:

- switch is audited
- no production role escalation path exists

## P0 Negative Test Suites

### `NEG-AUTHZ`

- `NEG-AUTHZ-001`: Customer cannot access another customer's proposal URL.
- `NEG-AUTHZ-002`: Customer cannot access another customer's conversation, matter, usage, referral, or files.
- `NEG-AUTHZ-003`: Customer cannot approve or publish offer.
- `NEG-AUTHZ-004`: Staff cannot assign self admin.
- `NEG-AUTHZ-005`: Anonymous visitor cannot access staff queue or admin KPI view.
- `NEG-AUTHZ-006`: Agent/workflow cannot self-grant capability.

### `NEG-ARTIFACT`

- `NEG-ARTIFACT-001`: AI output cannot mutate proposal without command validation.
- `NEG-ARTIFACT-002`: AI output cannot approve, publish, accept, or finalize offer.
- `NEG-ARTIFACT-003`: Stale patch fails.
- `NEG-ARTIFACT-004`: Price-changing patch requires pricing review.
- `NEG-ARTIFACT-005`: Published proposal cannot be silently changed.
- `NEG-ARTIFACT-006`: Tool output from unregistered adapter cannot become pricing snapshot.

### `NEG-PRIVACY`

- `NEG-PRIVACY-001`: Prompt packet with live credential-like key pattern is rejected or quarantined.
- `NEG-PRIVACY-002`: Secret fields never enter prompt packet, render target, generated docs, or logs.
- `NEG-PRIVACY-003`: Staff/internal summary cannot route to customer notification.
- `NEG-PRIVACY-004`: Customer-visible projections cannot use staff/internal/admin events.

### `NEG-BOUNDARY`

- `NEG-BOUNDARY-001`: Direct provider call outside LLM Gateway fails architecture check.
- `NEG-BOUNDARY-002`: Direct external API call outside Tool Registry adapter fails architecture check.
- `NEG-BOUNDARY-003`: External side effect cannot happen directly from command handler or executor.
- `NEG-BOUNDARY-004`: Model-authored total without pricing tool output is rejected.
- `NEG-BOUNDARY-005`: Failed outbox delivery does not mark customer notification delivered.

## P1 Test Suites

P1 tests should be planned before serious external/customer use:

- real OpenAI adapter smoke test behind explicit env/config guard
- provider request storage/retention policy test
- generated command catalog matches command handlers
- generated event catalog matches emitted event types
- generated capability catalog includes all command capabilities and role defaults
- generated workflow catalog includes all registered workflow definitions
- generated artifact/render catalog includes templates and render targets
- architecture check for module boundaries by bounded context
- recovery drill for stuck workflow job
- recovery drill for outbox failure
- privacy scrub/rehydration vault test
- customer mobile viewport e2e for chat and dashboard
- staff mobile/desktop queue and review view e2e
- accessibility smoke checks for core forms/actions

## P2 Test Suites

P2 tests can follow after the first demo:

- real eBay fake-to-real contract suite when adapter is approved
- real email/SMS delivery sandbox tests
- PDF generation/render tests
- Legacy Defenders golden Estate Strategy Brief tests
- advanced value/cost/revenue reconciliation tests
- load/concurrency tests for worker claiming and SQLite busy behavior
- browser visual regression for all customer/staff/admin flows
- model-quality evals for proposal language and missing-fact quality

## Architecture Boundary Tests

These checks should eventually run in CI:

- provider SDK imports appear only in LLM Gateway adapter modules
- external marketplace/API clients appear only in Tool Registry adapter modules
- command handlers do not call model providers or external APIs
- workflow executors do not mutate domain state except through approved command/application service paths
- generated docs do not include secret-like patterns
- fixtures do not include secret-like patterns
- `docs/` generated site output is not edited as source
- public customer navigation does not expose internal founder/pricing/strategy docs

## Generated Catalog Acceptance

Generated catalogs are not the source of truth, but they must stay aligned.

P0 generated or manually prepared catalog targets before demo review:

- command catalog
- event catalog
- capability matrix
- database schema summary
- workflow catalog
- artifact/render target catalog
- test inventory
- seed account/demo script

P1 generated checks:

- every command emitted by code appears in command catalog
- every event emitted by code appears in event catalog
- every protected command has capability test coverage
- every artifact type has validation and render tests
- every workflow type has happy/failure/recovery tests
- every generated catalog has source references

## Suggested Elixir Test Layout

Future Phoenix app may use this shape:

```text
test/support/
  fixtures/
  fake_adapters/
  golden/
  factories/
test/appliance/
  identity/
  policy/
  commands/
  events/
  artifacts/
  workflows/
  llm/
  tools/
  referrals/
  notifications/
  projections/
test/appliance_web/
  live/
  e2e/
```

This is a recommendation, not a Phase 1 implementation requirement.

## CI And Local Gates

### Spec Gate

Before Phase 1 review:

- all Phase 1 spec files exist
- runtime README inventory marks them complete
- phase tracker marks packets complete
- handoff log records each packet
- docs checks pass
- secret-pattern scans find only generic policy text

### Runtime Skeleton Gate

Before Phase 3 review:

- project compiles
- test database uses SQLite WAL config
- bounded-context module shells exist
- generated catalogs can be stubbed or produced
- initial fixtures load without secrets

### First Demo Gate

Before Keith reviews the usable Consulting demo:

- all P0 unit tests pass
- all P0 contract tests pass
- all P0 integration tests pass
- E2E golden accepted path passes
- E2E change-request path passes or is explicitly deferred with a visible gap
- dev switcher works only in dev/test
- generated catalogs and demo script are available
- known gaps and intentional stubs are documented

## Review Package Requirements

When the first usable demo is ready, provide:

- app URL or run command
- seed account list and roles
- golden demo script
- test command summary
- passing/failing/deferred test summary
- what is complete
- what is intentionally stubbed
- known risks
- recommended next phase

For Phase 1 spec review, provide:

- list of completed Phase 1 specs
- high-level implementation sequence
- open questions that affect code
- acceptance test plan summary
- next recommended packet: Phase 2 Consulting Starter Pack README

## Open Questions

- Should P0 e2e tests use browser automation from the start, or begin as API/LiveView integration flows and add browser automation once UI stabilizes?
- Should generated catalogs be produced by code in Phase 3, or manually prepared from specs until runtime modules exist?
- Should real OpenAI adapter smoke tests run only manually, only in CI with secrets, or both behind explicit tags?
- Should acceptance IDs become test tags in ExUnit, generated markdown, or both?
- Should customer acceptance/change request receive dedicated commands before implementation, or remain mapped to `matter.change_status` and `artifact.request_review` in v0?

## Phase 1 Completion

This is the final planned Phase 1 Runtime Specs packet.

After this spec exists, Phase 1 is ready for Keith review when:

- all planned v0 runtime specs are present
- [README.md](README.md) marks every Phase 1 spec `done`
- [../project-control/phase-tracker.md](../project-control/phase-tracker.md) marks Phase 1 `ready for review`
- [../project-control/handoff-log.md](../project-control/handoff-log.md) records this packet and checks

The next project-control packet after Phase 1 review is Phase 2: create the Consulting Starter Pack README.
