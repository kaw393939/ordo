# Dashboards V0

Status: `draft`

Pack: `consulting_starter`

Primary bounded contexts:

- `Projection`
- `Artifact`
- `Work Matter`
- `Workflow`
- `Review`
- `Referral / Attribution`
- `Ledgers / KPI`
- `Notification / Outbox`

Primary screens:

- customer dashboard
- proposal/quote view
- staff queue
- staff review surface
- referral partner KPI panel
- admin KPI view
- dev switcher proof surface

Depends on:

- `agentic-appliance/business-packs/consulting-starter/README.md`
- `agentic-appliance/business-packs/consulting-starter/personas-v0.md`
- `agentic-appliance/business-packs/consulting-starter/golden-demo-scenario-v0.md`
- `agentic-appliance/business-packs/consulting-starter/opportunity-briefing-template-v0.md`
- `agentic-appliance/business-packs/consulting-starter/proposal-quote-template-v0.md`
- `agentic-appliance/business-packs/consulting-starter/referral-qr-workflow-v0.md`
- `agentic-appliance/runtime-spec/data-dictionary-v0.md`
- `agentic-appliance/runtime-spec/capability-policy-v0.md`
- `agentic-appliance/runtime-spec/artifact-proposal-spec-v0.md`
- `agentic-appliance/runtime-spec/workflow-executor-v0.md`
- `agentic-appliance/runtime-spec/acceptance-test-plan-v0.md`

Next packet:

- `agentic-appliance/business-packs/consulting-starter/acceptance-tests-v0.md`

## Purpose

This document defines the first dashboard and work-surface requirements for the
Consulting Starter Pack.

The dashboards are not generic analytics pages. They are role-specific,
policy-backed projections over one governed business loop:

```text
anonymous or referred visitor
-> chat intake
-> Opportunity matter
-> signup/login conversion
-> Opportunity Briefing
-> proposal draft
-> staff review
-> offer sent
-> customer accepts or requests changes
-> referral and token KPIs update
```

The first implementation should let Keith and future builders verify the golden
demo without manual database edits. Every visible card, button, status, count,
and next action should be traceable to commands, events, artifact versions,
render targets, workflow state, or policy decisions.

## Design Principles

- Mobile-first, desktop-enhanced.
- Projection-driven, not client-state-driven.
- One matter shown through different role filters.
- Chat remains the control surface; dashboards organize work and decisions.
- The page is the artifact when showing a briefing, proposal, queue item, or KPI
  proof.
- Customer screens show next actions, not internal machinery.
- Staff screens show blockers, review state, and version controls.
- Admin screens show compact operating signals, not a full analytics suite.
- Referral partner screens show aggregate credit only.
- Dev/test screens prove visibility boundaries without weakening production
  authorization.

## Projection Contract

All dashboards should query policy-backed read models. The UI may hide disabled
buttons for usability, but server-side commands and capability checks remain
authoritative.

Minimum projection record shape:

```text
projection:
  id: <projection id>
  projection_type: consulting.dashboard.customer.v0
  actor_scope:
    actor_type: customer
    actor_id: customer_demo
    effective_actor_id: customer_demo
  source_aggregate_type: work_matter
  source_aggregate_id: opportunity_city_training_demo
  source_sequence: <last event sequence>
  payload: {...}
  rebuilt_at: <timestamp>
  stale: false
  visibility_class: customer_visible
```

Required projection families:

| Projection | Audience | Source |
| --- | --- | --- |
| `consulting.customer_dashboard.v0` | customer | conversations, matters, artifacts, notifications, referrals, safe usage summaries |
| `consulting.proposal_view.v0` | customer, staff | proposal artifact versions and render targets |
| `consulting.staff_queue.v0` | staff, admin/owner | matters, reviews, workflows, artifacts, notifications |
| `consulting.staff_review.v0` | staff, admin/owner | proposal version, briefing, source context, validation, review state |
| `consulting.referral_partner_kpi.v0` | source owner/referrer | referral and attribution events only |
| `consulting.admin_kpi.v0` | admin/owner | usage, referrals, matters, reviews, workflows, proposal states |
| `consulting.dev_switcher.v0` | dev/test | seeded actors, effective actor, visibility proof |

Projection rules:

