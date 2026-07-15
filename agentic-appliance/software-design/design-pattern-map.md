# Design Pattern Map

## Purpose

Use classic design patterns as practical vocabulary for the appliance.

## Patterns

- Strategy: model selection, credit sponsorship policy, quality level, notification routing, render target selection, generation level selection, and context budget routing.
- Adapter: LLM providers, speech-to-text, text-to-speech, calendar, SMS, email, payment, search.
- Facade: LLM Gateway, Workflow Engine, Notification Router, Privacy Vault.
- Command: user and agent actions that request state change, including Artifact Patches against a specific base version.
- Event Sourcing Lite: append important domain events to the Event Ledger.
- Repository: persistence behind domain/application interfaces.
- Specification: qualification rules, pit-stop rules, policy gates, business eligibility.
- Specification / Interpreter: Artifact Specs describe what to render; the renderer interprets validated specs.
- State Machine: artifact lifecycle, workflow lifecycle, handoff lifecycle, credit hold/burn/refund.
- Observer: notifications, projections, owner console, generated catalogs.
- Template Method: artifact generation pipelines and render-target pipelines with business-pack steps.
- Builder: Prompt Packet assembly from prompt slots.
- Chain of Responsibility: privacy scrubbers, policy checks, quality reviewers.
- Unit of Work: one command transaction writes domain change plus events.
- Null Object: optional adapters in local-first mode, such as no-op SMS or calendar.

## Rule

Patterns are useful only when they make the code clearer, smaller, safer, or easier to extend.
