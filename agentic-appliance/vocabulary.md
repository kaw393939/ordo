# Vocabulary

Use these terms consistently. They are part of the architecture, tests, docs, UI, and future generated catalogs.

## Agentic Business Appliance

A local-first business runtime that turns AI into governed work through managed conversations, artifacts, workflows, policy, memory, audit, value accounting, and recovery.

## Appliance

One deployed instance serving a small business or team exceptionally well. It may later communicate with other appliances, but it does not start as hyperscale SaaS.

## Managed Conversation

The durable relationship container for a customer or stakeholder. It includes messages, files, agents, humans, jobs, artifacts, approvals, summaries, handoffs, callbacks, and history.

## Work Matter

The durable business subject the appliance is working on, such as an estate case, consulting opportunity, owner setup, house project, room plan, or inventory batch.

## Golden Artifact

The first visible proof of value. It is the sample or free personalized work product that shows what the appliance can create before asking for credits, human time, or deeper trust.

## Artifact

A durable work product created, revised, reviewed, approved, shared, printed, handed off, or archived by the appliance.

## Artifact Spec

The structured JSON-like representation of an artifact. The AI may propose it, but the runtime validates, versions, renders, and governs it.

## Artifact Patch

A small validated change to an Artifact Spec or artifact projection. Patches support realtime editing without regenerating the whole artifact.

## Render Target

A generated view of an artifact version, such as web page, mini-brief, indexed print/PDF packet, chat card, handoff packet, or owner/operator view.

## Service/Page Registry

The approved registry of common pages, generated page types, service explanations, mini-briefs, CTAs, links, and boundary snippets available to artifact specs.

## Reviewable Artifact Workflow

The loop: input, draft artifact, discussion/revision, approval, structured intent, implementation, notification, monitoring, and recovery.

## Value Ladder Workflow

The commercial/product path: sample artifact, free personalized artifact, next-service recommendations, credit-funded specialist work, AI draft, quality/HITL, approved deliverable, and next action.

## Approved Deliverable

The trusted output after review. It can be sent to a customer, provider, professional, owner, or workflow as the official next version of the work.

## Business Operating Profile

The Day 0 configuration that teaches the appliance business identity, offers, boundaries, brand voice, ideal customers, qualification, handoff, availability, notifications, credits, and policies.

## Business Story Profile

The approved story of what the business is, why it exists, who it helps, what the human does, what the AI does, and why customers should trust it.

## Service Narrative Profile

The approved service explanation layer: service lanes, common pages, generated pages, mini-brief types, customer-facing language, CTAs, and boundary language.

## Business Pack

Configuration, content, workflows, policies, prompts, roles, source material, examples, and tests that adapt the generic appliance to a specific business.

## Brand Experience Profile

The approved brand layer: archetype, logo, visual tone, content tone, AI/operator voice, CTA language, accessibility defaults, claim rules, and site appearance direction.

## Ethical Persuasion Profile

The governed use of persuasion principles such as reciprocity, authority, social proof, commitment, liking, scarcity, and unity. Persuasion must be truthful, sourced, reversible, and customer-aligned.

## Adaptive Experience Profile

Layered experience settings: business defaults, registered-user preferences, and session adjustments. Brand is the default, accessibility is the user override, policy is non-negotiable.

## Owner Onboarding Artifact

The free Agentic Business Brief generated during owner onboarding. It previews the brand, operating profile, value ladder, site direction, AI voice, and setup recommendations.

## Race Track

The automatic lane. Work can proceed without human approval when confidence is high and risk is low.

## Pit Stop

The review lane. Work stops or slows for approval, correction, escalation, or judgment when confidence, risk, policy, authority, or capability requires it.

## Customer Qualification Profile

The structured result of qualification: fit, urgency, authority, service-area fit, readiness, risk flags, missing facts, and recommended next action.

## Qualified Handoff Packet

The context bundle a human receives when the appliance routes a customer to review, callback, scheduling, or operator action.

## Availability Profile

Human/operator availability rules: working hours, callback windows, blackout times, urgency overrides, and assignment.

## Message For Human

An async customer note attached to the managed conversation and handoff packet.

## Callback Request

A workflow endpoint that queues or schedules human follow-up and records status visibly.

## Briefing Over Forms

