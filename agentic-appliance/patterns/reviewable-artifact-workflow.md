# Reviewable Artifact Workflow

## Plain Language

AI drafts. Humans judge. The system implements approved intent.

The universal loop is:

`input -> draft artifact -> discuss/revise -> approve -> structured intent -> implement -> notify/monitor/recover`

## Why It Matters

This prevents free-form chat from directly mutating important business state. Artifacts become the safe bridge between conversation and action.

## Legacy Example

The Estate Strategy Brief can start as a sample, become a free personalized artifact, then lead to drafts such as a House AI plan, Belongings Plan, Records Packet, or Contractor Packet.

High-risk outputs route to Mike, Rachel, a care coordinator, or a professional-review path before becoming approved deliverables.

## Implementation Implication

A reviewable artifact should include the fields described in [Artifact Contract](../contracts/artifact-contract.md):

- type and lifecycle state
- source conversation and files
- facts, assumptions, missing facts
- confidence, risk, evidence
- policy warnings
- cost/credit impact
- approval status
- approved structured intent
- implementation workflow ID

## Testing/Governance Implication

Tests should prove consequential changes require an approval event and execute through commands/workflows, not direct chat mutation.

Examples include brand changes, notification rules, credit sponsorship policy, strategy reports, provider packets, and future code-change specs.

