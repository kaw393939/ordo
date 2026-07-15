# AGENTS.md

This repository is a multi-project **Agentic Business Appliance** workspace. It is not one normal website.

Future agents should read this file before editing. The root `/` page is the project hub and must stay the project hub.

## Current Shape

The repo contains several active projects that share one static-site/framework workspace:

- **Project Hub**: root `/` / `index.html`; routes people and agents to the right project.
- **Framework**: `/projects/framework/`; Agentic Business Appliance doctrine, architecture, governance, reusable patterns.
- **Legacy Defenders**: `/projects/legacy-defenders/`; inherited-home proof product with Keith, Rachel, Mike, records, estate math, property, belongings, and human/provider handoff.
- **Consulting Appliance**: `/projects/consulting/`; default service-business proof for QR/referral, opportunity briefing, proposal, and follow-up workflows.
- **Elixir Runtime**: `/projects/elixir-runtime/`; future Phoenix/LiveView runtime path for event ledgers, workflow DAGs, artifacts, credits, and realtime UI.
- **UX Research**: `/projects/ux-research/`; personas, think-aloud reports, scenario studies, and cognitive-load findings.
- **Internal Docs**: `/internal/`; founder, market, pricing, operating, and planning material that should not leak into customer-facing navigation.
- **Development Control Plane**: `/development-docs/`; current milestone, consolidated product/architecture/UX intent, autonomous development process, and human review contract.
- **Archive**: `/archive/`; historical prototypes, raw inputs, and superseded documents that are evidence rather than current requirements.

## Folder Map

- `content/`: source pages, structured YAML data, internal docs, and project content.
- `content/pages/`: Markdown pages with YAML frontmatter.
- `content/data/`: reusable YAML data used by templates.
- `content/internal/`: internal business/planning docs.
- `templates/`: Jinja layouts, sections, macros, and components.
- `static/`: source CSS, JavaScript, images, robots, and sitemap files.
- `static/css/parts/`: ordered CSS parts that are bundled into `docs/styles.css`.
- `static/js/modules/`: source JavaScript modules copied to `docs/modules/`.
- `docs/`: generated static output for the site. Do not edit this as source.
- `agentic-appliance/`: framework/backend/runtime planning documents.
- `project-docs/`: system docs, page inventory, UX research outputs, and implementation notes.
- `development-docs/`: compact, current development entry point for agents and human reviewers.
- `archive/`: historical prototypes, raw inputs, and superseded implementation artifacts.
- `tools/`: validation, visual QA, scaffolding, and architecture checks.
- `qa-screenshots/`: generated visual QA screenshots.
- `outputs/`: generated or working outputs.

The repository is public. “Internal” means excluded from customer-facing navigation, not confidential. Never store secrets, credentials, private customer information, raw transcripts, local databases, or confidential business material anywhere in the repository, Issues, pull requests, Actions logs, fixtures, screenshots, or review artifacts.

## Source vs Generated Rules

Edit source files only:

- Edit content in `content/`.
- Edit markup in `templates/`.
- Edit styles/scripts/assets in `static/`.
- Edit framework/runtime docs in `agentic-appliance/` or `project-docs/`.
- Edit validation and QA behavior in `tools/`.

Do not edit these as source:

- `docs/` generated HTML/CSS/JS output; it is ignored by Git and deployed from an Actions build artifact.
- `qa-screenshots/` unless intentionally updating generated QA artifacts.
- `.venv/`, `__pycache__/`, or other build/runtime cache folders.
- `archive/` as a source of current requirements without reconciling it against canonical docs and implementation.

## Autonomous Development Loop

For appliance/runtime work:

1. Read `development-docs/CURRENT-STATE.yaml` and `development-docs/DEVELOPMENT-OPERATING-SYSTEM.md`.
2. Work only on the current approved milestone or bounded feature request.
3. Inspect current contracts, implementation, tests, catalogs, and retired patterns before proposing new code.
4. Generate or validate a revision-bound JIT feature packet before implementation.
5. Implement the smallest coherent vertical slice and run proportional checks.
6. Produce a human review artifact following `development-docs/HUMAN-REVIEW.md`.
7. Stop at `awaiting_human_review`; do not begin an unrelated milestone until Keith approves or requests changes.

