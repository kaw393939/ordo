# Human Handoff

## Plain Language

Human handoff is not "agent gives up." It is a structured transfer of context, risk, recommendation, and next action to a person.

In the appliance, handoff should usually be qualified: the AI has gathered enough context to explain why the human is needed.

## Why It Matters

Live-feeling systems need humans to enter at the right moment without forcing the customer to repeat everything.

If the human is not available, the customer still needs a useful path: leave a message, request callback, or schedule time.

## Implementation Implication

A handoff packet should include conversation summary, qualification result, customer state, risk flags, missing facts, proposed next action, relevant artifacts, customer message, callback preference, required capability, and suggested response.

## Testing/Governance Implication

Tests should prove handoff packets omit forbidden PII unless the operator has capability, that callback/message events attach to the conversation, and that the original conversation retains the handoff event.
