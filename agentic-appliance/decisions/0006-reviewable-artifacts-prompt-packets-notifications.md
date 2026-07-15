# 0006: Reviewable Artifacts, Prompt Packets, And Notifications Are Core Runtime Boundaries

## Status

Accepted

## Context

The appliance uses AI to draft business changes, artifacts, messages, reports, site content, and decisions. It also runs async workflows that may finish later.

Free-form chat must not directly mutate important business state, and workflow events must not flood conversation.

## Decision

Treat these as shared runtime boundaries:

- Reviewable Artifact Workflow for consequential changes.
- Prompt Slot Builder and logged Prompt Packets for AI context.
- Notification Workflow for inline status, bell/inbox, chat mentions, owner/human inboxes, and outbox delivery.
- Brand, ethical persuasion, and adaptive experience profiles as approved profile state.

## Consequences

- Brand/site/profile/policy changes require approval artifacts and approved structured intent.
- Prompt context is assembled from named slots with provenance, budgets, privacy, capabilities, and output contracts.
- Notifications are routed by policy/preferences instead of dumped into chat.
- Brand tone and persuasion improve coherence but never override policy, accessibility, or truth.

