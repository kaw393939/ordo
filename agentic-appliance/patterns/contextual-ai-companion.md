# Contextual AI Companion

## Plain Language

The AI should not live only in a homepage chat box. It should move with the user as a contextual companion: FAB, side panel, bottom composer, or page-level operator.

The page is the artifact. The AI is the operator. Chat is the control surface.

## Why It Matters

Users need durable pages for reports, workflows, handoffs, credit/value briefings, and owner views. They also need to ask questions and change direction without hunting through menus.

## Implementation Implication

The AI companion should know the current page context:

- strategy page: revise assumptions, explain evidence, compare options
- workflow page: explain progress, retry, escalate, change quality level
- owner briefing: summarize today, identify callbacks, explain value created
- report page: update section, show source, request human review
- QR campaign page: explain source performance and next action

Messages may contain interactive work objects:

- summaries
- buttons
- confidence/risk labels
- missing facts
- file upload targets
- charts/tables
- credit estimates
- callback windows
- artifact links
- evidence drawers

## Testing/Governance Implication

Every interactive message action should map to a command, capability check, event, and recovery path.

The companion must not become a hidden privileged backdoor around normal workflow and policy.

