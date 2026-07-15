# Backup Recovery

## Purpose

Backups protect data. Recovery protects trust.

The appliance must recover from both infrastructure failure and agent/human mistakes.

## Backup Model

- scheduled encrypted SQLite snapshots
- artifact/file manifests
- pre-migration snapshots
- pre-bulk-import checkpoints
- pre-risky-agent-run checkpoints
- restore-as-clone by default
- retention and crypto-shredding policy for sensitive vault material

## Semantic Recovery Model

- every agent run has a run ID
- commands/events are auditable
- external effects go through an outbox
- bad runs can be quarantined
- projections can be replayed
- irreversible side effects use compensation workflows
- recovery actions are themselves events

## Operator Experience

The admin UI should eventually show a timeline:

- what changed
- who/what changed it
- before/after where possible
- restore clone
- invalidate run
- replay workflow
- export recovery packet

## QA Requirement

Recovery drills should be runnable quality gates, not a manual hope.
