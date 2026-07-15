# Architecture Guardrails

These are future executable checks.

## Size And Context

- enforce file-size budgets
- fail repeated god modules
- require local context READMEs for major bounded contexts
- reject files that exceed budgets without explicit exception

## Boundaries

- fail direct provider calls outside LLM Gateway
- fail external side effects outside outbox
- fail AI-generated HTML/DOM mutation when an Artifact Spec or Render Target is required
- fail direct PII access outside Privacy Vault
- fail UI-to-database mutation bypasses
- fail state changes without commands
- fail events missing aggregate sequence, schema version, causation, or correlation metadata
- fail framework-core leakage of vertical business terms
- fail unregistered capabilities for protected actions
- fail interactive message actions that bypass commands/events
- fail credit actions that do not write credit/cost/work/value events
- fail sponsored/subsidized actions that do not write sponsor/subsidy/disclosure events
- fail partner/affiliate attribution that is not event-backed
- fail profile/site/policy changes without reviewable artifact approval
- fail artifact rendering from unvalidated specs
- fail customer links that bypass the Service/Page Registry
- fail artifact patches without base version, affected sections, and events
- fail prompt assembly outside Prompt Slot Builder
- fail notification delivery outside notification workflow/outbox
- fail prompt capability context that diverges from command authorization

## Documentation

- fail stale generated catalogs
- fail stale JIT feature packets when relevant input hashes or base revisions change
- fail missing command/event/capability docs
- fail missing command contract entries for protected actions
- fail missing event contract entries for durable state changes
- fail missing ADR for new dependencies
- fail missing examples for new structured intent schemas
- fail missing prompt slot registry entries for new prompt context
- fail missing artifact spec/patch/render-target docs for new artifact behavior
- fail missing service/page registry docs for generated or linked pages
- fail missing notification routing docs for new async event types
- fail missing sponsorship policy docs for new credit-funded action types
- fail implemented milestone outcomes without a revision-bound human review artifact
- fail duplicated public capabilities or service identities

## Recovery

- fail workflows without idempotency/retry notes
- fail high-value AI workflows without quality/review notes
- fail large artifact regeneration when a smaller deterministic update or patch would satisfy the request
- fail irreversible side effects without outbox and compensation notes
- fail approved-intent workflows without rollback/recovery notes

## Retired Patterns

Keep a machine-readable list of patterns agents must not resurrect, such as direct provider calls, direct database mutation from UI, and hidden global runtime config.
