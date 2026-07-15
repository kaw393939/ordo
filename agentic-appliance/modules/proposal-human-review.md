# Proposal And Human Review Module

## Purpose

Turn qualification and draft work into a human-reviewed price, promise, and scope.

## Customer Outcome

The customer receives a clear next step with scope, price, assumptions, exclusions, review status, and approval path.

## Inputs

- managed conversation
- customer qualification
- artifact state
- missing facts
- risk flags
- credit estimate
- provider notes
- human availability
- business operating profile

## Artifacts

- Opportunity Briefing
- Scope And Price Draft
- Qualified Handoff Packet
- Human Review Decision
- Approved Service Plan

## Workflow

```text
qualify customer
-> summarize need
-> identify service fit
-> draft scope
-> estimate price or range
-> identify exclusions
-> run quality review
-> route to human
-> revise promise and price
-> approve
-> send or schedule callback
```

## Review Rule

AI can prepare a draft. A human finalizes price, scope, risk, promise, provider commitment, legal/professional boundary, and customer-facing approval.

## Acceptance Tests

- A proposal cannot be marked approved by the model alone.
- Missing authority, budget, urgency, service area, or risk flags block final pricing.
- Handoff packets hide private notes from unauthorized roles.
- Approved proposals cite the artifact and conversation state they came from.

