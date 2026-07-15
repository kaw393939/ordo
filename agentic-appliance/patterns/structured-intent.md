# Structured Intent

## Plain Language

Agents should write intent, not freely operate the system.

Structured intent is a validated plan such as `ConversationPlan`, `WorkflowPlan`, `ReportPlan`, `PrivacyScrubPlan`, `HandoffPacket`, `ImportPlan`, or `RecoveryPlan`.

## Why It Matters

The ACEScg renderer experiment proved this pattern: the agent wrote JSON, a deterministic renderer executed it, checks measured output, Gemini reviewed video artifacts, and the human reviewed meaningful issues.

The same loop applies to business systems.

## Implementation Implication

Each intent type should have:

- schema
- version
- validator
- dry run
- executor
- event output
- human-readable summary

Agents propose structured intent. Command handlers and workflows execute it.

## Testing/Governance Implication

Tests should validate schemas, dry runs, forbidden fields, authorization, and replayability.

## Design Warning

Structured intent can accidentally become a programming language. Keep it declarative, versioned, small, and explainable.
