# Ordo

[![Quality](https://github.com/kaw393939/ordo/actions/workflows/quality.yml/badge.svg)](https://github.com/kaw393939/ordo/actions/workflows/quality.yml)
[![License: AGPL-3.0](https://img.shields.io/badge/License-AGPL--3.0-blue.svg)](LICENSE)

Ordo is the working repository for the **Agentic Business Appliance**: a local-first, LLM-agnostic system that helps solopreneurs qualify customers, create reviewable business artifacts, coordinate human judgment, and run recoverable AI-assisted workflows.

The model is not the product. Ordo is the harness around interchangeable models: identity, policy, deterministic tools, artifacts, workflow, review, memory, value accounting, audit, and recovery.

## Status

The product doctrine, UX model, architecture, runtime specifications, Consulting Starter Pack, and autonomous development process are documented. The Elixir/Phoenix runtime has not started. The next decision is the canonical runtime location and application name.

## Start Here

- [Current state](development-docs/CURRENT-STATE.yaml)
- [Project brief](development-docs/PROJECT-BRIEF.md)
- [Product and UX](development-docs/PRODUCT-UX.md)
- [Architecture blueprint](development-docs/SYSTEM-ARCHITECTURE.md)
- [Outcome-based roadmap](development-docs/ROADMAP.md)
- [Development operating system](development-docs/DEVELOPMENT-OPERATING-SYSTEM.md)
- [Human review contract](development-docs/HUMAN-REVIEW.md)
- [Detailed appliance manual](agentic-appliance/START-HERE.md)
- [Generated project hub](https://kaw393939.github.io/ordo/)

## Repository Shape

- `development-docs/`: compact project control and human review.
- `agentic-appliance/`: doctrine, contracts, ADRs, architecture, patterns, runtime specs, and business packs.
- `content/`, `templates/`, `static/`: source for the project hub and proof experiences.
- `project-docs/`: static-site framework and UX research documentation.
- `tools/`: build, validation, scaffolding, and QA tooling.
- `archive/`: explicitly historical evidence; raw/private local inputs are ignored.
- `docs/`: generated locally and deployed by GitHub Actions; never edited as source or committed.

## Local Checks

```powershell
.\.venv\Scripts\python.exe tools\check_development_docs.py
.\.venv\Scripts\python.exe site.py check
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the issue-to-review workflow. Security problems should follow [SECURITY.md](SECURITY.md), not a public issue.

## License

Ordo is free software licensed under the [GNU Affero General Public License v3.0](LICENSE).
