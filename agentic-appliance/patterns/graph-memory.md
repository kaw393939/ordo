# Graph Memory

## Plain Language

Graph memory turns conversations, files, photos, tasks, people, places, items, and decisions into relationships the system can retrieve and summarize.

## Why It Matters

Raw transcript stuffing is expensive and confusing. A graph compresses the relationship and helps the LLM understand what matters.

## Implementation Implication

The first graph can be simple: nodes for people, cases, conversations, files, tasks, items, properties, events, and providers; edges for ownership, approval, mention, dependency, source, and follow-up.

## Testing/Governance Implication

Tests should prove graph facts cite source events and can be rebuilt or invalidated when an agent run is rejected.
