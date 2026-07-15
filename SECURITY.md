# Security Policy

## Reporting A Vulnerability

Do not disclose a suspected vulnerability, credential, exploit, private customer record, or sensitive diagnostic bundle in a public issue.

Use GitHub's private vulnerability reporting for this repository:

<https://github.com/kaw393939/ordo/security/advisories/new>

Include the affected revision, reproducible conditions, impact, and the minimum redacted evidence needed to investigate. Do not include live customer data or working production credentials.

## Supported Development Line

Security fixes target the current `main` development line until versioned releases exist. Release-specific support policy will be documented with the first runtime release.

## Public Repository Boundary

This repository is public. A document labeled “internal” means it is excluded from customer-facing navigation; it does not make the file confidential. Confidential business information, private customer data, credentials, API keys, access tokens, database files, raw transcripts, and unredacted diagnostics must remain outside the repository.

## Security Architecture

Ordo treats authorization, privacy, model/tool boundaries, event audit, outbox side effects, deterministic validation, backup, recovery, dependency review, and update verification as product architecture. See `development-docs/SYSTEM-ARCHITECTURE.md` and `agentic-appliance/agent-rules/architecture-guardrails.md`.
