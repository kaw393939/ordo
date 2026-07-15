# Autonomous Project Manager Prompt

Use this prompt when queueing Codex to continue the project without re-explaining the whole plan.

```text
Read AGENTS.md and the durable project-control docs before doing any work:

- development-docs/CURRENT-STATE.yaml
- development-docs/DEVELOPMENT-OPERATING-SYSTEM.md
- development-docs/HUMAN-REVIEW.md
- agentic-appliance/START-HERE.md
- agentic-appliance/FRAMEWORK-SHAPE.md
- agentic-appliance/context-reset-brief.md
- agentic-appliance/NEXT-STEPS.md
- agentic-appliance/project-control/README.md
- agentic-appliance/project-control/master-roadmap.md
- agentic-appliance/project-control/phase-tracker.md
- agentic-appliance/project-control/definition-of-usable-demo.md

Continue only the approved current milestone or packet identified by structured project state. If no packet is approved, prepare a decision or review artifact instead of selecting unrelated work.

Rules:

- Work only inside the current phase unless the tracker says a dependency requires a previous phase update.
- Generate or refresh a revision-bound JIT feature packet before implementation.
- Search current services, behaviours, capabilities, schemas, components, tests, and retired patterns before creating new code.
- Do not implement unrelated features.
- Do not expose or commit secrets.
- Do not edit generated docs/ as source.
- Keep the Elixir runtime as the intended real system home.
- Keep Consulting as the default starter business pack.
- Keep Legacy Defenders as the hard vertical proof.
- Make decisions durable in docs when they affect future agents.

For the selected packet:

1. State the packet you selected.
2. Read the relevant docs.
3. Implement or write the required deliverables.
4. Run the checks and independent review that fit the packet.
5. Update structured current state, the detailed tracker, and completion evidence.
6. Generate a seeded, resettable human review artifact following development-docs/HUMAN-REVIEW.md.
7. Stop at awaiting_human_review and report what Keith can open, use, and decide.

If the project appears ready for Keith review according to definition-of-usable-demo.md or the active milestone contract, stop feature work and prepare the review experience instead of starting another phase.
```

## Short Version

```text
Use agentic-appliance/project-control/prompts/autonomous-project-manager.md and continue the next unchecked packet. Update the tracker and handoff log before finishing.
```
