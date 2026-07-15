# Agent Coding Architecture

## Purpose

Tell future coding agents how to work in this system.

## Rules For Agents

- Read [FRAMEWORK-SHAPE.md](../FRAMEWORK-SHAPE.md) before implementation.
- Read relevant contracts before writing code.
- Keep files small and purpose-specific.
- Never call an LLM directly outside the LLM Gateway.
- Never mutate business state directly from chat or UI.
- Never change state without a command and event.
- Never hide workflow progress only in frontend state.
- Never add a business-specific concept to core if it belongs in a business pack.
- Add tests at boundaries: command, event, workflow, adapter, prompt packet, artifact, recovery.
- Add generated docs/catalog entries when introducing commands, events, capabilities, prompt slots, or workflows.

## Preferred Development Flow

1. Read the contract.
2. Add or update the acceptance test.
3. Add the smallest domain/application behavior.
4. Add adapter or UI behavior behind the existing boundary.
5. Run quality gates.
6. Update generated docs or catalogs.
