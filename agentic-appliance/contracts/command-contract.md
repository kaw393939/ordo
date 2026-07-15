# Command Contract

## Purpose

Define the safe request shape for any action that may change business state, start workflow work, spend credits, route handoff, change policy, or call external side effects.

Commands express intent. They do not perform work directly.

## Minimum Fields

- command ID
- command type
- actor ID and actor type
- business pack ID
- managed conversation ID when applicable
- target type and target ID
- requested capability
- input payload
- validation result
- idempotency key
- expected events
- expected workflow start when applicable
- recovery behavior
- timestamp

## Command Flow

`receive command -> authorize capability -> validate input -> check policy -> write domain event -> start workflow if needed -> update projection`

## Required Rules

- Commands must be idempotent when submitted more than once.
- Commands must name the capability they require.
- Commands must write events for state changes.
- Commands must not call model providers, send notifications, or perform external side effects directly.
- Commands that approve consequential work must reference a reviewable artifact or approved structured intent.

## Examples

- create_free_artifact
- request_human_review
- approve_artifact
- start_credit_action
- create_callback_request
- update_business_profile
- approve_credit_sponsorship_policy

## Tests

Tests should prove commands reject missing capabilities, invalid payloads, stale artifact versions, duplicate idempotency keys, and disallowed state transitions.

