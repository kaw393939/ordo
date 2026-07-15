# Development Model

## Premise

AI can generate code faster than humans can review it. The development model must make human review, QA, specs, and architecture memory the scarce resource.

## Human Roles

- Spec steward
- Domain analyst
- Eval engineer
- Implementation pilot
- Product reviewer and release steward
- Educator/onboarding lead

## Agent Roles

- draft specs from doctrine
- implement narrow tasks
- generate tests and fixtures
- produce catalogs and diagrams
- run QA checks
- summarize risks for humans
- generate revision-bound JIT feature packets from deterministic current-state evidence
- produce seeded, resettable human review experiences

## Workflow Rule

Use one active implementation agent per overlapping context/workstream. Parallel work declares ownership and uses separate worktrees when it may touch the same source. Every feature follows the operating lifecycle in `../../development-docs/DEVELOPMENT-OPERATING-SYSTEM.md`.

## QA Rule

Automated checks and independent agents review implementation mechanics. Humans review architecture decisions, risk, user value, business behavior, recovery demonstrations, and eval summaries through visible review artifacts. Agents are not the final authority for consequential approval.
