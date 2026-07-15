# Legacy Defenders Updated Site Review

## Purpose

Capture what the updated Legacy Defenders strategy/report surface teaches the appliance architecture.

This file treats the current site as reference material, not as runtime code to preserve.

## Updated Signal

The Legacy strategy report is no longer only a sample report. It is becoming a customer-specific guide hub.

It now demonstrates:

- main Estate Strategy Brief
- internal section index
- mobile disclosure/collapsible sections
- linked mini-brief pages
- contextual service-plan page
- printable indexed packet
- common guide/service/human-help links
- credit-funded deeper actions
- human/professional handoff routes
- business explanation embedded in the artifact

## Source Surfaces

- `templates/estate_strategy_report.html`
- `templates/mini_brief.html`
- `content/pages/legacy-service-plan.md`
- `content/pages/keith-belongings-plan.md`
- `content/pages/keith-house-plan.md`
- `content/pages/keith-funding-plan.md`
- `content/pages/keith-records-packet.md`
- `static/js/modules/brief-disclosure.js`

## Architecture Lesson

The artifact should be a structured guide, not a blob of prose.

For the appliance runtime, the AI should write an Artifact Spec. The runtime validates it and renders different targets:

- web artifact page
- mini-brief pages
- indexed print/PDF packet
- chat cards
- handoff packets
- owner/operator views

## Business Story Lesson

The artifact must explain the business while helping the customer.

Legacy needs to explain:

- what Legacy does
- why sequence matters
- when AI helps
- when Keith, Rachel, Mike, Rodlena, providers, or professionals help
- what Legacy does not do
- why credits fund deeper technology work
- why human review matters before consequential action

Generic onboarding should collect this as a Business Story Profile and Service Narrative Profile.

## Runtime Lesson

Small changes should patch the artifact quickly. Large changes should run through a Workflow DAG.

Legacy examples:

- change mortgage payoff: small fact update plus math/summary patches
- add room photos: workflow for photo review, concept generation, quality pass, and Mike/GC review
- create mini-brief: render target from approved artifact/service spec
- print packet: indexed render target with appendix and boundaries

## Documentation Implication

The docs need first-class concepts for Artifact Spec, Artifact Patch, Render Target, Service/Page Registry, Two-Speed Artifact Engine, Context Budget Router, and realtime LiveView patching.
