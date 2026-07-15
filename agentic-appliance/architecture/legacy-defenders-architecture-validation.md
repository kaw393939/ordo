# Legacy Defenders Architecture Validation

## Verdict

Yes. The Agentic Business Appliance architecture can support the current Legacy Defenders site, and the current site is strong evidence that the architecture is pointed at the right product shape.

The site is not merely a static marketing mock. It already expresses the intended runtime: a managed estate relationship, a sample/free golden artifact, a value ladder, specialist actions, AI-assisted intake, human handoff, privacy warnings, credit-funded deeper work, professional boundaries, mini-brief drill-downs, indexed print output, and a workspace concept.

## Current Legacy Surface Reviewed

- [Estate Strategy Report template](../../templates/estate_strategy_report.html)
- [Mini-Brief template](../../templates/mini_brief.html)
- [Home strategy app template](../../templates/sections/hero.html)
- [Strategy demo JS](../../static/js/modules/strategy-demo.js)
- [Strategy content JS](../../static/js/modules/strategy-content.js)
- [Strategy composer JS](../../static/js/modules/strategy-composer.js)
- [Sensitive data check JS](../../static/js/modules/sensitive-data.js)
- [Estate Workspace page](../../content/pages/estate-workspace.md)
- [Legacy Service Plan page](../../content/pages/legacy-service-plan.md)
- [Human Help page](../../content/pages/human-help.md)
- [Guide page](../../content/pages/guide.md)
- [Services data](../../content/data/services.yaml)
- [Contact intake data](../../content/data/contact-intake.yaml)
- [Compliance data](../../content/compliance.yaml)

## Architecture Mapping

| Legacy surface | Architecture primitive |
| --- | --- |
| Rachel/Mike front door | Managed Conversation plus Contextual AI Companion |
| Dad's house in Verona | Work Matter / EstateCase |
| Keith's Estate Strategy Brief | Golden Artifact and Artifact Contract |
| Legacy service plan and Keith mini-briefs | Render Targets from an Artifact Spec |
| Protect, Estate Math, Belongings, Real Estate, Timeline, Report | Business-pack lanes and artifact sections |
| Workflow strip: intake, privacy, math, photo review, quality pass, person check | Workflow DAG plus Quality DAG |
| Credit action cards | Credit Action Contract and AI Spend/Value Ledger |
| Handoff cards and Talk to us | Qualified Handoff Packet |
| Print/PDF/share brief | Artifact publication state |
| Indexed printable brief | Render Target and publication state |
| Guide/service/story/common links | Service/Page Registry |
| Audio guide/transcripts | Voice-forward UI primitive |
| Upload photos/PDFs and mic input | File intake plus multimodal conversation |
| Sensitive data warnings/checks | Privacy Vault preflight |
| Professional/legal/tax boundaries | Policy and Capability Registry |
| Estate Workspace | Work Matter projection |
| Situation pages | Qualification entry points |
| Services and local pilot offers | Value Ladder and Business Pack offers |
| Provider/professional packets | Approved deliverables and outbox adapters |

## What Fits Cleanly

- The page-is-artifact doctrine fits the Estate Strategy Brief exactly.
- The sample/free strategy -> credits -> human review path is already present in copy, UI, and service data.
- Handoff is not a bolt-on. The site repeatedly says a person should join when judgment, authority, money, provider work, or professional review matters.
- Privacy and professional boundaries are already part of the product, not just legal footer text.
- The current UX already uses progressive disclosure: sample first, one-sentence start, section lanes, evidence drawers, audio summaries, and next-action cards.
- The updated UX proves artifact render targets: main guide, mini-brief pages, service plan, print packet, chat actions, and handoff routes.
- The system naturally needs event-backed projections because the same estate state appears in chat, report, workspace, contact handoff, and future provider packets.

## Required Adaptation

The architecture needed two explicit concepts that the Legacy site makes obvious: Work Matter and Artifact Spec rendering.

For Legacy, the Work Matter is an EstateCase. It persists across conversations, artifacts, photos, belongings, records, providers, tasks, credits, and human review. This has now been captured in [Work Matter Contract](../contracts/work-matter-contract.md).

The Estate Strategy Brief should be modeled as an Artifact Spec with render targets. The main report, mini-briefs, service-plan page, print packet, chat cards, and handoff packet should be views of approved structured work.

The first runtime should not flatten Legacy into a chat transcript and a static report. It should model:

`Managed Conversation -> EstateCase Work Matter -> Artifact Spec -> Render Targets -> next specialist artifact/workflow -> handoff/approval`

## Remaining Legacy-Specific Needs

- Matter-specific records: property, people/roles, authority, urgency, location, assets, debts, offers, carry, deadlines, belongings, records, providers, and professional questions.
- Participant visibility: executor, heir, professional, provider, operator, and owner views need scoped access.
- QR/item workflows: belongings and inventory need item-level records, statuses, tags, custody, sale support, donation, shipping, and storage.
- Provider coordination: scopes, schedules, access notes, photos, invoices, completion status, and disclosure of partner/affiliate relationships.
- Professional-boundary checks: legal/tax/appraisal/lending/insurance/brokerage/licensed-trade claims must be policy-gated.
- Secure upload evolution: public intake can reject obvious sensitive data, but runtime needs Privacy Vault, retention, and redaction/tokenization.
- Acceptance tests: Legacy needs golden flows for free strategy, handoff, House AI, belongings batch, records packet, provider packet, credit refund/failure, and recovery.
- Artifact-spec tests: Legacy needs golden specs for Estate Strategy Brief, service plan, belongings mini-brief, house mini-brief, funding mini-brief, records packet, and indexed print packet.

## Architecture Conclusion

The architecture supports Legacy, but only if implementation keeps the central rule:

`conversation controls work; Work Matter holds the case; Artifact Specs express decisions; render targets show them; workflows do slow work; humans approve consequential moves; events preserve truth`

That is the elegant shape. It is reusable, but not generic in the weak sense. Legacy becomes a Business Pack plus vertical modules on top of the same runtime blocks.
