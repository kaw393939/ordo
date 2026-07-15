# Artifact Contract

## Purpose

Define the durable work product created by the appliance.

Artifacts are not chat messages. They are versioned business work products that can be reviewed, approved, shared, printed, handed off, archived, and recovered.

## Minimum Fields

- artifact ID
- artifact type
- artifact version
- current Artifact Spec ID
- Work Matter ID when applicable
- business pack ID
- managed conversation ID
- source events and files
- facts and assumptions
- missing facts
- confidence and risk
- recommendation
- next actions
- credit/value impact when relevant
- review status
- publication status
- archive status
- visibility rules
- render target manifest

## State Dimensions

Avoid one overloaded lifecycle enum. Use separate dimensions:

- Origin: sample, free_personalized, specialist_draft, owner_onboarding, imported, generated_internal.
- Review Status: not_required, draft, quality_reviewed, human_review_requested, human_reviewed, approved, rejected, needs_revision.
- Publication Status: private, customer_visible, printable_shareable, provider_visible, professional_packet.
- Archive Status: active, superseded, archived, quarantined.

## Required Events

- artifact.created
- artifact.version_created
- artifact.review_requested
- artifact.quality_reviewed
- artifact.human_reviewed
- artifact.approved
- artifact.rejected
- artifact.published
- artifact.superseded
- artifact.archived
- artifact.quarantined

## Versioning Rules

- Revisions create a new artifact version.
- Approval applies to a specific artifact version.
- Published/shared output references an approved or explicitly allowed version.
- Superseded versions remain reconstructable.
- Artifact Specs and render targets are versioned under the artifact version.

## Related Contracts

- [Artifact Spec Contract](artifact-spec-contract.md)
- [Artifact Patch Contract](artifact-patch-contract.md)
- [Render Target Contract](render-target-contract.md)
- [Service Page Registry Contract](service-page-registry-contract.md)

## Tests

Artifacts must be reconstructable from events and must never lose source, confidence, risk, review, approval, spec, render-target, or publication history.
