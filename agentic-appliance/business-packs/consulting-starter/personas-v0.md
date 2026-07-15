# Consulting Personas V0

Status: Phase 2 source spec
Pack ID: `consulting_starter`
Depends on: `README.md`
Next packet: `golden-demo-scenario-v0.md`

## Purpose

This document defines the first Consulting Starter Pack personas for the usable demo.

The personas are not marketing audience sketches. They are product, policy, artifact, and test inputs. Each persona must help future agents decide:

- what the person is trying to accomplish
- what role and capabilities they need
- which screens and artifacts matter
- what must be visible or hidden
- which workflow events should happen
- which positive and negative tests are required

The first demo should stay small enough for a solopreneur or service business to understand in one sitting.

## Source Material

- `agentic-appliance/business-packs/consulting-starter/README.md`
- `agentic-appliance/mvps/consulting-business-mvp.md`
- `agentic-appliance/project-control/definition-of-usable-demo.md`
- `agentic-appliance/runtime-spec/capability-policy-v0.md`
- `agentic-appliance/runtime-spec/artifact-proposal-spec-v0.md`
- `agentic-appliance/runtime-spec/workflow-executor-v0.md`
- `agentic-appliance/runtime-spec/acceptance-test-plan-v0.md`
- `content/pages/consulting-appliance.md`
- `static/js/modules/consulting-proof.js`

## Persona Principles

- The persona becomes useful when it produces or reviews a work artifact.
- The same human can hold multiple runtime roles, but tests should seed clear accounts.
- Anonymous is a session state, not a long-term identity.
- Referral partner is a capability lane that any authenticated user may later hold.
- Staff and admin can be seeded separately even if Keith plays both in the first demo.
- Future builder and dev tester are real personas because this framework must be easy for later agents and humans to extend.
- Customer-visible surfaces must avoid staff-internal details.
- Referral attribution must never expose private conversation content to the referrer.
- Role switching is a development aid only and must not become a production shortcut.

## Persona Map

| Persona ID | Human Label | Runtime Roles / Actors | Primary Job | Main Screens |
| --- | --- | --- | --- | --- |
| `owner_operator` | Owner/operator | `owner`, `admin`, sometimes `staff` | Turn conversations into qualified opportunities, reviewed proposals, and useful KPIs. | Admin KPI, staff queue, proposal review, docs footer |
| `potential_client` | Potential client | `anonymous`, then `authenticated` and `customer` | Explain a business problem, receive a useful briefing, and decide whether to pursue a proposal. | Entry page, chat, signup/login, customer dashboard, proposal view |
| `referral_partner` | Referral partner | `authenticated`, `customer`, referral capabilities | Share a QR/referral link and understand whether introductions are creating value. | Profile, referral link panel, referral KPI summary |
| `staff_admin_reviewer` | Staff/admin reviewer | `staff`, sometimes `admin` | Review queued work, improve proposal drafts, send offers, and manage change requests. | Staff queue, staff review, proposal compare, notification list |
| `future_builder` | Future builder / dev tester | `dev_tester` in dev/test only | Validate roles, screens, events, and pack behavior without breaking production rules. | Dev switcher, seeded demo script, generated docs, policy/debug views |

## Persona 1: Owner / Operator

### Snapshot

The owner/operator is the person responsible for the business outcome. In the first demo, this is Keith or a Keith-like solopreneur using the Consulting pack to qualify opportunities from events, QR codes, referrals, and direct site visitors.

They are busy, expert, and allergic to lead sludge. They do not need more undifferentiated inbox noise. They need prepared opportunities with context, risk, next action, and a reviewed proposal path.

### Goals

- Use QR/referral context to start better conversations.
- See which conversations are worth follow-up.
- Review proposal scope, price, promises, and delivery boundaries before anything becomes an offer.
- Track referral and token usage signals without opening a separate analytics product.
- Approve pack behavior changes only through governed review.

### Anxieties

- AI may overpromise or make the business look careless.
- Too many low-fit leads may waste human time.
- Proposal math or scope may be wrong if left to prose generation.
- Referral partners may expect more information than they should see.
- A future agent may change source docs and accidentally alter live behavior.

### Must-See Information

- Source, campaign, event, audience, referrer, and scan context.
- Problem summary, urgency, authority, fit, and missing facts.
- Recommendation: draft proposal, ask more questions, handoff, decline/refer, or manual review.
- Staff review queue age and status.
- Token usage overall, per user, and before conversion.
- Referral visits, conversations, conversions, opportunities, proposals, and accepted offers.

