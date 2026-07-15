# Artifact Spec Contract

## Purpose

Define the structured intent used to render an artifact.

An Artifact Spec is the JSON-like object an AI, human, import, or workflow produces. The runtime validates it before rendering or approval.

## Minimum Fields

- spec ID
- artifact ID and version target
- matter ID
- business pack ID
- artifact type
- schema version
- title and summary
- sections
- facts, assumptions, missing facts, confidence, risk
- service/page links
- actions and required capabilities
- credit actions
- handoff actions
- source/provenance references
- render targets
- privacy and visibility rules
- quality/review requirements

## Section Rules

Sections should use registered block types, such as briefing, metric row, evidence drawer, action card, service explanation, mini-brief link, workflow progress, appendix item, or transcript.

Business packs may add vertical section types, but the renderer must validate them.

## Governance Rules

- Specs cannot create protected actions directly.
- Links must resolve through the Service/Page Registry.
- Hidden/internal fields must not render to customer or print targets.
- Approval applies to a specific spec/artifact version.

## Tests

Tests should prove invalid sections fail, unsafe links fail, visibility rules are enforced, and render targets produce equivalent approved meaning.
