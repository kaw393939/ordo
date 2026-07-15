# UI Primitive Contract

## Purpose

Define shared UI surfaces that business packs specialize.

## Primitives

- briefing page
- artifact page
- mini-brief page
- indexed print/PDF packet
- evidence drawer
- contextual companion / FAB
- interactive message card
- qualification panel
- workflow progress
- credit/value card
- approval surface
- handoff/callback panel
- notification bell/inbox
- owner console

## Required Behavior

Each primitive should declare:

- data source
- render target type when applicable
- capability checks
- primary actions
- event written by each action
- empty/loading/error state
- recovery path
- accessibility expectation

## Tests

UI actions must route through commands/events and must not mutate domain state directly.
