# Referral / QR Workflow V0

Status: `draft`

Pack: `consulting_starter`

Primary bounded context: `Referral / Attribution`

Primary tables:

- `referral_sources`
- `attribution_records`
- `usage_metrics`

Primary commands:

- `referral.create_source`
- `referral.record_visit`
- `identity.start_anonymous_session`
- `identity.convert_anonymous_session`
- `conversation.start`
- `matter.create_opportunity`
- `ledger.record_usage`

Primary events:

- `referral.source_created`
- `referral.link_used`
- `referral.attributed`
- `attribution.created`
- `attribution.converted`
- `attribution.credited`
- `anonymous_session.started`
- `anonymous_session.converted`
- `usage.tokens_recorded`
- `usage.pre_conversion_attached`

Depends on:

- `agentic-appliance/business-packs/consulting-starter/README.md`
- `agentic-appliance/business-packs/consulting-starter/personas-v0.md`
- `agentic-appliance/business-packs/consulting-starter/golden-demo-scenario-v0.md`
- `agentic-appliance/business-packs/consulting-starter/opportunity-briefing-template-v0.md`
- `agentic-appliance/business-packs/consulting-starter/proposal-quote-template-v0.md`
- `agentic-appliance/runtime-spec/data-dictionary-v0.md`
- `agentic-appliance/runtime-spec/sqlite-schema-v0.md`
- `agentic-appliance/runtime-spec/command-catalog-v0.md`
- `agentic-appliance/runtime-spec/event-catalog-v0.md`
- `agentic-appliance/runtime-spec/capability-policy-v0.md`
- `agentic-appliance/runtime-spec/acceptance-test-plan-v0.md`

Next packet:

- `agentic-appliance/business-packs/consulting-starter/dashboards-v0.md`

## Purpose

This document defines the Consulting Starter Pack referral and QR workflow for
the first usable demo.

The goal is simple: any eligible authenticated user can share a link or QR code,
the runtime can attribute a visitor's journey from anonymous chat through signup
and proposal activity, and the referrer plus owner/admin can see useful credit
without exposing private customer work.

This is not an advanced analytics product. It is an event-backed attribution
loop that proves QR/referral context is a first-class business primitive in the
Agentic Business Appliance.

## V0 Business Promise

The V0 referral loop should answer four practical questions:

- Which source brought this visitor into the Consulting experience?
- Did that visitor start a meaningful conversation?
- Did the anonymous conversation convert into a customer-owned opportunity?
- Did the journey reach proposal, offer, or accepted-offer milestones?

The referrer should see enough aggregate credit to know the introduction
mattered. The owner/admin should see aggregate and per-user performance. Neither
view should leak customer conversations, private proposal details, staff notes,
profile data, or raw model/debug records.

## Scope

In scope:

- authenticated-user referral source creation
- owner/admin campaign or event source creation
- QR/link render target requirements
- anonymous referral visit capture
- attribution record creation
- direct/source context behavior for non-referral visits
- anonymous-to-authenticated attribution transfer
- proposal and offer milestone attribution
- informational referral credit
- minimal referrer and owner/admin KPI rollups
- positive and negative acceptance hooks

Out of scope for V0:

- cash payouts
- affiliate tax reporting
- fraud scoring beyond basic validation and duplicate prevention
- third-party analytics export
- public leaderboards
- campaign billing
- multi-touch attribution models
- customer-visible disclosure and consent settings beyond the basic source hint
- production email/SMS referral invites

## Vocabulary

| Term | Meaning |
| --- | --- |
| Referral source | A signed or opaque source context stored in `referral_sources`. |
| QR referral | A referral source rendered as a scannable code that opens a landing URL. |
| Referral link | A shareable URL that carries only the source token/reference needed by the runtime. |
| Attribution record | A runtime link between a source and an anonymous session, user, conversation, matter, or conversion. |
| Referral credit | A V0 informational credit derived from milestone events; not money or redeemable value. |
| Referrer | The user credited with the referral source. |
| Visitor | The anonymous or authenticated person arriving through the source. |
| Campaign | Optional owner/admin grouping for event, audience, page, or partner reporting. |

## Actor And Capability Model

