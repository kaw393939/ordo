# Feature Map

This inventory captures the complete discussed product horizon. Inclusion here preserves intent; it does not place every feature in the MVP.

## Foundation And Administration

- First-run conversational onboarding and operating-profile approval.
- Business, brand, service, sales, communication, referral, model, budget, privacy, retention, backup, and role configuration.
- Logo upload, assisted generation, brand theme, customer-facing agent character, and back-office role profiles.
- Prompt Slot Builder with system, business, role, user, matter, capability, policy, memory, tool, safety, and response-format slots.
- Capability-aware “what can you do?” answers.
- Owner, staff, customer, partner, developer, and external-agent identities and permissions.
- Provider and model budgets, hard/soft spend limits, credit balances, action packages, subscription packages, and capability packages.
- Startup/shutdown health, maintenance, updates, diagnostics, security monitoring, backup, restore, and recovery.

## Relationship And CRM

- One durable customer/business relationship history.
- Multiple Work Matters and proposals per relationship.
- Conversation summaries, preferences, consent, loyalty, referrals, feedback, and human contacts.
- Knowledge graph plus structured, BM25, and vector retrieval.
- Customer-controlled data export and appropriate deletion.
- LinkedIn and other platform export import with provenance and advice for using the owner’s network.
- Existing website crawling and business-information extraction with owner review.
- Contact, calendar, document, and website standards such as vCard, iCalendar, schema.org, JSON Schema, and documented export packages.

## Marketing And Acquisition

- Homepage hero plus immediate conversation.
- QR codes, signed referral links, campaign/source context, partner attribution, and offline face-to-face marketing.
- Referral policies, points/rewards MVP, later cash or service rewards, and disclosure.
- Website and AI-search-ready structured content.
- Content planning, images, audio, deterministic JSON-driven video, publishing workflows, and media performance data.
- YouTube and later media-platform integrations.
- Central opt-in discovery directory for participating appliance instances.

## Qualification And Sales

- Conversational qualification for fit, need, urgency, authority, budget, constraints, risk, and next step.
- Useful first Opportunity Briefing or vertical-specific golden artifact.
- Owner availability, callback, scheduling, and qualified human handoff.
- Multiple draft proposals, progressive multi-page proposals, small conversational patches, deterministic calculations, version comparison, and deletion of unfinalized drafts.
- Submit, review, edit, approve, send, request changes, negotiate, accept, decline, expire, and recover proposal states.
- Interactive messages with authorized action buttons.
- Customer and owner tasks attached to the relationship or matter.

## Customer Lifecycle

- Onboarding after sale, project execution, milestones, documents, approvals, communication, and completion as later extensions.
- Feedback collection at appropriate moments.
- Private issue triage and selective social-proof approval.
- Loyalty, renewal, repeat service, referral invitations, and reward visibility.
- Customer support, problem reports, feature requests, redacted diagnostics, and GitHub Issue integration.

## Owner Operations

- Presidential-daily-brief-style owner briefing.
- Decision queue, proposal queue, human schedule, tasks, stalled work, risk, and recommended actions.
- Funnel, conversion, source, referral, retention, loyalty, capacity, time, cash, usage, cost, value, and outcome KPIs.
- Marketing and content performance.
- Simple accounting ledgers, invoices, receipts captured from images, categories, exports, and later payment integrations.
- Push notifications and configurable in-app, email, SMS, calendar, and voice channels.
- Time and money treated as first-class owner constraints.

## Orchestration And Quality

- Durable DAG jobs, schedules, dependencies, parallel work, resource budgets, progress, pause/resume, retry, cancellation, checkpoints, and recovery.
- Multiple small executor types and extension behaviours.
- Background specialist agents for research, drafting, editing, imagery, visualization, policy, pricing validation, and QA.
- Multi-agent proposal production and independent quality passes.
- Deterministic tests plus LLM evals, negative paths, golden artifacts, seeded scenarios, and human review.
- Projections/materialized views updated from events and DAG jobs.
- User self-service when work stalls or credits are exhausted.

## Developer Experience

- Small bounded contexts, narrow public APIs, behaviours, protocols, typespecs, and explicit dependency direction.
- Service/capability registry and typed extension manifests instead of hidden global configuration.
- Mix generators and scaffolders for contexts, services, commands, events, executors, workflows, artifacts, business packs, migrations, tests, and documentation metadata.
- Elixir `Stream`/`Enumerable` and OTP primitives where they naturally support lazy pipelines, back-pressure, concurrency, supervision, or resumable work.
- ExDoc and generated catalogs built from code, manifests, migrations, tests, and ADRs.
- Bottom-up reusable primitives validated through headless tests and LLM evals before frontend integration.
- File-size, boundary, duplication, retired-pattern, stale-catalog, security, and architecture checks.
- JIT specifications and token-budgeted context packets for AI-developed code.

## Integrations And Agent Economy

- LLM-provider adapters for local or cloud models.
- Governed MCP client tools and an appliance MCP server.
- Agent-to-agent identity, capabilities, artifacts, negotiation, audit, and revocation.
- Email, SMS, calendars, contacts, payments, accounting, media, websites, GitHub, and vertical data providers.
- Future expert products that sell metered agent work with explicit provider cost, customer price, and margin.
- Modular home-project/photo designer reusable across plumbing, renovation, estate, and other physical-service businesses.

## Legacy Defenders Extensions

- Estate Strategy Brief, complex proposal and service plan.
- Property and room photos, condition observations, project concepts, missing-photo guidance, and contractor questions.
- Belongings inventory, QR tagging, keep/sell/donate/discard/store/ship/professional routes.
- eBay and other marketplace research with provenance and deterministic fee/logistics calculations.
- Records, vehicles, property, family authority, executor decisions, provider packets, timelines, and human/professional handoff.
- Products, storage, transportation, sales, fulfillment, and other logistics attached to the matter.

## Business Types

Usable from the core or a light business pack:

- Consultants, coaches, educators, agencies, freelancers, local professional services, and simple skilled-trade intake.

Likely to require additional modules and integrations:

- Plumbing, renovation, property services, elder care, estate transition, inventory/resale, field services, regulated advice, and businesses with logistics or complex project execution.

New AI-enabled possibilities:

- Expert knowledge products billed per governed agent action.
- Personalized planning studios combining human judgment with AI production.
- Local relationship brokers and referral networks.
- Small operators providing high-touch services with AI-supported back offices.
- Educational businesses teaching judgment, orchestration, evidence, and strategy rather than routine information recall.

## Horizon Rules

MVP features must complete the sales-intake loop and prove the architecture. Later features may be modeled in contracts and extension points, but they do not enter implementation until an outcome-based milestone selects them. A feature becomes real only when it has an owner, acceptance criteria, recovery behavior, tests/evals, a human-review scenario, and an approved implementation packet.
