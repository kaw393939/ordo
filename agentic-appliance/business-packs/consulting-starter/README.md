# Consulting Starter Pack

Status: Phase 2 source spec ready for review
Pack ID: `consulting_starter`
Default route: `/projects/consulting/`
Primary work matter: `opportunity`
Primary golden artifact: `opportunity_briefing`
Primary reviewed artifact: `proposal`

## Purpose

The Consulting Starter Pack is the default business pack for the Agentic Business Appliance.

It proves the framework with a simple service-business loop that a solopreneur can understand, reuse, and run:

```text
referral or direct visitor
-> managed chat intake
-> Opportunity work matter
-> Opportunity Briefing
-> simple proposal or quote
-> owner/staff review
-> customer response
-> referral, token, and conversion KPIs
```

This pack is intentionally smaller than Legacy Defenders. It should demonstrate the reusable appliance spine before the heavier inherited-home vertical is migrated:

```text
managed conversation -> work matter -> artifact spec -> render target -> workflow -> review -> ledgers -> recovery
```

## Source Material

The pack is governed by the framework and runtime docs, especially:

- `agentic-appliance/project-control/master-roadmap.md`
- `agentic-appliance/project-control/definition-of-usable-demo.md`
- `agentic-appliance/mvps/consulting-business-mvp.md`
- `agentic-appliance/contracts/business-pack-contract.md`
- `agentic-appliance/architecture/business-pack-operating-profile.md`
- `agentic-appliance/runtime-spec/README.md`
- `agentic-appliance/runtime-spec/artifact-proposal-spec-v0.md`
- `agentic-appliance/runtime-spec/workflow-executor-v0.md`
- `agentic-appliance/runtime-spec/llm-gateway-tool-registry-v0.md`
- `agentic-appliance/runtime-spec/acceptance-test-plan-v0.md`

## Business Promise

The pack helps a small service business turn an unknown visitor or referral into a qualified opportunity with a useful artifact, a clear next step, and a reviewable proposal.

The user should not experience this as generic AI chat. The visible value is the artifact that emerges from the conversation.

## Demo Scope

The first usable Consulting demo is ready when Keith can run this flow without manual database edits:

```text
anonymous visitor arrives from a direct link or referral link
-> visitor chats with the AI about a business problem
-> runtime creates or updates an Opportunity work matter
-> visitor registers or logs in
-> anonymous conversation transfers to the authenticated account
-> runtime drafts an Opportunity Briefing and simple proposal/quote
-> customer dashboard shows the proposal
-> staff/admin dashboard shows the submitted proposal in a queue
-> staff reviews and edits the proposal
-> runtime versions the proposal
-> staff sends the offer
-> customer accepts or requests changes
-> event, token, and referral KPIs are visible
```

Not required for the first demo:

- payments
- production deployment
- real SMS or email delivery
- real eBay integration
- full PDF generation
- advanced analytics
- full Legacy Defenders migration

## Roles

The pack starts with these role lanes:

| Role | Purpose |
| --- | --- |
| Anonymous visitor | Can start intake chat, receive a limited briefing, and convert to an authenticated account. |
| Authenticated customer | Owns conversations, opportunities, briefings, proposals, profile data, and quote responses. |
| Referral partner | Any user who shares a referral/QR link and can receive attribution credit. |
| Staff reviewer | Reviews submitted opportunities and proposals, edits drafts, sends offers, and manages customer change requests. |
| Admin/owner | Manages staff, sees aggregate KPIs, audits token/referral usage, and owns pack governance. |
| Dev tester | Can switch between seeded roles in development without weakening production authorization. |

The detailed persona packet should define motivations, anxieties, permissions, screen needs, and acceptance scenarios for each lane.

## Core Artifacts

### Opportunity Briefing

The Opportunity Briefing is the pack's free personalized golden artifact. It should summarize:

- stated problem
- referral/source context
- business fit
- urgency and timing
- known facts
- missing facts
- budget, authority, and readiness signals
- recommended next step
- confidence, risk, and handoff flags

It should teach the service while doing useful work, but it must use approved Business Story and Service Narrative material instead of inventing claims.

### Proposal Or Quote

The proposal is the reviewable artifact that moves from draft to staff-reviewed offer. It should include:

- customer problem statement
- proposed scope
- deliverables
- assumptions and exclusions
- line items
- deterministic totals
- optional add-ons or phases
- staff notes
- customer-visible terms
- next action

All math must be deterministic. The AI may request pricing or calculation tools, but it must not invent totals in prose.

## Workflows

