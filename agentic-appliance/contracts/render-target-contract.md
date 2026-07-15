# Render Target Contract

## Purpose

Define the output forms generated from an Artifact Spec.

The artifact is the durable work. Render targets are views of that work.

## Target Types

- web artifact page
- mini-brief page
- indexed print/PDF packet
- chat card
- handoff packet
- owner/operator view
- notification summary
- API/export view

## Minimum Fields

- target ID
- artifact ID and version
- target type
- audience
- visibility policy
- section inclusion rules
- layout template
- action mapping
- source/link handling
- generated timestamp
- checksum or version hash

## Rules

- Render targets must not invent content outside the approved spec.
- Customer targets must hide internal notes and admin-only cost fields.
- Print targets should include index, boundaries, sources, and appendix when useful.
- Chat cards should summarize and link; they should not carry full long-form output.
- Actions render as commands with capability checks.

## Tests

Tests should prove every target respects visibility, links, actions, source notes, and artifact versioning.
