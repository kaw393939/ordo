# Business Appliance Feature System Spec

## Status

Compressed historical handoff.

This file originally held the large cross-cutting feature system spec for the shared appliance, Legacy Defenders, and consulting proof packs. The useful material has been promoted into smaller canonical docs.

Read these instead:

1. [Framework Shape](../FRAMEWORK-SHAPE.md)
2. [Contracts](../contracts/README.md)
3. [Software Design](../software-design/README.md)
4. [Shared Runtime MVP](shared-runtime-mvp.md)
5. [Consulting Business MVP](consulting-business-mvp.md)
6. [Legacy Defenders MVP](legacy-defenders-mvp.md)
7. [Legacy Defenders Business Pack](legacy-defenders-business-pack.md)
8. [Response To Business Appliance Feature System Spec](response-to-business-appliance-feature-system-spec.md)

## Canonical Product Shape

The shared framework is not a chatbot. It is an artifact-centered agentic business appliance.

The reusable spine is:

`managed conversation -> work matter -> artifact spec -> render targets -> value ladder -> patch/workflow engine -> quality/HITL -> approved deliverable -> ledgers -> graph memory -> recovery`

## Shared Runtime Must Own

- managed conversation
- artifact lifecycle
- reviewable artifact workflow
- value ladder workflow
- business pack loading
- customer qualification
- qualified handoff
- workflow DAG
- Quality DAG
- credit, cost, work, value, and sponsorship ledgers
- LLM Gateway
- Prompt Packet / Prompt Slot Builder
- Privacy Vault
- notification workflow
- event ledger
- QR context and attribution
- contextual companion / interactive message cards
- backup and semantic recovery

## Proof Packs

Consulting proves the lightweight default business pack:

`event QR -> free Opportunity Briefing -> recommended callback/advisory offer -> AI-assisted proposal draft -> Keith review -> approved follow-up`

Legacy Defenders proves the deep vertical business pack:

`sample Estate Strategy Brief -> free customer strategy -> House AI / Belongings / Records / Human Review -> specialist draft -> approved packet/work`

## Rule For Future Work

If a feature cannot answer these questions, it is not ready:

- What business pack owns it?
- Where does it attach to the managed conversation?
- What artifact, workflow, event, notification, and recovery path does it create?
- Does it require credits, sponsorship, human review, or all three?
- What contract does it satisfy?
- What test proves it works?