| Actor | Allowed in V0 | Must not do |
| --- | --- | --- |
| Anonymous visitor | Use a valid source context, start own session, record visit, chat, and later convert. | Create a credited source, inspect referrer data, access staff/admin views. |
| Authenticated customer | Create own referral source, view own referral rollup, share link/QR. | Create a source credited to another user without permission. |
| Referral partner | Same as authenticated customer with referral emphasis. | View referred customer's conversation, profile, proposal, price, token details, or staff notes. |
| Staff reviewer | See allowed source context on assigned or queue-visible work. | Use referral visibility to bypass customer privacy. |
| Admin/owner | Create managed campaign sources, view aggregate and per-user KPI rollups, dispute or correct attribution later. | Treat aggregate metrics as permission to expose private customer work to referrers. |
| Dev tester | Switch among seeded roles in dev/test and verify visibility. | Use role switching in production or bypass command/event/policy paths. |

Required capabilities from the runtime policy:

- `referral:create`
- `referral:record_visit`
- `anonymous_session:create`
- `anonymous_session:convert`
- `conversation:create`
- `matter:create`
- `ledger:record`

The exact `ledger:record` capability name may be normalized during runtime
implementation, but referral and token metrics must still pass through the
ledger/KPI boundary rather than ad hoc counters.

## Source Types

Use the runtime source types where possible:

- `qr`
- `referral_link`
- `campaign`
- `event`
- `page`
- `partner`
- `manual`

Direct traffic should produce no user credit. V0 can represent direct traffic
with a null referral source, a `page` source with no referrer, or a later
explicit `direct` source type if the runtime enum is expanded. The dashboard and
acceptance tests should treat direct traffic as attributable for owner/admin
source reporting but not credited to a user.

## Referral Source Contract

Minimum fields:

```text
referral_source:
  id: ref_city_training_2026_demo
  source_type: qr
  referrer_user_id: referral_partner_demo
  campaign_id: city_ai_training_workshop_2026_demo
  signed_context_hash: <stored hash/reference>
  landing_path: /projects/consulting/
  status: active
  metadata:
    event_label: City Small Business AI Program
    audience: city-program-lead
    source_label: City AI training program
    visibility: aggregate_only_for_referrer
```

The shareable link or QR payload should carry only an opaque or signed token
reference. It must not embed private customer data, internal campaign notes,
provider credential values, staff notes, or raw serialized runtime state.

Allowed statuses:

- `active`
- `paused`
- `expired`
- `revoked`
- `archived`

Only `active` sources can create new attribution records. Existing attribution
records must remain auditable if a source is paused, expired, revoked, or
archived later.

## QR And Link Render Target

The QR/link output is a render target derived from a referral source.

Minimum render data:

- source label
- customer-safe campaign/event label
- landing URL
- QR image or QR payload string
- copy-link action
- created date
- status
- owner/referrer label for the current actor
- privacy note

V0 does not require a specific QR generation library. The future runtime may use
any deterministic adapter that takes the landing URL and returns a render target
or asset record. The generated QR must point to the same URL used by the copy
link action.

The referrer-facing panel should say, in product terms, that private customer
conversation and proposal details are not shared through referral credit.

## Attribution Record Contract

Minimum fields:

```text
attribution_record:
  id: attr_city_training_2026_demo
  referral_source_id: ref_city_training_2026_demo
  anonymous_session_id: anonymous_session_demo
  user_id: null
  conversation_id: conversation_city_training_demo
  work_matter_id: null
  conversion_event_id: null
  attribution_status: started
  credit_status: not_credited
  metadata:
    first_landing_path: /projects/consulting/
    first_seen_at: <timestamp>
    current_milestone: visit_recorded
```

Allowed attribution statuses:

- `started`
- `conversation_started`
- `opportunity_created`
- `converted`
- `proposal_submitted`
- `offer_sent`
- `offer_accepted`
- `expired`
- `disputed`

Allowed credit statuses:

- `not_credited`
- `eligible`
- `credited`
- `disputed`
- `reversed`

V0 credit is informational. It proves source value and can support later manual
owner review, but it does not create redeemable credits or payment obligations.

## Workflow 1: Create Referral Source

Workflow key: `consulting.referral.source.create.v0`

Trigger:

- authenticated user opens profile/referral panel and creates a source
- admin/owner creates a managed campaign, event, page, or partner source
- seed script creates the golden scenario source

Command/event chain:

```text
referral.create_source
-> referral.source_created
-> optional qr render target generated
```

Required validation:

- actor has `referral:create`
- source is credited to actor unless actor has admin/owner permission
- landing path is an allowed Consulting route
- token/reference is signed or opaque
- source metadata contains no protected customer data
- campaign/event label is customer-safe

