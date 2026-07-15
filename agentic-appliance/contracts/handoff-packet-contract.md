# Handoff Packet Contract

## Purpose

Define what a human receives when the appliance routes a customer to review, callback, scheduling, or operator action.

## Minimum Fields

- packet ID
- managed conversation ID
- customer summary
- qualification profile
- current artifact links
- risk flags
- missing facts
- urgency
- authority/status if relevant
- customer message for human
- callback or scheduling preference
- source context, such as QR, campaign, page, or referral
- recommended human action
- assignment/status

## Lifecycle States

- prepared
- queued
- assigned
- customer_waiting
- reviewed
- responded
- closed

## Tests

Handoff must preserve context, avoid sensitive leakage, show customer-visible status, and attach back to the managed conversation.

