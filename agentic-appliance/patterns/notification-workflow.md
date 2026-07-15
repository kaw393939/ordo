# Notification Workflow

## Plain Language

Async work needs notifications, but chat should not become a noisy event log.

The notification workflow routes events to the right surface: inline status, bell/inbox, chat, email/SMS later, owner console, or human operator inbox.

## Why It Matters

DAG work may take time. Users need visibility without losing conversational focus.

## Implementation Implication

Use three default surfaces:

- inline status for work happening on the current page
- bell/inbox for important async results
- chat/system message only when the next conversational turn should change

Workflow:

`event written -> notification rule evaluated -> notification created -> delivery queued -> delivered/read/acted/dismissed events`

Business and user profiles configure channels, quiet hours, digests, urgency overrides, wording, and whether chat should mention an event.

Credit sponsorship can also create notifications, such as campaign budget thresholds, partner-sponsored work completion, refund/waiver decisions, or disclosure-required events.

## Testing/Governance Implication

Tests should prove notifications are capability-filtered, privacy-safe, deduplicated, and recoverable through the event ledger/outbox.

Notifications should preserve focus, not fracture it.
