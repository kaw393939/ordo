# Runtime Spec

This folder turns the Agentic Business Appliance doctrine, contracts, and architecture notes into rebuildable implementation specifications for the Elixir/Phoenix runtime.

The purpose is practical: a future AI or human builder should be able to recreate the first usable Consulting Starter Pack demo from these specs, tests, and generated catalogs without relying on chat history.

## Status

Phase 1 runtime specs are ready for review.

This README defines the spec layer. The planned v0 specs now exist and should be reviewed before Phase 2 Consulting Starter Pack work begins.

## Read Before This Folder

1. [../START-HERE.md](../START-HERE.md)
2. [../FRAMEWORK-SHAPE.md](../FRAMEWORK-SHAPE.md)
3. [../context-reset-brief.md](../context-reset-brief.md)
4. [../contracts/README.md](../contracts/README.md)
5. [../software-design/README.md](../software-design/README.md)
6. [../software-design/command-event-workflow.md](../software-design/command-event-workflow.md)
7. [../architecture/overview.md](../architecture/overview.md)
8. [../project-control/README.md](../project-control/README.md)

## Relationship To Existing Docs

The existing docs explain why the system exists and what the architecture means.

This folder explains exactly what the runtime must implement first.

```text
Doctrine and vocabulary
-> contracts and architecture
-> runtime specs
-> migrations, code, tests
-> generated catalogs
-> reviewable demo
```

## Intended Runtime

The target runtime is a local-first Elixir/Phoenix/LiveView appliance using SQLite in WAL mode.

The runtime should support:

- Consulting Starter Pack as the default business pack.
- Legacy Defenders as the hard vertical proof.
- Managed conversations.
- Work matters.
- Artifact specs, patches, versions, and render targets.
- Commands, events, workflows, queues, and recovery.
- Capability-based access control.
- Anonymous-to-authenticated conversation transfer.
- LLM gateway with fake and real adapters.
- Deterministic tool calls for math and external data boundaries.
- Referral/QR attribution.
- Token, cost, work, value, and referral KPIs.
- Strategic unit, integration, e2e, negative, and golden-flow tests.

## Spec Inventory

These are the planned Phase 1 specs.

| Spec | Purpose | Status |
| --- | --- | --- |
| `data-dictionary-v0.md` | Define runtime entities, fields, privacy, ownership, events, capabilities, and projections. | done |
| `bounded-contexts-v0.md` | Define core contexts and their responsibilities. | done |
| `sqlite-schema-v0.md` | Define WAL assumptions, tables, indexes, migrations, and persistence rules. | done |
| `command-catalog-v0.md` | Define state-changing intents, required capabilities, validation, events, and recovery. | done |
| `event-catalog-v0.md` | Define durable facts, payloads, aggregate sequencing, replay, and projections. | done |
| `capability-policy-v0.md` | Define roles, capabilities, protected actions, and prompt/runtime parity rules. | done |
| `artifact-proposal-spec-v0.md` | Define quote/proposal artifact structure, versions, math, render targets, and visibility. | done |
| `workflow-executor-v0.md` | Define queues, stages, executors, retries, progress events, notifications, and recovery. | done |
| `llm-gateway-tool-registry-v0.md` | Define model adapter boundaries, fake adapter, OpenAI adapter, deterministic tools, and MCP-style external tools. | done |
| `acceptance-test-plan-v0.md` | Define unit, integration, e2e, negative, and golden-flow tests for the first usable demo. | done |

## V0 Completeness Standard

Each spec should be clear enough to become:

- Elixir modules and behaviours.
- Ecto migrations and schemas.
- Command handlers.
- Event types.
- Policy checks.
- Workflow jobs.
- UI projections.
- Tests.
- Generated docs/catalogs.

A spec is complete when it includes:

- purpose
- non-goals
- source docs
- domain terms
- required fields or structures
- lifecycle states when relevant
- command/event relationships
- capability and privacy rules
- projection or render implications
- positive test expectations
- negative test expectations
- open questions

## Implementation Rule

Runtime code should follow this path:

```text
command
-> authorize capability
-> validate input
-> domain change
-> event
-> projection
-> workflow/job
-> notification/outbox when needed
-> recovery
```

UI, chat, agents, tools, and adapters must not mutate business state directly.

## Generated Catalogs

Later, the Elixir runtime should generate catalogs from code, migrations, tests, and specs:

- database schema summary
- command catalog
- event catalog
- capability catalog
- workflow catalog
- artifact spec catalog
- render target catalog
- policy matrix
- route/API catalog
- test inventory
- agent build packet

Generated catalogs are maps, not the source of truth. The source of truth is specs, code, migrations, tests, ADRs, and approved business-pack snapshots.

## Security And Secrets

No spec, fixture, generated catalog, prompt, or test should contain live API keys, passwords, private customer data, or raw sensitive transcripts.

OpenAI and other provider keys must enter through environment/runtime configuration only.

## First Review Milestone

Phase 1 is ready for review when every planned v0 spec exists and each one gives a future builder enough information to implement and test the Consulting Starter Pack vertical slice.

Phase 1 is ready for review. The next project-control packet after review is Phase 2: create the Consulting Starter Pack README.
