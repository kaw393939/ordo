# Credit Action Contract

## Purpose

Define an AI-funded business action that may consume credits, business subsidy, partner sponsorship, or admin grant.

## Minimum Fields

- action ID
- business pack ID
- managed conversation ID
- artifact or workflow target
- estimated credit cost
- actual AI/tool cost
- payer or sponsor
- disclosure requirement
- workflow run ID
- hold/burn/refund state
- work produced
- value signal
- failure/recovery status

## Lifecycle

`estimate -> approve funding -> hold -> run workflow -> produce work -> burn or release/refund -> record value`

## Tests

Credit actions must estimate before running, hold before expensive work, burn only when useful output completes, and write cost/work/value/sponsor events.

