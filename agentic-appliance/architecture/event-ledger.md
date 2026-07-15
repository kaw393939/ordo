# Event Ledger

## Purpose

The event ledger is the append-only source of truth for important actions.

Use [Event Ledger Contract](../contracts/event-ledger-contract.md) for event shape.

## Events Should Capture

- event ID
- event type
- aggregate type and ID
- aggregate sequence/version
- schema version
- who or what acted
- capability used
- command/causation ID
- correlation ID
- related conversation/case/workflow
- model/provider/run ID if AI was involved
- privacy classification
- result
- before/after references where useful
- timestamp

## Why It Matters

Events support audit, projections, replay, semantic recovery, evals, reporting, billing, privacy review, and human trust.

## Design Rule

Summaries, graph facts, reports, dashboards, notifications, and UI state are derived. The ledger is the durable record.

## Recovery Rule

Bad derived state should be rebuildable from valid events. Bad events should be quarantined or compensated, not silently deleted.

## Agent Rule

If an action matters to audit, recovery, billing, privacy, handoff, value, or trust, it needs an event.

