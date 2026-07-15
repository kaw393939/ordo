# Contributing To Ordo

Ordo is designed for AI-assisted development with human product authority. Contributions should make the system easier to understand, verify, extend, recover, and use.

## Before Work Begins

1. Read `AGENTS.md` and `development-docs/CURRENT-STATE.yaml`.
2. Search existing issues, capabilities, contracts, ADRs, code, tests, and retired patterns.
3. Open or select one issue with an observable outcome.
4. Obtain the `state:approved-for-spec` label before implementation unless the issue is an explicitly authorized maintenance fix.
5. Generate or update the revision-bound JIT specification.

Do not put secrets, private customer data, raw transcripts, credentials, or confidential founder material in an issue, branch, Action log, fixture, screenshot, or diagnostic bundle. This repository is public.

## Branch And Pull Request Flow

- Branch from `main` using `codex/<issue-number>-<short-name>`.
- Keep one coherent outcome per pull request.
- Link the issue with `Closes #<number>` when the PR fully resolves it.
- Explain the user/business outcome, implementation boundary, checks, recovery behavior, known limitations, and human review path.
- Update durable contracts or ADRs only when the architecture actually changes.
- Do not commit generated `docs/`, local databases, outputs, screenshots, secrets, or ignored archive material.

Direct pushes to `main` are reserved for repository bootstrap and explicitly authorized emergency maintenance. Normal work uses a pull request.

## Required Gates

Run proportional checks locally. The baseline is:

```powershell
.\.venv\Scripts\python.exe tools\check_development_docs.py
.\.venv\Scripts\python.exe site.py check
```

Runtime work must add the relevant unit, contract, integration, end-to-end, negative, accessibility, security, migration, recovery, and LLM eval coverage.

A green technical gate does not complete a milestone. The implementation must also produce the seeded review experience required by `development-docs/HUMAN-REVIEW.md` and reach human approval.

## Issue And Milestone Model

- Issues capture outcomes, bugs, decisions, research, maintenance, and review feedback.
- Labels describe type, area, state, risk, and priority.
- GitHub milestones mirror the outcome-based roadmap.
- `development-docs/CURRENT-STATE.yaml` identifies the one active milestone and human-review pointer.
- GitHub Projects should be added only when concurrent workstreams make a board more informative than labels and milestones.

See `development-docs/GITHUB-WORKFLOW.md` for the complete inspectable lifecycle.
