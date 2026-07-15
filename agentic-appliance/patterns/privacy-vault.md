# Privacy Vault

## Plain Language

The Privacy Vault protects sensitive data and controls reversible scrubbing.

Example: an SSN becomes `[[PII.SSN.case_42.token_a91f]]` before leaving the local appliance. The vault can reconstruct it locally only when policy allows.

## Why It Matters

LLMs and external services should not receive raw sensitive data unless explicitly allowed.

Small businesses need privacy protection without becoming security experts.

## Implementation Implication

The vault owns:

- detection
- tokenization
- rehydration
- key handling
- access policy
- audit events
- retention/deletion handling
- backup and restore behavior

## Testing/Governance Implication

Tests should prove sensitive fields are scrubbed before model calls, rehydration requires capability, and backup/restore preserves vault integrity.

## Design Warning

Deletion, immutable audit, and backups conflict. Decide retention, tombstones, and crypto-shredding explicitly.
