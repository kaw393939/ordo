# Phase Tracker

Status values:

- `not started`
- `in progress`
- `blocked`
- `ready for review`
- `done`

## Phase 0: Project Control

Status: `ready for review`

| Packet | Status | Notes |
| --- | --- | --- |
| Create project-control folder | done | Added durable control docs and prompt library. |
| Create master roadmap | done | Defines phase sequence and usable demo target. |
| Create phase tracker | done | This file. |
| Create reusable autonomy prompt | done | See `prompts/autonomous-project-manager.md`. |
| Create phase prompt library | done | See `prompts/phase-prompt-library.md`. |
| Create work packet template | done | See `work-packet-template.md`. |
| Create review-readiness definition | done | See `definition-of-usable-demo.md`. |
| Link project-control from reset docs | done | Added links from `START-HERE.md` and `NEXT-STEPS.md`. |
| Create layered development control plane | done | Consolidates product, UX, architecture, feature horizon, JIT specs, human review, and structured current state in `development-docs/`; ready for Keith review. |
| Archive prototypes and superseded material | done | Historical prototypes, raw inputs, and old static-site artifacts moved under `archive/`. |

## Phase 1: Runtime Specs

Status: `ready for review`

| Packet | Status | Notes |
| --- | --- | --- |
| Create `agentic-appliance/runtime-spec/README.md` | done | Defines spec layer, planned v0 docs, completion standard, generated catalogs, and next packet. |
| Create data dictionary v0 | done | Added core runtime entities, field conventions, privacy classes, events, capabilities, projections, test expectations, and open questions. |
| Create bounded contexts v0 | done | Added clean architecture context map, ownership rules, aggregate roots, first-demo trace, and boundary tests. |
| Create SQLite schema v0 | done | Added WAL assumptions, ID/type conventions, migration order, table plan, indexes, critical transactions, schema tests, and seed data. |
| Create command catalog v0 | done | Added command flow, naming/capability conventions, v0 command list, context command specs, golden trace, and command tests. |
| Create event catalog v0 | done | Added event envelope, naming rules, aggregate sequencing, v0 event summary, payload standards, replay/projection expectations, demo trace, and event tests. |
| Create capability policy v0 | done | Added role defaults, scoped grants, policy flow, prompt/runtime parity, privacy rules, dev switcher limits, and policy tests. |
| Create artifact/proposal spec v0 | done | Added abstract artifact shape, Consulting proposal template, Opportunity Briefing shape, deterministic pricing, versioning, render targets, negotiation flow, and tests. |
| Create workflow executor spec v0 | done | Added local-first workflow runs/jobs, queue claiming, executor types, dependencies, retries, waits, notifications, recovery, demo workflows, and tests. |
| Create LLM gateway and tool registry spec v0 | done | Added prompt packets, fake/OpenAI adapter boundaries, streaming, structured outputs, tool registry, deterministic tools, MCP-style/eBay placeholders, privacy, usage, evals, and tests. |
| Create acceptance test plan v0 | done | Added P0/P1/P2 unit, contract, integration, workflow, adapter, e2e, negative, replay, architecture, fixture, generated-catalog, and review gates. |

## Phase 2: Consulting Starter Pack

Status: `ready for review`

| Packet | Status | Notes |
| --- | --- | --- |
| Create Consulting pack README | done | Added canonical Consulting Starter Pack home, source links, scope, workflows, roles, artifacts, referral/KPI rules, screens, checklist, governance, and next packet. |
| Define Consulting personas | done | Added persona spec for owner/operator, potential client, referral partner, staff/admin reviewer, and future builder/dev tester, with role/capability, screen, artifact, seed, and acceptance hooks. |
| Define golden demo scenario | done | Added end-to-end city training scenario with accepted-offer path, change-request variant, dev-switcher verification, screens, artifacts, command/event traces, KPIs, and negative checks. |
| Define opportunity briefing template | done | Added reusable Opportunity Briefing template with input requirements, section contracts, source rules, render targets, action cards, workflow/prompt boundaries, golden fixture, and tests. |
| Define proposal/quote template | done | Added proposal/quote template with section contracts, deterministic pricing, versioning, review/publish/change flows, render targets, prompt/tool boundaries, and tests. |
| Define referral/QR workflow | done | Added referral/QR workflow with source creation, QR/link render targets, anonymous attribution, conversion transfer, milestone credit, privacy rules, KPI rollups, seed data, and tests. |
| Define dashboards | done | Added dashboard spec with customer dashboard, proposal view, staff queue/review, referral KPI panel, admin KPI view, dev switcher proof, projections, mobile rules, seed data, and tests. |
| Define Consulting acceptance tests | done | Added pack-specific acceptance tests for golden e2e, change request, dev switcher, pack contracts, artifacts, referral/KPI, dashboards, workflows, adapters/tools, negative paths, UX, gates, and traceability. |

