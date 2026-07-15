# QR Context

## Plain Language

QR codes are physical-world handles into the appliance.

A QR code can carry signed context about an event, campaign, room, item, provider, person, affiliate, referral source, or workflow without exposing sensitive raw data.

## Why It Matters

Small businesses meet people and assets in the real world. QR context connects that real-world moment to managed conversation, analytics, graph memory, and attribution.

## Implementation Implication

QR tokens should be opaque and signed. The appliance resolves them locally into context.

Do not encode PII directly in QR payloads.

QR context should feed the Partner / Attribution Ledger so the business can understand which events, referrers, affiliates, and in-person campaigns create qualified conversations.

## Testing/Governance Implication

Tests should prove expired, forged, malformed, or unauthorized QR tokens cannot create privileged actions or false attribution claims.
