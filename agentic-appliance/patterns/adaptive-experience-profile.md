# Adaptive Experience Profile

## Plain Language

Brand is the business default. Accessibility is the user override. Policy is non-negotiable.

The appliance should let business owners set defaults and registered users adjust the experience through settings or chat.

## Why It Matters

The system is text-forward and chat-forward. Small changes in font size, contrast, answer length, detail level, motion, or voice/text preference can make the experience much easier to use.

## Implementation Implication

Support three layers:

- site defaults: brand tone, density, contrast, motion, answer style
- registered user preferences: larger text, high contrast, reduced motion, shorter answers, more detail, voice/text preference, notifications
- session adjustments: "make this easier to read," "use shorter answers," "show the technical version"

Chat-driven preference changes should become Preference Update Commands, not ad hoc prompt drift.

## Testing/Governance Implication

Tests should prove preferences do not hide risk, cost, consent, professional boundaries, or required policy warnings.

Accessibility preferences should be preserved across pages and reflected in prompt slots where response style changes.

