# Generated Docs For Agents

## Purpose

Future agents should start from generated maps, not wander through raw code.

## Desired Generated Artifacts

- system map
- route/API catalog
- database schema summary
- command catalog
- event catalog
- capability catalog
- workflow catalog
- artifact spec catalog
- artifact patch catalog
- render target catalog
- service/page registry catalog
- generation-level/context-budget catalog
- policy matrix
- test inventory
- dependency map
- agent build packet
- retired-pattern list

## Rule

Generated docs are a map, not the source of truth. Source of truth remains code, tests, migrations, specs, and ADRs.

## Quality Gate

CI should eventually fail when generated docs are stale.

## Agent Build Packet

Before a significant coding task, generate a revision-bound JIT packet that includes:

- feature outcome, scope, and non-goals
- current-state evidence and input hashes
- relevant specs
- relevant ADRs
- existing capabilities, behaviours, extension points, and likely files
- existing tests
- reuse and duplication analysis
- forbidden shortcuts
- data, security, accessibility, migration, and recovery implications
- implementation slices and acceptance identifiers
- a seeded human review scenario

The packet becomes stale when relevant inputs change. Completed packets are evidence, not permanent architecture.

## Elixir Note

If the runtime uses Elixir, ExDoc, module docs, behaviours, typespecs, migrations, and tests should feed these catalogs.
