# Async Production And QA Module

## Purpose

Run valuable AI work as durable, inspectable workflows instead of one-shot messages.

## Customer Outcome

The customer can see progress, leave, return, recover from failure, and know when a person needs to review the result.

## Workflow DAG

The Workflow DAG handles production:

- queued
- running
- waiting for input
- waiting for human
- succeeded
- failed
- recovering
- cancelled

## Quality DAG

The Quality DAG handles trust:

```text
generate
-> deterministic checks
-> model critique
-> revise
-> verify sources
-> score confidence
-> approve or escalate
```

## Reviewer Lenses

- skeptic
- customer advocate
- operator
- boundary reviewer
- business reviewer
- cost/value reviewer
- domain expert

## Acceptance Tests

- High-risk actions cannot skip required quality level.
- Failed workflows have a recovery path.
- Quality review writes events the owner can inspect.
- Human review records why the pit stop happened and how it was resolved.

