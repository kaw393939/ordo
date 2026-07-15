# 0009: Artifact Spec Renderer And Patch Engine

## Status

Accepted

## Context

The updated Legacy Defenders strategy report now behaves like a customer-specific guide hub. It links the main brief to mini-briefs, service-plan pages, common pages, human help, workspace, and printable output.

Keith's ACEScg renderer experiment also proved that AI can be most useful when it writes structured intent that a deterministic renderer executes and tests.

## Decision

Treat customer artifacts as structured Artifact Specs rendered into multiple targets.

Small edits should become Artifact Patches. Larger edits should run through Workflow DAGs. Elixir/Phoenix/LiveView should stream validated render updates for a responsive experience.

## Consequences

- AI writes specs and patches, not DOM or hidden business mutations.
- The runtime validates specs before rendering.
- The same artifact can render as web page, mini-brief, print/PDF, chat card, handoff packet, or owner view.
- Token use can be minimized by patching affected sections rather than regenerating whole artifacts.
- Tests can validate specs, patches, render targets, visibility, links, and recovery.
