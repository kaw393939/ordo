# Prompt Slot Builder

## Plain Language

The AI should receive a governed Prompt Packet assembled from named slots, not one giant hand-written prompt.

Prompts should be assembled from governed state, not improvised memory.

## Why It Matters

The Prompt Slot Builder is the boundary between appliance state and probabilistic model behavior. It controls tone, capability awareness, notifications, artifact state, privacy, memory, and output shape.

## Implementation Implication

Use a Slot Registry with:

- name and purpose
- source of truth
- owner
- priority and token budget
- privacy level
- freshness rule
- fallback behavior
- tests/evals

Common slots:

- system identity
- Business Operating Profile
- Brand Experience Profile and brand tone
- Ethical Persuasion Profile
- user preferences/accessibility
- current page/artifact state
- workflow/notification context
- capability context
- privacy rules
- credit/value context
- credit sponsorship context
- memory/retrieval facts
- tool/adapter context
- output contract
- prompt-injection defense

## Testing/Governance Implication

Every AI run should log a Prompt Packet manifest: slot versions, token budget report, privacy classification, capability summary, output contract, provenance, model/provider, and eval hooks.
