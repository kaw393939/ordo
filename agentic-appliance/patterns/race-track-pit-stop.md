# Race Track / Pit Stop

## Plain Language

The Race Track is the automatic lane. The Pit Stop is the human-review lane.

Low-risk, high-confidence work flows. Risky, uncertain, sensitive, expensive, or irreversible work pauses for a human.

## Why It Matters

Businesses need AI speed without giving AI unlimited authority.

This pattern makes HITL adjustable by risk, confidence, role, capability, policy, domain, customer state, and external side effects.

## Implementation Implication

Every important action receives a risk/confidence decision:

- continue automatically
- ask for missing data
- qualify customer
- route to human approval
- offer callback or message for human
- increase quality level before exposing output
- block
- escalate
- stage in outbox

## Testing/Governance Implication

Policy tests should prove that high-risk actions cannot skip pit stops. Eval tests should measure how often the system routes correctly.

## Agent Note

Never implement "human approval" as a vague boolean. Record why the pit stop was required, what quality/review path ran first, and what decision resolved it.

```mermaid
flowchart LR
  A["Intent or event"] --> B["Assess policy, risk, confidence"]
  B -->|Low risk / high confidence| C["Race Track: execute"]
  B -->|High risk or uncertainty| D["Pit Stop: human review"]
  D --> E["Approve, revise, reject, or escalate"]
  C --> F["Write event and update projections"]
  E --> F
```