- event replay must rebuild the same visible state
- stale projections must be detectable
- each projection includes actor scope and visibility class
- customer projections never include staff/admin/internal fields
- staff projections include only assigned or queue-visible work
- referral projections never copy private customer fields
- admin projections may aggregate private work but must not expose raw provider
  credential values
- direct/no-referrer traffic appears in admin source reporting but not in user
  referral credit

## Shared Status Vocabulary

Use compact status labels so the same matter can appear coherently across
screens.

| Status | Customer label | Staff label | Admin label |
| --- | --- | --- | --- |
| `anonymous_intake` | Chat in progress | Anonymous intake | Anonymous intake |
| `briefing_ready` | Briefing ready | Briefing ready | Briefing generated |
| `proposal_draft` | Proposal being prepared | Draft proposal | Draft proposal |
| `pending_staff_review` | Under review | Needs review | Review queue |
| `offer_sent` | Offer ready | Offer sent | Offer sent |
| `changes_requested` | Changes requested | Customer requested changes | Changes requested |
| `revised_offer_sent` | Revised offer ready | Revised offer sent | Revised offer sent |
| `accepted` | Accepted | Accepted | Accepted |
| `blocked` | Needs information | Blocked | Blocked |
| `failed` | Needs attention | Workflow failed | Workflow failed |

The UI can render friendlier copy, but tests should use stable status codes.

## Shared Navigation And Shell

V0 app pages should expose:

- Consulting entry link
- full-screen chat link
- dashboard link for authenticated customers
- staff queue link for staff/admin
- admin KPI link for admin/owner
- profile/referral link for authenticated users
- docs footer links
- dev switcher only in dev/test

Footer documentation links should include:

- Framework
- Consulting
- Legacy Defenders
- Elixir Runtime
- Runtime Docs
- Data Dictionary
- Architecture

The footer should not expose internal founder/pricing/equity material in
customer-facing navigation.

## Customer Dashboard

Audience:

- authenticated customer
- owner/admin support view when policy allows
- staff support view only when scoped

Purpose:

- show the customer's current opportunities and artifacts
- make the next action obvious
- preserve return paths to chat and proposal review
- avoid exposing staff notes or operational internals

Primary data:

- customer identity summary
- converted anonymous session marker when applicable
- active Opportunity matter card
- Opportunity Briefing card
- proposal/quote card
- notification list
- source hint when customer-safe
- safe usage summary if enabled
- referral link panel if the customer can create referrals

Required cards:

| Card | Required fields | Primary action |
| --- | --- | --- |
| Opportunity | problem summary, status, source hint, updated time | continue chat |
| Opportunity Briefing | title, confidence/risk summary, missing facts count | open briefing |
| Proposal | title, status, total, valid-until, latest version | view proposal |
| Next Action | accept offer, request changes, ask question, schedule handoff | mapped command |
| Notifications | offer ready, changes returned, staff question, workflow issue | open target |
| Referral | own link/QR status and aggregate credit if authenticated | copy/share link |

Customer dashboard must hide:

- staff notes
- admin cost notes
- pricing tool internals beyond customer-visible totals
- staff queue metadata
- raw model/debug records
- other customers
- referrer-private data

Customer next actions:

- continue chat
- open Opportunity Briefing
- open proposal
- accept published offer
- request changes
- ask a question
- schedule handoff when implemented
- view customer-safe versions and compare
- create own referral source after authentication

Empty states:

- no active opportunity: show entry into full-screen chat
- anonymous session converted but projection stale: show refresh/progress state
- proposal under review: show status and keep chat available
- no referral source: show create referral source action if capability allows

## Proposal / Quote View

Audience:

- customer for own customer-visible proposal
- staff/admin through scoped review or support view

Purpose:

- render the proposal artifact version as the page
- expose version-aware actions
- keep chat tied to the same conversation and matter

Required customer-visible sections:

- cover/status
- client problem
- recommended solution
- scope
- deliverables
- line items
- deterministic totals
- options
- timeline
- assumptions
- exclusions
- customer responsibilities when present
- terms
- next actions
- customer-safe version history and compare

Customer actions:

- accept published offer
- request changes
- ask question
- view versions
- compare customer-visible versions
- return to chat

Staff/admin additions:

- source notes
- staff review notes
- validation warnings
- pricing tool reference
- internal compare
- approve/publish controls when capability allows

Rules:

- customer view references an exact artifact version and render target
- accepted state references one exact published version
- changing a published offer creates a new version
- compare respects visibility filters
- chat cards and proposal view use the same proposal state

