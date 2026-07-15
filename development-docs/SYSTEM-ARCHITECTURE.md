# System Architecture Blueprint

## Deployment Constraints

- One self-contained Docker image for the appliance runtime.
- No required Redis, Kafka, Airflow, Temporal, Kubernetes, external vector database, or separate workflow service.
- SQLite in WAL mode as the default durable store.
- Elixir, Phoenix, and LiveView as the preferred core runtime for concurrency, supervision, realtime UI, streaming, jobs, and graceful lifecycle management.
- Optional external local or cloud model endpoints; no LLM weights embedded in the appliance image.
- Optional specialized processes or sidecars only when the value clearly justifies the packaging and operational cost.
- Simple persistent data and configuration directories so backup, migration, and ownership remain understandable.

## Architectural Spine

```text
identity and relationship
-> managed conversation
-> work matter
-> commands and capabilities
-> event ledger
-> artifact versions and render targets
-> workflow DAG and executors
-> projections and briefings
-> review and approval
-> notification/outbox
-> cost, value, referral, and outcome ledgers
-> search and graph memory
-> backup and semantic recovery
```

UI, agents, integrations, and tools request commands. They do not mutate business state directly.

## Deterministic And Probabilistic Boundary

LLMs may classify, summarize, draft, explain, propose structured intent, recommend alternatives, and request tools. Deterministic runtime code must handle:

- Arithmetic, pricing, totals, taxes, credits, and accounting.
- Authorization and capability checks.
- State transitions and version checks.
- Scheduling and date rules.
- Schema validation and persistence.
- External messages, payments, publishing, deletion, and other side effects.
- Idempotency, retries, rollback, compensation, and audit.

High-value AI results pass through deterministic validation, probabilistic QA, and human review according to risk.

## Data Model

The core separates durable customer relationships from individual Work Matters. Conversations, people, organizations, consents, preferences, referrals, and relationship summaries can span matters. Each matter contains its own artifacts, files, workflow runs, commands, events, approvals, costs, tasks, and export package.

The event ledger records durable facts. Normalized operational tables and projections provide current state and fast UI. Approved artifact and business-profile snapshots make consequential decisions reproducible.

Portable export should use documented JSON, JSON Schema, Markdown, media files, and standard calendar/contact formats where applicable. Importers should preserve provenance, consent, mapping decisions, and source hashes.

## Workflow DAG

The DAG is an Airflow-light orchestration layer embedded in the appliance. It supports dependencies, parallel branches, schedules, waits, human pit stops, progress, retry policies, idempotency, cancellation, checkpoints, compensation, and semantic restart.

Prefer small executor types over one super-executor:

- LLM inference executor.
- Deterministic tool executor.
- Artifact patch and render executor.
- Projection/materialized-view executor.
- Search indexing and graph extraction executor.
- Integration/outbox executor.
- Notification executor.
- Media and deterministic video-render executor.
- Human-wait/approval executor.
- Backup, verification, and maintenance executor.

Shared concerns belong in middleware or behaviours: authorization, policy, tracing, resource budgets, idempotency, logging, progress events, retries, secrets, and result envelopes.

## Services, Extensions, And Business Packs

Core functionality is exposed through narrow context APIs, Elixir behaviours, capability manifests, registries, and versioned contracts. Business-specific vocabulary and workflows live in business packs or optional modules rather than the framework core.

An extension declares:

- Identity and version.
- Required and provided capabilities.
- Commands, events, workflows, artifact types, render targets, routes, prompts, tools, and projections.
- Permissions, data classes, secrets, resource budgets, migrations, health checks, and recovery behavior.
- Tests, fixtures, golden artifacts, and compatibility range.

Hooks are typed lifecycle events with explicit ordering and policy, not arbitrary monkey-patching. WebAssembly may later provide a sandbox for portable deterministic extensions or client-side computation, but it should not be introduced until a concrete plugin needs isolation or cross-language portability.

## Model, Tool, MCP, And A2A Boundaries

All model calls route through the LLM Gateway. The gateway normalizes provider adapters, streaming, prompt packets, structured output, privacy, token/cost accounting, caching, budgets, retries, eval traces, and model-specific capability differences.

The appliance should both consume governed MCP tools and expose an MCP server so Codex and other frontier-model clients can operate on appliance data through capabilities rather than raw database access. Agent-to-agent support should use the same identity, authorization, command, event, artifact, and audit boundaries.

Capability descriptions feed the prompt builder so an agent accurately explains available actions to the current user. External agents receive least-privilege scopes and revocable credentials.

## Search, Memory, And Knowledge Graph

Use a local hybrid optimized for modest business datasets:

- Structured queries for exact authoritative state.
- BM25/full-text search for names, identifiers, phrases, and exact terms.
- Vector search for fuzzy semantic similarity.
- A derived knowledge graph for people, businesses, matters, artifacts, items, properties, providers, events, claims, evidence, referrals, and dependencies.

Retrieval should combine ranked lexical, semantic, graph-neighborhood, recency, authority, permission, and matter context. The graph compresses relationships and guides retrieval; it is not a replacement for source documents or the event ledger.

## Artifacts And Media

Artifacts are validated structured specifications rendered into web pages, chat summaries, PDFs, emails, handoff packets, charts, and other targets. Small changes use patches tied to a base version.

Marketing and education may later include images, audio, and deterministic video rendered from validated JSON timelines. AI creates the structured plan and assets; deterministic renderers produce repeatable outputs. Publishing to YouTube or other media platforms goes through reviewed integration workflows and records performance data.

## Operations, Backup, And Recovery

Startup verifies configuration, storage permissions, schema version, WAL health, secrets, model adapters, extension compatibility, queues, unfinished jobs, and backup status before declaring readiness. Shutdown stops intake, drains or checkpoints work, flushes outboxes and ledgers, closes storage, and records a clean shutdown event.

Backup combines periodic full snapshots with incremental event/artifact/file changes. Restore is tested, version-aware, encrypted where appropriate, and usable from the admin conversation. Semantic recovery lets an owner inspect versions and events, revert an artifact, retry a failed branch, restore a matter, or recover an appliance without pretending every correction is a raw database rollback.

## Security And Maintenance

- Local-first and least privilege by default.
- Privacy vault and reversible tokenization for sensitive data sent to external models.
- Encryption and secret separation with clear recovery procedures.
- Capability checks shared by UI, commands, prompts, MCP, and integrations.
- Signed links and QR context without embedded sensitive information.
- Dependency inventory, SBOM, vulnerability scanning, update verification, migration previews, rollback plans, and health monitoring.
- AI may explain and triage updates, but deterministic tooling verifies versions, signatures, tests, migrations, and compatibility.
- Diagnostic bundles redact secrets and customer data before creating GitHub issues.

## Financial And Value Accounting

The appliance records model/provider usage, token cost, deterministic compute, human time, sponsored cost, customer charge, referral reward, and business outcome separately. Customers buy understandable business actions or packages, not unexplained raw tokens, although future expert products may price metered AI services with transparent cost and margin.

Accounting begins with simple ledgers, receipts, categories, invoices, credits, and export boundaries. Payment processors and full accounting systems remain integrations rather than core financial authorities.
