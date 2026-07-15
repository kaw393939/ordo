# Briefing Over Forms

## Plain Language

The appliance should not make users operate software when AI can do the intake, analysis, drafting, and coordination.

The user talks, uploads, points, corrects, and approves. The appliance turns that messy input into a compressed briefing.

The briefing shape is:

`facts -> missing facts -> assumptions -> confidence -> risk -> recommendation -> action`

## Why It Matters

Forms make the user become the data-entry clerk. Many users are stressed, distracted, grieving, busy, or reading on a phone. The system should absorb cognitive load and present a decision briefing.

This is the "Presidential daily briefing" model: the system prepares the situation so the human can judge.

## Legacy Example

The Estate Strategy Brief turns an inherited-home crisis into sections: Protect, Estate Math, Belongings, Real Estate, Timeline, and Report. It shows metrics, evidence, confidence, warnings, credit actions, and human review paths.

The customer does not fill out a giant form first. They start with plain English and safe uploads, then review the briefing.

## Implementation Implication

Forms are reserved for security, identity, consent, payment, exact contact information, and scheduling confirmation.

Most other input should flow through conversation, upload, QR context, imports, and follow-up questions. The output should become an artifact page or interactive message card.

## Testing/Governance Implication

UX tests should fail flows that ask too many questions at once, require unnecessary manual entry, or hide assumptions.

Governance tests should prove that approvals are explicit events and that sensitive actions cannot proceed from vague conversational consent.

