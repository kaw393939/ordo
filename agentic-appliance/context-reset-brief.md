# Context Reset Brief

## Human Context

Keith is a professor, CTO, entrepreneur, and senior systems architect with 30+ years of experience. He has taught at NJIT for 23+ years, created the Web Systems program, is building the Enterprise AI degree, and has taught more than 10,000 students. He built major systems including e-government work for Zambia and medical billing systems. He researches deterministic and probabilistic quality control in agentic business systems.

This project is personally important: a magnum opus and practical gift for people who need to build businesses in an AI-shaped economy. The work should educate students, professionals, consultants, and small-business owners.

## Project Purpose

Build an Agentic Business Appliance: a local-first, reusable framework for small businesses and solopreneurs.

The appliance supports managed conversations, work matters, artifact specs, render targets, golden artifacts, value ladders, human handoff, callback/scheduling, privacy, workflow, audit, value accounting, graph memory, and recovery.

Core shape:

`managed conversation -> work matter -> artifact spec -> render targets -> value ladder -> patch/workflow engine -> quality/HITL -> approved deliverable -> ledgers -> graph memory -> recovery`

## Core Thesis

AI converts energy into intelligence. Models are the power plants. Tokens are the current. Businesses need the harness: wiring, breakers, machines, meters, operators, memory, and recovery.

The model layer will change quickly. The durable asset is the harness: policy, privacy, workflow, memory, evaluation, recovery, contracts, examples, and structured execution.

## First Proof Domains

- Keith consulting/personal business: QR-driven intake, event context, lead conversations, opportunity briefings, message/callback, relationship graph, analytics, and later LinkedIn export import.
- Legacy Defenders: estate strategy conversation, case graph, photos/documents, Estate Strategy Brief, property/belongings/records/renovation specialist workflows, human review, provider/professional packets.

## First Golden Artifact

The Legacy Defenders Estate Strategy Brief is the first canonical golden artifact.

It proves the appliance shape:

`sample strategy -> free estate strategy -> recommended next service -> specialist AI draft -> quality review -> human review -> approved packet/work`

It also proves the UI doctrine:

`the page is the artifact, the AI is the operator, chat is the control surface`

## Architectural Commitments

- Local-first appliance, Docker deployable.
- SQLite as the core database.
- No required Airflow, Temporal, Kafka, Redis, Kubernetes, or external workflow server in the core.
- Elixir/Phoenix/LiveView remains the preferred realtime runtime candidate.
- Python sidecars are acceptable for AI/media/specialized tasks.
- AGPL-friendly core; paid/proprietary dependencies should not be required.
- LLM-agnostic through a central gateway.
- Text-native, voice-forward: speech becomes text events; text can become speech later.
- Business packs use Markdown/YAML/JSON where practical.
- Runtime state changes go through commands, events, workflows, approvals, and outbox.

## Core Vocabulary

- Managed Conversation: durable relationship thread for messages, files, agents, humans, jobs, artifacts, approvals, handoffs, callbacks, and summaries.
- Work Matter: durable business subject such as an estate case, consulting opportunity, setup matter, house project, room plan, or inventory batch.
- Artifact Spec: structured JSON-like representation of the artifact that the AI proposes and the runtime validates.
- Render Target: web, mini-brief, print/PDF, chat, handoff, or operator view generated from an artifact version.
- Golden Artifact: visible proof artifact that shows value before asking for trust, credits, or human time.
- Value Ladder Workflow: sample artifact, free artifact, next service, specialist draft, quality/HITL, approved deliverable.
- Reviewable Artifact Workflow: input, draft, discuss, approve, structured intent, implement, notify, recover.
- Race Track / Pit Stop: low-risk work flows automatically; risky, low-confidence, or consequential work stops for review.
- Workflow DAG: durable scheduled/background work with progress, retry, pause, resume, and recovery.
- LLM Gateway: the only boundary for model calls.
- Privacy Vault: reversible tokenization and sensitive-data control.
- Prompt Packet: logged prompt assembly from governed slots.
- Business Pack: configuration, content, workflows, policies, prompts, roles, examples, and tests for a specific business.
- Business Story Profile: approved explanation of what the business is, why it exists, who it helps, and why to trust it.
- Service Narrative Profile: approved service explanations, lanes, links, mini-brief types, and boundaries.
- Qualified Handoff Packet: context bundle for a human with summary, qualification, risk, missing facts, message, callback preference, and recommended action.
- Credit Action: business action funded by credits, business subsidy, client payment, partner sponsorship, campaign, or admin grant.
- Event Ledger: append-only source of audit, projections, replay, and recovery.
- Graph Memory: compact relationship/case memory derived from events, artifacts, files, and conversations.

## Development Model

Agents will write much of the code. Humans are architects, reviewers, evaluators, product owners, release stewards, and educators.

The system must make it hard for agents to create giant files, bypass architecture, call models directly, leak PII, mutate state outside commands/events, or hide work outside recoverable workflows.

Future implementation should start from contracts, tests, generated catalogs, and small bounded contexts.

The repository now uses a compact development control plane in `development-docs/`. `AGENTS.md` is the always-loaded bootloader; changing state lives in `development-docs/CURRENT-STATE.yaml`; detailed feature specifications are generated just in time against the current revision; and every milestone ends in a seeded human review artifact that Keith can use without inspecting code.

## Current Decisions

- New canonical work lives in `agentic-appliance/`.
- Current Legacy site is reference/proof material, not sacred frontend code.
- The Estate Strategy Brief anchors the golden artifact concept.
- Legacy Defenders requires EstateCase as the first Work Matter proof.
- Updated Legacy mini-briefs and service-plan pages prove artifact specs need render targets and a service/page registry.
- Framework extraction waits until consulting and Legacy prove reuse.
- Scheduling/callback/message-for-human are core primitives.
- Credits represent business actions, not raw tokens.
- AI spend must be measured against work and value produced.
- Credit sponsorship separates actual AI cost from customer charge and identifies who pays.
- QR, events, referrals, affiliates, and field relationships are first-class business primitives.
- Brand archetype, ethical persuasion, accessibility, notifications, prompt slots, and credit policy are approved profile state.

## Current Next Steps

1. Complete Keith’s Development Readiness review.
2. Decide the canonical Elixir runtime home and application name.
3. Generate the JIT packet for the “Appliance Boots Reliably” milestone.
4. Implement and review the Elixir/Phoenix/SQLite runtime skeleton.
5. Continue the outcome-based Consulting milestones in `development-docs/ROADMAP.md`.
