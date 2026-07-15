# Event Ledger Contract

## Purpose

Define the durable event shape used for audit, replay, projections, recovery, value accounting, and generated catalogs.

Events record facts that happened. They are not commands.

## Minimum Fields

- event ID
- event type
- aggregate type
- aggregate ID
- aggregate version or sequence
- business pack ID when applicable
- managed conversation ID when applicable
- actor ID and actor type
- causation ID
- correlation ID
- idempotency key when caused by a command
- schema version
- payload
- privacy classification
- before/after references when useful
- timestamp

## Event Flow

`command accepted -> event appended -> projection updated -> workflow/notification/outbox observers react`

## Required Rules

- Events are append-only.
- Event IDs are globally unique.
- Aggregate sequence prevents conflicting writes.
- Schema version is required for future replay and migration.
- Causation links an event to the command/event that caused it.
- Correlation links a chain of work across commands, workflows, notifications, and outbox effects.
- Bad events are quarantined or compensated, not silently deleted.

## Projection Rule

UI state, graph memory, dashboards, generated catalogs, and reports are projections. They should be rebuildable from valid events plus artifact/file references.

## Tests

Tests should prove duplicate events are rejected, aggregate sequence conflicts are detected, projections can replay, and compensation events preserve audit history.

