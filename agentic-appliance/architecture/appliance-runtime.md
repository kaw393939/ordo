# Appliance Runtime

## Purpose

The runtime should let one small business run its own agentic operating layer with minimal infrastructure.

## Preferred Shape

- Elixir/Phoenix/LiveView for realtime UI and durable app logic.
- SQLite for database, event ledger, job state, projections, and local search.
- Filesystem for uploads, artifacts, generated reports, and encrypted backups.
- Docker for packaging.
- Python sidecars only where they provide clear leverage.
- Local STT/TTS can be added as sidecars while the core remains text-native.
- UI is briefing-first, with a contextual AI companion on pages.
- Owner onboarding creates a reviewable Agentic Business Brief before live configuration changes.
- Artifact Specs are rendered into web, mini-brief, print/PDF, chat, handoff, and owner/operator targets.
- Small artifact edits use patches; large generation uses Workflow DAGs.

## Avoid In Core

- Required Airflow server.
- Required Temporal cluster.
- Required Kafka/Redis/Kubernetes.
- Required external vector database.
- Required proprietary workflow engine.
- Required paid workflow features.

## Implementation Implication

The first runtime skeleton should prove:

- business operating profile
- Business Story Profile
- Service Narrative Profile
- Service/Page Registry
- Brand Experience Profile
- Adaptive Experience Profile
- reviewable artifact workflow
- Artifact Spec renderer
- Artifact Patch engine
- render target manifest
- Context Budget Router
- auth/capabilities
- prompt slot builder
- notification workflow
- managed conversation
- customer qualification
- qualified handoff
- availability/callback queue
- event ledger
- credit ledger
- AI cost ledger
- value ledger
- basic workflow jobs
- quality DAG loop for one high-value action
- realtime LiveView artifact patching
- owner onboarding artifact
- backup snapshot
- LLM Gateway stub
- operator/admin view
- owner value briefing
- generated docs/catalog skeleton

## Workflow Note

If Elixir is used, Oban OSS may be considered for durable jobs, but the core should not require Oban Pro or any paid scheduler.

## Realtime Note

Use [Realtime Artifact Runtime](realtime-artifact-runtime.md) for the LiveView flow:

`command -> event -> patch or workflow -> artifact spec -> render targets -> PubSub -> LiveView update`