### Primary Actions

- View aggregate KPI dashboard.
- Review submitted opportunities and proposals.
- Approve or reject proposal versions.
- Publish offers after review.
- Assign or reassign review work.
- Approve business-pack runtime snapshots.
- Inspect referral and token usage summaries.

### Capability Expectations

- May use `admin:kpi:view`, role/grant management, recovery, and business-pack approval capabilities when acting as owner/admin.
- May use staff review capabilities when acting as reviewer.
- Must still go through command, event, workflow, approval, and audit paths.
- Must not silently alter accepted or published proposal history.

### Screen Needs

- Admin KPI view with compact cards and drill-down links.
- Staff queue with filters for submitted, stale, urgent, and missing-fact proposals.
- Proposal review surface with customer-visible version, staff notes, pricing warnings, and publish action.
- Footer documentation links to framework, Consulting, Legacy Defenders, runtime docs, data dictionary, and architecture.

### Artifact Relationship

- Reads Opportunity Briefings to decide fit.
- Reviews proposal drafts for price, scope, claims, and delivery path.
- Approves or publishes an offer only after seeing the exact version.
- Uses version compare to understand staff or customer changes.

### Acceptance Hooks

- Positive: owner sees global token/referral KPIs after an anonymous user converts.
- Positive: owner approves a proposal version and publishes it as an offer.
- Negative: owner/admin actions are audited and still require explicit commands.
- Negative: unapproved source pack edits do not change live prompt packets or artifact templates.

## Persona 2: Potential Client

### Snapshot

The potential client arrives from a direct link, event QR code, conference QR code, trusted referral, contractor partner, or program link. They may be a solo founder, city program leader, nonprofit operator, professional service owner, educator, or internal innovation lead.

They want help but may not know the category. They need the system to understand their problem, produce a useful first artifact, and make the next step clear without forcing them through a heavy sales form.

### Scenario Variants

| Variant | Source | Need | Urgency | Authority |
| --- | --- | --- | --- | --- |
| City program lead | City AI training program | Practical AI training | This month | Decision maker |
| Solo founder | Conference QR scan | Workflow automation | This week | Decision maker |
| Partner referral | Trusted referral | AI governance review | Exploring | Influencer |
| Contractor partner lead | Contractor partner | Legacy-style intake module | Soon | Unknown or shared |

These variants come from the current Consulting proof and should shape the golden demo scenarios.

### Goals

- Explain the business problem in normal language.
- Get a short Opportunity Briefing that proves the system understood them.
- Know what facts are missing before a proposal can be trusted.
- Register or log in without losing the anonymous conversation.
- Review a proposal, ask for changes, or accept an offer.
- Keep control over what is shared and what is only used for the current matter.

### Anxieties

- They do not want to fill out a long form before trust exists.
- They do not want generic AI advice.
- They may not know budget, sponsor, timeline, or scope yet.
- They may worry the system will publish or share their conversation too broadly.
- They may not understand what AI can safely promise.

### Must-See Information

- What the system thinks their problem is.
- What is known, assumed, and missing.
- Fit and risk notes in plain language.
- Recommended next step.
- Proposal scope, deliverables, assumptions, exclusions, line items, totals, options, and terms.
- Offer status: draft, submitted, under review, offer sent, changes requested, accepted, or final.

### Primary Actions

- Start or continue chat as anonymous visitor.
- Register or log in and transfer the anonymous conversation.
- Update profile/contact preferences.
- View own Opportunity Briefing.
- View own proposal and customer-visible version history.
- Ask for changes.
- Accept an offer.
- Create their own referral link after becoming authenticated.

### Capability Expectations

- Anonymous visitor may create their own session, conversation, messages, and opportunity draft.
- Authenticated customer may view and update their own profile, conversations, matters, artifacts, versions, and responses.
- Customer may request review or changes.
- Customer may not view another customer's data.
- Customer may not view staff notes, admin-only details, internal model/debug records, or unrelated referral data.
- Customer may not approve, publish, or finalize staff-reviewed offers on behalf of the business.

### Screen Needs

- Mobile-first entry page that starts the conversation immediately.
- Full-screen chat for deep intake.
- Shared FAB chat for returning to the same conversation from dashboard or proposal view.
- Registration/login that preserves anonymous history.
- Customer dashboard with current opportunity, briefing, proposal, status, and next action.
- Proposal view with readable mobile compare and change-request flow.

### Artifact Relationship

