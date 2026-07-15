# Artifact Spec Renderer

## Plain Language

The AI writes a structured Artifact Spec. The runtime validates and renders it.

The AI is the director. The appliance is the renderer.

## Why It Matters

This keeps agents from hand-coding pages, rewriting whole reports unnecessarily, or hiding business logic inside prose.

One approved spec can render a web page, mini-brief, print packet, chat card, handoff packet, and owner/operator view.

## Implementation Implication

Use [Artifact Spec Contract](../contracts/artifact-spec-contract.md), [Render Target Contract](../contracts/render-target-contract.md), and [Service/Page Registry Contract](../contracts/service-page-registry-contract.md).

The renderer should:

- validate sections and blocks
- enforce policy and visibility
- resolve service/page links
- render deterministic UI components
- create print/PDF views
- expose action cards as commands
- preserve source/provenance references
- record rendered output versions

## Testing/Governance Implication

Tests should prove invalid specs fail before rendering, protected actions require commands/capabilities, and print/web/handoff views do not leak hidden fields.

## Legacy Example

The Estate Strategy Brief, Legacy service plan, and Keith mini-briefs should eventually be render targets from structured specs, not hand-authored page islands.
