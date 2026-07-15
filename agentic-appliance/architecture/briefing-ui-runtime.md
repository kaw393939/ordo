# Briefing UI Runtime

## Purpose

Define the shared UI runtime pattern for pages, artifacts, interactive AI messages, and contextual companion controls.

## Core Shape

The page is the artifact. The AI is the operator. Chat is the control surface.

```mermaid
flowchart LR
  C["Managed Conversation"] --> S["Artifact Spec"]
  S --> P["Briefing / Artifact Page"]
  S --> MB["Mini-Brief"]
  S --> PR["Print Packet"]
  P --> A["Primary Human Action"]
  P --> E["Evidence Drawer"]
  P --> V["Credit / Value Card"]
  P --> F["Contextual AI Companion"]
  F --> M["Interactive Message Card"]
  M --> CMD["Command + Capability Check"]
  CMD --> EVT["Event Ledger"]
  EVT --> PATCH["Artifact Patch or Workflow"]
  PATCH --> S
```

## Shared Surfaces

Use [UI Primitive Contract](../contracts/ui-primitive-contract.md) for implementation details.

Core surfaces:

- briefing page
- artifact/report page
- mini-brief page
- indexed print/PDF packet
- evidence drawer
- contextual companion / FAB
- interactive message card
- workflow progress
- credit/value card
- approval surface
- callback/scheduling panel
- notification bell/inbox
- owner console

## Legacy Canonical Example

The Estate Strategy Brief is the first canonical briefing/artifact page.

It shows abstract, metrics, domain lanes, source confidence, evidence, audio summaries, credit actions, human review paths, generated mini-brief links, common page links, and printable/shareable output.

Future UI work should preserve that product lesson even if the visual design changes.

## Runtime Rules

- Long AI outputs become Artifact Specs rendered into durable pages.
- Chat references artifacts through compact cards and actions.
- Interactive message actions execute commands, not direct mutations.
- The companion carries page context so the user can revise assumptions, request review, or start a workflow without restating the case.

## Testing/Governance Implication

Each page action needs a capability rule, event name, recovery behavior, audit text, and owner/customer visibility rule.

Accessibility and small-screen checks are product requirements because low cognitive load is part of the system.
