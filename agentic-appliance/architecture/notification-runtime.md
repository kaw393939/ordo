# Notification Runtime

## Purpose

Route async workflow events to the right surface without polluting chat.

## Runtime Flow

```mermaid
flowchart LR
  E["Event Ledger"] --> R["Notification rules"]
  R --> N["Notification"]
  N --> I["Inline status"]
  N --> B["Bell / inbox"]
  N --> C["Chat mention when relevant"]
  N --> O["Outbox delivery"]
  O --> D["Delivered / failed / retry"]
```

## Routing Surfaces

- inline status: progress where work happens
- bell/inbox: async results and action-required items
- chat mention: only when it changes the next turn
- owner console: operational aggregate
- human operator inbox: review/callback assignments
- outbox: email, SMS, push, or external channels later

## Profile Inputs

- Business Operating Profile notification defaults
- user notification preferences
- availability rules
- urgency overrides
- quiet hours
- digest/immediate preference
- privacy/capability filters

## Testing/Governance Implication

Tests should cover routing, dedupe, quiet hours, failed delivery retries, privacy filtering, read/dismiss/action events, and outbox recovery.

