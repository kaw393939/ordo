# Two-Speed Artifact Engine

## Plain Language

The artifact engine has two speeds:

- fast patches for small changes
- Workflow DAGs for bigger generation

## Why It Matters

Users should feel live updates without waiting for full regeneration. At the same time, expensive or risky AI work needs durable workflow, progress, QA, and human review.

## Implementation Implication

Generation levels:

- Level 0: deterministic update, no LLM
- Level 1: tiny AI rewrite
- Level 2: section regeneration with local context
- Level 3: multi-section DAG update
- Level 4: full artifact generation with QA/HITL

Small edits use [Artifact Patch Contract](../contracts/artifact-patch-contract.md). Larger edits use [Workflow Event Contract](../contracts/workflow-event-contract.md).

## Testing/Governance Implication

Tests should prove each level uses the smallest safe context, records events, and escalates when risk, cost, policy, or confidence requires review.

## Legacy Example

Changing a mortgage payoff should patch math and summary sections. Uploading 30 room photos should run a DAG for image review, concepts, critique, revision, and Mike/GC review.
