# Handoff Log

Add one short entry after each work session. Keep entries factual and compact.

## 2026-07-15: Project Control Created

Created the initial durable project-control system under `agentic-appliance/project-control/`.

Added:

- `README.md`
- `master-roadmap.md`
- `phase-tracker.md`
- `definition-of-usable-demo.md`
- `work-packet-template.md`
- `prompts/autonomous-project-manager.md`
- `prompts/phase-prompt-library.md`

Current state:

- Phase 0 is ready for review.
- `START-HERE.md` and `NEXT-STEPS.md` now point future agents to project control.
- Next packet after review: start Phase 1 runtime specs.

Checks:

- Verified project-control files with `rg --files`.
- Ran `git diff --check`; no whitespace errors reported. Git emitted existing line-ending warnings for other working-copy files.

## 2026-07-15: Runtime Spec README Created

Selected packet:

- Phase 1: create `agentic-appliance/runtime-spec/README.md`.

Completed:

- Added `agentic-appliance/runtime-spec/README.md`.
- Defined the runtime-spec folder's purpose, read order, relationship to contracts, planned v0 spec inventory, completeness standard, implementation rule, generated catalog expectations, and secret-handling rule.
- Marked Phase 1 as `in progress`.
- Marked the runtime-spec README packet as `done`.

Current state:

- Next packet: create `agentic-appliance/runtime-spec/data-dictionary-v0.md`.

Checks:

- Verified runtime-spec files with `rg --files`.
- Ran targeted `git diff --check`; no whitespace errors reported.

## 2026-07-15: Data Dictionary V0 Created

Selected packet:

- Phase 1: create `agentic-appliance/runtime-spec/data-dictionary-v0.md`.

Completed:

- Added the runtime data dictionary v0.
- Covered privacy classes, common field conventions, actors/identity, business packs, conversations, work matters, artifacts, commands/events, workflows, capabilities, LLM gateway, tools, usage, referrals, notifications, files, memory, projections, and Consulting Starter Pack specializations.
- Updated `agentic-appliance/runtime-spec/README.md` to mark the data dictionary as `done`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the data dictionary packet as `done`.

Current state:

- Next packet: create `agentic-appliance/runtime-spec/bounded-contexts-v0.md`.

Checks:

- Verified runtime-spec files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new data dictionary for key/secret patterns. Matches were only generic policy text, not live secrets.

## 2026-07-15: Bounded Contexts V0 Created

Selected packet:

- Phase 1: create `agentic-appliance/runtime-spec/bounded-contexts-v0.md`.

Completed:

- Added the bounded contexts v0 runtime spec.
- Defined candidate Elixir context names, ownership boundaries, responsibilities, collaboration points, main events, testing focus, aggregate roots, first-demo context trace, and cross-context boundary rules.
- Updated `agentic-appliance/runtime-spec/README.md` to mark bounded contexts as `done`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the bounded contexts packet as `done`.

Current state:

- Next packet: create `agentic-appliance/runtime-spec/sqlite-schema-v0.md`.

Checks:

- Verified runtime-spec files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new bounded-contexts spec for key/secret patterns. Matches were only generic policy text, not live secrets.

## 2026-07-15: SQLite Schema V0 Created

Selected packet:

- Phase 1: create `agentic-appliance/runtime-spec/sqlite-schema-v0.md`.

Completed:

- Added the SQLite schema v0 runtime spec.
- Defined SQLite WAL assumptions, ID/type conventions, deletion/retention rules, migration order, v0 table plan, indexes, critical transactions, schema tests, replay tests, and seed data guidance.
- Used the existing Elixir streaming chat prototype as a reference for WAL, foreign keys, busy timeout, and Ecto SQLite conventions.
- Updated `agentic-appliance/runtime-spec/README.md` to mark SQLite schema as `done`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the SQLite schema packet as `done`.

Current state:

- Next packet: create `agentic-appliance/runtime-spec/command-catalog-v0.md`.

Checks:

- Verified runtime-spec files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new SQLite schema spec for key/secret patterns. Matches were only generic schema/policy text, not live secrets.

## 2026-07-15: Command Catalog V0 Created

Selected packet:

- Phase 1: create `agentic-appliance/runtime-spec/command-catalog-v0.md`.

Completed:

- Added the command catalog v0 runtime spec.
- Defined command flow, command record standard, naming conventions, capability naming, idempotency rules, command statuses, v0 command summary, command details by context, first demo command trace, and global command tests.
- Updated `agentic-appliance/runtime-spec/README.md` to mark command catalog as `done`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the command catalog packet as `done`.

Current state:

- Next packet: create `agentic-appliance/runtime-spec/event-catalog-v0.md`.

Checks:

- Verified runtime-spec files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new command catalog for key/secret patterns. Matches were only generic policy text, not live secrets.

## 2026-07-15: Event Catalog V0 Created

Selected packet:

- Phase 1: create `agentic-appliance/runtime-spec/event-catalog-v0.md`.

Completed:

- Added the event catalog v0 runtime spec.
- Defined event flow, event envelope, naming convention, aggregate sequencing, privacy rules, schema versioning, v0 event summary, payload standards, projection/replay expectations, compensation/quarantine rules, first demo event trace, and event tests.
- Updated `agentic-appliance/runtime-spec/README.md` to mark event catalog as `done`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the event catalog packet as `done`.

Current state:

- Next packet: create `agentic-appliance/runtime-spec/capability-policy-v0.md`.

Checks:

- Verified runtime-spec files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new event catalog for key/secret patterns. Matches were only generic policy text, not live secrets.

## 2026-07-15: Capability Policy V0 Created

Selected packet:

- Phase 1: create `agentic-appliance/runtime-spec/capability-policy-v0.md`.

Completed:

- Added the capability policy v0 runtime spec.
- Defined authorization flow, actor and role model, scopes, non-overridable deny rules, privacy handling, default role/capability matrix, anonymous/customer/staff/admin/dev/agent/workflow/tool policies, prompt/runtime parity, review-required actions, explicit grant conditions, audit rules, capability catalog seeds, projections, Consulting defaults, and positive/negative tests.
- Updated `agentic-appliance/runtime-spec/README.md` to mark capability policy as `done`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the capability policy packet as `done`.

Current state:

- Next packet: create `agentic-appliance/runtime-spec/artifact-proposal-spec-v0.md`.

Checks:

- Verified runtime-spec files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new capability policy for key/secret patterns. Matches were only generic policy text, not live secrets.

## 2026-07-15: Artifact And Proposal Spec V0 Created

Selected packet:

- Phase 1: create `agentic-appliance/runtime-spec/artifact-proposal-spec-v0.md`.

Completed:

- Added the artifact/proposal v0 runtime spec.
- Defined the abstract artifact shape, artifact/version/spec/patch/render target rules, Opportunity Briefing template, Consulting proposal template, deterministic pricing and pricing snapshots, options, actions, visibility, render targets, patches, compare/revert behavior, review/approval, negotiation flows, LLM/tool boundaries, projections, validation rules, capability/privacy rules, seed data, and positive/negative tests.
- Updated `agentic-appliance/runtime-spec/README.md` to mark artifact/proposal spec as `done`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the artifact/proposal packet as `done`.

Current state:

- Next packet: create `agentic-appliance/runtime-spec/workflow-executor-v0.md`.

Checks:

- Verified runtime-spec files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new artifact/proposal spec for key/secret patterns. Matches were only generic policy text, not live secrets.

## 2026-07-15: Workflow Executor V0 Created

Selected packet:

- Phase 1: create `agentic-appliance/runtime-spec/workflow-executor-v0.md`.

Completed:

- Added the workflow executor v0 runtime spec.
- Defined durable workflow runs and jobs, local SQLite queue claiming, workflow/job statuses, workflow definitions, executor types, dependency rules, lifecycle transitions, human waits, retries, idempotency, progress projections, notification/outbox hooks, recovery model, staff queue behavior, credit/usage integration, privacy/capability rules, first Consulting demo workflows, validation rules, seed data, and positive/negative tests.
- Updated `agentic-appliance/runtime-spec/README.md` to mark workflow executor as `done`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the workflow executor packet as `done`.

Current state:

- Next packet: create `agentic-appliance/runtime-spec/llm-gateway-tool-registry-v0.md`.

Checks:

- Verified runtime-spec files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new workflow executor spec for key/secret patterns. Matches were only generic policy text, not live secrets.

## 2026-07-15: LLM Gateway And Tool Registry V0 Created

Selected packet:

- Phase 1: create `agentic-appliance/runtime-spec/llm-gateway-tool-registry-v0.md`.

Completed:

- Added the LLM gateway and tool registry v0 runtime spec.
- Defined prompt packet boundaries, official OpenAI adapter framing, fake adapter, OpenAI Responses adapter boundary, optional future Agents SDK adapter stance, streaming normalization, structured output contracts, model output handling, model call records, adapter registry, tool registry, deterministic tools, proposal pricing tool, MCP-style adapter boundary, eBay placeholder, privacy preflight, tool allowlists, refusals/invalid output handling, usage/cost tracking, eval hooks, command/event relationships, first demo flows, validation rules, architecture checks, seed data, and positive/negative tests.
- Updated `agentic-appliance/runtime-spec/README.md` to mark LLM gateway/tool registry as `done`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the LLM gateway/tool registry packet as `done`.

Current state:

- Next packet: create `agentic-appliance/runtime-spec/acceptance-test-plan-v0.md`.

Checks:

- Verified runtime-spec files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new LLM gateway/tool registry spec for key/secret patterns. Matches were only generic policy text, not live secrets.

## 2026-07-15: Acceptance Test Plan V0 Created

Selected packet:

- Phase 1: create `agentic-appliance/runtime-spec/acceptance-test-plan-v0.md`.

Completed:

- Added the acceptance test plan v0 runtime spec.
- Defined acceptance levels, test taxonomy, first demo acceptance journey, required actors, seed data, golden data sets, P0 unit/contract/integration/e2e/negative suites, P1/P2 suites, architecture boundary checks, generated catalog acceptance, suggested Elixir test layout, CI/local gates, review package requirements, and Phase 1 completion criteria.
- Updated `agentic-appliance/runtime-spec/README.md` to mark acceptance test plan as `done` and Phase 1 runtime specs as ready for review.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the acceptance test plan packet as `done` and Phase 1 as `ready for review`.

Current state:

- Phase 1 Runtime Specs are ready for Keith review.
- Next packet after Phase 1 review: Phase 2, create Consulting Starter Pack README.

Checks:

- Verified runtime-spec files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new acceptance test plan for key/secret patterns. Matches were only generic policy/test text, not live secrets.

## 2026-07-15: Consulting Starter Pack README Created

Selected packet:

- Phase 2: create `agentic-appliance/business-packs/consulting-starter/README.md`.

Completed:

- Added the canonical Consulting Starter Pack home.
- Defined pack identity, purpose, source material, first-demo scope, business promise, roles, core artifacts, workflows, referral/QR rules, capability boundaries, screens, Phase 2 contents checklist, seed data targets, governance rules, open questions, and next packet.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark Phase 2 as `in progress` and the Consulting pack README packet as `done`.

Current state:

- Phase 1 Runtime Specs remain ready for Keith review.
- Phase 2 Consulting Starter Pack is now in progress.
- Next packet: create `agentic-appliance/business-packs/consulting-starter/personas-v0.md`.

Checks:

- Verified project-control and business-pack files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; fixed the only line-break-space matches in the new README.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new Consulting README for key/secret patterns; no matches.

## 2026-07-15: Consulting Personas V0 Created

Selected packet:

- Phase 2: create `agentic-appliance/business-packs/consulting-starter/personas-v0.md`.

Completed:

- Added the Consulting personas v0 source spec.
- Defined owner/operator, potential client, referral partner, staff/admin reviewer, and future builder/dev tester personas.
- Added persona-to-role mapping, goals, anxieties, must-see information, primary actions, capability expectations, screen needs, artifact relationships, acceptance hooks, cross-persona screen and artifact matrices, seed account targets, positive scenarios, negative scenarios, and open questions.
- Updated `agentic-appliance/business-packs/consulting-starter/README.md` to mark personas as `done` and point the next packet to `golden-demo-scenario-v0.md`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the Consulting personas packet as `done`.

Current state:

- Phase 1 Runtime Specs remain ready for Keith review.
- Phase 2 Consulting Starter Pack remains in progress.
- Next packet: create `agentic-appliance/business-packs/consulting-starter/golden-demo-scenario-v0.md`.

Checks:

- Verified project-control and business-pack files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; fixed the only line-break-space matches in the new personas doc.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new personas doc for key/secret patterns; no matches.

## 2026-07-15: Golden Demo Scenario V0 Created

