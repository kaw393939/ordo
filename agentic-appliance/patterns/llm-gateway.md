# LLM Gateway

## Plain Language

The LLM Gateway is the only approved path to model calls.

It routes intelligence requests through policy, privacy, provider selection, logging, cost control, structured output validation, and eval capture.

## Why It Matters

Without a gateway, model calls scatter through the codebase and governance becomes impossible.

## Implementation Implication

No module may call OpenAI, Anthropic, Gemini, local models, speech models, or other providers directly.

The gateway should support:

- provider adapters
- local and remote models
- Prompt Packets from the Prompt Slot Builder
- privacy scrub/rehydration
- structured output validation
- trace IDs
- cost and token accounting
- eval logging
- model fallback and local/remote routing
- slot/provenance logging

## Testing/Governance Implication

Architecture checks should fail direct provider usage outside the gateway. Policy tests should verify sensitive or high-risk requests are blocked or routed to pit stops.

## Agent Note

The gateway is how the appliance gets a free ride from better models without rewriting business logic.
