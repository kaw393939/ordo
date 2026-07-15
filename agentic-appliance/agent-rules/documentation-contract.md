# Documentation Contract

Docs are part of the system, not decoration.

## Document Kinds

- Durable doctrine and architectural policy.
- Executable contracts and schemas.
- Generated current-state catalogs.
- Short feature intent.
- Revision-bound JIT implementation packets.
- Completion evidence and human review artifacts.
- Historical evidence in `archive/`.

Do not mix these kinds without labeling their authority and lifecycle.

## Every Major Concept Needs

- plain-language explanation
- why it matters
- implementation implication
- testing/governance implication
- at least one concrete example, preferably Legacy or consulting

## Every Runtime Context Should Eventually Have

- README
- public boundary
- command catalog
- event catalog
- capability references
- workflow references
- tests inventory
- forbidden shortcuts
- recovery notes

## Context Budget

Docs should help future agents read less, not more. Split long files by concept and keep start files compressed.

The root `AGENTS.md` is a bootloader and router, not an encyclopedia. Changing milestone state belongs in `development-docs/CURRENT-STATE.yaml`. Detailed implementation design is generated on demand from current facts.

## Contract Rule

Runtime-facing docs should link to the relevant contract in `contracts/` instead of inventing a second shape.

## Public Content

Public writing should be clear, succinct, warm, and useful to students, professionals, and small-business owners.

## Review Rule

When docs get longer, ask whether the extra detail belongs in a separate spec, pattern, ADR, or generated catalog.

## Freshness Rule

- One fact has one authoritative owner.
- Do not manually duplicate lists that can be generated from code, migrations, tests, manifests, or schemas.
- Generated catalogs fail validation when their inputs change.
- JIT packets record a base revision and relevant input hashes.
- Completed packets stop being architectural authority; promote only durable decisions.
- Archived prototypes and superseded documents are evidence, not current requirements.
