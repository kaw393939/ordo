# Ports And Adapters

## Plain Language

Ports define what the appliance needs. Adapters decide how a specific tool provides it.

## Core Ports

- Model generation
- Embeddings / search
- File storage
- OCR / document extraction
- Speech-to-text
- Text-to-speech
- Email
- SMS
- Calendar
- Payments
- QR generation
- Backup/export
- External MCP or A2A tools

## Adapter Rule

Adapters should translate vendor quirks into stable internal results. Vendor-specific errors, auth, rate limits, and response shapes should not leak into domain logic.

## Testing Implication

Each port needs:

- contract tests
- fake adapter for application tests
- at least one real adapter smoke test when enabled
- failure behavior and retry guidance

