# Prompt Packet Contract

## Purpose

Define the logged prompt assembly artifact sent through the LLM Gateway.

## Minimum Fields

- prompt packet ID
- managed conversation ID
- artifact or workflow target
- artifact spec/patch target when applicable
- slot manifest
- model/provider request
- privacy classification
- capability context
- business pack context
- user preference context
- output contract
- generation level
- token/cost budget
- source/provenance references
- eval hooks

## Required Slots

Common slots include business story, service narrative, brand tone, capability context, privacy rules, artifact state, render target, memory summary, notification context, output contract, and business boundaries.

## Tests

No model call should occur without a Prompt Packet. Prompt capability context must not grant permission beyond runtime authorization.

Tests should also prove the Context Budget Router chooses the smallest safe slot set for the requested generation level.
