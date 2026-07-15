# UX Think-Aloud Report: Erin, Out-of-Town Only Child

Date: 2026-07-13  
Artifact reviewed: Preliminary Estate Strategy and related homepage path  
Persona: Erin McKee, out-of-town only child executor  
Research type: expert-led simulated think-aloud using the composite persona  
PII status: no real client data used

## Executive Summary

Erin understands the value proposition when the page gives her one direct answer: do not accept the low offer yet, protect the house, clear the bottleneck, then price the property with better facts. The experience weakens when it asks her to compare too many paths before she has emotionally accepted the first recommendation.

The strongest product shape is a decision brief, not a report/dashboard. The page should act like a calm advisor: answer first, show the few numbers that matter, explain what Legacy would do next if hired, and keep alternate scenarios available through Keith rather than forcing the customer to read all options at once.

## Scenario

Erin is 52, lives eight hours away, and is handling her father's estate alone. She has an $80K as-is offer, about $45K cash, an estimated $8K vehicle, a $26K mortgage, smoke damage, belongings throughout the house, and about $1.25K per month in carrying cost. She is grieving, suspicious of being exploited, and afraid of making a once-in-a-lifetime financial mistake.

Primary task: decide whether the Preliminary Estate Strategy helps her understand the next safe move and whether Legacy is worth contacting.

## Think-Aloud Notes

### Homepage

"Inherited a house? Talk to Keith" is clear and emotionally appropriate. Erin does not want a form; she wants permission to explain the situation in one sentence. The left rail is useful because it tells her the system sees the whole problem: money, property, belongings, timeline, records, and help.

Risk: if the next build drifts into framework or generic technology language, Erin will not know she is in the right place.

### Preliminary Strategy First Screen

Erin wants the answer immediately. She responds well to a direct warning: "Do not decide on the $80K offer tonight." She also needs the answer to avoid sounding like a sales pitch for renovations. "Hidden equity situation" and "protect value before spending big" are clearer than "strategy pack" or "dashboard."

Risk: a large visual report with many sections makes her feel like she has homework. The page should make her feel that work has already been done.

### Estate Numbers

The four numbers work:

- $80K offer in hand
- $53K liquid bridge
- $1.25K monthly carry
- $180K-$230K value to test

Erin understands these faster than paragraphs. The language should emphasize that the $80K offer is a floor, not the plan.

### Legacy Help

Erin needs to understand what paid help would actually do before she reads deep details. The first service explanation should not feel like a catalog. It should say: if you want help, Legacy would begin with the smallest paid step that protects value and creates a better decision.

The most relevant paid path for Erin is clear + route belongings, then price the house. Mike's property plan and Rodlena/professional records packet are important, but they should be framed as follow-up paths after the first bottleneck is clear.

### Options

Too many visible options increase anxiety. Erin does not want to be asked to choose among "sell fast," "clear + price," and "restore / rent / keep" on first read. She wants the system to recommend one path and allow her to ask Keith what changes if speed, cash, or keeping the house becomes more important.

Recommended UX: show one working recommendation. Put backup paths behind a disclosure.

### Records And Authority

Records language is useful when it avoids legal/tax conclusions. Erin needs to know the system is collecting facts for professional review, especially deed/title, will/authority, vehicle title, expenses, sale notes, and REV-1500 readiness.

Risk: if records appear too late, she may not understand why Legacy is safer than a cleaner, contractor, or fast-cash buyer.

## Findings

### P1: The public source had drifted to a different business

Impact: a build would publish Agentic Business Appliances language, navigation, and footer labels over the Legacy Defenders home. This would break trust immediately for this customer.

Resolution implemented: restored the home source, navigation, site identity, and footer action band to Legacy Defenders / Keith-first language.

### P1: The strategy gave too many choices too early

Impact: Erin is not ready to compare all paths. Showing every path equally makes the artifact feel like a dashboard instead of a recommendation.

Resolution implemented: changed the main options section to one working recommendation with alternate paths behind a disclosure.

### P1: Legacy's paid help appeared too late

Impact: Erin may understand the math but still not understand what Legacy would do for her.

Resolution implemented: moved "What Legacy would do first" near the top, directly after the key numbers.

### P2: Some strategy copy sounded system-authored

Impact: phrases like "conversation receipt" and broad "draft paths" make the page feel less like a human decision brief.

Resolution implemented: changed customer-facing labels to "Facts Keith used," "What this is based on," and "Working recommendation."

### P2: The report stylesheet had fragile responsive coverage

Impact: the page risked mobile layout collapse or print problems after recent edits.

Resolution implemented: restored mobile/tablet/print rules for the living strategy stylesheet and added responsive support for the recommended-path block.

### P2: The headline scale was too large for a serious decision memo

Impact: the typography felt dramatic rather than calm, especially for a grieving user.

Resolution implemented: reduced the desktop and mobile H1 scale while keeping the first answer visually dominant.

## Product Recommendations

1. Keep the free strategy as a decision brief, not a full report.
2. Always show one recommended next move first.
3. Use Keith for revisions instead of exposing every alternate path by default.
4. Introduce Legacy help early, but frame it as "what we would do if you want help," not a sales menu.
5. Treat records and authority as safety rails throughout the journey, not a late appendix.

## Follow-Up Test

Run the same task with Denise, the cash-poor equity-rich persona. The question should be: does the updated strategy clearly protect her from spending personal money before authority, debt, equity, and runway are reviewed?
