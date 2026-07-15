# Artifact Patch Contract

## Purpose

Define small validated changes to an Artifact Spec or artifact projection.

Patches make realtime editing possible without regenerating the whole artifact.

## Minimum Fields

- patch ID
- artifact ID
- base artifact version
- target artifact version
- matter ID
- patch type
- affected sections or fields
- operations
- reason
- source event or command ID
- author actor
- generation level
- confidence and risk impact
- review requirement
- timestamp

## Patch Types

- fact_update
- section_replace
- section_insert
- section_remove
- action_update
- link_update
- appendix_update
- render_target_update
- visibility_update

## Required Rules

- Patches must declare the base version they apply to.
- Conflicting patches require merge or rejection.
- Consequential patches require review or approval.
- Published/approved artifacts cannot be silently changed; they receive new versions.
- Patches that affect facts, money, risk, boundaries, credit actions, or professional claims write events.

## Tests

Tests should prove stale patches fail, conflicts are detected, small safe patches render quickly, and high-risk patches route to QA/HITL.
