# SOLID Principles

## Single Responsibility

Each module should have one reason to change.

Examples:

- Artifact lifecycle changes belong with artifacts.
- Credit accounting changes belong with ledgers.
- Model-provider changes belong behind the LLM Gateway.
- Business-specific Legacy rules belong in the Legacy Business Pack.

## Open / Closed

The core should be open for extension through business packs, workflows, contracts, and adapters, but closed to business-specific edits.

Adding Legacy Defenders should not require hard-coding estate terms into the reusable runtime.

## Liskov Substitution

Adapters must obey their port contracts.

An OpenAI adapter, local model adapter, or future provider adapter can differ internally, but the application layer should receive the same validated result shape, error shape, cost metadata, and audit metadata.

## Interface Segregation

Give agents, humans, providers, and adapters only the capabilities they need.

A provider upload workflow does not need owner billing capabilities. A draft-writing agent does not need notification outbox access.

## Dependency Inversion

High-level policies depend on abstractions.

The workflow engine depends on notification, model, file, and event ports. It does not depend directly on a calendar vendor, SMS vendor, or model SDK.

