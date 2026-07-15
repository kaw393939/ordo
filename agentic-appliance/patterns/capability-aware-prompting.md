# Capability-Aware Prompting

## Plain Language

The AI should know what actions are available to the current user in the current context, but code still enforces permission.

The AI may explain capabilities. The Capability Registry enforces them.

## Why It Matters

This prevents the AI from offering actions the system cannot perform, the user cannot take, or policy forbids.

## Implementation Implication

The prompt capability slot should include:

- user role and auth level
- business pack
- current page/artifact/workflow
- allowed actions
- actions requiring credits
- actions requiring human review
- actions requiring stronger auth
- blocked actions and reasons
- safe alternatives
- action-to-command mapping

Capability context should be filtered by role, workflow state, artifact state, credit balance, service area, policy, availability, and risk.

## Testing/Governance Implication

Tests should prove prompt capability context matches actual command authorization.

The prompt slot is advisory context. The command handler remains authoritative.

