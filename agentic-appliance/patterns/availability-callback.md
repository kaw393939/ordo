# Availability And Callback

## Plain Language

Availability and callback let the customer leave a message, request a callback, or schedule time with a human when a pit stop is needed.

It starts simple: human-defined windows and a callback queue. Calendar integrations can come later.

## Why It Matters

HITL is not useful if the user reaches a dead end.

The system should feel live even when the human is not currently available.

## Implementation Implication

The shared MVP should support:

- availability profile
- callback request
- message for human
- scheduling preference
- operator assignment
- customer-visible status
- notification/outbox event

## Testing/Governance Implication

Tests should prove callback requests attach to the managed conversation, respect availability rules, create events, and avoid exposing private notes to the wrong role.

