# Semantic Recovery

## Plain Language

Semantic recovery means recovering from wrong actions, not only technical failure.

Examples:

- an agent updated the wrong case fact
- a human approved the wrong provider packet
- an import created bad records
- a workflow sent a premature message
- a migration or agent-generated code path damaged state

## Why It Matters

Agentic systems will make mistakes. Trust requires a path to inspect, quarantine, clone, undo, compensate, and replay.

## Implementation Implication

Use:

- event ledger
- snapshots
- agent run IDs
- outbox for external side effects
- restore-as-clone by default
- recovery UI
- compensation workflows
- human-readable recovery packets

## Testing/Governance Implication

Recovery drills should be normal tests. The system should prove it can restore a clone, invalidate an agent run, replay projections, and handle irreversible external side effects.

## Operator Rule

Default recovery should restore as a clone first, then let an operator inspect before replacing live state.
