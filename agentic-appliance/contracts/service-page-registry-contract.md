# Service Page Registry Contract

## Purpose

Define the approved pages, links, generated page types, and service explanations available to artifacts.

## Minimum Fields

- registry ID
- business pack ID
- schema version
- common pages
- generated page templates
- mini-brief types
- service lanes
- allowed links by matter/artifact state
- CTA rules
- boundary snippets
- print appendix entries
- approval/version metadata

## Rules

- Artifact links should resolve through the registry.
- Generated pages must map to a registered template/type.
- Customer-specific pages must attach to a Work Matter and Artifact Spec.
- Boundary pages and professional disclaimers should be available as approved snippets.
- Registry changes require owner approval when they affect customer-facing claims or actions.

## Tests

Tests should prove broken links fail validation, disallowed links do not render, and generated pages remain tied to the correct matter, artifact version, and visibility policy.