The first pack version needs these workflow definitions:

| Workflow | Trigger | Outcome |
| --- | --- | --- |
| Intake chat | Visitor starts direct or referral session | Conversation, source context, and Opportunity matter are created. |
| Briefing draft | Intake has enough facts or visitor requests summary | Opportunity Briefing draft is generated from structured context. |
| Proposal draft | Customer asks for help or staff starts proposal | Proposal draft is created from template and deterministic tools. |
| Staff review | Proposal is submitted or flagged | Staff queue receives a reviewable packet. |
| Offer send | Staff approves proposal version | Customer-visible offer is published and notification is recorded. |
| Customer response | Customer accepts or requests changes | Negotiation state changes and a new workflow may start. |
| Referral attribution | Visitor arrives through signed referral/QR context | Source/referrer is attached to session, conversion, matter, and KPI ledgers. |

Long-running or human-dependent work should run through the workflow executor and notification/outbox model. Chat should propose structured intent; commands and workflows perform state changes.

## Referral And QR Rules

The Consulting pack should make referral tracking part of the normal business loop:

- any authenticated user can generate or share referral context
- referral tokens must be signed or opaque
- referral context can attach campaign, event, audience, user, and source metadata
- private conversation content must not be exposed to the referrer
- anonymous attribution must survive signup/login conversion
- KPIs should be minimal and useful, not a full analytics product

Required KPI examples:

- total referral visits
- referral conversations started
- referrals converted to authenticated users
- opportunities created from referrals
- proposals submitted from referrals
- offers accepted from referrals
- token usage before conversion, globally and per converted customer

## Capability Boundaries

The pack inherits runtime capability policy. Business-pack rules must not bypass core authorization, privacy, command, event, workflow, or audit requirements.

Default expectations:

- anonymous visitors can only access their own temporary conversation and limited artifact output
- customers can access their own profile, conversations, opportunities, briefings, proposals, versions, and responses
- staff can access assigned or queued review work
- admins can access aggregate KPIs, user management, role grants, and governance records
- dev role switching is development-only and must be visibly audited
- AI agents can draft, summarize, classify, and propose commands, but cannot silently mutate consequential business state

## Screens

The first demo should keep the UI mobile-first with desktop enhancements:

- Consulting entry page
- full-screen chat
- shared FAB chat surface where practical
- registration/login
- user profile and credential management
- customer dashboard
- proposal/quote view
- staff queue
- staff review/edit view
- admin KPI view
- documentation footer links

Full-screen chat and FAB chat should share conversation, streaming, command, artifact-preview, and error-state code paths as much as possible.

## Pack Contents Checklist

| Phase 2 packet | Target file | Status |
| --- | --- | --- |
| Consulting pack README | `README.md` | done |
| Consulting personas | `personas-v0.md` | done |
| Golden demo scenario | `golden-demo-scenario-v0.md` | done |
| Opportunity briefing template | `opportunity-briefing-template-v0.md` | done |
| Proposal/quote template | `proposal-quote-template-v0.md` | done |
| Referral/QR workflow | `referral-qr-workflow-v0.md` | done |
| Dashboards | `dashboards-v0.md` | done |
| Consulting acceptance tests | `acceptance-tests-v0.md` | done |

## Seed Data Targets

The demo should eventually include seeded examples for:

- one admin/owner account
- one staff reviewer account
- one customer account
- one referral partner account
- one anonymous pre-conversion session
- one referral/QR source
- one Opportunity matter
- one Opportunity Briefing
- one proposal with at least two versions
- one customer change request
- one accepted offer

## Governance

This README is source specification, not live runtime configuration. The runtime should eventually use approved business-pack snapshots with version records, approval events, and migration notes.

Unapproved edits to pack source must not change live customer behavior. Tests should prove that approved snapshots, not loose Markdown edits, drive prompt packets, service links, artifact templates, and workflow definitions.

## Open Questions

- Should the runtime pack ID be `consulting_starter` permanently, or should it become `consulting` once promoted from demo to product?
- How Keith-specific should the first demo copy be before the pack becomes too narrow for other solopreneurs?
- What is the smallest useful proposal pricing model for the first deterministic math tool?
- Which callback or scheduling behavior belongs in the first demo if real email/SMS/calendar integrations are deferred?
- What referral credit should mean in the first demo: informational credit, manual owner review, or a future redeemable value ledger?

## Next Step

Review the Phase 2 Consulting Starter Pack source specs.

After review, Phase 3 can begin with the Elixir runtime location/name decision and skeleton setup.