## Staff Queue

Audience:

- staff reviewer
- admin/owner
- dev tester with effective staff/admin actor in dev/test

Purpose:

- show reviewable work and blockers at a glance
- help staff pick the next proposal or opportunity without hunting through chat
- preserve workflow wait/retry/recovery context

Queue item required fields:

- matter ID/reference
- customer label
- source/referral badge when visible
- current status
- age in status
- last customer action
- next required staff action
- assigned reviewer
- proposal title
- latest proposal version
- review blocker count
- missing facts count
- risk flags
- pricing warning count
- workflow status
- notification/outbox status summary

Queue filters:

- needs review
- assigned to me
- unassigned
- changes requested
- blocked/missing facts
- stale
- failed workflow
- offer sent
- accepted/closed
- referral-sourced

Queue actions:

- open review
- assign to self when allowed
- request more information
- mark not a fit when allowed
- retry failed workflow when allowed
- open conversation
- open customer-safe proposal preview

Staff queue must hide:

- unrelated customer records outside scope
- admin-only cost or governance notes unless actor has admin/owner capability
- role-grant controls for ordinary staff
- provider credential values

## Staff Review Surface

Audience:

- assigned staff
- queue-visible staff where policy allows
- admin/owner

Purpose:

- let staff review the exact proposal version before it becomes an offer
- use AI assistance only through prompt packets, patches, tools, and commands
- keep customer preview and internal review data side by side on desktop and
  stacked on mobile

Required panels:

| Panel | Required content |
| --- | --- |
| Customer preview | customer-visible proposal render target |
| Review checklist | scope, claims, price, dates, assumptions, exclusions, terms |
| Source context | briefing summary, source/referral label, selected chat excerpts |
| Validation | missing sections, pricing status, visibility check, workflow blockers |
| Version history | draft, published, revised, reverted versions |
| Staff notes | internal notes, required changes, approval note |
| Workflow status | waiting/running/failed jobs and recovery actions |
| Notifications | pending or sent in-app/outbox records |

Staff actions:

- ask AI for proposed patch
- apply staff edit as patch
- validate proposal spec
- request more information
- approve version
- publish offer
- request customer changes
- revert by creating a new version
- retry or recover workflow
- route notification

Required review checklist:

- customer problem is accurate
- scope and deliverables are concrete
- assumptions and exclusions are visible
- public claims are safe
- dates/timing are accurate enough
- deterministic totals are attached
- optional items are clear
- customer-visible terms are present
- staff/internal fields are absent from customer render target
- next actions map to allowed commands

Mobile behavior:

- customer preview first for context
- review blockers next
- action bar sticky within the review surface
- internal notes and version history collapsible
- long tables become stacked rows

Desktop behavior:

- customer preview and review/validation panels can sit side by side
- queue context remains visible enough to move to the next item
- version compare can use a wider two-column layout

## Referral Partner KPI Panel

Audience:

- authenticated user who owns a referral source
- referral partner persona
- customer with referral capability

Purpose:

- show simple aggregate credit for sharing links/QR codes
- provide copy/share actions
- avoid leaking private customer work

Required fields:

- active referral source list
- source label
- QR/link action
- source status
- total visits
- conversations started
- conversions to authenticated users
- opportunities created
- proposals submitted
- offers accepted
- latest activity bucket
- credit status summary

Allowed actions:

- create referral source credited to self
- copy referral link
- view QR render target
- archive own source when allowed

Must hide:

- referred customer names by default
- conversation text
- proposal contents or price
- staff notes
- token counts for referred customers
- admin corrections and internal notes unless explicitly rendered as a neutral
  status

## Admin / Owner KPI View

Audience:

- admin/owner
- dev tester with effective admin/owner actor in dev/test

Purpose:

- provide enough operating signal for a solopreneur to understand the demo loop
- prove events, usage, referrals, reviews, and proposals are wired together
- stay compact enough that it does not become a separate analytics product

Top cards:

- active opportunities
- proposal drafts created
- proposals waiting for review
- offers sent
- offers accepted
- change requests
- average review age
- failed/stuck workflows
- referral visits
- referral conversions
- referral-sourced proposals
- referral-sourced accepted offers
- tokens before conversion
- total model tokens

Drill-down lists:

