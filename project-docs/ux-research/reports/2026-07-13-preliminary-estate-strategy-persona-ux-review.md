# UX Review Report: Preliminary Estate Strategy Through Core Personas

Date: 2026-07-13  
Artifact reviewed: `estate-strategy-report.html` and linked strategy modules  
Personas used: Erin McKee, Marcus Hill, Denise Carter, Tom Bianchi  
Research type: expert-led simulated persona walkthrough  
PII status: no real client data used

## One-Sentence Finding

The new Preliminary Estate Strategy is much closer to the right product shape, but it still needs to become scenario-adaptive: the first screen should change its verdict, warning, next step, and service emphasis based on whether the estate is hidden-equity, belongings-blocked, cash-starved, or high-risk.

## Persona Sources Found

- `content/projects/ux-research/pages/ux-persona-out-of-town-executor.md`
- `content/projects/ux-research/pages/ux-persona-local-caregiver.md`
- `content/projects/ux-research/pages/ux-persona-cash-poor-equity-rich.md`
- `content/projects/ux-research/pages/ux-persona-nearly-insolvent.md`

The current persona set is useful because each person tests a different promise:

- Erin tests whether the report gives a calm first answer to an out-of-town only child.
- Marcus tests whether belongings are handled as family trust infrastructure, not just cleanout labor.
- Denise tests whether the product protects an heir from spending personal money blindly.
- Tom tests whether Legacy can say "stop and get professional review" when an estate may be unsafe.

## Executive Summary

The current strategy page succeeds when it acts like a preliminary decision brief. It gives a verdict, four useful numbers, a recommended first move, draft service bands, REV-1500 readiness, and photo/data source cues. That is the right core.

The weak point is that the artifact is still too Keith-sample-shaped and too fixed. A real customer will have just spent about ten minutes answering questions and taking photos. By the time they see the strategy, the page should not explain the entire Legacy universe. It should say, very directly: "Here is what appears to be happening in your estate, here is what not to do yet, here is the next move, here is what Legacy could price, and here is what we still need to confirm."

The strategy should behave like a generated prequalification site, not a static report. The main page should be short. Deeper generated pages should handle money, property, belongings, cleaning, records, and help. The Ask Keith/Mike/Rachel companion should be the primary way to revise assumptions and explore alternatives.

## Simulated Think-Aloud By Persona

### Erin: Out-of-Town Only Child

Erin opens the strategy late at night after getting a low offer. She is tired, grieving, and afraid that she is being taken advantage of.

What she understands fast:

- The headline tells her not to rush the $80K offer.
- The four numbers give her a quick mental model: offer, upside, runway, monthly cost.
- The recommended sequence helps: protect, clear, price, review.
- The draft scope explains that Legacy is not jumping straight into a renovation.

Where she hesitates:

- She still needs a "what to do today" strip near the top.
- She may not know who handles grass, insurance, keys, utilities, and access if she is out of state.
- The page should more explicitly say that Legacy can coordinate remotely and prepare a packet for a call.

Likely quote:

> "I understand why not to accept the offer tonight. Now tell me exactly what to do tomorrow morning."

UX implication:

Erin needs a remote-executor safety layer immediately after the verdict: protect house, confirm insurance, stop fines, secure access, collect photos, and schedule the first call.

### Marcus: Local Caregiver Executor

Marcus is local, exhausted, and stuck between the house and siblings who do not want anything thrown away.

What he understands fast:

- Belongings are named as a first-class issue.
- The sell, vehicle, store, donate, discard routing logic feels practical.
- QR/status records and storage can reduce family blame.

Where he hesitates:

- The report still feels money/property-first before it feels family-trust-first.
- He needs to see heir visibility, permissions, and records sooner.
- Cleaning should be framed as diagnostic: the house cannot be priced until rooms, floors, odor, smoke, and damage can be seen.

Likely quote:

> "My problem is not just stuff. My problem is that everyone will blame me if I move the wrong thing."

UX implication:

For belongings-blocked estates, the first verdict should be "Belongings are blocking value." The first Legacy offer should be a belongings + cleaning sprint with family visibility and a record trail.

### Denise: Cash-Poor, Equity-Rich Heir

Denise sees possible house value but has almost no cash. She cannot personally bankroll the estate.

What she understands fast:

- Runway and monthly burn are the right mental model.
- She likes seeing vehicle and saleable assets as possible bridge funding.
- She needs fast-cash buyer paths to be legitimate, not shameful.

Where she hesitates:

- Keith's sample has $53K of bridge money, which may make the service feel aimed at people with cash.
- The page needs a direct warning: do not spend personal money blindly.
- Credits and service ranges must come after the free answer, not before financial safety is clear.

Likely quote:

> "This sounds useful, but what if I do not have the $8K to start?"

UX implication:

For cash-starved estates, the strategy should lead with a stoplight: cash runway, authority, what spending to pause, what assets can fund the next decision, and whether fast sale or bridge review is safer.

### Tom: Estate-At-Risk Executor

Tom is handling a risky estate with unclear debts, authority, repairs, or liens. He does not want hope first. He wants safety.

What he understands fast:

- REV-1500 readiness and professional-review language builds credibility.
- "Planning ranges are not quotes" helps.
- The records spine is a useful concept.

Where he hesitates:

- The current sample is optimistic. It may imply most estates have hidden upside.
- "What Legacy could do" must include "help you avoid spending" as a valid outcome.
- He needs professional boundaries near each recommendation, not only in the records area.

Likely quote:

> "Can this thing tell me not to spend money, or is it always trying to sell a project?"

UX implication:

For high-risk estates, the first verdict should be "Review before spending." The first paid option should be records/risk triage, minimal stabilization, or fast-exit support.

## Severity-Ranked Issues

### P1: The strategy is not visibly scenario-adaptive yet