Expected outputs:

- `referral_sources` row
- QR/link render target
- referrer dashboard panel update
- admin KPI source projection update

Negative outcomes:

- actor attempts to create a source credited to another user without permission
- landing path points outside allowed app routes
- source metadata includes protected customer or provider configuration data
- duplicate active source token/reference is detected

## Workflow 2: Record Anonymous Visit

Workflow key: `consulting.referral.visit.start.v0`

Trigger:

- visitor opens Consulting route with valid referral/QR token/reference

Command/event chain:

```text
identity.start_anonymous_session
-> anonymous_session.started
referral.record_visit
-> referral.link_used
-> attribution.created
conversation.start
-> conversation.started
```

Required validation:

- token/reference is valid
- referral source is `active`
- anonymous session belongs to the current browser/device context
- duplicate source/session visits do not create duplicate conversion credit
- invalid source falls back to direct/no-credit handling with safe user feedback

Expected outputs:

- active anonymous session
- attribution record linked to the session
- managed conversation
- optional customer-safe source hint such as `City AI training program`
- visit and conversation KPI projections update

The runtime should not block the user from starting chat because referral
capture fails. A bad or expired referral context should simply avoid creating
credit and record a safe diagnostic event for staff/admin recovery if supported.

## Workflow 3: Attach Conversation And Opportunity

Workflow key: `consulting.referral.matter.attach.v0`

Trigger:

- intake chat starts
- Opportunity matter is created or updated

Command/event chain:

```text
conversation.add_message
-> conversation.message_added
ledger.record_usage
-> usage.tokens_recorded
matter.create_opportunity
-> work_matter.created
referral.attributed
```

Required behavior:

- token usage before signup remains tied to `anonymous_session_id`
- `usage_metrics.pre_conversion` is true before conversion
- attribution record gains `conversation_id` when conversation starts
- attribution record gains `work_matter_id` when Opportunity matter exists
- referral partner does not see conversation or matter content
- staff/admin can see source context only through policy-backed read models

KPI milestones:

- visit recorded
- conversation started
- opportunity created
- tokens before conversion accumulated

## Workflow 4: Convert Anonymous Attribution

Workflow key: `consulting.referral.conversion.attach.v0`

Trigger:

- visitor registers or logs in while an active anonymous session exists

Command/event chain:

```text
identity.register_user or identity.login_user
-> user.registered or credential.login_succeeded
identity.convert_anonymous_session
-> anonymous_session.converted
-> conversation.attached_to_user
-> attribution.converted
-> usage.pre_conversion_attached
projection.rebuild
-> projection.rebuilt
```

Required transaction behavior:

- user account is created or selected
- anonymous session is marked converted
- conversations attach to the authenticated user
- Opportunity matters attach to the authenticated user where policy allows
- attribution records attach to the authenticated user
- pre-conversion usage metrics remain auditable
- conversion events are appended
- converted anonymous session can no longer act independently

Expected outputs:

- customer dashboard owns the conversation and opportunity
- owner/admin can see tokens used before conversion globally and per converted user
- referral source conversion count increments
- referrer rollup increments conversion count without exposing the customer

Negative outcomes:

- anonymous session already converted
- anonymous session expired or blocked
- attribution record attempts to attach to the wrong user
- same source/session attempts to create duplicate conversion credit

## Workflow 5: Attribute Proposal And Offer Milestones

Workflow key: `consulting.referral.milestone.project.v0`

Trigger:

- proposal draft is submitted for staff review
- staff publishes an offer
- customer accepts an offer
- customer requests changes and revised offer is sent

Milestone sources:

- `artifact.review_requested`
- `review.requested`
- `artifact.published`
- `notification.routed`
- `work_matter.status_changed`
- future dedicated offer events when approved

Required behavior:

- milestones attach to the same attribution record through `work_matter_id`
- proposal and offer counts derive from proposal/artifact events
- accepted-offer count derives from the accepted state/event for one exact offer
  version
- change-request variants do not create a second opportunity credit
- revised offers can update offer milestone counts without double-counting the
  same accepted opportunity

V0 should count:

- one proposal submitted per referred opportunity when the first proposal enters
  staff review
- one offer accepted per referred opportunity when a published offer version is
  accepted
- optional offer-sent count per published offer version

## Workflow 6: Evaluate Informational Credit

