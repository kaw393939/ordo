# Product And UX Model

## Core Interaction Pattern

The consistent product pattern is:

```text
discuss with the AI
-> see a useful document or visual change
-> inspect details on a dedicated screen
-> take an explicit next action
-> return to the conversation at any time
```

Chat is the conversational control surface, not the container for all information. Documents, dashboards, graphs, timelines, comparison views, schedules, and evidence pages carry information that would be difficult to understand inside message bubbles.

The homepage can combine a concise hero section with immediate chat. When a person opens a document, the same contextual conversation remains available through a floating action button or side companion.

## Proposal Experience

1. A customer describes the need in normal language.
2. The AI asks only the minimum questions required for a coherent first draft.
3. The system creates a proposal Work Matter and starts background work.
4. The customer can continue talking or leave while the proposal DAG produces sections, calculations, images, checks, and summaries.
5. Completed sections become visible progressively without overwhelming the customer.
6. The customer discusses changes; the AI produces small validated patches rather than regenerating the entire artifact.
7. Interactive messages offer authorized next actions such as submit for review, request a callback, send to customer, accept, or request changes.
8. The owner reviews the proposal, edits or discusses it with an owner assistant, and approves a specific version.
9. Customer and owner can negotiate through versioned changes until acceptance.
10. Draft proposals can be deleted. Finalized proposals follow retention, audit, export, and recovery policy.

Complex services may use multiple proposal pages and progressive disclosure. Deterministic pricing, totals, taxes, dates, eligibility rules, and other calculations are performed by runtime tools, never freehand by the LLM.

## Customer Relationship Experience

- One continuous relationship with the business across multiple matters.
- Clear indication of when the customer is speaking to AI, a human, or an AI-assisted human.
- Structured handoff that preserves context without forcing the customer to repeat everything.
- Human availability and callback scheduling integrated into the conversation.
- Loyalty, feedback, social-proof consent, referrals, rewards, and follow-up appear at appropriate lifecycle moments.
- Communication can move among in-app chat, email, SMS, push, and eventually voice according to owner policy and customer consent.

The system must preserve warmth and personality while protecting the owner from unnecessary interruptions. Human time is a scarce capability used where trust, judgment, conversion, risk, or relationship value justifies it.

## Owner Experience

The owner experience is a business assistant, advisor, and controlled operator. Its default home is a concise daily briefing rather than a dense dashboard.

The briefing should show:

- Important customer changes.
- Decisions requiring attention.
- Proposals awaiting review.
- Scheduled human conversations.
- Stalled or failed work with safe restart actions.
- Qualified opportunities and likely next steps.
- Marketing, referral, loyalty, and funnel signals.
- Token cost alongside business value created.
- Cash, time, capacity, and other small-business KPIs.
- Risks, missing information, and recommended actions.

The owner can ask follow-up questions and open the relevant customer, matter, document, workflow, task, graph, or chart. The system should tell the owner what matters now, not require them to explore every metric.

## Conversational Onboarding

First-run setup uses the same discuss-and-review pattern instead of a long form. The owner and setup assistant create reviewable configuration artifacts for:

- Business identity, story, services, boundaries, and ideal customers.
- Brand archetype, logo, colors, typography, voice, and customer-facing AI personality.
- Ethical persuasion and sales preferences, including Cialdini-inspired principles without manipulative behavior.
- Communication channels, availability, scheduling, notifications, and escalation.
- Referral and reward policy.
- Pricing inputs and deterministic calculation rules.
- Data import from an existing website, structured exports, contacts, and approved documents.
- Model providers, budgets, privacy, retention, backup, and recovery.
- Staff roles, capabilities, human handoff, and professional boundaries.

The owner sees the resulting profile change in real time and explicitly approves it. A logo may be uploaded, generated, or transformed into an AI-assisted version while preserving ownership and review.

## AI Character And Roles

The customer-facing agent can have a rich but bounded character profile so it feels consistent and human rather than generic. The owner configures and approves that profile through an artifact workflow.

Back-office agents may use distinct role profiles for qualification, writing, editing, visual production, financial checking, policy review, research, and QA. Personality must never override capability, evidence, disclosure, accessibility, or policy.

When asked “what can you do?”, an agent should answer from the current capability registry, user role, business pack, tool availability, and policy—not a hard-coded marketing claim.

## Cognitive Load And Accessibility

- Meet WCAG requirements from the beginning.
- Treat keyboard access, screen-reader semantics, focus management, contrast, reduced motion, captions, transcripts, error recovery, and touch targets as product contracts.
- Keep screens responsive and usable on small devices.
- Prefer short messages plus linked artifacts over long chat output.
- Use charts and graphs only when they simplify a meaningful relationship.
- Use progressive disclosure, summaries, comparison views, timelines, and clear status.
- Never rely on color alone.
- Preserve complete non-chat navigation for people who prefer reading and screens.
- Make future speech input and TTS alternate surfaces over the same text/event model.

## Progress, Failure, And Self-Service

Long work must be asynchronous and observable. A person should see queued, running, waiting, review-required, completed, failed, canceled, and recoverable states. Where safe, they can retry, resume, cancel, add credits, change an input, or restart from a checkpoint.

Failure messages explain what happened, what was preserved, what the person can do, and when a human is needed. The conversation remains usable while background work proceeds.

## Human Connection Rule

The product is not intended to eliminate human relationships. It should spend human attention deliberately. Every automated path should make it easy to reach the right human with a qualified packet when the situation warrants it, while avoiding premature meetings that consume the owner’s time without creating customer value.
