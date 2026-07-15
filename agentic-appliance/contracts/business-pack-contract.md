# Business Pack Contract

## Purpose

Define how a business specializes the appliance without forking core runtime behavior.

## Minimum Contents

- Business Operating Profile
- Business Story Profile
- Service Narrative Profile
- brand and experience profile
- offers and services
- customer qualification rules
- disqualifiers and boundaries
- golden artifacts
- artifact templates
- artifact spec templates
- render target rules
- service/page registry
- value ladder
- workflows and specialist actions
- prompt slot defaults
- handoff and availability rules
- notification rules
- credit sponsorship policy
- governance boundaries
- knowledge sources
- approved story/service snippets
- sample conversations
- golden artifact examples
- acceptance tests

## Versioning Fields

- business pack ID
- source pack version
- approved runtime version
- profile version
- schema version
- migration notes
- approval artifact ID
- approved by
- approved at

## Source And Runtime Rule

Business packs may live as Markdown/YAML/JSON source material, but runtime behavior must use an approved validated snapshot.

The approved snapshot is the source of truth for live behavior. Source files are editable material. They do not become live policy until validated and approved through a reviewable artifact.

## Governance

Business packs can extend behavior through configuration, workflows, prompts, examples, and vertical modules. They must not bypass core capabilities, commands, events, ledgers, privacy, prompts, approvals, or outbox.

Business story, service narrative, page registry, and generated-page rules are business-pack material. They must be approved before customer-facing artifacts use them.

## Migration Rule

Pack or profile migrations must:

- name the old and new schema version
- produce a reviewable artifact when owner-visible behavior changes
- preserve previous approved snapshots
- write pack/profile version events
- provide rollback or supersede guidance

## Tests

Each pack needs at least one sample conversation that produces a free artifact, a next-service recommendation, and a handoff or approved deliverable.

Tests should also prove unapproved source changes do not affect live behavior, unapproved story claims do not render, and artifact links resolve through the approved Service/Page Registry.
