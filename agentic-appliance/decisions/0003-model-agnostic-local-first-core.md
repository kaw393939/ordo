# 0003: Model-Agnostic Local-First Core

## Status

Accepted.

## Decision

Design the core as local-first and model-agnostic. The runtime should depend on SQLite, files, app code, and adapters rather than one remote model provider or required external infrastructure.

## Context

Model capability is changing quickly. The durable system is the harness: workflow, policy, privacy, memory, audit, recovery, and structured execution.

## Consequences

- Better models improve the appliance through the LLM Gateway.
- Businesses can mix local and remote models.
- The first implementation must avoid provider-specific assumptions in core logic.
