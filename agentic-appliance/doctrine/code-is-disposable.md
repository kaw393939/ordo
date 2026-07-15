# Code Is Disposable

As coding agents improve, code becomes easier to regenerate. The durable value moves toward ideas, architecture, contracts, tests, examples, and recovery procedures.

## What Remains Valuable

- domain vocabulary
- architecture boundaries
- decision records
- acceptance tests
- eval sets
- recovery drills
- reference workflows
- generated code maps
- examples of good behavior
- negative examples and retired patterns

## What This Changes

The framework should be built so a future agent can recreate or improve large parts of it from compressed truth.

That means docs are not decoration. They are build fuel.

## Implementation Implication

Every subsystem should have:

- a short purpose statement
- public boundary
- command/event catalog
- tests
- known forbidden shortcuts
- examples of extension

## Testing Implication

Tests protect the idea from disposable implementations. The test suite should assert behavior, architecture, recovery, and governance.

## Warning

Disposable code does not mean careless code. It means code is less durable than the executable understanding around it.
