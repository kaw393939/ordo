# Deployment

## Repository And Pages

- Repository: [github.com/kaw393939/ordo](https://github.com/kaw393939/ordo)
- Generated project hub: [kaw393939.github.io/ordo](https://kaw393939.github.io/ordo/)

The static source lives in `content/`, `templates/`, and `static/`. Local builds write generated output to the ignored `docs/` directory. GitHub Actions rebuilds and validates that output before deploying it as a Pages artifact.

## Workflows

### Quality

`.github/workflows/quality.yml` runs on pull requests, pushes to `main`, and manual dispatch. It:

1. Installs Python and Node.
2. Validates the development control plane.
3. Runs `python site.py check`.
4. Uploads the validation report when available.

### Pages

`.github/workflows/deploy.yml` runs on pushes to `main` and manual dispatch. It performs the same repository gates, uploads the generated `docs/` directory as an Actions artifact, and deploys that artifact through GitHub Pages.

## Normal Publish Flow

Normal development is issue-first and uses a pull request:

```powershell
git switch main
git pull --ff-only
git switch -c codex/<issue-number>-<short-name>
.\.venv\Scripts\python.exe tools\check_development_docs.py
.\.venv\Scripts\python.exe site.py check
git add <intentional-paths>
git commit -m "Describe the outcome"
git push -u origin HEAD
```

Open a draft PR, link the issue, attach verification and the human review path, then move it to ready only after the technical gate passes.

## Important Notes

- Never edit or commit `docs/`; Actions rebuilds it from source.
- Never put credentials, customer data, raw transcripts, local databases, or confidential material in commits or Actions artifacts.
- The repository is public. `noindex` affects search engines, not repository visibility.
- A deployment is not a product milestone approval. Human review remains a separate gate.
