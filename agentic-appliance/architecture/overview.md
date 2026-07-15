# Architecture Overview

The appliance is a local-first runtime for governed agentic business work.

The architectural spine is:

`conversation -> work matter -> artifact spec -> render targets -> patch/workflow engine -> review -> approval -> event ledger -> projection -> recovery`

```mermaid
flowchart TB
  U["Customer / Owner / Human"] --> UI["Briefing UI"]
  UI --> C["Managed Conversation"]
  BP["Business Pack"] --> C
  C --> M["Work Matter / Case File"]
  BP --> M
  BP --> GA["Golden Artifacts"]
  BP --> VL["Value Ladder"]
  M --> AS["Artifact Spec"]
  C --> AS
  AS --> RT["Render Targets"]
  RT --> GA
  RT --> VL
  RT --> UI2["Web / Mini-Brief / Print / Chat / Handoff"]
  VL --> W["Workflow DAG"]
  AS --> PCH["Artifact Patch"]
  PCH --> RT
  W --> Q["Quality DAG"]
  Q --> H["HITL / Qualified Handoff"]
  H --> AS
  AS --> AP["Approval"]
  AP --> SI["Structured Intent"]
  SI --> W
  C --> PS["Prompt Slot Builder"]
  PS --> PV["Privacy Vault Preflight"]
  PV --> LLM["LLM Gateway"]
  LLM --> PR["Privacy / Policy Output Check"]
  W --> E["Event Ledger"]
  AS --> E
  RT --> E
  PCH --> E
  H --> E
  E --> P["Projections / UI / Reports"]
  E --> G["Graph Memory"]
  E --> R["Recovery Views"]
  W --> N["Notification Workflow"]
  W --> V["Credit / Cost / Work / Value Ledgers"]
  W --> O["Outbox"]
```

## Runtime Shape

- Realtime app core, likely Elixir/Phoenix/LiveView.
- SQLite database.
- Files for artifacts, uploads, generated media, and backups.
- Optional sidecars for local AI/media tasks.
- Docker appliance packaging.
- Business packs in Markdown/YAML/JSON plus validated runtime state.
- Contracts first, implementation second.

## Core Boundaries

- UI does not mutate domain state directly.
- Agents do not mutate state directly.
- Persistent business work attaches to a Work Matter when it outlives one message or artifact.
- Artifacts are structured specs rendered into one or more approved targets.
- Small edits use artifact patches; large edits use workflows.
- Business actions go through commands, events, workflows, and approvals.
- Model calls go through the LLM Gateway.
- Sensitive data goes through Privacy Vault preflight before model calls and output checks after model responses.
- Prompt context comes from Prompt Slot Builder.
- External side effects go through an outbox.
- Notifications are routed by policy and preference.
- Credit actions write credit, cost, work, value, and sponsorship events.
- Business-specific terms belong in business packs or vertical modules.

## First Proof

The first proof is not a complete platform. It is one clean reusable runtime path that supports:

- consulting QR intake -> opportunity briefing -> handoff to Keith
- Legacy sample/free Estate Strategy Brief -> next-service action -> human-reviewed approved packet

The runtime is successful when both packs reuse the same conversation, work matter, artifact spec, render target, patch/workflow, handoff, prompt, notification, credit, and value primitives.
