# Anti-Patterns

## Purpose

Name the patterns agents must not recreate.

## Avoid

- giant service files
- hidden direct model calls
- business-specific hacks in core runtime
- chat mutating state directly
- UI-only workflow progress
- prompts with no slot provenance
- hard-coded vendor assumptions
- duplicate business-pack logic across UI and backend
- reports that cannot trace facts to sources/events
- credit actions with no cost/work/value events
- handoff that is only a contact form
- tests that only assert mocks and not behavior
- background jobs with no retry/recovery story
- notification spam dumped into chat
- professional-boundary language that is only copy and not policy

## Recovery Rule

If an implementation mistake is discovered, document the anti-pattern and add a guardrail test or generated catalog check.

