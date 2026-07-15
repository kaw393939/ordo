# Command Event Workflow

## Plain Language

Important business actions should follow one readable path:

`command -> authorize -> validate -> domain change -> event -> projection -> workflow/job -> notification -> recovery`

## Why It Matters

This prevents chat, UI, agents, or adapters from mutating state invisibly.

## Command

A command expresses intent:

- create free artifact
- apply artifact patch
- create render target
- request human review
- approve artifact
- start credit action
- update business profile
- create callback request

Commands should follow [Command Contract](../contracts/command-contract.md).

## Event

An event records what happened:

- artifact.created
- artifact_spec.versioned
- artifact_patch.applied
- render_target.generated
- artifact.approved
- workflow.started
- credit.held
- handoff.requested
- notification.routed

Events should follow [Event Ledger Contract](../contracts/event-ledger-contract.md).

## Workflow

A workflow runs durable work after the command:

- generate draft
- generate artifact spec
- render mini-brief or print packet
- apply multi-section artifact update
- run quality review
- call a model
- build a packet
- notify a human
- retry or recover

## Testing Implication

Tests should assert events and visible projections, not only internal function calls.

Artifact tests should assert the path:

`command -> event -> artifact spec/patch -> render target -> projection`
