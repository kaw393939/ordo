# Context Budget Router

## Plain Language

The Context Budget Router decides how much context an AI task is allowed to use.

It protects cost, latency, and accuracy by avoiding whole-conversation or whole-artifact prompts when a local patch is enough.

## Why It Matters

Large context makes agents slower, more expensive, and less reliable. The appliance should treat context as a scarce resource.

## Implementation Implication

The router classifies each request:

- deterministic update
- tiny rewrite
- section-local generation
- multi-section update
- full artifact generation
- external review/eval

It chooses Prompt Packet slots, token budget, model/provider strategy, required sources, and quality level.

## Testing/Governance Implication

Tests should prove low-risk edits do not receive excessive context and high-risk edits cannot skip required source, policy, or review context.

## Legacy Example

An estate-math number change needs facts and affected sections. A records packet needs source files, professional-boundary rules, and output contract. A house-photo plan needs image metadata, room context, market assumptions, quality review, and human-review flags.
