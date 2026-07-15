# Search And ETL

## Purpose

The appliance needs local search and import pipelines so businesses can own and use their data.

## Search Shape

- SQLite FTS5 BM25 for lexical search.
- Optional local vector extension behind an abstraction.
- Graph retrieval for relationships and provenance.
- Hybrid retrieval only after simple search proves insufficient.

## ETL Shape

Imports should be workflow-driven, replayable, and source-cited.

Good first imports:

- LinkedIn user data export for the consulting MVP.
- Legacy Defenders documents, photos, forms, and CSV-style case data.
- Website/content corpus for agent build context.

## Governance

Imports must pass through privacy policy, capability checks, provenance capture, and recovery checkpoints.
