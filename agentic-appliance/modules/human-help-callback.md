# Human Help And Callback Module

## Purpose

Let a customer get a person when the next decision is consequential, emotional, expensive, blocked, or urgent.

## Customer Outcome

The customer can leave a message, request a callback, schedule time, or ask for immediate human review without losing context.

## Inputs

- conversation summary
- artifact links
- customer message
- urgency
- callback preference
- availability windows
- role/capability rules
- risk flags
- missing facts

## Artifact

Qualified Handoff Packet.

## Workflow

```text
customer requests help
-> create handoff packet
-> filter private facts by role
-> assign to human or queue
-> notify customer and operator
-> record status
-> human responds, schedules, or escalates
-> conversation and artifact update
```

## Acceptance Tests

- The customer sees status after requesting help.
- The human receives enough context to be useful.
- Private facts are filtered by capability.
- Callback events remain attached to the original conversation.

