# Bounded Contexts

The system should be split around concepts future agents can understand, but the first runtime should stay small.

## First Runtime Contexts

Start with six contexts:

- Conversation
- Artifact
- Workflow
- Policy / Capability
- LLM / Prompt
- Ledger / Recovery

These cover the first proof path without creating unnecessary internal fragmentation.

## Later Split Candidates

Split these only when implementation pressure proves they need their own boundary:

- Business Onboarding
- Brand Experience
- Adaptive Experience
- Qualification
- Notifications
- Quality
- Privacy
- Search
- ETL / Imports
- QR
- Partner / Attribution
- Files
- Human Handoff
- Availability / Callback
- Reporting
- Business Packs
- Credit / Cost / Value Accounting

## Public Boundary Rule

Each context exposes a small public API. Other contexts should not reach into internals.

Business-specific logic belongs in business packs or vertical contexts, not the reusable runtime core.

## Agent Rule

Before changing a context, read that context's README, generated catalog, and tests. If the context lacks those, create them before expanding behavior.

## Testing Implication

Architecture tests should detect forbidden imports and direct access across boundaries.

