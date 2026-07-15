# Quality DAG

## Plain Language

A Quality DAG spends extra AI and human review effort when the work is valuable enough.

The pattern is:

`generate -> critique -> revise -> verify -> score -> approve or escalate`

## Why It Matters

The future is not one answer from one model. Valuable business work often needs multiple passes, different reviewer lenses, deterministic checks, source verification, and human judgment.

## Legacy Example

A contractor packet or House AI plan may deserve multiple review passes because bad output could waste money. A small text revision may not.

## Implementation Implication

Quality level should be configurable by business pack, artifact type, credit action, risk, and sponsorship policy.

Reviewer roles can be implemented as prompts, deterministic checks, external tools, or humans, but the output must record evidence, confidence, scores, and escalation reason.

## Testing/Governance Implication

Tests should prove high-value actions cannot skip required quality levels and that quality review writes events the owner can inspect.