## Phase 3: Elixir Runtime Skeleton

Status: `not started`

| Packet | Status | Notes |
| --- | --- | --- |
| Decide app location/name | not started | Existing prototype or new Phoenix app. |
| Create Phoenix/LiveView skeleton | not started | Runtime home for framework and packs. |
| Configure SQLite WAL | not started | Ecto/SQLite with WAL and migrations. |
| Add footer docs links | not started | Framework, Consulting, Legacy, Runtime Docs, Data Dictionary, Architecture. |
| Add test setup | not started | Unit/integration/e2e foundation. |
| Add bounded-context module shells | not started | Empty modules following specs. |

## Phase 4: Auth And Streaming Chat

Status: `not started`

| Packet | Status | Notes |
| --- | --- | --- |
| Registration and login | not started | Credential management and profile foundation. |
| Anonymous session model | not started | Durable anonymous visitor and conversation. |
| Conversation transfer after signup | not started | Attach anonymous history to authenticated account. |
| Streaming chat UI | not started | Shared full-screen and FAB code path. |
| LLM gateway | not started | Fake adapter for tests, OpenAI adapter for dev. |
| Chat history | not started | Per user, per conversation, per work matter. |
| Token usage events | not started | Include anonymous pre-conversion usage. |

## Phase 5: Proposal Artifact Loop

Status: `not started`

| Packet | Status | Notes |
| --- | --- | --- |
| Opportunity work matter | not started | Consulting default matter type. |
| Proposal artifact spec | not started | Versioned quote/proposal artifact. |
| Deterministic math tools | not started | AI requests calculations; runtime computes. |
| Chat-driven proposal edits | not started | AI proposes patches; runtime validates. |
| Customer dashboard proposal list | not started | Documents visible to customer. |
| Artifact versioning | not started | Compare/revert foundation. |

## Phase 6: Staff Review And Negotiation

Status: `not started`

| Packet | Status | Notes |
| --- | --- | --- |
| Staff queue | not started | Submitted proposals requiring review. |
| Staff edit/review workflow | not started | AI-assisted modifications with capability checks. |
| Send offer | not started | Staff-approved proposal sent to client. |
| Client accept/request changes | not started | Negotiation loop. |
| Compare/revert versions | not started | Staff and customer-safe views. |
| Notifications | not started | In-app first, outbox-ready for email/SMS. |

## Phase 7: Referral And KPI Layer

Status: `not started`

| Packet | Status | Notes |
| --- | --- | --- |
| Referral links for each user | not started | Signed QR/referral context. |
| QR generation | not started | Any user can refer. |
| Attribution ledger | not started | Event-backed source/referrer tracking. |
| User referral KPIs | not started | Minimal useful performance view. |
| Admin referral KPIs | not started | Aggregate and individual performance. |
| Token usage KPIs | not started | Overall, per user, pre-conversion. |

## Phase 8: Hardening And Review

Status: `not started`

| Packet | Status | Notes |
| --- | --- | --- |
| Strategic unit tests | not started | Domain, policy, artifacts, ledgers. |
| Integration tests | not started | Commands, events, workflows, projections. |
| E2E tests | not started | Anonymous to proposal to offer loop. |
| Negative tests | not started | Unauthorized access, stale versions, invalid transitions. |
| Mobile-first UI QA | not started | Full-screen chat, FAB chat, dashboards. |
| Seed demo data | not started | Keith-usable demo scenarios. |
| Generated docs/catalogs | not started | Commands, events, schema, capabilities, tests. |
| Keith review package | not started | Summary, demo path, known gaps, next work. |
