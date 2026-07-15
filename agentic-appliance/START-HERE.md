# Start Here

Read this file first after any context reset.

## What This Project Is

This folder is the canonical planning and architecture manual for the Agentic Business Appliance.

The appliance is a local-first, SQLite-backed, Docker-deployable framework for small businesses. It uses AI to create reviewable business artifacts, run governed workflows, qualify customers, route human handoff, track value, preserve memory, and recover from mistakes.

This is not a chatbot project. The core product shape is:

`managed conversation -> work matter -> artifact spec -> render targets -> value ladder -> patch/workflow engine -> quality/HITL -> approved deliverable -> ledgers -> graph memory -> recovery`

Read [FRAMEWORK-SHAPE.md](FRAMEWORK-SHAPE.md) for the cleanest explanation.

## Canonical Truth

New project thinking belongs in `agentic-appliance/`.

Reference-only material currently lives in:

- `content/`: Legacy Defenders content and business material.
- `templates/`: current static-site templates.
- `static/`: current CSS, JS, and assets.
- `docs/`: generated site output.
- `project-docs/`: docs for the existing static-site framework.

Do not edit those reference folders for appliance work unless Keith explicitly asks.

## Reset Read Order

After a reset, read:

1. [../development-docs/CURRENT-STATE.yaml](../development-docs/CURRENT-STATE.yaml)
2. [../development-docs/DEVELOPMENT-OPERATING-SYSTEM.md](../development-docs/DEVELOPMENT-OPERATING-SYSTEM.md)
3. [FRAMEWORK-SHAPE.md](FRAMEWORK-SHAPE.md)
4. [context-reset-brief.md](context-reset-brief.md)
5. [NEXT-STEPS.md](NEXT-STEPS.md)
6. [vocabulary.md](vocabulary.md)
7. [project-control/README.md](project-control/README.md)

Then choose the task-specific path below.

## Builder Path

For runtime, architecture, or coding-agent work, read:

1. [contracts/README.md](contracts/README.md)
2. [software-design/README.md](software-design/README.md)
3. [architecture/overview.md](architecture/overview.md)
4. [software-design/command-event-workflow.md](software-design/command-event-workflow.md)
5. [architecture/realtime-artifact-runtime.md](architecture/realtime-artifact-runtime.md)
6. [architecture/reviewable-artifact-runtime.md](architecture/reviewable-artifact-runtime.md)
7. [architecture/briefing-ui-runtime.md](architecture/briefing-ui-runtime.md)
8. [agent-rules/architecture-guardrails.md](agent-rules/architecture-guardrails.md)
9. [agent-rules/coding-agent-contract.md](agent-rules/coding-agent-contract.md)
10. [agent-rules/testing-contract.md](agent-rules/testing-contract.md)

## Business Pack Path

For adapting a business to the appliance, read:

1. [architecture/business-pack-operating-profile.md](architecture/business-pack-operating-profile.md)
2. [contracts/business-pack-contract.md](contracts/business-pack-contract.md)
3. [patterns/golden-artifact.md](patterns/golden-artifact.md)
4. [patterns/business-story-profile.md](patterns/business-story-profile.md)
5. [patterns/service-narrative-profile.md](patterns/service-narrative-profile.md)
6. [patterns/artifact-spec-renderer.md](patterns/artifact-spec-renderer.md)
7. [patterns/value-ladder-workflow.md](patterns/value-ladder-workflow.md)
8. [patterns/reviewable-artifact-workflow.md](patterns/reviewable-artifact-workflow.md)
9. [patterns/qualified-handoff.md](patterns/qualified-handoff.md)

For Legacy Defenders specifically, also read:

1. [source-material/legacy-defenders-site-review.md](source-material/legacy-defenders-site-review.md)
2. [source-material/legacy-defenders-updated-site-review.md](source-material/legacy-defenders-updated-site-review.md)
3. [architecture/legacy-defenders-architecture-validation.md](architecture/legacy-defenders-architecture-validation.md)
4. [site-plan/legacy-ui-lessons.md](site-plan/legacy-ui-lessons.md)
5. [mvps/legacy-defenders-business-pack.md](mvps/legacy-defenders-business-pack.md)
6. [mvps/legacy-defenders-mvp.md](mvps/legacy-defenders-mvp.md)

## Public Education Path

For public site, LinkedIn, student, or professional education material, read:

1. [site-plan/public-content/README.md](site-plan/public-content/README.md)
2. [site-plan/public-content/home.md](site-plan/public-content/home.md)
3. [doctrine/ai-as-electricity.md](doctrine/ai-as-electricity.md)
4. [doctrine/governance-as-runtime.md](doctrine/governance-as-runtime.md)
5. [doctrine/second-renaissance.md](doctrine/second-renaissance.md)
6. [software-design/solid-principles.md](software-design/solid-principles.md)

## Current Phase

Development-readiness review before Phase 3, the Elixir runtime skeleton.

Runtime specifications and the Consulting Starter Pack specification are ready for review. The compact current state and outcome-based roadmap live in [`../development-docs/`](../development-docs/); detailed packet status remains in [project-control/phase-tracker.md](project-control/phase-tracker.md).

## Non-Negotiables

- Keep the core artifact-centered, not chatbot-centered.
- Attach persistent business work to a Work Matter instead of overloading chat or one giant artifact.
- Treat Artifact Specs, patches, and render targets as governed runtime objects.
- Treat the Estate Strategy Brief as the first golden artifact.
- Keep business-specific logic in business packs or vertical modules.
- Route model calls through the LLM Gateway.
- Route state changes through commands, events, workflows, and approvals.
- Preserve privacy, capabilities, audit, value accounting, and recovery as architecture, not copy.
- Keep docs compact enough that future agents can use them under context limits.
- Generate detailed feature specifications just in time from current implementation facts rather than accumulating speculative documents.
- End each milestone with a seeded, resettable human review artifact tied to a specific revision.