- Co-creates the Opportunity Briefing through conversation.
- Confirms or corrects missing facts and assumptions.
- Reviews only customer-visible proposal fields.
- Can compare customer-visible versions.
- Can request staff to consider a prior visible version if the quote is not final.

### Acceptance Hooks

- Positive: anonymous visitor chats, registers, and sees the conversation attached to the authenticated account.
- Positive: customer sees the Opportunity Briefing and proposal in the dashboard.
- Positive: customer requests changes and a new staff review starts.
- Positive: customer accepts a published offer.
- Negative: customer cannot access another customer's proposal URL, staff notes, admin KPI details, or unassigned queue work.
- Negative: converted anonymous session cannot continue as a separate active anonymous actor.

## Persona 3: Referral Partner

### Snapshot

The referral partner is any authenticated user who can send a QR/referral link. They may be a past customer, event host, professional colleague, contractor partner, student, staff member, or community contact.

They want to make a useful introduction and see enough credit to know the referral mattered. They should not receive private customer context.

### Goals

- Generate or reuse a referral link/QR code.
- Share a context-aware introduction path.
- See minimal performance signals.
- Trust that the business gives appropriate credit.
- Avoid being responsible for private conversation handling.

### Anxieties

- They may not know how much context to include.
- They may expect credit without understanding what counts.
- They may worry the referred person will be spammed.
- They may ask for information the system must not reveal.

### Must-See Information

- Active referral link or QR.
- Optional campaign/source label.
- Referral visits.
- Conversations started.
- Conversions to authenticated users.
- Opportunities created.
- Proposals submitted.
- Offers accepted.
- Clear note that private conversation contents are not shared.

### Primary Actions

- Create referral context.
- Copy/download/share QR or link when implemented.
- View own referral KPI summary.
- See referred opportunity status only at an allowed aggregate or consented level.

### Capability Expectations

- May use referral creation for own account.
- May view own referral rollups.
- May not inspect referred user's conversations, proposal details, profile, token usage, or staff notes.
- Referral attribution must survive anonymous-to-authenticated conversion.

### Screen Needs

- Profile or dashboard panel with referral link/QR.
- Minimal KPI strip.
- Plain explanation of credit and privacy.
- Optional campaign label input for future events.

### Artifact Relationship

- Referral context appears in Opportunity Briefing source metadata for staff/owner.
- Referral context may influence qualification and follow-up priority.
- Referral partner does not get artifact access unless they are also the customer or staff in scope.

### Acceptance Hooks

- Positive: referral link creates source context on an anonymous session.
- Positive: conversion attaches referral attribution to the authenticated customer and opportunity.
- Positive: referral partner sees aggregate performance.
- Negative: referral partner cannot view the referred customer's conversation or proposal.
- Negative: forged or expired referral context does not create credit.

## Persona 4: Staff / Admin Reviewer

### Snapshot

The staff/admin reviewer manages the work queue. In a solopreneur demo this may still be Keith wearing the review hat, but the product should prove that staff review is a distinct role from customer action and model generation.

They need queue clarity, version history, staff notes, deterministic pricing outputs, missing facts, and a clean path to send or revise an offer.

### Goals

- See which proposals need review and why.
- Compare draft, customer revision, staff edit, and prior offer versions.
- Use AI help to improve wording while preserving validation and policy boundaries.
- Confirm pricing inputs and deterministic totals.
- Send a clean offer or request more facts.
- Manage customer change requests without losing history.

### Anxieties

- The queue may hide urgent or stuck work.
- AI may bury missing facts or overstate confidence.
- Pricing or scope may be invalid.
- Staff notes may leak into customer-visible output.
- Reverting or editing may rewrite history instead of creating a new version.

### Must-See Information

- Queue state: submitted, waiting on staff, waiting on customer, offer sent, changes requested, accepted.
- Age and urgency.
- Fit, risk, confidence, missing facts, and blocking facts.
- Pricing warnings and calculator output references.
- Version diff summary.
- Customer-visible preview.
- Staff notes and internal review checklist.
- Notification/outbox status.

### Primary Actions

- Open assigned or queue-visible review work.
- Add staff notes.
- Ask AI for a proposed patch.
- Validate a proposal spec.
- Apply allowed staff edits.
- Request more information.
- Approve a version.
- Publish/send offer.
- Revert by creating a new version from a previous approved or allowed version.

### Capability Expectations

- Staff may act on assigned, queue-visible, pack-scoped, matter-scoped, or artifact-scoped work.
- Staff may not grant themselves admin/owner access.
- Staff may not view unrelated staff/admin data outside scope.
- Staff may not silently change a published or accepted offer.
- Staff may not bypass deterministic pricing validation.

