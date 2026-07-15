# Notification Contract

## Purpose

Define how async events reach customers, owners, humans, and external channels.

## Destinations

- inline status
- bell/inbox
- chat mention when relevant
- owner console
- human/operator inbox
- external outbox

## Minimum Fields

- notification ID
- source event
- recipient
- destination
- priority
- message summary
- action required
- related conversation/artifact/workflow
- delivery status

## Tests

Notifications must be routed by policy and preference, must not flood chat, and must be reconstructable from source events.

