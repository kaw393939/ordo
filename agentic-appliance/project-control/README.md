# Project Control

This folder contains the detailed historical phase plan and packet inventory for the Elixir runtime and Consulting Starter Pack. The compact current state and autonomous development lifecycle now live in `../../development-docs/`.

Use it before starting feature work. The goal is to make each prompt a bounded work packet with clear acceptance criteria, progress tracking, and handoff notes.

## Read Order

1. [../../development-docs/CURRENT-STATE.yaml](../../development-docs/CURRENT-STATE.yaml)
2. [../../development-docs/DEVELOPMENT-OPERATING-SYSTEM.md](../../development-docs/DEVELOPMENT-OPERATING-SYSTEM.md)
3. [master-roadmap.md](master-roadmap.md)
4. [phase-tracker.md](phase-tracker.md)
5. [definition-of-usable-demo.md](definition-of-usable-demo.md)
6. [work-packet-template.md](work-packet-template.md)
7. [prompts/autonomous-project-manager.md](prompts/autonomous-project-manager.md)

`handoff-log.md` is retained as historical evidence. New work should prefer structured feature requests, JIT packet metadata, completion evidence, and review artifacts instead of extending an unbounded narrative log.

## Operating Rule

Every work session should:

1. Read the root agent instructions and structured current state.
2. Select only an approved, unblocked milestone or packet.
3. Generate or refresh its JIT implementation packet from current evidence.
4. Complete the smallest coherent vertical slice.
5. Run the required checks and independent review.
6. Update structured state, detailed tracker, and completion evidence.
7. Generate the seeded human review artifact and stop at `awaiting_human_review`.

## Source Of Truth

- Project doctrine: `agentic-appliance/FRAMEWORK-SHAPE.md`
- Reset context: `agentic-appliance/context-reset-brief.md`
- Current pointer: `development-docs/CURRENT-STATE.yaml`
- Development lifecycle: `development-docs/DEVELOPMENT-OPERATING-SYSTEM.md`
- Product and architecture synthesis: `development-docs/`
- Project control: this folder
- Future runtime specs: `agentic-appliance/runtime-spec/`
- Future Elixir application: the real system home once created or normalized

## Completion Standard

No packet is complete merely because files were edited. Technical completion requires satisfied acceptance criteria, proportional checks, current catalogs, and completion evidence. Milestone completion additionally requires a usable review artifact and Keith’s approval of the exact reviewed revision.
