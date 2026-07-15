# QR Attribution And Affiliate Module

## Purpose

Connect real-world marketing moments to managed conversations, qualification, value, and commissions.

## Customer Outcome

A person can scan a code from a talk, card, item tag, referral partner, provider, event, or campaign and land in the right context without repeating everything.

## Inputs

- signed QR token
- campaign
- event
- referrer
- affiliate
- location or asset context
- intended audience
- expiration
- allowed action

## Artifact

Attribution Event and Source Context.

## Rules

- QR codes carry opaque signed context, not raw sensitive data.
- Expired, forged, malformed, or unauthorized tokens cannot create privileged claims.
- Referral and affiliate relationships must be disclosed where required.
- Commissions are calculated from auditable events, not hidden notes.

## Workflow

```text
scan
-> verify token
-> attach source context
-> start or resume conversation
-> qualify lead
-> create artifact
-> record value event
-> calculate eligible attribution
-> disclose relationship if needed
```

## Acceptance Tests

- A stale QR code cannot create a commission.
- A QR code cannot expose private customer facts.
- Affiliate disclosure text appears before a consequential choice.
- Attribution survives callback, proposal, and delayed conversion.