The UX doctrine that AI absorbs intake and analysis, then presents compressed facts, missing facts, assumptions, confidence, risk, recommendation, and next action.

## Cognitive Load Budget

A design constraint that screens, messages, and workflows must not ask users to read, remember, compare, or decide more than the moment requires.

## Contextual AI Companion

The AI operator that follows page/artifact context through a FAB, side panel, or composer and turns chat into commands, artifacts, workflow actions, and revisions.

## Interactive Message Card

A chat response that behaves like a small work object: summary, missing facts, actions, uploads, credit estimate, callback windows, artifact links, or evidence drawer.

## Notification Workflow

The event-backed routing of workflow updates to inline status, bell/inbox, chat when relevant, owner console, human inbox, or external outbox.

## Prompt Slot Builder

The runtime that assembles governed Prompt Packets from named slots such as brand tone, user preferences, capabilities, notifications, artifact state, privacy, memory, and output contract.

## Prompt Packet

The logged prompt assembly artifact: messages, slot manifest, token budget, privacy class, capability summary, output contract, provenance, provider/model, cost, and eval hooks.

## Context Budget Router

The runtime decision point that chooses deterministic update, tiny rewrite, section generation, multi-section DAG, full generation, or external review based on risk, cost, latency, and context need.

## Capability-Aware Prompting

Prompt context that tells the AI which actions are available, blocked, credit-required, human-review-required, or unavailable. Runtime code still enforces permission.

## Structured Intent

A validated plan written by an agent or human. The system executes the intent rather than letting agents freely mutate state.

## Capability

A scoped permission to perform an action. Capabilities apply to humans, agents, QR codes, workflows, external providers, and future integrations.

## Capability Registry

The source of truth for who or what may do which action under which conditions.

## LLM Gateway

The central boundary for model calls. It handles provider routing, privacy, policy, logging, cost, structured output validation, and eval capture.

## Privacy Vault

The local system that tokenizes, stores, reconstructs, and controls sensitive data.

## Workflow DAG

A durable directed workflow made of jobs, dependencies, retries, progress events, pause/resume points, and recovery behavior.

## Two-Speed Artifact Engine

The runtime pattern where small changes use fast artifact patches and larger generation uses durable Workflow DAGs with progress, QA, and review.

## Quality DAG

A workflow pattern for high-value AI work: generate, critique, revise, verify, score, and approve or escalate.

## Event Ledger

Append-only record of important system actions. Projections and summaries are derived from it.

## Credit Ledger

The customer/owner-visible record of credits held, burned, refunded, waived, and attached to business actions.

## Credit Sponsorship Policy

Approved rules for who pays for AI work: business, client, shared subsidy, campaign, partner, or admin override.

## AI Cost Ledger

Internal accounting record of actual AI/provider/tool/local-compute spend.

## Work Ledger

The record of what the AI produced: artifacts, reviews, qualified leads, reports, packets, workflow outputs, and human-prep material.

## Value Ledger

The record of measured or estimated business value produced by AI work.

## Partner / Attribution Ledger

The event-backed record of QR sources, events, referrers, affiliates, lead quality, commissions, and conversion outcomes.

## CaseGraph / RelationshipGraph

Graph memory built from conversations, documents, photos, events, people, tasks, and business facts. It supports retrieval and compression without stuffing raw transcripts into context.

## QR Context

A signed physical-world entry point that carries campaign, event, person, asset, or workflow context into the appliance without exposing sensitive data.

## Outbox

A durable staging area for external side effects such as email, SMS, provider notices, posts, payments, or data exports.

## Semantic Recovery

Recovery from wrong business actions, agent mistakes, bad approvals, bad imports, or failed workflows.

## Agent Build Packet

A generated context packet for a coding agent: relevant specs, ADRs, catalogs, tests, extension points, and forbidden shortcuts.

## Oracle

Reference truth used to measure output: golden conversations, official reference data, expected workflow traces, accepted reports, or deterministic metrics.

## Second Renaissance

The macro frame that AI may be civilization-scale like earlier knowledge revolutions, but with a compressed adaptation timeline.

## Compression Adapter

A phrase for the appliance's role: helping businesses, students, and professionals adapt faster without losing governance, privacy, recovery, or human judgment.