Selected packet:

- Phase 2: create `agentic-appliance/business-packs/consulting-starter/golden-demo-scenario-v0.md`.

Completed:

- Added the Consulting golden demo scenario v0 source spec.
- Defined the City AI training proposal scenario with fake seed actors, referral source context, anonymous intake, signup/login conversion, Opportunity Briefing generation, proposal draft, staff review, offer publication, customer acceptance, KPI proof, and dev-switcher verification.
- Added the required change-request variant with revised pricing, immutable version behavior, staff review, customer-safe compare, and no silent mutation.
- Added expected screens, artifacts and versions, notifications, command chain, event trace, positive criteria, negative criteria, later-packet traceability, out-of-scope items, open questions, and next packet.
- Updated `agentic-appliance/business-packs/consulting-starter/README.md` to mark the golden scenario as `done` and point the next packet to `opportunity-briefing-template-v0.md`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the golden demo scenario packet as `done`.

Current state:

- Phase 1 Runtime Specs remain ready for Keith review.
- Phase 2 Consulting Starter Pack remains in progress.
- Next packet: create `agentic-appliance/business-packs/consulting-starter/opportunity-briefing-template-v0.md`.

Checks:

- Verified project-control and business-pack files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new golden scenario doc for key/secret patterns; initial generic credential guardrail wording was tightened and the final scan had no matches.

## 2026-07-15: Opportunity Briefing Template V0 Created

Selected packet:

- Phase 2: create `agentic-appliance/business-packs/consulting-starter/opportunity-briefing-template-v0.md`.

Completed:

- Added the Opportunity Briefing template v0 source spec.
- Defined template identity, input requirements, source reference rules, output contract shape, section contracts, render targets, action cards, workflow integration, prompt/model boundaries, validation rules, golden fixture, seed data, positive tests, negative tests, open questions, and next packet.
- Grounded the template in the City AI training golden scenario and `consulting.opportunity_briefing.v0` runtime contract.
- Updated `agentic-appliance/business-packs/consulting-starter/README.md` to mark the Opportunity Briefing template as `done` and point the next packet to `proposal-quote-template-v0.md`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the Opportunity Briefing template packet as `done`.

Current state:

- Phase 1 Runtime Specs remain ready for Keith review.
- Phase 2 Consulting Starter Pack remains in progress.
- Next packet: create `agentic-appliance/business-packs/consulting-starter/proposal-quote-template-v0.md`.

Checks:

- Verified project-control and business-pack files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no whitespace errors reported.
- Searched the new Opportunity Briefing template doc for key/secret patterns; no matches.

## 2026-07-15: Proposal Quote Template V0 Created

Selected packet:

- Phase 2: create `agentic-appliance/business-packs/consulting-starter/proposal-quote-template-v0.md`.

Completed:

- Added the Proposal / Quote template v0 source spec.
- Defined template identity, source material, visibility rules, lifecycle, version behavior, input requirements, output contract shape, section contracts, deterministic pricing rules, prompt/tool boundaries, workflow integration, render targets, dashboard behavior, golden demo fixture, validation rules, acceptance hooks, seed targets, open questions, and next packet.
- Grounded the template in the City AI training golden scenario and `consulting.simple_proposal.v0` runtime contract.
- Updated `agentic-appliance/business-packs/consulting-starter/README.md` to mark the Proposal/quote template as `done` and point the next packet to `referral-qr-workflow-v0.md`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the Proposal/quote template packet as `done`.

Current state:

- Phase 1 Runtime Specs remain ready for Keith review.
- Phase 2 Consulting Starter Pack remains in progress.
- Next packet: create `agentic-appliance/business-packs/consulting-starter/referral-qr-workflow-v0.md`.

Checks:

- Verified project-control and business-pack files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no tracked whitespace errors reported. Git currently reports the touched docs as untracked, so the direct trailing-whitespace scan is the authoritative packet check.
- Searched the new Proposal / Quote template doc for key/secret patterns; no matches.

## 2026-07-15: Referral QR Workflow V0 Created

Selected packet:

- Phase 2: create `agentic-appliance/business-packs/consulting-starter/referral-qr-workflow-v0.md`.

Completed:

