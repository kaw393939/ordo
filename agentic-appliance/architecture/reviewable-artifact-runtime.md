# Reviewable Artifact Runtime

## Purpose

Make artifacts the safe bridge between AI conversation and implemented business change.

## Runtime Flow

```mermaid
flowchart LR
  I["Input / conversation"] --> S["Draft Artifact Spec"]
  S --> RT["Render Targets"]
  RT --> R["Discuss / revise"]
  R --> P["Artifact Patch or DAG"]
  P --> S
  S --> Q["Quality review"]
  Q --> H["Human review if needed"]
  H --> A["Approval event for version"]
  A --> S["Structured intent"]
  S --> W["Implementation workflow"]
  W --> N["Notification"]
  W --> M["Monitor / recover"]
```

## State Model

Use [Artifact Contract](../contracts/artifact-contract.md), [Artifact Spec Contract](../contracts/artifact-spec-contract.md), [Artifact Patch Contract](../contracts/artifact-patch-contract.md), and [Render Target Contract](../contracts/render-target-contract.md).

Artifact state has separate dimensions:

- origin
- review status
- publication status
- archive status

This prevents state explosion. A sample artifact can be customer-visible. A specialist draft can be human-reviewed but not published. An approved artifact can later be superseded without losing audit history.

## Core Rules

- AI may draft Artifact Specs and Artifact Patches.
- The runtime validates specs and patches before rendering.
- Consequential changes require a reviewable artifact.
- Approval writes an explicit event for a specific version.
- Approved artifacts produce structured intent when implementation is needed.
- Work executes through commands/workflows.
- Render targets are generated from versioned artifact specs.
- Implementation status is visible and recoverable.

## First Uses

- Estate Strategy Brief
- Agentic Business Brief
- Brand Experience Profile
- Value Ladder setup
- House AI draft and approved plan
- Belongings Plan
- Records Packet
- notification rule changes
- credit sponsorship policy

## Testing/Governance Implication

Tests should prove chat cannot directly mutate live profile, site, prompt, notification, policy, credit, or artifact state without approval and approved intent.
