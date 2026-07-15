# Site Implementation Brief

## Purpose

This brief prepares the next pass: moving selected Phase 2 public-content drafts into the current static-site generator.

Do not implement this brief until explicitly asked.

## Recommended First Site Slice

- Landing page for Agentic Business Appliance.
- Founder / Why This Exists page.
- Four article pages.
- Diagram/reference page using Mermaid or static rendered images later.
- One Legacy-inspired UI philosophy section showing operator, briefing, workstreams, and approval rail.
- One owner-onboarding concept section showing Agentic Business Brief -> approval -> implemented brand/site/AI settings.

## Candidate Routes

- `agentic-appliance.html`
- `agentic-founder.html`
- `ai-is-electricity.html`
- `second-renaissance-operating-systems.html`
- `governance-as-runtime.html`
- `qualified-handoff.html`
- future: `brand-brief.html`
- future: `reviewable-artifacts.html`
- future: `prompt-slots.html`
- future: `notification-workflow.html`
- `agentic-diagrams.html`

## Source Drafts

Use `site-plan/public-content/` as the source. Do not copy doctrine files directly into public pages without compressing them for readers.

## Design Direction

The first screen should be the actual project proposition, not a generic hero. Use the electricity/harness visual or a clean architecture diagram as the first major visual.

Keep the visual style serious, educational, and legible. Avoid making it feel like a chatbot product landing page.

Favor progressive disclosure: short thesis first, diagram second, deeper article/spec links below. Do not make public readers operate the architecture to understand the promise.

The AI should eventually appear as a contextual companion/FAB on artifact pages, but this site pass can show that as a concept before implementing runtime behavior.

Show reviewable artifact and notification flows as product concepts, not backend plumbing.

## Implementation Notes

The current static generator can likely support this as new Markdown pages and existing templates first. Add templates only when the content needs a distinct layout.

Do not edit generated `docs/` directly.
