# Realtime Artifact Runtime

## Purpose

Define how Elixir/Phoenix/LiveView can make AI-assisted artifacts feel live while preserving correctness.

## Core Flow

```mermaid
flowchart LR
  U["User / owner / operator"] --> CMD["Command"]
  CMD --> AUTH["Capability + policy check"]
  AUTH --> EVT["Event Ledger"]
  EVT --> ROUTER["Context Budget Router"]
  ROUTER --> PATCH["Artifact Patch"]
  ROUTER --> JOB["Workflow DAG job"]
  PATCH --> SPEC["Artifact Spec version"]
  JOB --> SPEC
  SPEC --> RENDER["Render targets"]
  RENDER --> PUB["Phoenix PubSub"]
  PUB --> LV["LiveView patch"]
  JOB --> N["Notification workflow"]
```

## Runtime Rule

The AI does not edit the DOM. It proposes specs, patches, summaries, or structured intent.

The runtime validates, versions, renders, broadcasts, and recovers.

## Two Speeds

Fast path:

`command -> event -> small patch -> render target update -> LiveView patch`

Slow path:

`command -> event -> workflow DAG -> generation/QA/HITL -> spec version -> render targets`

## Generation Levels

- Level 0: deterministic update, no LLM
- Level 1: tiny rewrite
- Level 2: section regeneration
- Level 3: multi-section artifact update
- Level 4: full artifact generation with QA/HITL

## Elixir Fit

Elixir/Phoenix is a strong fit because LiveView, PubSub, supervised processes, and durable job state can make async AI work visible without turning the frontend into a giant client app.

SQLite remains the source for events, artifact versions, workflow state, and projections.

## Testing/Governance Implication

Tests should prove LiveView patches match event-backed artifact versions, stale patches fail, workflow progress is visible, and reconnect/replay reconstructs the current artifact view.
