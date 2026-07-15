# Deterministic + Probabilistic QA

## Plain Language

Use deterministic checks for what can be measured and probabilistic AI review for artifacts that require judgment. Humans review the meaningful failures and high-risk choices.

## Why It Matters

This creates a fast quality loop:

1. agent produces output
2. deterministic checks catch objective failures
3. AI reviewer catches qualitative issues
4. human reviews the important cases
5. system records and improves

The ACEScg renderer experiment proved the pattern: official reference data became the oracle, deltas measured correctness, Gemini reviewed rendered video, and human QA focused on judgment.

For business artifacts, probabilistic review should use role lenses: skeptic, customer advocate, operator, boundary reviewer, business reviewer, cost/value reviewer, and domain expert.

## Implementation Implication

Every serious feature should define:

- deterministic assertions
- oracle/reference data where possible
- golden examples
- evaluator prompts or rubrics
- role-lens reviewers where quality matters
- human review criteria
- event logs for pass/fail outcomes

## Testing/Governance Implication

Do not treat model judgment or consensus as truth. Treat it as useful signal. Deterministic gates and human pit stops remain authoritative for high-risk decisions.
