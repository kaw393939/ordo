# Domain-Driven Design

## Plain Language

The appliance should model business meaning, not only screens and tables.

The shared language in [vocabulary.md](../vocabulary.md) should appear in docs, tests, event names, command names, UI labels, and generated catalogs.

## Bounded Contexts

Core contexts:

- Managed Conversation
- Artifact
- Workflow
- Policy / Capability
- Credit / Cost / Work / Value
- Notification
- Prompt / LLM Gateway
- Privacy
- Business Pack
- Recovery

Vertical contexts, such as Legacy EstateCase, extend the core without polluting it.

## Aggregate Guidance

Likely aggregate roots:

- Managed Conversation
- Artifact
- Workflow Run
- Handoff Packet
- Business Operating Profile
- Credit Account or Ledger Account

Events connect contexts. Direct cross-context mutation should be avoided.

