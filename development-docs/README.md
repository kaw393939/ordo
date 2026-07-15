# Development Documentation

This directory is the compact control plane for developing the Agentic Business Appliance. It tells a human or coding agent what the project is, what is currently true, how work is selected, and how a result becomes ready for human review.

It does not replace the detailed knowledge base in [`../agentic-appliance/`](../agentic-appliance/), the static-site framework documentation in [`../project-docs/`](../project-docs/), or executable truth in future runtime code, migrations, tests, and generated catalogs.

## Start Here

For a coding agent:

1. Read [`../AGENTS.md`](../AGENTS.md).
2. Read [`CURRENT-STATE.yaml`](CURRENT-STATE.yaml).
3. Read [`PROJECT-BRIEF.md`](PROJECT-BRIEF.md).
4. Read [`DEVELOPMENT-OPERATING-SYSTEM.md`](DEVELOPMENT-OPERATING-SYSTEM.md).
5. Read only the product, architecture, feature, and detailed canonical documents required by the selected milestone.
6. Generate a bounded feature packet before implementation.

For Keith reviewing product work:

1. Open the review artifact named in [`CURRENT-STATE.yaml`](CURRENT-STATE.yaml).
2. Run or open the seeded demonstration.
3. Judge the experience, business behavior, boundaries, and visible result.
4. Approve the milestone or request changes without needing to inspect source code.

## Documentation Layers

| Layer | Purpose | Canonical location |
| --- | --- | --- |
| Agent bootloader | Durable repository rules and navigation | [`../AGENTS.md`](../AGENTS.md) |
| Project control | Current milestone, review state, and next action | This directory |
| Product intent | Problem, audience, outcome, product boundaries | [`PROJECT-BRIEF.md`](PROJECT-BRIEF.md) |
| Product and UX | Interaction model and human experience | [`PRODUCT-UX.md`](PRODUCT-UX.md) |
| System blueprint | Runtime constraints and architectural shape | [`SYSTEM-ARCHITECTURE.md`](SYSTEM-ARCHITECTURE.md) |
| Feature map | Complete capability inventory and release horizon | [`FEATURE-MAP.md`](FEATURE-MAP.md) |
| Doctrine and contracts | Stable principles, patterns, ADRs, and runtime specs | [`../agentic-appliance/`](../agentic-appliance/) |
| Current implementation | Code, migrations, tests, manifests, and generated catalogs | Future Elixir runtime |
| JIT specification | Task-specific implementation packet bound to a revision | Generated from templates in [`templates/`](templates/) |
| Human evidence | Usable demonstration, results, limits, and decisions | [`reviews/`](reviews/) |
| Historical evidence | Superseded prototypes, raw input, and old reports | [`../archive/`](../archive/) |

## Authority Rules

- One fact has one authoritative owner. Other documents link to it rather than copying it.
- Code, migrations, tests, executable contracts, approved ADRs, and approved business-pack snapshots become implementation truth.
- Generated catalogs describe current implementation but are not manually edited.
- A JIT feature packet is a temporary implementation contract, not permanent architecture.
- A packet is stale when its relevant inputs or base revision change, not merely because time passed.
- Completed work promotes only durable decisions into doctrine, contracts, ADRs, or feature intent.
- Historical material in `archive/` is evidence, not authority.
- Human product approval applies to a specific review artifact and implementation revision.

## Directory Contents

- [`PROJECT-BRIEF.md`](PROJECT-BRIEF.md): purpose, audience, business thesis, proofs, and boundaries.
- [`PRODUCT-UX.md`](PRODUCT-UX.md): chat-plus-artifact experience, onboarding, proposals, accessibility, and owner briefing.
- [`SYSTEM-ARCHITECTURE.md`](SYSTEM-ARCHITECTURE.md): appliance, data, workflow, search, extension, recovery, and security blueprint.
- [`FEATURE-MAP.md`](FEATURE-MAP.md): complete feature inventory organized by capability and horizon.
- [`ROADMAP.md`](ROADMAP.md): outcome-based development milestones.
- [`DEVELOPMENT-OPERATING-SYSTEM.md`](DEVELOPMENT-OPERATING-SYSTEM.md): autonomous agent workflow, JIT specs, gates, and context discipline.
- [`HUMAN-REVIEW.md`](HUMAN-REVIEW.md): review experience and approval contract.
- [`GITHUB-WORKFLOW.md`](GITHUB-WORKFLOW.md): issue, milestone, pull request, Actions, Pages, and release lifecycle.
- [`TRACEABILITY.md`](TRACEABILITY.md): map from the design conversation to authoritative documents.
- [`CURRENT-STATE.yaml`](CURRENT-STATE.yaml): small machine-readable project pointer.
- [`templates/`](templates/): canonical source templates for requests, specifications, reviews, and completion evidence.
- [`reviews/`](reviews/): human-facing milestone review artifacts.

## Maintenance Rule

Keep this directory small. When a document starts accumulating implementation detail, move that detail into a structured contract, ADR, generated catalog, or JIT feature packet. The purpose of this directory is to help agents read less and help humans review outcomes rather than code.

Validate the control plane with:

```powershell
.\.venv\Scripts\python.exe tools\check_development_docs.py
```
