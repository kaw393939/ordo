# Agentic Business Appliance System Orientation

This repository is not one normal website. It is a shared workspace for building an Agentic Business Appliance framework and several proof projects that use it.

Start with the generated hub:

- Local build: `docs/index.html`
- Local server: `http://localhost:8000/index.html`
- Generated orientation page: `docs/system-orientation.html`

## What This Repo Contains

- `content/`: source pages, structured YAML data, internal docs, and project content.
- `templates/`: Jinja layouts, reusable sections, components, and page shells.
- `static/`: source CSS, JavaScript, images, robots, and sitemap files.
- `docs/`: generated static site output. Do not edit this as source.
- `agentic-appliance/`: backend/framework planning documents for the appliance runtime.
- `project-docs/`: site/framework documentation, UX research outputs, and implementation notes.
- `development-docs/`: compact development control plane, current milestone, consolidated system intent, JIT specification process, and human review contract.
- `archive/`: historical prototypes, raw inputs, and superseded artifacts that are not current requirements.
- `tools/`: validation, visual QA, scaffolding, and architecture checks.

## Active Projects

- Framework: `/projects/framework/`; reusable doctrine and architecture for conversation-led, reviewable business workflows.
- Legacy Defenders: `/projects/legacy-defenders/`; inherited-home proof product with Keith, Rachel, Mike, records, estate math, property, belongings, and human/provider handoff.
- Consulting Appliance: `/projects/consulting/`; default service-business proof for QR/referral, opportunity briefing, proposal, and follow-up workflows.
- Elixir Runtime: `/projects/elixir-runtime/`; future Phoenix/LiveView implementation path for event ledgers, workflow DAGs, artifact specs, and realtime UI.
- UX Research: `/projects/ux-research/`; personas, think-aloud studies, and cognitive-load findings used to shape the product.
- Internal Docs: `/internal/`; founder, market, pricing, operating, and planning material that should not become public customer navigation.

## Core System Model

The appliance turns a conversation into reviewed work:

1. Conversation: a person explains a messy business situation.
2. Work matter: the case gets a durable identity and context.
3. Artifact: AI drafts a brief, plan, packet, proposal, or report.
4. Workflow DAG: steps create, validate, revise, route, and recover work.
5. Review: humans handle judgment, official decisions, pricing, authority, and risk.
6. Deliverable: the approved artifact becomes useful customer or operator work.

## Editing Rules

- Preserve project boundaries. The root homepage is the hub; project homepages live on stable project URLs.
- Stable namespace entries are generated from `content/data/project-registry.yaml` until the source-folder migration happens.
- Preserve the Legacy Defenders chat homepage at `legacy-defenders.html`.
- Do not make the root `/` page a Legacy Defenders page or a framework marketing page again.
- Edit source files, then rebuild with `.\.venv\Scripts\python.exe site.py check`.
- Use visual QA when changing page shells, navigation, major content structure, or CSS.
- Keep customer pages concise, humane, and clear. Put internal business model details in internal docs.

## Development Start

For nearly autonomous appliance development, start with `AGENTS.md`, `development-docs/CURRENT-STATE.yaml`, and `development-docs/DEVELOPMENT-OPERATING-SYSTEM.md`. Detailed doctrine, contracts, patterns, ADRs, and runtime specifications remain in `agentic-appliance/`.

Every implementation milestone ends in a seeded, resettable human review experience. Keith reviews visible behavior and decisions rather than source code.

GitHub Issues and milestones expose proposed and approved outcomes; JIT packets define current implementation scope; pull requests carry technical evidence; GitHub Actions enforce mechanical gates; and human review approves the visible product result. See `development-docs/GITHUB-WORKFLOW.md`.

## Current Phase

Phase 1 establishes the root hub and project routing so simultaneous work can happen without overwriting Legacy Defenders, the framework, consulting, Elixir runtime, or UX research.
