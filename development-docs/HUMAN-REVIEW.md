# Human Review Contract

## Principle

Keith reviews product outcomes, business behavior, risk, and experience. Automated checks and independent agents review implementation mechanics. A milestone is not complete merely because code exists or tests pass.

## Definition Of A Reviewable Increment

A reviewable increment:

- Produces an observable customer, owner, operator, or system outcome.
- Runs through a seeded, resettable scenario without manual database changes.
- Explains what changed and why in plain language.
- Shows intentionally incomplete or simulated behavior honestly.
- Includes relevant mobile, desktop, accessibility, failure, and recovery demonstrations.
- Identifies decisions, known limitations, risks, and deferred work.
- Is tied to an exact implementation revision and evidence record.

## Review Center Contents

Each milestone should generate a local Review Center page or artifact containing:

1. **Outcome:** one paragraph describing what is now possible.
2. **Why it matters:** customer and business value.
3. **Try it:** one action that opens the running feature.
4. **Guided scenario:** roles, sample data, expected path, and reset control.
5. **What to notice:** a short list of product questions, not implementation details.
6. **Evidence:** summarized tests, evals, accessibility, security, performance, and recovery results with drill-down links.
7. **Visible system behavior:** artifacts, workflow timeline, event/audit view, permissions, versions, cost/value, or other appropriate proof.
8. **Known limitations:** honest omissions and stubs.
9. **Decisions:** cards with recommendations and alternatives when owner judgment is required.
10. **Actions:** approve milestone, request changes, add feedback, or defer a decision.

## Review Different Kinds Of Work

- **UX work:** use the flow on desktop and mobile; inspect keyboard and screen-reader behavior; compare before and after when useful.
- **Workflow work:** start a job, observe progress, simulate failure, retry or recover, and inspect the resulting artifact.
- **Data work:** create a relationship and multiple matters, export them, verify isolation, and restore a known version.
- **Security work:** use a plain-language threat/risk view and attempt seeded unauthorized actions.
- **Infrastructure work:** boot, stop, restart, inspect health, trigger backup, and verify restore rather than reading configuration files.
- **Agent/LLM work:** compare golden scenarios, evidence, costs, policy stops, deterministic calculations, and model-adapter behavior.

## Approval Record

Approval attaches to:

- Milestone and feature identifiers.
- Review artifact version.
- Implementation revision.
- Scenario and fixture versions.
- Test/eval evidence hashes.
- Reviewer, timestamp, status, and comments.

If the implementation or relevant evidence changes materially after approval, the review becomes stale and must be regenerated.

## Feedback Contract

Feedback should be capturable directly on the relevant screen, artifact section, workflow stage, or decision. The system stores the user role, scenario, version, location, note, severity, and requested outcome. Agents translate accepted feedback into a new feature request or packet revision; they do not silently reinterpret it.

## Human Attention Budget

Review packages should be concise. Default to a five-to-fifteen-minute guided review with optional drill-down. Stop and request attention only when there is something meaningful to experience or decide.
