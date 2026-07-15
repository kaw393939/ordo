# Next Steps

## Current Focus

Complete the Development Readiness milestone and prepare Phase 3, the Elixir Runtime Skeleton.

The current machine-readable pointer is [`../development-docs/CURRENT-STATE.yaml`](../development-docs/CURRENT-STATE.yaml). The consolidated product, UX, architecture, feature horizon, roadmap, autonomous development process, and human review contract live in [`../development-docs/`](../development-docs/).

## Before Runtime Implementation

1. Keith reviews the Development Readiness artifact.
2. Resolve the canonical Elixir runtime location and application name.
3. Create an approved feature request for “Appliance Boots Reliably.”
4. Generate a revision-bound JIT feature packet from current contracts, runtime specs, prototype evidence, and repository state.
5. Confirm the runtime skeleton’s human review scenario: boot, health, storage initialization, graceful shutdown/restart, tests, and generated documentation links.

## Phase 3 Outcome

The appliance starts from one documented command or Docker image, initializes SQLite WAL storage, exposes health and readiness, demonstrates graceful lifecycle behavior, runs the initial test foundation, and shows links to architecture and generated catalogs.

Detailed Phase 3 packets remain in [`project-control/phase-tracker.md`](project-control/phase-tracker.md). The outcome-based roadmap is [`../development-docs/ROADMAP.md`](../development-docs/ROADMAP.md).

## Implementation Preparation

- Read the contracts, software-design rules, relevant ADRs, and runtime specifications.
- Treat archived prototypes as evidence, not architecture.
- Search existing functionality before introducing a service, behaviour, schema, component, or dependency.
- Keep deterministic calculations and side effects outside LLM output.
- Preserve the command -> capability -> validation -> event -> projection -> workflow -> notification/recovery path.
- Establish generated catalogs and architecture checks as early as the skeleton permits.
- Use fake model/tool adapters and seeded fixtures before requiring external credentials.

## Stop Conditions

Stop with a decision artifact if work requires:

- A new architecture boundary or production dependency.
- A destructive migration or sensitive-data flow.
- A material change to the approved product or UX model.
- Irreversible external communication, payment, publishing, or deletion.
- Work outside the current approved milestone.

## Review Gate

Do not advance to identity/chat implementation merely because the skeleton compiles. Phase 3 ends when automated checks pass and Keith can use the seeded human review artifact without inspecting code.
