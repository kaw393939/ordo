# Framework Shape

## The Category

The Agentic Business Appliance is an artifact-centered runtime for small businesses.

It is not a chatbot, a prompt library, a CMS, or a hyperscale SaaS platform. It is a local-first business appliance that turns AI into governed work: conversations become artifacts, artifacts drive workflows, humans review consequential decisions, and the system records value, memory, audit, and recovery.

## The Spine

The reusable shape is:

`managed conversation -> work matter -> artifact spec -> render targets -> value ladder -> patch/workflow engine -> quality/HITL -> approved deliverable -> ledgers -> graph memory -> recovery`

Each phrase has a job:

- Managed Conversation: one durable relationship thread for messages, files, agents, humans, jobs, artifacts, approvals, handoffs, callbacks, and summaries.
- Work Matter: the durable business subject, such as an estate case, consulting opportunity, onboarding setup, room plan, or inventory batch.
- Artifact Spec: the structured JSON-like work product the AI proposes and the runtime validates.
- Render Targets: web pages, mini-briefs, print/PDF packets, chat cards, handoff packets, and owner/operator views created from the spec.
- Golden Artifact: the first proof of value rendered from an approved or sample spec.
- Value Ladder: the commercial path from sample artifact to free personalized artifact, deeper specialist work, human review, and approved deliverable.
- Patch/Workflow Engine: small edits stream as validated patches; large edits run through durable Workflow DAGs.
- Quality/HITL: deterministic checks, AI review, human review, and risk-based pit stops.
- Approved Deliverable: the human-trusted output that can be shared, printed, sent to a provider, or used to make a business decision.
- Ledgers: credits, actual AI cost, work produced, value signal, sponsorship, attribution, and audit.
- Graph Memory: compressed relationship and case memory derived from events, artifacts, files, and conversations.
- Recovery: the ability to reconstruct what happened and repair wrong business actions, not only restore a database.

## The Product Loop

The customer loop is:

```text
see sample artifact
create free personalized artifact
attach it to the customer work matter
render useful targets such as guide page, mini-briefs, and print packet
receive next-service recommendations
choose a credit-funded or sponsored specialist action
watch workflow progress
apply small changes through patches or larger changes through DAGs
review draft artifact
route to human when trust, risk, authority, price, or policy requires it
receive approved deliverable
continue in the same managed conversation
```

The owner loop is the same:

```text
talk through the business
receive an Agentic Business Brief
discuss and revise story, services, brand, offers, voice, handoff, credits, and boundaries
approve structured intent
let the system implement the business pack and service/page registry
monitor value, usage, handoffs, notifications, and recovery
```

## The UI Doctrine

The page is the artifact. The AI is the operator. Chat is the control surface.

Forms are used when precision, identity, payment, consent, or scheduling requires them. Everything else should bias toward conversation, upload, QR context, imports, and briefings.

The briefing format is:

`facts -> missing facts -> assumptions -> confidence -> risk -> recommendation -> action`

This keeps cognitive load low. The human is not asked to operate complicated software. The human judges, corrects, approves, and directs.

## The First Golden Artifact

Legacy Defenders proves the shape.

The Estate Strategy Brief is the first canonical golden artifact. It takes a painful inherited-home situation and turns it into a briefing: estate math, property risk, belongings routes, house options, records, source confidence, credit actions, and human review paths.

It proves the framework better than an abstract diagram because it shows the commercial and operational loop:

`sample strategy -> EstateCase work matter -> artifact spec -> guide/mini-brief/print targets -> House AI / Belongings / Records / Human Review -> approved packet or work`

## Runtime Boundaries

The reusable runtime must own these boundaries:

- Business actions run through commands, workflows, events, and approvals.
- Persistent business work attaches to a Work Matter.
- AI writes Artifact Specs, Artifact Patches, Prompt Packets, or Structured Intent; it does not edit DOM or mutate state directly.
- Render targets are generated from validated artifact versions.
- AI calls go through the LLM Gateway.
- Prompt context is assembled by Prompt Slot Builder.
- Sensitive data goes through Privacy Vault.
- Capabilities are enforced by runtime code, not prompt text.
- External side effects go through an outbox.
- Notifications are routed by policy, not dumped into chat.
- Credit actions write credit, cost, work, value, and sponsorship events.
- Human handoff produces a Qualified Handoff Packet.
- Business-specific behavior lives in business packs or vertical modules, not in the reusable core.

## Business Packs

A Business Pack adapts the appliance to a business. It contains:

- Business Operating Profile
- Business Story Profile
- Service Narrative Profile
- brand and experience profile
- offers and value ladder
- qualification and disqualification rules
- golden artifacts and artifact templates
- artifact spec templates and render-target rules
- service/page registry
- workflows and specialist actions
- prompt slots and examples
- human handoff and availability rules
- credit sponsorship policy
- governance boundaries
- source material and knowledge base
- sample conversations, golden artifacts, and tests

The base framework should become richer only after consulting and Legacy Defenders prove what is genuinely reusable.

## Software Design Shape

Clean architecture matters because coding agents will move fast and create mess unless the design is legible.

The architecture should separate:

- Domain: business concepts, artifact lifecycle, policy, qualifications, credits, events.
- Application: commands, workflows, artifact generation, handoff, notification, approval, recovery.
- Renderers: deterministic artifact-to-web/print/chat/handoff output.
- Ports: LLM, search, files, email, SMS, calendar, payments, local AI, external systems.
- Adapters: vendor-specific integrations behind stable interfaces.
- Projections: UI/read models generated from events and artifacts.
- Business packs: configuration and vertical extensions.

The design principle is simple: new businesses extend the appliance through contracts, packs, and adapters. They should not fork the core.

## Educational Purpose

This project is also a teaching system.

Students should learn how deterministic software, probabilistic AI, human review, governance, workflow, privacy, and recovery fit together. Small-business owners should learn why raw model output is not business infrastructure. Future coding agents should learn the contracts before touching code.

The durable asset is not one codebase. It is the harness: vocabulary, patterns, contracts, examples, tests, and operating doctrine that make the next version easier to build.