### Screen Needs

- Staff queue optimized for scanning.
- Staff review view with side-by-side customer preview and internal review data.
- Version compare with visibility filters.
- Proposal patch/revert controls.
- In-app notification list for submitted, returned, accepted, failed, or stale work.

### Artifact Relationship

- Reviews Opportunity Briefing and proposal draft.
- Adds internal notes that never appear in customer render targets.
- Converts draft proposal into approved/published offer.
- Handles customer-requested changes through new proposal versions.

### Acceptance Hooks

- Positive: staff sees submitted proposal in queue, edits it, approves a version, and publishes an offer.
- Positive: staff compare includes internal fields in scope.
- Positive: staff can revert by creating a new version.
- Negative: staff cannot self-assign admin.
- Negative: staff cannot leak internal notes to customer-visible render targets.
- Negative: staff cannot mutate accepted offer history without versioning.

## Persona 5: Future Builder / Dev Tester

### Snapshot

The future builder is a developer, coding agent, student, or reviewer who needs to understand and extend the Consulting pack without re-reading every old conversation. The dev tester role is the runtime helper that lets this person test the product from seeded roles in dev/test mode.

This persona matters because the project is explicitly designed for future agents to recreate and extend the system from durable docs.

### Goals

- Understand the intended demo journey quickly.
- Switch between seeded customer, staff, admin, and owner views during development.
- Verify role-specific visibility against one shared opportunity/proposal history.
- Use generated docs, catalogs, and seed scripts as the source of truth.
- Know when the demo is ready for Keith review.

### Anxieties

- The docs may drift from implementation.
- Role switching may accidentally become a production capability.
- Seed data may become too magical and hide real command/event requirements.
- A future agent may implement a feature directly in UI code instead of through commands, events, and workflows.

### Must-See Information

- Current phase and next unchecked packet.
- Seed account list and role mapping.
- Golden demo script.
- Command/event/workflow trace.
- Capability summary for the current effective actor.
- Artifact version visibility differences by role.
- Known gaps and intentional stubs.

### Primary Actions

- Use dev-only account switcher.
- Run golden demo script.
- Inspect generated catalogs.
- Verify policy decisions.
- Reset local seed/demo state through approved tooling when implemented.
- Compare customer, staff, and admin views of the same matter.

### Capability Expectations

- `dev_tester` may exist only in dev/test.
- Switching must show a visible development indicator.
- Switching must record real actor and effective actor in command metadata.
- Dev tester may not bypass command/event/policy paths.
- Dev tester may not alter provider credentials or production-like settings.
- Dev switcher must fail closed outside dev/test.

### Screen Needs

- Visible dev/test switcher with seeded actor labels.
- Current effective role banner.
- Links to generated docs/catalogs.
- Quick path into golden demo seed data.
- Policy/debug view that hides customer-private data outside the effective actor scope.

### Artifact Relationship

- Uses the same seeded Opportunity Briefing and proposal as customer, staff, and admin views.
- Confirms each role sees the correct fields and actions.
- Confirms version history and compare behavior differ by visibility rules.

### Acceptance Hooks

- Positive: dev tester switches among seeded customer, staff, and admin accounts in dev/test.
- Positive: each role sees the same matter through correct visibility filters.
- Negative: dev switcher is absent or fails closed in production configuration.
- Negative: dev tester cannot bypass policy by calling protected actions directly.

## Cross-Persona Screen Matrix

| Screen | Owner / Operator | Potential Client | Referral Partner | Staff / Admin Reviewer | Future Builder |
| --- | --- | --- | --- | --- | --- |
| Consulting entry page | preview | primary | share target | preview | test |
| Full-screen chat | inspect/high-value | primary | limited if also client | staff-assisted | test |
| FAB/shared chat | inspect | primary returning path | limited | contextual | test |
| Registration/login | manage/support | primary conversion | own account | support/admin | seeded flow |
| User profile | manage/support | own profile | referral link/KPI | support/admin | seeded profile |
| Customer dashboard | support view only | primary | own if also customer | scoped support | compare view |
| Proposal/quote view | approve/publish | primary | no access unless owner/customer | primary review | compare view |
| Staff queue | primary | no access | no access | primary | compare view |
| Staff review view | primary | no access | no access | primary | compare view |
| Admin KPI view | primary | no access | own rollup only | limited/admin if granted | compare view |
| Docs footer links | primary | optional | optional | primary | primary |

