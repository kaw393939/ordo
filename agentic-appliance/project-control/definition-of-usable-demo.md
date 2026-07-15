# Definition Of Usable Demo

This document defines when the Consulting Starter Pack is ready for Keith to review as an actual usable demo.

## Demo Goal

Keith can open the Elixir app, use the Consulting Starter Pack as a real intake/proposal system, and see the core Agentic Business Appliance loop working end to end.

## Required User Journey

The demo is ready for review when this journey works without manual database edits:

```text
anonymous visitor arrives from direct link or referral link
-> chats with the AI about a business problem
-> system creates or updates an Opportunity work matter
-> visitor registers or logs in
-> anonymous conversation transfers to the authenticated account
-> system drafts an Opportunity Briefing and simple proposal/quote
-> customer dashboard shows the proposal
-> staff/admin dashboard shows the submitted proposal in a queue
-> staff reviews and edits the proposal
-> system versions the proposal
-> staff sends the offer
-> customer accepts or requests changes
-> event, token, and referral KPIs are visible
```

## Required Roles

- Anonymous visitor
- Authenticated customer
- Staff reviewer
- Admin/owner
- Dev tester account switcher

## Required Screens

- Consulting entry page
- Full-screen chat
- FAB/shared chat surface where practical
- Registration/login
- User profile or account page
- Customer dashboard
- Proposal/quote view
- Staff queue
- Staff review view
- Admin KPI view
- Documentation footer links

## Required Data

- Users and credentials
- Anonymous sessions
- Conversations and messages
- Work matters/opportunities
- Proposal artifacts and versions
- Commands and events
- Capabilities/roles
- Token usage
- Referral/QR attribution
- Notifications or in-app notification records

## Required Tests

- Unit tests for domain rules, capability checks, artifact versioning, and deterministic math.
- Integration tests for command -> event -> projection flows.
- Integration tests for anonymous conversation transfer.
- Integration tests for proposal submit/review/offer/customer response.
- Integration tests for referral attribution.
- Adapter tests for fake and real-configured LLM gateway boundaries.
- E2E test for the full golden Consulting journey.
- Negative tests for unauthorized access, stale proposal versions, invalid state transitions, and unsafe role access.

## Review Package

When the demo is ready, the agent should generate a review experience following [`../../development-docs/HUMAN-REVIEW.md`](../../development-docs/HUMAN-REVIEW.md), including:

- URL or command to run the app.
- Seed account list and roles.
- Golden demo script.
- What is complete.
- What is intentionally stubbed.
- Known risks.
- Recommended next phase.
- A seeded, resettable guided scenario and concise product questions.
- Revision-bound evidence and approve/request-changes actions.

## Not Required For First Demo

- Full Legacy Defenders migration.
- Payments.
- Real SMS/email delivery.
- Real eBay API integration.
- Production deployment.
- Advanced analytics.
- Full PDF generation.
- Multi-tenant billing.

These can be planned, but they should not block the first usable Consulting demo.