- Added the Referral / QR workflow v0 source spec.
- Defined source creation, QR/link render targets, anonymous visit capture, attribution records, anonymous-to-authenticated conversion transfer, proposal/offer milestone attribution, informational credit policy, referrer/admin/staff/customer visibility rules, KPI projections, notifications, seed data, positive tests, negative tests, open questions, and next packet.
- Grounded the workflow in the City AI training golden scenario and the runtime referral, attribution, command, event, schema, usage, and capability specs.
- Updated `agentic-appliance/business-packs/consulting-starter/README.md` to mark the Referral/QR workflow as `done` and point the next packet to `dashboards-v0.md`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the Referral/QR workflow packet as `done`.

Current state:

- Phase 1 Runtime Specs remain ready for Keith review.
- Phase 2 Consulting Starter Pack remains in progress.
- Next packet: create `agentic-appliance/business-packs/consulting-starter/dashboards-v0.md`.

Checks:

- Verified project-control and business-pack files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no tracked whitespace errors reported. Git currently reports the touched docs as untracked, so the direct trailing-whitespace scan is the authoritative packet check.
- Searched the new Referral / QR workflow doc for key/secret patterns; no matches.

## 2026-07-15: Dashboards V0 Created

Selected packet:

- Phase 2: create `agentic-appliance/business-packs/consulting-starter/dashboards-v0.md`.

Completed:

- Added the Dashboards v0 source spec.
- Defined projection contracts, shared status vocabulary, customer dashboard, proposal view, staff queue, staff review surface, referral partner KPI panel, admin/owner KPI view, profile/referral entry, dev switcher proof surface, notification surface, mobile-first layout rules, shared chat behavior, golden demo screen states, projection rebuild inputs, seed data, positive tests, negative tests, open questions, and next packet.
- Grounded the dashboards in the Consulting personas, City AI training golden scenario, proposal template, referral workflow, and runtime projection/capability/test specs.
- Updated `agentic-appliance/business-packs/consulting-starter/README.md` to mark the Dashboards packet as `done` and point the next packet to `acceptance-tests-v0.md`.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the Dashboards packet as `done`.

Current state:

- Phase 1 Runtime Specs remain ready for Keith review.
- Phase 2 Consulting Starter Pack remains in progress.
- Next packet: create `agentic-appliance/business-packs/consulting-starter/acceptance-tests-v0.md`.

Checks:

- Verified project-control and business-pack files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no tracked whitespace errors reported. Git currently reports the touched docs as untracked, so the direct trailing-whitespace scan is the authoritative packet check.
- Searched the new Dashboards doc for key/secret patterns; no matches.

## 2026-07-15: Consulting Acceptance Tests V0 Created

Selected packet:

- Phase 2: create `agentic-appliance/business-packs/consulting-starter/acceptance-tests-v0.md`.

Completed:

- Added the Consulting Acceptance Tests v0 source spec.
- Defined test levels, seed actors, golden fixtures, accepted-offer e2e path, change-request e2e path, dev-switcher role verification, pack contract tests, artifact tests, referral/KPI tests, dashboard/projection tests, workflow tests, adapter/tool tests, notification tests, negative tests, mobile/desktop UX tests, review gates, traceability matrix, open questions, and Phase 2 review notes.
- Grounded the tests in the Consulting personas, City AI training golden scenario, Opportunity Briefing template, proposal template, referral workflow, dashboards, and runtime acceptance test plan.
- Updated `agentic-appliance/business-packs/consulting-starter/README.md` to mark Consulting acceptance tests as `done`, set the pack source spec status to `ready for review`, and point the next step to Phase 2 review.
- Updated `agentic-appliance/project-control/phase-tracker.md` to mark the Consulting acceptance tests packet as `done` and Phase 2 as `ready for review`.

Current state:

- Phase 1 Runtime Specs remain ready for Keith review.
- Phase 2 Consulting Starter Pack is ready for Keith review.
- The overall runnable Consulting demo is not ready yet; implementation begins in later phases.
- Next work after review: Phase 3, starting with the Elixir runtime location/name decision.

Checks:

- Verified project-control and business-pack files with `rg --files`.
- Scanned touched docs for trailing whitespace with `Select-String`; no matches.
- Ran targeted `git diff --check`; no tracked whitespace errors reported. Git currently reports the touched docs as untracked, so the direct trailing-whitespace scan is the authoritative packet check.
- Searched the new Consulting Acceptance Tests doc for key/secret patterns; no matches.
