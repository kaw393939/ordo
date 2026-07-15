# Context-Minimized Codebase

## Plain Language

The codebase should be designed so future agents need less context to work safely.

Large files and hidden conventions reduce agent accuracy.

## Why It Matters

Agents often create giant files because it is easier to keep everything in one context window. The system must resist that tendency.

## Implementation Implication

Use:

- small bounded contexts
- small files with strong names
- generated catalogs
- architecture checks
- scaffolders
- local README files
- agent build packets
- line budgets
- retired-pattern checks

## Testing/Governance Implication

Quality gates should enforce file-size budgets, boundary rules, dependency rules, and forbidden patterns.

Future coding agents should start with compressed truth, then inspect only relevant code.

## Existing Proof

The current Python site checks already show this idea: file-size limits, framework-boundary checks, duplicate selector checks, retired-file checks, and generated runtime config checks.
