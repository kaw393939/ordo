# Clean Architecture

## Plain Language

Clean architecture keeps business rules away from vendors, UI frameworks, databases, and model providers.

The appliance should make it easy to replace a model, notification adapter, calendar integration, or frontend without rewriting domain logic.

## Layers

- Domain: artifacts, conversations, qualifications, policies, credits, handoffs, events.
- Application: commands, workflows, approvals, notifications, recovery, prompt assembly.
- Ports: interfaces for LLMs, files, search, email, SMS, calendar, payments, local AI, exports.
- Adapters: concrete implementations of ports.
- Projections: read models for UI, reporting, dashboards, generated docs, and recovery views.
- Business Packs: vertical configuration, examples, workflows, prompts, and policies.

## Rule

Dependencies point inward.

Domain concepts should not import Phoenix, SQLite libraries, OpenAI SDKs, email clients, or vendor code. Application services coordinate ports. Adapters do vendor work.

## Testing Implication

Domain and application tests should run without live external services. Adapter tests prove integration contracts separately.

