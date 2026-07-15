# Master Roadmap

## Destination

Build the Elixir/Phoenix runtime into the real Agentic Business Appliance system: framework code, Consulting Starter Pack, Legacy Defenders pack, runtime documentation, generated catalogs, tests, and public documentation links.

The current static-site workspace remains source material, research memory, and public project hub until the Elixir runtime is mature enough to become the primary system.

## Product Shape

```text
Framework Core
-> Consulting Starter Pack
-> Legacy Defenders Pack
-> Managed conversations
-> Work matters
-> Artifact specs and render targets
-> Workflow DAGs and queues
-> Human review / pit stops
-> Referrals and QR attribution
-> Ledgers and KPIs
-> Generated docs and tests
```

## Public Entry Points

The eventual app/site should expose three clear entry points:

- Framework: the Agentic Business Appliance architecture and builder documentation.
- Consulting Starter Pack: the default working business pack for solopreneurs and service businesses.
- Legacy Defenders: the hard vertical proof for inherited-home strategy, estate workflows, property, belongings, records, and human handoff.

Consulting is the default pack because it is the easiest service-business loop for new users to understand and reuse.

## Phase Sequence

### Phase 0: Project Control

Create durable project-management docs, reusable prompts, phase tracking, and review-readiness rules.

### Phase 1: Runtime Specs

Create rebuildable specs for data dictionary, bounded contexts, SQLite schema, commands, events, capabilities, artifacts, workflows, LLM gateway, referrals, and tests.

### Phase 2: Consulting Starter Pack

Define the default business pack: personas, golden scenario, opportunity briefing, proposal/quote artifact, QR/referral flow, dashboard needs, and acceptance tests.

### Phase 3: Elixir Runtime Skeleton

Create or normalize the Phoenix/LiveView runtime with SQLite WAL, project structure, docs footer links, test setup, config, and empty bounded-context modules.

### Phase 4: Auth And Streaming Chat

Implement registration, login, anonymous session tracking, conversation transfer after signup, LLM gateway, fake model adapter for tests, real OpenAI adapter for dev, and chat history.

### Phase 5: Proposal Artifact Loop

Implement Opportunity work matter, proposal artifact spec, versions, deterministic math/tool boundary, chat-driven edits, render targets, and customer dashboard.

### Phase 6: Staff Review And Negotiation

Implement queue, staff/admin roles, submit/review/send offer/accept/request changes, compare versions, revert versions, notifications, and event-backed state transitions.

### Phase 7: Referral And KPI Layer

Implement referral links, QR generation, attribution ledger, per-user and aggregate referral KPIs, token usage by user/matter, and tokens used before conversion.

### Phase 8: Hardening And Review

Complete strategic unit, integration, and e2e tests; add negative tests; seed demo data; polish mobile-first UI; verify docs and generated catalogs; prepare Keith review.

## First Usable Demo

The first usable demo is not complete Legacy Defenders. It is the Consulting Starter Pack running end to end:

```text
anonymous visitor
-> chat intake
-> signup/login
-> conversation transfer
-> opportunity briefing
-> proposal draft
-> staff review
-> offer sent
-> client accepts or requests changes
-> referral and token KPIs visible
```

## Guiding Constraint

Do not build isolated features. Every feature should attach to the core spine:

```text
managed conversation -> work matter -> artifact spec -> render targets -> workflow -> review -> ledgers -> recovery
```
