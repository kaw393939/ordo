# Workflow Event Contract

## Purpose

Define durable workflow state and event behavior.

## Minimum Fields

- workflow run ID
- command/event that started it
- business pack ID
- managed conversation ID
- related artifact ID
- current status
- progress steps
- retry count
- failure reason
- recovery action
- notification routing
- credit action linkage when relevant

## Statuses

- queued
- running
- waiting_for_input
- waiting_for_human
- succeeded
- failed
- recovering
- cancelled

## Tests

Workflow progress must be visible, retryable where safe, recoverable where meaningful, and reconstructable from events.

