# AI Spend And Value Ledger

## Plain Language

AI work should be accounted for like business work, not treated as invisible token burn.

The appliance tracks:

- credits held, burned, refunded, waived
- actual model/tool/local-compute cost
- work produced
- value signal
- sponsor or payer

## Why It Matters

LLMs are expensive enough that businesses need to know whether AI work creates more value than it costs.

Credits should represent business actions, such as generating a report, analyzing photos, preparing a packet, qualifying a lead, or running a quality review.

## Legacy Example

An Estate Strategy Brief may be business-funded as acquisition. A House AI room concept may be client-funded or subsidized. A provider packet may justify more AI spend because the output can save human coordination time or improve project quality.

## Implementation Implication

Each credit action should follow [Credit Action Contract](../contracts/credit-action-contract.md):

`estimate -> approve funding -> hold -> run workflow -> produce work -> burn/refund -> record value`

Owner reporting should separate customer-visible credits from internal AI cost.

## Testing/Governance Implication

Tests should prove expensive workflows write credit, cost, work, value, sponsor, and failure/recovery events.