## Cross-Persona Artifact Matrix

| Artifact / Data | Owner / Operator | Potential Client | Referral Partner | Staff / Admin Reviewer | Future Builder |
| --- | --- | --- | --- | --- | --- |
| Conversation | scoped/admin view | own only | no referred-user access | assigned/queue scope | effective actor only |
| Opportunity matter | full scoped view | own customer-visible view | aggregate attribution only | assigned/queue scope | effective actor only |
| Opportunity Briefing | full scoped view | own customer-visible view | no referred-user access | assigned/queue scope | visibility test |
| Proposal draft | full scoped view | own customer-visible draft when allowed | no access | assigned/queue scope | visibility test |
| Staff notes | full scoped view | hidden | hidden | visible in scope | role-filter test |
| Pricing tool output | full scoped view | summarized totals | hidden | visible reference in scope | validation test |
| Referral attribution | aggregate and per user | own/referrer context when relevant | own rollup | scoped context | trace test |
| Token usage | aggregate and per user | own summary if exposed later | own referral rollup only | scoped/admin if granted | trace test |

## Seed Account Targets

The first implementation should seed stable, fake accounts that map to these personas:

| Seed Label | Persona | Roles | Purpose |
| --- | --- | --- | --- |
| `owner_admin_demo` | Owner/operator | `owner`, `admin` | KPI, governance, role/admin, pack approval, and review package checks. |
| `staff_reviewer_demo` | Staff/admin reviewer | `staff` | Queue, proposal review, edits, publish workflow, compare/revert checks. |
| `customer_demo` | Potential client | `authenticated`, `customer` | Dashboard, proposal, change request, accept offer checks. |
| `referral_partner_demo` | Referral partner | `authenticated`, `customer` plus referral capability | Referral link, attribution, and aggregate credit checks. |
| `dev_tester_demo` | Future builder / dev tester | `dev_tester` in dev/test only | Development account switching and seeded flow verification. |
| anonymous session fixture | Potential client before login | `anonymous` actor | Anonymous intake, token-before-conversion, referral attribution transfer. |

Seed data must be fake and local. It should not contain real customer data, live provider credentials, or private transcripts.

## Positive Acceptance Scenarios

- Anonymous potential client starts from a referral link, chats, creates an Opportunity matter, registers, and sees the conversation transferred to their authenticated customer account.
- Potential client receives an Opportunity Briefing with problem summary, fit, missing facts, risk notes, and recommended next step.
- Customer sees a proposal on their dashboard and can request changes.
- Staff reviewer sees the submitted proposal in the queue, edits a new version, validates pricing, approves, and publishes an offer.
- Customer accepts the published offer.
- Referral partner sees aggregate referral credit without private conversation or proposal details.
- Owner/admin sees global and per-user referral and token KPIs, including tokens used before conversion.
- Dev tester switches seeded roles in dev/test and confirms the same matter has different visibility by role.

## Negative Acceptance Scenarios

- Customer cannot open another customer's conversation, matter, proposal, referral credit, or usage details.
- Customer cannot see staff notes, admin-only operational fields, raw model/debug records, or internal pricing warnings.
- Referral partner cannot see referred user's private content.
- Staff cannot assign themselves admin/owner roles.
- Staff cannot publish or change an accepted proposal without a new version and review path.
- AI output cannot approve, publish, accept, or finalize an offer.
- Development role switching fails closed outside dev/test.
- Unapproved business-pack source edits do not change live prompt packets, artifact templates, service links, or workflow definitions.

## Open Questions

- Should the first demo split `staff` and `admin` into separate seeded humans, or keep admin as Keith/owner and staff as a reviewer persona?
- Should referral partners get only counts, or also coarse status labels such as `conversation_started`, `proposal_submitted`, and `offer_accepted`?
- Should potential-client profile completion happen before proposal drafting, after briefing, or only when sending an offer?
- Should token usage be customer-visible in V0, or only owner/admin-visible while still recorded per user and pre-conversion?
- Should the owner/operator persona include a separate "event host" lane for QR campaigns, or should that remain a referral-partner variant?

## Next Packet

Create `golden-demo-scenario-v0.md`.

That packet should cast these personas into one end-to-end scenario and one change-request variant:

```text
referral or direct anonymous visitor
-> chat intake
-> signup/login
-> conversation transfer
-> Opportunity Briefing
-> proposal draft
-> staff review
-> offer sent
-> customer accepts or requests changes
-> owner/admin sees referral and token KPIs
-> dev tester verifies all role views in dev/test
```
