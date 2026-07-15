# Phase Prompt Library

These prompts are starting points. The autonomous project manager prompt is still the default.

## Phase 0: Project Control

```text
Complete Phase 0 project-control setup. Read the project-control docs, fill any missing tracker/review/prompt gaps, link the control docs from reset docs, then update the tracker and handoff log. Do not implement runtime code.
```

## Phase 1: Runtime Specs

```text
Work on Phase 1 runtime specs. Create or update agentic-appliance/runtime-spec/ with rebuildable v0 specs for data dictionary, bounded contexts, SQLite schema, command catalog, event catalog, capability policy, artifact/proposal spec, workflow executor, LLM gateway/tool registry, and acceptance tests. Complete one coherent packet at a time, then update the tracker and handoff log.
```

## Phase 2: Consulting Starter Pack

```text
Work on Phase 2 Consulting Starter Pack. Define Consulting as the default framework business pack with personas, golden demo scenario, opportunity briefing template, proposal/quote artifact template, referral/QR flow, dashboards, and acceptance tests. Complete one coherent packet at a time, then update the tracker and handoff log.
```

## Phase 3: Elixir Runtime Skeleton

```text
Work on Phase 3 Elixir Runtime Skeleton. Create or normalize the Phoenix/LiveView runtime as the real system home, using SQLite WAL, docs footer links, test setup, config, and bounded-context module shells. Follow the runtime specs and update the tracker and handoff log.
```

## Phase 4: Auth And Streaming Chat

```text
Work on Phase 4 Auth and Streaming Chat. Implement registration, login, anonymous sessions, conversation transfer after signup, chat history, streaming UI, LLM gateway, fake model adapter for tests, and real OpenAI adapter for dev. Follow commands/events/capabilities specs and update the tracker and handoff log.
```

## Phase 5: Proposal Artifact Loop

```text
Work on Phase 5 Proposal Artifact Loop. Implement Opportunity work matters, proposal artifact specs, deterministic math tools, chat-driven patches, customer dashboard proposal list, and artifact versioning. Follow artifact and workflow specs and update the tracker and handoff log.
```

## Phase 6: Staff Review And Negotiation

```text
Work on Phase 6 Staff Review and Negotiation. Implement staff queue, staff review/edit workflow, send offer, client accept/request changes, version compare/revert, and notifications. Preserve event-backed state transitions and update the tracker and handoff log.
```

## Phase 7: Referral And KPI Layer

```text
Work on Phase 7 Referral and KPI Layer. Implement per-user referral links, QR generation, attribution ledger, user/admin referral KPIs, token usage KPIs, and pre-conversion token tracking. Follow ledger and event specs and update the tracker and handoff log.
```

## Phase 8: Hardening And Review

```text
Work on Phase 8 Hardening and Review. Complete strategic unit, integration, e2e, and negative tests; add seed demo data; run mobile-first UI QA; verify generated docs/catalogs; and prepare the Keith review package. Stop when the demo is ready for review.
```
