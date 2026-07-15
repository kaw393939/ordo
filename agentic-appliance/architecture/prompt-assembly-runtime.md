# Prompt Assembly Runtime

## Purpose

Build governed Prompt Packets from named slots so AI behavior reflects approved business state, user preferences, capabilities, notifications, and output contracts.

## Runtime Flow

```mermaid
flowchart TB
  R["Slot Registry"] --> B["Prompt Slot Builder"]
  S["Approved state"] --> B
  C["Capability context"] --> B
  P["Privacy rules"] --> B
  N["Relevant notifications"] --> B
  A["Artifact/page state"] --> B
  B --> PK["Prompt Packet"]
  PK --> L["LLM Gateway"]
  L --> O["Structured output / response"]
  PK --> E["Eval + provenance log"]
```

## Prompt Packet Contents

- assembled messages
- slot manifest
- token budget report
- privacy classification
- capability summary
- brand tone and persuasion rules
- page/artifact/workflow context
- notification context
- credit/value/sponsorship context
- output contract
- provenance metadata
- eval hooks

## Boundary Rule

The prompt informs the AI. It does not authorize execution.

Capabilities, privacy, policy, and side effects are enforced by runtime code.

## Testing/Governance Implication

Tests should prove high-priority slots are never dropped before lower-priority memory, prompt-injection rules are present, and capability summaries match command authorization.
