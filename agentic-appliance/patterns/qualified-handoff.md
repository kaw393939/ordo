# Qualified Handoff

## Plain Language

Qualified handoff is the moment the appliance routes a customer, artifact, or decision to a human with context.

It is not a generic contact form. It is a structured packet attached to the managed conversation.

## Why It Matters

Human time is valuable. The business should know why a person is needed, what has already been learned, what risk exists, what is missing, and what the recommended human action is.

## Legacy Example

In Legacy, handoff is needed before accepting a low offer, approving major work, moving valuable items, relying on professional advice, handling unclear authority, or pricing contractor/provider work.

The human should receive the estate summary, artifact links, risk flags, missing facts, customer message, callback preference, and recommended next action.

## Implementation Implication

Use [Handoff Packet Contract](../contracts/handoff-packet-contract.md).

Scheduling, callback, and message-for-human are workflow endpoints. They write events, route notifications, and show customer-visible status.

## Testing/Governance Implication

Tests should prove handoff preserves context, hides inappropriate sensitive data, assigns status, notifies the right human, and remains traceable to the conversation and artifact.

