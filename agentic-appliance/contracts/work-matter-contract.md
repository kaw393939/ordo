# Work Matter Contract

## Purpose

Define the durable business subject the appliance is working on.

A Work Matter is not the chat and not the final report. It is the case, opportunity, project, account, estate, onboarding, or customer problem that conversations, files, artifacts, jobs, handoffs, and decisions attach to.

## Why It Exists

Legacy Defenders proves the need. The inherited-home situation persists across Rachel chat, Estate Strategy Brief, photos, belongings, records, provider scopes, calls, credits, and future workspace activity.

Without this concept, future agents will overload either chat history or one giant artifact.

## Minimum Fields

- matter ID
- matter type
- business pack ID
- owner/customer/stakeholder IDs
- managed conversation IDs
- current primary artifact ID
- status
- source/channel/QR/referral context
- qualification summary
- risk flags
- privacy classification
- related files
- related workflows
- related handoff packets
- related credit/value events
- current projection version
- created/updated timestamps

## Generic Examples

- Legacy Defenders: EstateCase.
- Consulting business: Opportunity or Relationship.
- Owner onboarding: BusinessSetupMatter.
- Renovation agent: RoomPlan or HouseProject.
- Belongings agent: InventoryBatch.

## Required Rules

- A Work Matter is created by a command and recorded by an event.
- Matter projections are rebuildable from events, artifacts, files, and workflow outputs.
- A Matter may have many conversations and many artifacts.
- Artifacts should reference the Matter they describe.
- Human handoff packets should reference the Matter when one exists.
- Business packs can define matter-specific fields, but core runtime owns identity, linkage, status, privacy, and recovery.

## Testing

Tests should prove that conversations, artifacts, files, workflows, handoffs, credits, and notifications remain attached to the correct Work Matter and can be replayed into the current workspace projection.
