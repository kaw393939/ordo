# Managed Conversation

## Plain Language

A managed conversation is the durable relationship container for a customer, owner, provider, partner, or stakeholder.

It is not a chat session. It is the place where messages, files, agents, humans, workflows, artifacts, approvals, handoffs, callback requests, summaries, and follow-ups stay connected.

## Why It Matters

Small businesses need one relationship memory, not disconnected chatbot fragments.

The managed conversation lets the appliance turn messy interaction into structured work without losing source context or forcing the user to restate everything.

## Legacy Example

One Legacy estate conversation may include:

- first story intake
- photos and documents
- Estate Strategy Brief
- House AI draft
- belongings research
- records packet
- credit actions
- Mike/Rachel/human review
- callback request
- provider/professional packet

These are not separate chatbots. They are artifacts and workflows inside one estate relationship.

## Implementation Implication

Every user-facing interaction should attach to a managed conversation or create one through an explicit intake path.

Conversation summaries are projections, not replacements for the event record. Artifacts, files, jobs, qualifications, handoffs, and approvals must be reconstructable from events.

## Testing/Governance Implication

Tests should prove artifacts, summaries, approvals, qualification, callback requests, handoffs, credit actions, and workflow updates remain attached to the correct conversation and can be reconstructed.

## Agent Note

When adding a feature, ask: "Where does this attach to the managed conversation?" If the answer is nowhere, the design is probably fragmented.

