# Capability Registry

## Plain Language

The Capability Registry says who or what can do which action, under which conditions.

It applies to humans, agents, workflows, QR codes, external providers, MCP tools, and future appliance-to-appliance messages.

## Why It Matters

Roles are not enough. A human operator, estate agent, QR campaign, or external tool may each need different scoped authority.

## Implementation Implication

Capabilities should be explicit, named, logged, and checked before important commands or external side effects.

Examples: `conversation.read`, `case.fact.propose`, `case.fact.approve`, `provider.packet.send`, `pii.rehydrate`, and `workflow.restart`.

The Prompt Slot Builder may expose a filtered capability summary to the AI, but command handlers remain authoritative.

## Testing/Governance Implication

Policy tests should prove that missing capabilities block action, high-risk capabilities require pit stops, and prompt capability summaries match runtime authorization.