- recent opportunities
- review queue health
- referral source performance
- per-user usage summary
- pre-conversion usage by converted customer
- notification/outbox issues

Admin actions:

- open staff queue
- open review surface
- open source performance detail
- inspect projection freshness
- rebuild projection when allowed
- dispute/correct attribution when later recovery UI exists
- manage staff/user roles through the identity/admin area when implemented

Admin KPI view must not:

- treat aggregate visibility as permission to expose customer-private content to
  referrers
- silently edit counters
- bypass event-backed recovery for attribution or usage corrections
- show raw provider credential values

## User Profile And Referral Entry

The dashboard packet also defines the minimum profile/account surface needed for
the golden demo:

- customer identity label
- contact preference placeholder
- own conversations/opportunities link
- referral link/QR panel
- credential management entry point placeholder
- notification preferences placeholder

The profile/account page should not be a large settings product in V0. It only
needs enough shape to support registration/login, referral source ownership, and
future credential management.

## Dev Switcher Proof Surface

Audience:

- dev tester in dev/test only
- future builders and coding agents

Purpose:

- verify role-specific visibility for the same seeded matter
- make it easy to run the golden demo without manual database edits
- prove that dev switching does not bypass runtime policy

Required elements:

- visible dev/test banner
- real actor label
- effective actor label
- seeded actor selector
- current capabilities summary
- current route and target matter
- projection freshness summary
- quick links to customer dashboard, staff queue, admin KPI view, referral panel
- warning that switching is disabled outside dev/test

Seeded actors:

- `customer_demo`
- `staff_reviewer_demo`
- `owner_admin_demo`
- `referral_partner_demo`
- `dev_tester_demo`

Dev switcher must:

- record real actor and effective actor in command metadata
- use normal policy-backed projections for the effective actor
- fail closed outside dev/test
- never grant production permissions
- never expose unrelated customer data just because a developer is testing

## Notification Surface

V0 can use in-app notifications and outbox-ready rows. Real email/SMS delivery is
not required.

Required notification moments:

- proposal requires staff review
- offer is published
- customer accepts offer
- customer requests changes
- revised offer is ready
- workflow fails or waits too long
- referral milestone reaches an allowed rollup

Notification rules:

- recipient-specific payloads must be visibility-filtered
- customer notifications never include staff/internal fields
- referrer notifications never include private customer details
- failed delivery does not mark notification delivered
- notification state should appear in dashboard cards when relevant

## Mobile-First Layout Requirements

The first implementation should optimize for phone-sized use:

- single-column default layout
- compact cards with one primary action each
- status and next action visible without horizontal scrolling
- proposal totals and statuses readable on mobile
- queue filters use compact controls
- review surface stacks preview, blockers, checklist, notes, and actions
- referral KPI panel uses small count cards
- admin KPI view uses short rows and cards, not dense tables only
- FAB chat can open from dashboard and proposal contexts

Desktop enhancements:

- two-column review layout
- wider compare view
- queue list plus detail preview
- admin KPI cards plus supporting tables
- persistent contextual chat where useful

## Shared Chat Behavior

Full-screen chat and FAB chat should consume the same conversation and artifact
preview projections:

- same conversation ID
- same matter ID
- same proposal state
- same action-card command mapping
- same streaming/error states
- same notification/progress summaries

Dashboards may open chat in context, but chat must not become a separate
specialist island. It remains attached to the managed conversation and Work
Matter.

## Golden Demo Screen State

The City AI training scenario should produce these visible states:

| Moment | Customer | Staff | Admin/Owner | Referral partner | Dev tester |
| --- | --- | --- | --- | --- | --- |
| anonymous intake | chat only | optional scoped preview | source/visit count | visit count | anonymous view |
| after conversion | dashboard with matter/briefing | source context if queued | pre-conversion tokens | conversion count | role compare |
| proposal draft | under review status | queue item needs review | proposal draft count | proposal submitted count | visibility proof |
| offer sent | proposal action card | offer sent state | offer sent count | no proposal details | compare views |
| accepted | accepted state | complete/accepted state | accepted offer KPI | accepted offer credit | all role proof |
| change request variant | revised offer path | review queue item | change request count | aggregate only | version compare |

## Projection Rebuild Inputs

Dashboard projections should rebuild from:

- `anonymous_session.started`
- `anonymous_session.converted`
- `conversation.started`
- `conversation.message_added`
- `conversation.attached_to_user`
- `work_matter.created`
- `work_matter.status_changed`
- `qualification.updated`
- `artifact.created`
- `artifact.version_created`
- `artifact_spec.validated`
- `artifact.review_requested`
- `artifact.approved`
- `artifact.published`
- `artifact.version_reverted`
- `artifact_patch.applied`
- `review.requested`
- `review.completed`
- `workflow.started`
- `workflow.waiting_for_human`
- `workflow.failed`
- `workflow.completed`
- `notification.routed`
- `notification.delivered`
- `notification.failed`
- `referral.source_created`
- `referral.link_used`
- `referral.attributed`
- `attribution.created`
- `attribution.converted`
- `attribution.credited`
- `usage.tokens_recorded`
- `usage.pre_conversion_attached`

If exact event names are normalized during implementation, generated catalogs
should map the final names back to these dashboard requirements.

## Seed Data Targets

The demo seed should include:

- one converted customer with one Opportunity matter
- one Opportunity Briefing render target
- one proposal draft version
- one published offer version
- one revised offer version for the change-request path
- one accepted offer version reference
- one staff review queue item
- one completed review
- one waiting/retryable workflow fixture
- one in-app notification fixture for each required notification moment
- one referral source owned by `referral_partner_demo`
- one attribution record that reaches accepted-offer credit
- one pre-conversion usage summary
- one admin KPI projection
- one referrer KPI projection
- one stale projection fixture for test/recovery behavior
- dev switcher fixtures for customer, staff, admin, referrer, and dev tester

## Positive Acceptance Hooks

- Customer dashboard shows converted conversation, Opportunity, briefing,
  proposal status, notifications, and next action.
- Customer can open the proposal view from the dashboard.
- Customer can accept a published offer or request changes only when allowed.
- Customer-safe version compare hides internal fields.
- Staff queue shows the submitted proposal with age, blockers, source context,
  missing facts, pricing warnings, workflow status, and assigned reviewer.
- Staff review surface shows customer preview, validation, review checklist,
  staff notes, workflow state, version history, and allowed actions.
- Staff approval and publish actions reference the exact proposal version.
- Referral partner panel shows aggregate credit and no private customer details.
- Admin KPI view shows referral, token, proposal, review, and workflow metrics.
- Token-before-conversion KPI appears after signup/login conversion.
- Dev switcher shows the same seeded matter through customer, staff, admin, and
  referral partner projections.
- Projection rebuild from event history recreates customer dashboard, staff
  queue, referrer KPI, and admin KPI state.
- Mobile viewport can complete the customer dashboard to proposal path.
- Desktop viewport can complete the staff queue to review/publish path.

## Negative Acceptance Hooks

- Anonymous visitor cannot access customer dashboard, staff queue, or admin KPI
  view.
- Customer cannot access another customer's dashboard, proposal, referral
  credit, usage, or notifications.
- Customer projection cannot include staff notes, admin cost notes, internal
  review records, or raw model/debug records.
- Referral partner cannot see referred customer's conversation, profile,
  proposal, price, staff notes, token details, or notifications.
- Staff cannot see unassigned/unscoped private work.
- Staff cannot self-grant admin or role-management controls from the dashboard.
- Staff cannot publish from a stale or invalid proposal version.
- Admin KPI correction cannot silently edit counters outside event-backed
  recovery.
- Dev switcher is absent or fails closed outside dev/test.
- Client-side hidden buttons do not authorize forbidden server commands.
- Stale projection is detected and does not present unsafe final state.
- Notification with staff/internal content cannot route to customer or referrer.
- Provider credential values never appear in dashboard projections or render
  targets.

## Open Questions

- Should the first customer dashboard show a safe usage summary, or should token
  usage remain admin-only in V0?
- Should the staff queue default to all queue-visible work or only assigned work
  plus unassigned proposals?
- How much referral source detail should staff see when reviewing a proposal?
- Should the admin KPI view include a separate workflow-failure panel in V0, or
  fold failures into the queue health card?
- Should the first implementation include a profile page, or can the referral
  panel live inside the customer dashboard until credential management expands?

## Next Packet

Create `acceptance-tests-v0.md` for the Consulting Starter Pack.

That packet should turn the Phase 2 pack specs into positive and negative test
scenarios for the golden demo, change-request path, role visibility, referral
attribution, dashboards, and command/event/projection traceability.
