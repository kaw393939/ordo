# Testing Contract

Testing must protect the durable ideas, not only implementation details.

## Required Test Types

- domain tests for pure business rules
- policy tests for capabilities and pit stops
- workflow tests for DAG execution and retries
- ledger/replay tests
- credit/cost/work/value reconciliation tests
- credit sponsorship, subsidy, budget, and disclosure tests
- privacy scrub/rehydration tests
- LLM Gateway contract tests
- Prompt Slot Builder packet/provenance tests
- capability-aware prompting authorization parity tests
- notification routing/delivery/retry tests
- reviewable artifact approval/implementation tests
- artifact lifecycle tests
- Artifact Spec validation tests
- Artifact Patch conflict/staleness tests
- Render Target visibility tests
- Service/Page Registry link tests
- Context Budget Router tests
- golden artifact tests
- golden conversation tests
- quality-DAG reviewer/evidence tests
- cognitive-load review scenarios for major flows
- recovery drills
- architecture-boundary tests
- generated-doc freshness tests

## Eval Pattern

Use deterministic checks where possible. Use model evaluators as signal for qualitative review. Use humans for high-risk or judgment-heavy decisions.

## Acceptance Rule

No important feature is complete until it can be tested, inspected, and recovered.

## Golden Sets

The first golden sets should cover conversations, privacy scrub/rehydration, workflow traces, quality review traces, handoff packets, Estate Strategy Brief specs, mini-brief render targets, indexed print packets, Opportunity Briefings, Agentic Business Briefs, sponsorship-policy approvals, prompt packets, notification flows, value briefings, and recovery drills.
