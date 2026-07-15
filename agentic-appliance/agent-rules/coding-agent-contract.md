# Coding Agent Contract

Future coding agents must follow these rules.

## Required Start

Read:

1. repository `AGENTS.md`
2. `../development-docs/CURRENT-STATE.yaml`
3. `../development-docs/DEVELOPMENT-OPERATING-SYSTEM.md`
4. `START-HERE.md`
5. `FRAMEWORK-SHAPE.md`
6. relevant contract, ADR, software-design, spec, pattern, and architecture files
7. relevant implementation and tests
8. generated current-state catalogs when they exist
9. the approved revision-bound JIT feature packet

## Forbidden Shortcuts

- No direct LLM provider calls outside the LLM Gateway.
- No direct business state mutation from UI.
- No agent side effects outside commands/workflows/outbox.
- No raw PII sent outside the Privacy Vault.
- No new dependency without decision record.
- No giant files as a convenience.
- No framework core code containing business-specific terms.
- No feature without tests or documented acceptance criteria.
- No implementation that hides important state outside the event/recovery model.
- No business pack without a golden artifact and sample conversation.
- No credit-metered action without value-accounting events.
- No subsidized/sponsored AI action without sponsorship policy and accounting events.
- No interactive AI UI action that bypasses command/capability/event flow.
- No long AI output stuffed into chat when it should become an artifact page.
- No brand/profile/site/policy mutation directly from chat without a reviewable artifact and approval event.
- No ad hoc prompt string assembly outside the Prompt Slot Builder.
- No notification side effects outside notification workflow/outbox.
- No AI-offered action that is missing from capability-aware context and command authorization.

## Expected Behavior

- Prefer existing patterns.
- Keep changes narrow.
- Generate or update docs when behavior changes.
- Add architecture checks when a rule matters.
- Preserve recovery and audit paths.
- Search existing services, capabilities, behaviours, schemas, components, and tests before creating a new abstraction.
- Keep the feature packet current when relevant implementation inputs change.
- Produce a seeded human review artifact for a milestone rather than asking Keith to inspect code.
- Preserve the artifact-centered framework shape.
- Preserve cognitive-load and briefing-over-forms intent in UI work.
- Preserve brand tone, accessibility preferences, and ethical persuasion rules without letting them override policy.
- Preserve sponsorship disclosure and payer clarity in credit UX.
- Update context docs if a decision changes the architecture.

## Stop Condition

If a task would require inventing a new architecture boundary, write or update the spec/ADR first.
