# Open Questions

These are intentionally unresolved.

## Naming

- Final public name for the framework: Agentic Appliance, Agentic Business OS, Business AI Appliance, or another brand.
- Name for the runtime package if implemented in Elixir.

## Licensing

- Confirm AGPL version and contributor model.
- Decide how optional proprietary adapters or paid services are documented without weakening the open core.

## Runtime

- Confirm Elixir/Phoenix/LiveView as the first implementation runtime.
- Decide whether Oban OSS is acceptable in core or whether the first workflow engine should be fully custom on SQLite.
- Decide how much of the first runtime should be generated from business-pack configuration.
- Decide the first Artifact Spec schema format and validator strategy.
- Decide how render targets are stored: generated files, database projections, cached views, or hybrid.
- Decide the first Context Budget Router rules and generation-level thresholds.
- Decide the first shape of Prompt Packet storage and retention.
- Decide whether notification rules live in code, YAML/JSON business packs, database configuration, or a generated hybrid.

## Public Site

- Decide whether the current Legacy Defenders static generator is used for the first public educational site.
- Decide how much of the AI collaborator voice appears in public content.
- Decide whether the first public site is a new section in this repo or a separate branded property.
- Decide how much brand archetype selection is shown to public readers versus treated as onboarding internals.

## Brand And Experience

- Define the initial archetype taxonomy and whether "Protector" or "Transformer" are aliases or extensions.
- Decide the first logo workflow: upload only, generated concepts, text mark, or all three.
- Define default visual/theme tokens for each archetype.
- Decide which accessibility/user preferences are MVP and which are later.
- Define how brand tone is evaluated in tests.

## Persuasion

- Define default allowed/forbidden persuasion principles.
- Decide how proof assets are captured and cited.
- Define vulnerability rules for estate, medical, financial, or other sensitive contexts.

## Data And Privacy

- Define deletion, retention, audit, and crypto-shredding rules.
- Decide how reversible tokenization is keyed and backed up.
- Decide the first supported platform-backup imports after LinkedIn.

## Testing And Evals

- Define the first golden conversation set.
- Define the first deterministic recovery drill.
- Define when probabilistic evaluator output is advisory versus blocking.
- Define initial Quality DAG levels, reviewer roles, and maximum retry/revision loops.
- Decide how to test cognitive load without turning it into subjective design taste only.
- Define Prompt Slot Builder golden packets.
- Define Artifact Spec, Artifact Patch, Render Target, and Service/Page Registry golden sets.
- Define reviewable artifact approval/rejection/revision golden flows.
- Define notification routing golden flows.

## Value And Credits

- Define default estimated-value formulas without pretending precision the system does not have.
- Decide which value signals are measured, estimated, or strategic.
- Decide how much actual AI cost the owner sees versus what remains admin-only.
- Define refund/waiver rules when AI work fails quality checks.
- Define the first Credit Sponsorship Policy schema.
- Decide default free/subsidized actions for consulting and Legacy.
- Define campaign budget controls and abuse limits.
- Define customer-facing language for business-funded, partner-sponsored, and subsidized work.
- Define sponsor/partner disclosure rules.

## Attribution And Partners

- Decide when partner/referral tracking enters the first consulting MVP.
- Define the simplest commission rule model.
- Decide how partner reporting avoids leaking sensitive customer information.

## Federation

- Decide when MCP server support matters.
- Decide when A2A/appliance-to-appliance communication enters the roadmap.