Impact: The current page works best for Keith/Erin hidden-equity cases. Denise and Tom may feel the product assumes cash, upside, and service potential that their estate may not have.

Recommended fix: Generate a top verdict state from intake:

- Hidden equity likely
- Cash poor, equity rich
- Belongings blocking value
- High risk / review before spending
- Fast sale may be safest
- Preserve / rent / keep worth testing

Each state should change the headline, warning, first recommendation, service emphasis, and CTA.

### P1: The page needs a 24-hour action strip

Impact: Grieving users do not just need a model. They need the next small action.

Recommended fix: Add a compact strip directly after the verdict:

- Today: protect house, grass, insurance, access, utilities, water/heat.
- This week: photos, authority/will summary, car/item facts, bills without sensitive numbers.
- Before spending: ask Keith or talk to us if cash, authority, debt, or safety is unclear.

### P1: Personal-money risk is not prominent enough

Impact: Denise and Tom need to know that Legacy is not encouraging them to bankroll the estate recklessly.

Recommended fix: Add a clear warning module:

"Do not use personal funds for major work until authority, debts, equity, and recovery path are reviewed."

This should appear in cash-starved and high-risk variants, and remain available in all variants.

### P1: Belongings need a family-trust explanation sooner

Impact: Marcus needs more than cleanout. He needs a defensible process for siblings and heirs.

Recommended fix: Add a simple visual flow:

Photo -> QR/tag -> route -> status -> sale/donation/disposal/storage record -> family update.

Use "belongings" and "routing" language. Avoid "junk" except when the customer is explicitly classifying negative-value items.

### P2: The REV-1500 spine is useful but too technical as a primary label

Impact: Customers may not know what REV-1500 means yet, even if it is the correct internal spine.

Recommended fix: Public label should be "Records Map" or "Professional Review Packet." Subtitle can say "organized around PA REV-1500 categories."

### P2: Service scope can feel like a quote before trust is fully earned

Impact: Planning ranges are useful, but they can feel salesy if they appear before the user understands why this scope is recommended.

Recommended fix: Frame every package as:

- Why this is suggested
- What it prevents
- What the estate controls
- What it may cost
- What asset could offset it
- What must be reviewed before approval

### P2: The property opportunity needs clearer data-source framing

Impact: The report talks about potential, but customers will trust it more if they see how the estimate would be grounded.

Recommended fix: Add small source badges near property values:

- Customer photos
- Public property record
- AVM/comps estimate
- Realtor/appraiser review needed
- Contractor/GC review needed

### P2: Ask companion should become the main progressive disclosure pattern

Impact: The report should not carry every explanation. Customers should ask the right specialist from the section they are reading.

Recommended fix: Add section-level prompts:

- Ask Keith: "What changes if I need speed?"
- Ask Mike: "Is this kitchen worth replacing?"
- Ask Rachel: "What should be stored versus sold?"
- Prepare for Rodlena: "What records should I gather before legal/tax review?"

## Recommended Product Shape

The best near-term shape is a personalized strategy mini-site generated from the intake:

1. Main strategy page: verdict, four numbers, next action, 24-hour checklist, and one recommended path.
2. Money page: runway, burn, estate-funded options, fast-cash path, and personal-money warning.
3. Property page: photos needed, current condition, ROI-safe improvements, before/after concept, market ceiling, Mike review.
4. Belongings page: item routing, family visibility, storage, sale/donation/disposal, heir distribution, Rachel plan.
5. Cleaning page: smoke, odor, pet damage, debris, diagnostic cleaning, work zones, provider scope.
6. Records page: will/authority, REV-1500 categories, vehicle/title, receipts, expenses, professional-review packet.
7. Help page: DIY, credits, talk to us, provider quote, fast-cash buyer path, managed project.

The main page should stay short. The module pages should carry details. The Ask companion should revise assumptions and update the strategy.

## Priority Backlog

### P0: Next implementation pass

1. Add scenario-adaptive verdict variants to the strategy data and template.
2. Add a 24-hour / 7-day action strip after the hero.
3. Add personal-money warning and stop-spending variant.
4. Rename customer-facing REV-1500 section to "Records Map" with REV-1500 as the professional-review spine.
5. Add family-trust belongings flow and heir visibility preview.

### P1: Conversion and trust

1. Make service scope cards explain why the recommendation exists before showing price.
2. Add "what Legacy would not do yet" to prevent over-service fear.
3. Add fast-cash buyer as an honorable path in high-risk and cash-starved scenarios.
4. Add source/confidence badges next to every material number.
5. Add "submit draft for review" packet preview by persona scenario.

### P2: Deeper UX system

1. Use Ask Keith/Mike/Rachel as the main explanation layer on generated strategy pages.
2. Add section audio summaries after the content stabilizes.
3. Add shareable family/heir update artifact.
4. Add separate printable professional packet.
5. Add mobile "one-screen answer" mode for users with very low attention or high stress.

## Acceptance Criteria For The Next Strategy Version

Each persona should be able to answer these questions in under two minutes:

- What is happening in this estate?
- What should I do first?
- What should I not do yet?
- What does this cost to wait?
- What could Legacy help with?
- What can I do myself?
- What information is missing?
- When do I need a person or professional review?

Mobile first screen success criteria:

- Verdict visible
- One next action visible
- Four numbers visible
- One CTA visible
- No wall of text
- No service pressure before the customer understands the situation

## Follow-Up Test

Create scenario variants in the sample data and rerun the four personas against the same URL:

- Erin sees hidden-equity / remote-executor state.
- Marcus sees belongings-blocking state.
- Denise sees cash-poor / equity-rich state.
- Tom sees high-risk / review-before-spending state.

Success means each persona believes the strategy is talking to their situation, not only to Keith's example.
