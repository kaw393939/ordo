# Work Packet Template

Copy this template when creating a new bounded packet.

```markdown
# Work Packet: [Phase] [Short Name]

## Objective

[One concrete result.]

## Read First

- `AGENTS.md`
- `development-docs/CURRENT-STATE.yaml`
- `development-docs/DEVELOPMENT-OPERATING-SYSTEM.md`
- `agentic-appliance/START-HERE.md`
- `agentic-appliance/FRAMEWORK-SHAPE.md`
- `agentic-appliance/context-reset-brief.md`
- `agentic-appliance/project-control/README.md`
- [packet-specific docs]

## Scope

In scope:

- [item]

Out of scope:

- [item]

## Deliverables

- [file or feature]
- [file or feature]

## Acceptance Criteria

- [observable result]
- [observable result]
- [tests/checks pass or blocked reason documented]

## Required Checks

```powershell
[commands to run]
```

## Tracker Updates

- Update `agentic-appliance/project-control/phase-tracker.md`.
- Update `development-docs/CURRENT-STATE.yaml` when milestone state changes.
- Create completion evidence from `development-docs/templates/completion-evidence.yaml`.
- Create or update the human review artifact when the packet completes a reviewable milestone.

## Stop Conditions

- Stop and report if source files conflict with current phase goals.
- Stop and report if implementation would require exposing secrets.
- Stop and report if a required dependency cannot be installed or run.

## Next Recommended Packet

[packet name]
```

## Packet Sizing Rule

A packet should be small enough for one autonomous Codex session to complete, verify, and document. If a packet touches more than one bounded context deeply, split it.

Before coding, compile this bounded request into a revision-bound JIT specification using `development-docs/templates/jit-spec.md`. The generated packet must include current-state evidence, reuse analysis, input hashes, and a human review scenario.