Changing project status belongs in structured project state, not this file. New architecture boundaries, destructive migrations, sensitive-data flows, dependencies, irreversible external actions, and material business/UX policy decisions require an ADR or human decision artifact first.

## Human Review Standard

Keith reviews a working, seeded, resettable demonstration and a concise review artifact. He is not expected to inspect code. Automated checks and an independent agent review cover implementation mechanics; the human gate covers usefulness, clarity, business behavior, risk, and visible outcomes.

## GitHub Development Workflow

- GitHub repository: `kaw393939/ordo`.
- Issues capture proposed outcomes, bugs, decisions, research, maintenance, and review feedback.
- Milestones mirror `development-docs/ROADMAP.md`; `development-docs/CURRENT-STATE.yaml` identifies the one active milestone.
- Implementation requires an approved issue and revision-bound JIT packet unless Keith explicitly authorizes a bounded maintenance action.
- Create normal branches as `codex/<issue-number>-<short-name>` and use pull requests rather than direct pushes to `main`.
- Pull requests link the issue, verification evidence, recovery implications, known limitations, and human review artifact.
- `Quality` Actions are the mechanical gate. Passing Actions does not replace Keith’s product approval.
- Follow `SECURITY.md` for vulnerabilities; never disclose them in a public issue.
- See `development-docs/GITHUB-WORKFLOW.md` for label states, milestones, Pages, releases, and the complete lifecycle.

After source edits, rebuild so local `docs/` reflects the source. Do not stage generated output.

## Non-Negotiable IA Rules

- The root `/` / `index.html` is the **Project Hub**.
- Stable project namespace entries are `/projects/framework/`, `/projects/legacy-defenders/`, `/projects/consulting/`, `/projects/elixir-runtime/`, `/projects/ux-research/`, and `/internal/`.
- Until the full source-folder migration happens, those namespace entries are generated bridge pages from `content/data/project-registry.yaml`.
- Do not turn root `/` back into Legacy Defenders.
- Do not turn root `/` into a framework-only marketing page.
- Preserve the Legacy Defenders chat homepage at `legacy-defenders.html`.
- Keep project boundaries clear. Public customer pages should not expose internal founder economics, operating details, or raw pricing tables.
- Keep customer-facing Legacy Defenders language concise, humane, and decision-oriented.

## Build Commands

Use PowerShell from the repo root:

```powershell
.\.venv\Scripts\python.exe site.py build
```

Run the full local quality gate:

```powershell
.\.venv\Scripts\python.exe site.py check
```

Validate the development control plane:

```powershell
.\.venv\Scripts\python.exe tools\check_development_docs.py
```

Run visual QA after page-shell, navigation, major CSS, homepage, or report changes:

```powershell
.\.venv\Scripts\python.exe site.py visual-qa
```

Serve locally:

```powershell
.\.venv\Scripts\python.exe site.py serve
```

Then open:

```text
http://localhost:8000/
```

## Validation Checklist

Before handing work back:

- `site.py check` passes.
- Generated-site integrity reports `0 errors, 0 warnings`.
- JavaScript syntax checks pass.
- Development documentation validation passes.
- All new nav/footer links resolve.
- Root `/` still shows the project hub.
- Root hub project cards link to the stable namespace entries.
- `legacy-defenders.html` still shows the preserved Keith chat homepage.
- No public primary label says `Human Review` or `AI report`.
- No internal pricing/founder/equity language appears in public customer navigation.
- Visual QA is run for UI, navigation, CSS, homepage, report, or app-shell changes.
- Desktop and mobile screenshots are inspected for obvious overflow, unreadable text, bad header chrome, and misplaced floating CTAs.

## Where To Start

For system context, read:

- `development-docs/README.md`
- `development-docs/CURRENT-STATE.yaml`
- `SYSTEM-ORIENTATION.md`
- `content/data/project-registry.yaml`
- `README.md`
- `project-docs/page-inventory.md`
- `agentic-appliance/START-HERE.md`

For the generated local hub, open:

- `docs/index.html`
- `docs/system-orientation.html`

If you are unsure whether content belongs in public pages or internal docs, keep it internal and make the public page shorter.
