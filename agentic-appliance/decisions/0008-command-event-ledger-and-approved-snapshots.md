# 0008: Command/Event Ledger And Approved Runtime Snapshots

## Status

Accepted

## Context

The appliance will let owners, customers, agents, workflows, and future integrations change business state. That creates risk if chat messages, UI actions, prompt output, or editable configuration can mutate runtime behavior directly.

Business packs also need to be easy to edit through conversation, Markdown/YAML/JSON, imports, and generated drafts. Editable source material is useful, but it cannot safely become live policy without validation and approval.

## Decision

Use commands for intent, events for facts, workflows for async work, and approved runtime snapshots for live business-pack behavior.

Every consequential state change should flow through:

`command -> authorization -> validation -> event -> projection/workflow -> recovery`

Business-pack source files are editable material. Live behavior uses an approved, validated runtime snapshot tied to an approval artifact and versioned events.

## Consequences

- UI, agents, and prompts cannot mutate business state directly.
- Protected actions require command contracts and capability authorization.
- Durable changes require event ledger records with aggregate sequence, schema version, causation, and correlation metadata.
- Runtime behavior can be replayed, audited, migrated, and recovered.
- Owners can discuss/revise business setup through artifacts before approving implementation.
- Future coding agents have a clear rule: add commands, events, tests, and generated docs before adding hidden behavior.