Workflow key: `consulting.referral.credit.evaluate.v0`

Trigger:

- attribution reaches a configured milestone
- owner/admin manually reviews attribution
- recovery/dispute flow changes attribution state later

V0 credit policy:

| Milestone | Credit status | Notes |
| --- | --- | --- |
| visit recorded | `not_credited` | Counted as activity only. |
| conversation started | `eligible` | Low-value signal, useful for referrer rollup. |
| opportunity created | `eligible` | Stronger signal for owner/admin. |
| proposal submitted | `eligible` | Indicates business value reached review. |
| offer accepted | `credited` | First V0 milestone that should be labeled as credit. |

Command/event chain:

```text
referral milestone projection updates
-> attribution.credited when policy says credit is final
-> ledger.record_usage usage_type=referral
```

Credit should be idempotent. Replaying events or rerunning projection jobs must
not create duplicate credit.

Disputed or reversed credit must be event-backed and visible to admin/owner.
Referrer views may show a neutral correction notice later, but V0 can defer the
full dispute UI to a recovery/admin packet.

## KPI Definitions

### Referrer View

The referral partner or customer who owns a source may see:

- active referral sources
- total visits
- conversations started
- conversions to authenticated users
- opportunities created
- proposals submitted
- offers accepted
- latest activity bucket
- credit status summary

The referrer may not see:

- referred customer name unless separately consented or already known in another
  role
- conversation text
- customer profile details
- proposal contents
- proposal price
- staff notes
- token counts for a referred customer
- model/debug records

### Owner/Admin View

Owner/admin may see aggregate and per-user rollups:

- total referral sources
- active sources
- visits by source/campaign/referrer
- conversations started
- anonymous-to-auth conversions
- opportunities created
- proposals submitted
- offers sent
- offers accepted
- referral-sourced accepted-offer rate
- tokens before conversion by source and converted user
- total tokens by source, matter, user, and period
- disputed or reversed attribution count

This view should stay compact in V0. The dashboard packet will define final card
layout and drill-down behavior.

### Staff View

Staff may see source context on assigned or queue-visible work:

- source label
- campaign/event label
- whether the matter came from a referral or direct source
- referrer label when policy allows it
- review-relevant notes such as campaign audience

Staff should not see global referral performance unless they also have
admin/owner capability.

### Customer View

The referred customer may see a customer-safe source hint when helpful, such as:

```text
You arrived through the City AI training program link.
```

The customer should not be forced to see internal referrer economics, campaign
operations, or admin attribution notes in the main proposal flow.

## Projection Rules

Referral KPI projections should rebuild from:

- `referral.source_created`
- `referral.link_used`
- `attribution.created`
- `attribution.converted`
- `attribution.credited`
- `usage.tokens_recorded`
- `usage.pre_conversion_attached`
- `work_matter.created`
- `artifact.review_requested`
- `artifact.published`
- accepted-offer status events

Projection rules:

- event replay must produce the same counts
- duplicate source/session visit records do not duplicate conversion or accepted
  offer credit
- direct/no-referrer traffic appears in owner/admin source reporting but not in
  user credit
- pre-conversion token usage is counted once before and after conversion
- customer-private fields are not copied into referrer projections
- staff/admin projections use policy-backed scopes

## Golden Demo Trace

Seed source:

```text
referral_source_id: ref_city_training_2026_demo
source_type: qr
referrer_user_id: referral_partner_demo
campaign_id: city_ai_training_workshop_2026_demo
landing_path: /projects/consulting/
source_label: City AI training program
```

Expected trace:

```text
referral.create_source
-> referral.source_created
-> identity.start_anonymous_session
-> anonymous_session.started
-> referral.record_visit
-> referral.link_used
-> attribution.created
-> conversation.start
-> conversation.started
-> conversation.add_message
-> conversation.message_added
-> ledger.record_usage
-> usage.tokens_recorded
-> matter.create_opportunity
-> work_matter.created
-> referral.attributed
-> identity.register_user or identity.login_user
-> identity.convert_anonymous_session
-> anonymous_session.converted
-> conversation.attached_to_user
-> attribution.converted
-> usage.pre_conversion_attached
-> workflow.start_run consulting.proposal.draft.v0
-> artifact.review_requested
-> artifact.published
-> matter.change_status accepted
-> attribution.credited
```

Expected referrer proof:

- one active referral source
- one visit
- one conversation started
- one conversion
- one opportunity
- one proposal submitted
- one accepted offer credit
- no private customer details

Expected owner/admin proof:

- same source visible in aggregate and per-user rollups
- token usage before conversion attached to the converted customer
- accepted offer counted against the referred opportunity
- direct/no-referrer traffic remains separate

## Render Targets

| Target | Audience | Required content |
| --- | --- | --- |
| `referral_link_panel` | source owner | source label, status, copy link, QR action, aggregate counts |
| `referral_qr_card` | source owner | QR payload/image, landing label, source status |
| `referral_kpi_summary` | source owner | visits, conversations, conversions, opportunities, proposals, accepted offers |
| `admin_referral_kpi` | admin/owner | aggregate and per-user rollups, source filters, pre-conversion token KPI |
| `staff_source_badge` | staff | customer-safe source/campaign label on queued work |
| `customer_source_hint` | visitor/customer | safe source label when useful |
| `dev_referral_trace` | dev/test | event trace and role-specific visibility checks |

The dashboard packet should decide final layout, but all render targets must use
the same projection source and capability checks.

## Notifications

V0 does not require real email/SMS.

Optional in-app or outbox-ready notification moments:

- referrer source created
- visitor conversion credited to referrer rollup
- owner/admin sees high-value referred opportunity
- staff queue item includes referral/source context
- customer accepts referred offer

Notifications must be visibility-filtered. A notification sent to a referrer may
say a referral reached an allowed milestone, but must not include private
customer content.

## Seed Data Targets

The demo seed should include:

- one owner/admin account
- one staff reviewer account
- one referral partner account
- one customer account converted from anonymous session
- one anonymous session with pre-conversion usage
- one referral source owned by `referral_partner_demo`
- one optional direct/no-referrer source path
- one attribution record that reaches accepted-offer credit
- one Opportunity matter linked to the attribution record
- one proposal submitted from the referred opportunity
- one accepted offer version linked to the same matter
- KPI fixtures for referrer, owner/admin, and dev tester views

## Positive Acceptance Hooks

- Authenticated user creates a referral source credited to self.
- Admin/owner creates a campaign/event source with no private data in the link.
- QR render target and copy-link target resolve to the same source.
- Anonymous visitor arrives through the source and gets an attribution record.
- Invalid direct/no-referrer traffic still starts chat without user credit.
- Intake usage records `pre_conversion = true`.
- Opportunity matter links to the attribution record.
- Signup/login converts anonymous conversation, matter, attribution, and usage.
- Referrer sees aggregate visit, conversation, conversion, opportunity,
  proposal, and accepted-offer credit.
- Owner/admin sees aggregate and per-user referral KPI rollups.
- Token-before-conversion KPI rebuilds after conversion.
- Staff sees source context only on assigned or queue-visible work.
- Dev tester verifies customer, staff, admin, and referrer visibility from the
  same seeded matter.
- Replay of referral and attribution events produces the same KPI counts.

## Negative Acceptance Hooks

- Forged, expired, revoked, or malformed source context does not create credit.
- User cannot create a referral source credited to another user without
  permission.
- Duplicate source/session visit does not duplicate conversion or offer credit.
- Referral partner cannot view referred customer's conversation, profile,
  proposal, price, staff notes, or token details.
- Customer cannot view another user's referral source or credit.
- Anonymous visitor cannot access referral owner dashboard.
- Converted anonymous session cannot continue and generate a second attribution
  chain.
- Model output cannot create referral credit or mutate attribution state.
- Customer-private fields cannot appear in referrer projections or
  notifications.
- Staff cannot use source context to bypass scoped queue permissions.
- Admin correction or dispute must be event-backed, not a silent counter edit.

## Open Questions

- Should direct traffic become an explicit runtime `source_type`, or should V0
  normalize it to `page` or null source context?
- Should referral partners see coarse milestone labels, or only counts?
- Should accepted-offer credit be the only `credited` milestone for V0?
- Should the first demo include QR image generation, or is copy-link plus stored
  QR payload enough until UI implementation?
- Should customer consent allow showing the customer's name to a referrer later,
  or should referral credit remain aggregate-only by default?

## Next Packet

Create `dashboards-v0.md` for the Consulting Starter Pack.

That packet should define the customer dashboard, staff queue, staff review
surface, referral partner KPI panel, admin KPI view, and dev switcher proof
needed to run the golden demo without manual database edits.
