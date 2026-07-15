# GitHub Operating Model

## Purpose

GitHub makes Ordo’s development visible, inspectable, repeatable, and recoverable. It does not replace the product roadmap, JIT specifications, runtime event model, or human product-review gate.

## Source Of Work

- GitHub Issues capture proposed outcomes, reproducible defects, architecture decisions, research, maintenance, and review feedback.
- `development-docs/CURRENT-STATE.yaml` identifies the one active milestone and its review artifact.
- GitHub milestones mirror `development-docs/ROADMAP.md`.
- A detailed JIT packet is generated only after an issue is approved for specification.
- Pull requests connect the issue, packet, implementation, checks, completion evidence, and review artifact.

## Issue Lifecycle

```text
state:needs-triage
-> state:approved-for-spec
-> state:implementing
-> state:technical-review
-> state:human-review
-> state:approved
-> closed
```

Use `state:blocked` or `state:changes-requested` when appropriate. Closing an issue requires either an approved outcome, an explicit rejection, a duplicate link, or a superseding issue.

## Label Dimensions

- Type: `type:bug`, `type:feature`, `type:decision`, `type:research`, `type:maintenance`, `type:review`.
- Area: `area:runtime`, `area:ux`, `area:docs`, `area:workflow`, `area:data`, `area:security`, `area:tooling`, `area:business-pack`.
- State: workflow labels listed above.
- Risk: `risk:high` for privacy, security, destructive migration, money, irreversible side effects, or important customer promises.
- Priority: `priority:p0`, `priority:p1`, `priority:p2` when ordering is genuinely needed.

Labels help discovery; they do not authorize implementation. The approved issue, current milestone, and JIT packet provide authority.

## Branch And Pull Request

1. Start from current `main`.
2. Create `codex/<issue-number>-<short-name>`.
3. Generate or refresh the JIT packet against the branch base revision.
4. Implement one coherent vertical slice.
5. Run local gates and independent review.
6. Open a draft PR early when visibility or collaboration helps.
7. Attach completion evidence and the seeded human review path.
8. Move to ready review only when technical gates are green.
9. Merge only after required human decisions and product review are satisfied.

## GitHub Actions

- `Quality` validates the development control plane and full repository gate on pull requests and `main`.
- `Pages` rebuilds and deploys the generated project hub from source after pushes to `main`.
- Dependabot proposes monthly Python and GitHub Actions updates.
- Future runtime workflows should add Elixir format, compile-with-warnings-as-errors, unit/integration tests, dependency audit, migrations, and generated-catalog freshness.

Actions are deterministic evidence. LLM evals and human review remain separate evidence types and should be summarized in completion records.

## GitHub Pages And Documentation

The `docs/` directory is generated locally and ignored by Git. The Pages workflow builds it from `content/`, `templates/`, and `static/`, validates the output, and deploys the resulting artifact. This prevents generated files from obscuring source reviews.

## Security And Privacy

The repository and its Issues, Actions, PRs, logs, and artifacts are public. Never attach credentials, private customer records, raw transcripts, confidential business data, local databases, or unredacted diagnostics. Vulnerabilities use private security advisories.

AI-assisted issue triage may summarize, classify, suggest duplicates, request missing reproduction facts, and propose a JIT request. It must not publish private inputs or silently approve work.

## Milestones Before Projects

Use issues, labels, milestones, and structured current state while there is one active implementation stream. Add a GitHub Project when multiple concurrent workstreams need cross-milestone capacity, dependency, or ownership views. Avoid maintaining a board that merely duplicates repository state.

## Releases

Create signed, versioned releases only after a human-approved, reproducible appliance milestone. A release includes the Docker image identity, migrations, supported upgrade/rollback path, SBOM, checks/evals, known limitations, and linked review artifact.
