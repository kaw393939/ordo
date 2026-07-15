# Race Track / Pit Stop Diagram Spec

## Purpose

Explain AI governance as runtime behavior instead of policy theater.

The diagram should be simple enough to repeat after one viewing:

- Race Track: routine work moves quickly.
- Pit Stop: consequential work slows down for review.
- Finish Line: approved artifact or human handoff.
- Telemetry: sources, checks, confidence, model cost, credits, reviewer, decision, and recovery path.

## Web Diagram

The public governance page implements the diagram as accessible HTML and CSS, not a static image. This keeps it responsive, readable, searchable, and easy to revise.

## Slide Diagram

The presentation deck should use editable native PowerPoint shapes:

1. Left lane: Race Track with five steps: Intake, Draft, Check, Revise, Update.
2. Right lane: Pit Stop with six review triggers: Money, Safety, Privacy, Professionals, Promises, Trust.
3. Bottom lane: Telemetry with evidence and event logging.
4. Finish marker: Approved artifact or human handoff.

## Governance Rule

If an action affects audit, billing, safety, privacy, reputation, customer trust, professional boundaries, or recovery, it writes an event and may require human review.

## Language Standard

Do not describe governance as "guardrails" only. Guardrails imply constraints around a model. Race Track / Pit Stop describes the work system itself.
