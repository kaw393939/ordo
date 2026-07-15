# Development Operating System

## Purpose

Enable nearly autonomous feature development without relying on chat history, allowing agents to move quickly while Keith reviews visible product outcomes rather than source code.

## Control Components

```text
AGENTS.md                   permanent operating rules and router
CURRENT-STATE.yaml         current milestone and human-review pointer
stable doctrine/contracts  architectural constitution
generated catalogs         deterministic current implementation map
feature request            small durable statement of desired outcome
JIT specification          revision-bound implementation packet
tests/evals/guardrails      mechanical quality and policy enforcement
review artifact            human-facing demonstration and decisions
completion evidence        trace from request to approved result
```

## Documentation Lifecycle

1. **Doctrine:** purpose, philosophy, product principles, and non-negotiable human values. Changes rarely and with human approval.
2. **Architecture and policy:** bounded contexts, dependency direction, security, privacy, events, artifacts, recovery, testing, and development rules. New boundaries require ADRs.
3. **Executable contracts:** behaviours, schemas, manifests, commands, events, workflows, capabilities, artifact types, and acceptance identifiers.
4. **Generated current state:** modules, APIs, dependencies, migrations, routes, tables, capabilities, commands, events, workflows, tests, feature flags, and retired patterns extracted from implementation.
5. **Feature intent:** a short outcome, user need, non-goals, constraints, and acceptance expectations.
6. **JIT implementation packet:** detailed current-state analysis and proposed slices generated immediately before work.
7. **Completion evidence:** revision, changed behavior, tests, evals, review artifact, decisions, limitations, and catalog changes.

Stable invariants are written before code. Detailed design is created just before code. Evidence is recorded after code. Detailed future specifications are not accumulated speculatively.

## JIT Specification Compiler

The future command may look like:

```text
mix appliance.spec.new proposal_owner_review
mix appliance.spec.context proposal_owner_review --tokens 12000
mix appliance.spec.refresh proposal_owner_review
mix appliance.spec.check proposal_owner_review
mix appliance.spec.close proposal_owner_review
```

The compiler first gathers deterministic facts:

- Current revision and relevant active work.
- Context APIs, Elixir behaviours, manifests, and dependency graph.
- Existing services, capabilities, commands, events, workflows, artifact types, routes, components, schemas, migrations, tests, fixtures, and ADRs.
- Exact symbol and lexical search, followed by semantic and graph search.
- Retired patterns, forbidden dependencies, security rules, and known gaps.

Only then does an LLM synthesize a proposal. The packet must include current-state evidence, reuse/duplication analysis, scope and non-goals, affected contexts, data and interaction design, security/privacy, failure/recovery, migration, implementation slices, tests/evals, catalog updates, rollback, open decisions, and human-review scenario.

Every factual claim cites a path, symbol, contract, or generated catalog. A packet records its base revision and relevant input hashes. A refresh shows semantic changes rather than silently continuing from stale assumptions.

## Autonomous Feature Loop

1. Read the agent bootloader and current project state.
2. Select only an approved, unblocked outcome-based milestone.
3. Create or validate the feature request.
4. Generate the JIT packet and perform a duplication/impact audit.
5. Stop for an ADR or human decision when required.
6. Implement the smallest coherent vertical slice.
7. Add or update deterministic tests, LLM evals, fixtures, negative paths, recovery behavior, and accessibility coverage.
8. Run architecture, security, format, unit, integration, end-to-end, and visual checks appropriate to the change.
9. Perform an independent agent review against requirements and likely regressions.
10. Generate current-state catalogs and the human review artifact.
11. Set the milestone to `awaiting_human_review`; do not begin an unrelated milestone.
12. Apply Keith’s structured feedback, rerun checks, and regenerate the review artifact.
13. On approval, record completion evidence, promote durable decisions, archive ephemeral packet output, and advance project state.

## Autonomy Boundaries

An implementation agent may make reversible local design decisions inside approved architecture and feature scope. It must stop with a decision artifact for:

- A new bounded context or architectural boundary.
- A production dependency, license, protocol, or persistence strategy change.
- A destructive or difficult-to-reverse migration.
- A new sensitive-data flow, external model disclosure, or security tradeoff.
- Irreversible external communication, payment, publishing, or deletion.
- Pricing, claims, professional boundaries, persuasion, referral rewards, or material brand policy.
- A meaningful change to an approved user journey or milestone outcome.
- A conflict between active work packets.

The decision artifact gives a recommendation, alternatives, user/business consequences, evidence or prototype, reversibility, and the effect of postponement.

## Context Budget

Agents receive progressive disclosure:

1. Mission, milestone, non-negotiables, and definition of done.
2. A navigation and impact map.
3. Relevant contracts, ADRs, public APIs, and tests.
4. Exact code slices retrieved on demand.
5. Broader search only when needed.

Never send the entire knowledge base to an implementation agent. Do not copy giant catalogs into prompts. Store references, hashes, compact summaries, and retrieval commands. Before creating a module, an agent must query the capability/service registry and existing code graph.

## Project State

Changing status belongs in structured state, not `AGENTS.md`. The minimum state machine is:

```text
proposed
-> approved_for_spec
-> specified
-> implementing
-> technical_review
-> awaiting_human_review
-> changes_requested | approved
-> complete
```

Blocked, paused, superseded, and canceled are explicit states with reasons. Concurrent packets declare owned contexts and likely files so overlapping agents can be detected before they edit the same work.

## Quality Gates

### Automated Technical Gate

- Contracts, format, unit, integration, end-to-end, negative, accessibility, architecture, security, migration, recovery, and generated-catalog checks as applicable.
- No unregistered public capability or hidden side effect.
- No stale generated catalog or stale feature packet.
- No protected command without authorization, event, audit, and recovery behavior.
- No AI workflow without cost trace, evidence rules, and appropriate QA.

### Independent Agent Gate

Review requirement coverage, likely defects, duplication, dependency direction, privacy, accessibility, failure paths, and mismatch between visible behavior and recorded evidence.

### Human Product Gate

Keith uses the product, follows the seeded scenario, evaluates clarity and business behavior, reviews decisions and limitations, and approves or requests changes. Source-code inspection is optional and not expected.

## Improvement Loop

When an agent repeats a mistake, add the smallest durable guardrail: a test, linter, architecture check, schema, generator, retired-pattern entry, template improvement, or concise `AGENTS.md` rule. Do not respond to every mistake by expanding prose.
