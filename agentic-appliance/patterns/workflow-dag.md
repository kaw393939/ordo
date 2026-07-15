# Workflow DAG

## Plain Language

A Workflow DAG is durable background work made of steps, dependencies, retries, progress events, and recovery points.

It is how the appliance performs slow or expensive work without trapping the user in chat.

## Why It Matters

AI image analysis, report generation, quality review, imports, backups, notifications, and provider packets may take time. The user should see progress, leave, return, and recover from failure.

## Legacy Example

House AI may run: upload photos, privacy check, extract room facts, generate concepts, critique, revise, prepare draft, estimate credit burn, request Mike review, notify customer.

## Implementation Implication

Use [Workflow Event Contract](../contracts/workflow-event-contract.md).

Workflow state should be visible through artifact pages, inline status, notification bell/inbox, owner console, and recovery views.

## Testing/Governance Implication

Tests should prove workflows are durable, visible, retryable where safe, recoverable where meaningful, and linked to artifacts, credits, notifications, and events.

