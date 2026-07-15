# LLM Gateway And Tool Registry V0

Define the first model gateway and tool registry for the Elixir/Phoenix Agentic Business Appliance runtime.

The LLM Gateway is the only approved path to model calls. The Tool Registry is the only approved path to deterministic tools, internal adapters, MCP-style adapters, and future external services such as eBay. Together they let the appliance use AI without letting model output, provider SDKs, or vendor APIs mutate business state directly.

## Purpose

V0 must define:

- prompt packet assembly boundaries
- fake adapter for deterministic tests
- OpenAI adapter boundary for development and production configuration
- provider-agnostic model adapter behavior
- streaming event ingestion
- structured output contracts
- model/tool call recording
- deterministic tools for proposal math
- MCP-style tool adapter boundary
- eBay adapter placeholder shape
- privacy, capability, and cost controls
- eval hooks and observability
- positive, negative, integration, and e2e test expectations

The first usable Consulting demo depends on this layer for:

- AI chat responses
- Opportunity Briefing draft generation
- proposal/quote draft generation
- proposal patch suggestions
- deterministic pricing calculations
- token/cost tracking, including pre-conversion usage
- fake-model test paths that do not require a live provider key

## Non-Goals

- This does not implement provider SDK code.
- This does not choose a permanent model string.
- This does not put live API keys, OAuth tokens, or customer secrets in docs, fixtures, prompts, generated catalogs, or source control.
- This does not let provider-native tools mutate runtime state.
- This does not make the OpenAI Agents SDK the default workflow engine. The appliance owns workflows in V0.
- This does not implement the real eBay integration. V0 defines the adapter seam and placeholder contracts only.
- This does not replace workflow, command, event, capability, artifact, or privacy rules.

## Source Docs

Local project docs:

- [README.md](README.md)
- [data-dictionary-v0.md](data-dictionary-v0.md)
- [bounded-contexts-v0.md](bounded-contexts-v0.md)
- [sqlite-schema-v0.md](sqlite-schema-v0.md)
- [command-catalog-v0.md](command-catalog-v0.md)
- [event-catalog-v0.md](event-catalog-v0.md)
- [capability-policy-v0.md](capability-policy-v0.md)
- [artifact-proposal-spec-v0.md](artifact-proposal-spec-v0.md)
- [workflow-executor-v0.md](workflow-executor-v0.md)
- [../contracts/prompt-packet-contract.md](../contracts/prompt-packet-contract.md)
- [../patterns/llm-gateway.md](../patterns/llm-gateway.md)
- [../architecture/prompt-assembly-runtime.md](../architecture/prompt-assembly-runtime.md)
- [../patterns/prompt-slot-builder.md](../patterns/prompt-slot-builder.md)
- [../patterns/capability-aware-prompting.md](../patterns/capability-aware-prompting.md)
- [../patterns/privacy-vault.md](../patterns/privacy-vault.md)

Official OpenAI docs consulted for adapter framing:

- [Responses Overview](https://developers.openai.com/api/reference/responses/overview)
- [Streaming API responses](https://developers.openai.com/api/docs/guides/streaming-responses)
- [Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
- [Using tools](https://developers.openai.com/api/docs/guides/tools)
- [Agents SDK](https://developers.openai.com/api/docs/guides/agents)

## Design Principles

- The LLM Gateway is the only code path that may call model providers.
- Provider SDKs are adapters, not application architecture.
- Prompt Packets are persisted before model calls.
- Model outputs are structured intent, not business state.
- Runtime commands and validators decide whether model output changes records.
- Deterministic tools own math, lookups, validation, and external boundaries.
- Tool calls are recorded before or with execution.
- Fake adapter is required for tests and local offline development.
- Streaming is captured as model-call/provider events and optionally projected to chat/UI.
- Secrets stay in runtime configuration, never prompt packets or specs.
- Token/cost metrics are recorded for admin KPIs and pre-conversion analytics.
- The gateway should be model/provider-upgradable without rewriting business logic.

## Default OpenAI Surface

V0 should default to a direct OpenAI adapter using the Responses API shape, because the appliance wants to own:

- prompt packet assembly
- tool routing
- workflow state
- retry/recovery
- approval gates
- usage recording
- artifact validation
- runtime commands

Official docs describe Responses as a direct model request interface for text/image inputs, text outputs, stateful interactions, built-in tools, and function calling. They also distinguish it from the Agents SDK: use Responses when the application owns tool routing and orchestration; use Agents SDK when the SDK should run recurring agent loops, handoffs, approvals, sessions, or tracing.

V0 decision:

- `openai_responses` is the default real provider adapter.
- `fake_model` is the default test adapter.
- `agents_sdk` is a future optional adapter, not the default runtime loop.
- `realtime` is out of scope for first demo unless future voice/low-latency multimodal requirements appear.

Do not hard-code a "latest" model in this spec. Use runtime config and approved business-pack/provider policy.

## Bounded Context Ownership

### LLM Gateway Owns

- Prompt Packet creation and preflight
- Model Call records
- provider adapter registry
- streaming event normalization
- structured output validation handoff
- token/cost recording handoff
- eval/provenance hooks

### Tools / Ports Owns

- Tool registry
- deterministic tool definitions
- external adapter definitions
- tool invocation records
- input/output validation
- adapter error normalization

### LLM Gateway Does Not Own

- artifact lifecycle
- proposal pricing authority
- command authorization
- role/capability grants
- workflow queue execution
- external side-effect delivery
- provider secret storage beyond config lookup

## Storage Model

V0 uses existing planned tables:

- `prompt_packets`
- `model_calls`
- `tool_invocations`
- `usage_metrics`
- `event_ledger`
- workflow, artifact, conversation, and ledger tables as references

No new tables are required for V0. The first implementation may add config files/modules for adapter and tool definitions, but persistent facts should use the planned runtime tables.

## Prompt Packet

A Prompt Packet is the logged input contract before any model call.

Required fields:

- `id`
- `conversation_id`
- `target_type`
- `target_id`
- `slot_manifest`
- `provider_request`
- `privacy_class`
- `capability_context`
- `business_pack_context`
- `user_preference_context`
- `output_contract`
- `generation_level`
- `token_budget`
- `cost_budget`
- `source_references`
- `eval_hooks`
- `status`

### Required Slots

Common V0 slots:

- `system_identity`
- `business_pack_context`
- `conversation_summary`
- `artifact_state`
- `workflow_state`
- `capability_context`
- `privacy_rules`
- `tool_allowlist`
- `output_contract`
- `source_references`
- `customer_preferences`
- `staff_instructions` when staff-scoped
- `prompt_injection_defense`
- `token_budget_report`

### Slot Rules

- Slots are named and versioned.
- Slots declare source of truth, privacy class, priority, token budget, freshness, and fallback behavior.
- High-priority safety/policy/output slots are not dropped before lower-priority memory/context slots.
- Staff/admin slots cannot appear in customer-scoped prompt packets.
- Source material should be referenced and minimized, not blindly copied.
- Prompt packets must not contain provider secrets, credential material, raw session tokens, live API keys, or hidden customer data outside scope.

## Provider Request Envelope

`provider_request` should be normalized before adapter execution:

```text
provider_request:
  provider: openai
  adapter: openai_responses
  model: configured_model_id
  input: assembled_messages_or_items
  instructions: optional_system_or_developer_context
  response_contract: output_contract_ref
  tool_contracts: [...]
  stream: true_or_false
  temperature_policy: business_pack_or_gateway_policy
  reasoning_policy: business_pack_or_gateway_policy
  storage_policy: provider_storage_policy
  metadata:
    prompt_packet_id: ...
    workflow_run_id: ...
    correlation_id: ...
```

The exact provider SDK request shape belongs in adapter code. The persisted packet stores enough normalized intent for audit, replay, eval, and migration.

## Output Contracts

Model calls must request one of a small set of registered output contracts.

V0 contracts:

- `chat_response.v0`
- `opportunity_briefing_spec.v0`
- `proposal_spec_draft.v0`
- `artifact_patch.v0`
- `tool_request_intent.v0`
- `review_recommendation.v0`
- `handoff_summary.v0`
- `classification.v0`

Output contract fields:

- `contract_key`
- `schema_version`
- `json_schema` or equivalent typed schema reference
- `allowed_actions`
- `allowed_tool_intents`
- `visibility_limit`
- `refusal_policy`
- `validation_behavior`
- `repair_behavior`
- `eval_hooks`

Official OpenAI docs frame structured outputs as JSON Schema-backed responses that help ensure schema adherence. V0 should use structured output contracts where the adapter supports them. If a provider cannot enforce the schema, the runtime validator still must.

## Model Output Handling

Adapter output becomes one of:

- user-visible assistant text
- structured artifact spec draft
- structured artifact patch
- structured tool intent
- review recommendation
- refusal/safety response
- error/failure

Processing rules:

- Parse output according to output contract.
- Validate schema.
- Validate privacy visibility.
- Validate capability/action intent.
- Validate source references.
- Create commands, reviews, tool invocations, or workflow jobs only through runtime paths.
- Record model call and usage metrics.
- Store full provider response outside generated docs and customer render targets; use references and redacted summaries.

Model output must not directly mutate:

- users
- roles/capabilities
- conversations
- work matters
- artifacts
- ledgers
- notifications
- outbox entries
- files
- recovery records

## Streaming

OpenAI's streaming guide describes HTTP streaming with `stream=true` over server-sent events and semantic event types for Responses streaming. V0 should normalize provider streaming into runtime events/projections without making streaming chunks the source of business truth.

### Streaming Use Cases

- chat response visible as text deltas
- progress indicator for long generation
- debug/admin trace of model call lifecycle
- workflow job progress

### Streaming Rules

- Streaming chunks may update transient UI.
- Completed structured output must be validated before durable business changes.
- Partial output must not create artifacts, patches, tool invocations, or review decisions.
- Streamed text must still respect privacy and visibility.
- Stream errors produce `model_call.failed` and workflow retry/recovery behavior.
- Final usage/token accounting is recorded when provider reports it or when adapter can reliably compute/estimate it.

### Streaming Projection

Recommended transient projection:

- `model_call_id`
- `prompt_packet_id`
- `stream_status`: `started`, `delta`, `completed`, `failed`
- `text_delta` when customer-visible
- `event_type`
- `sequence`
- `received_at`

Persist full streams only when required for debugging/evals and privacy policy allows it. Otherwise persist final response references and usage.

## Model Call Record

`model_calls` records one provider/local model attempt.

Required fields:

- `id`
- `prompt_packet_id`
- `provider`
- `model`
- `adapter`
- `request_hash`
- `response_reference`
- `input_tokens`
- `output_tokens`
- `cached_tokens`
- `cost_estimate`
- `actual_cost`
- `latency_ms`
- `status`
- `error_class`

Statuses:

- `started`
- `streaming`
- `completed`
- `failed`
- `cancelled`
- `rejected_by_policy`

Events:

- `prompt_packet.created`
- `prompt_packet.sent`
- `prompt_packet.rejected_by_policy`
- `model_call.started`
- `model_call.completed`
- `model_call.failed`
- `usage.tokens_recorded`
- `usage.cost_recorded`

## Adapter Registry

The adapter registry maps a provider/adapter key to an implementation module and policy.

Adapter definition fields:

- `adapter_key`
- `provider`
- `adapter_type`: `fake`, `openai_responses`, `openai_agents_sdk`, `local_model`, `external_provider`
- `module`
- `supports_streaming`
- `supports_structured_outputs`
- `supports_tool_intents`
- `supports_provider_tools`
- `supports_multimodal`
- `supports_reasoning_controls`
- `supports_provider_tracing`
- `credential_ref`
- `default_timeout_ms`
- `retry_policy`
- `privacy_policy`
- `usage_policy`
- `enabled_environments`

Adapter capabilities are descriptive. Runtime policy and command handlers remain authoritative.

## Fake Adapter

The fake adapter is required.

Purpose:

- deterministic tests
- local development without provider key
- golden-flow fixtures
- negative tests
- reproducible artifact generation
- token/cost simulation

Fake adapter behavior:

- reads prompt packet and output contract
- returns fixture-matched structured output
- supports configured failure modes
- supports simulated streaming deltas
- returns deterministic token/cost values
- never calls a network provider
- records model call rows/events like real adapters

Required fixture modes:

- `happy_chat_response`
- `happy_opportunity_briefing`
- `happy_proposal_draft`
- `happy_artifact_patch`
- `refusal`
- `schema_invalid`
- `privacy_violation`
- `tool_request`
- `transient_failure`
- `non_retryable_failure`

Tests should be able to run the first Consulting golden path using only fake adapter and deterministic tools.

## OpenAI Responses Adapter

The OpenAI Responses adapter is the first real provider adapter.

Responsibilities:

- translate normalized prompt packet into an OpenAI Responses request
- pass configured model and adapter options from runtime config
- pass structured output/schema settings where supported
- pass function/tool definitions only as intent surfaces, not domain authority
- support HTTP streaming when enabled
- normalize response output into runtime output contract
- normalize provider errors into runtime `error_class`
- record usage/token/cost fields when available
- preserve provider request IDs or trace references in `response_reference` or adapter metadata

Rules:

- API key is read from runtime environment/secret configuration.
- API key must never be stored in prompt packet, model call row, event payload, logs, fixtures, specs, or generated docs.
- Provider-native tool calls must be converted into internal `tool.invoke` command/workflow paths before execution.
- Provider web/file/computer tools are disabled by default unless explicitly registered and policy-approved.
- `store` or provider retention settings must be configurable by environment and privacy policy.
- Model selection is config-driven, not hard-coded in business logic.
- Streaming events are normalized and do not directly mutate domain records.

## Agents SDK Adapter

The Agents SDK is optional and deferred.

Use it later when:

- the SDK should manage recurring tool loops
- multiple specialists need different instructions, tools, policies, or handoffs
- built-in tracing, guardrails, or resumable approvals are more valuable than owning every loop directly

V0 stance:

- Do not build the first demo around SDK-managed agent loops.
- Keep the appliance workflow executor as the source of workflow truth.
- If added later, wrap SDK runs as a provider adapter that still creates prompt/model/tool/review records.

## Tool Registry

The Tool Registry defines tools the runtime can invoke through `tool.invoke`.

Tool definition fields:

- `tool_name`
- `tool_version`
- `tool_type`: `deterministic`, `internal_adapter`, `external_api`, `mcp_style`
- `owner_context`
- `description`
- `input_schema`
- `output_schema`
- `capability_required`
- `privacy_policy`
- `cost_policy`
- `timeout_ms`
- `retry_policy`
- `idempotency_policy`
- `side_effect_policy`
- `allowed_environments`
- `output_reference_policy`
- `eval_hooks`

Tool definition source:

- core runtime code for deterministic tools
- approved business-pack snapshot for pack-specific tools
- config/runtime registry for external adapters

Editable source changes must not affect live tools without an approved runtime snapshot or explicit admin config change.

## Tool Invocation

Every tool call creates or updates `tool_invocations`.

Required fields:

- `id`
- `tool_name`
- `tool_type`
- `requested_by_actor_type`
- `requested_by_actor_id`
- `workflow_run_id`
- `prompt_packet_id`
- `input_payload`
- `output_payload_reference`
- `status`
- `cost`
- `error_class`

Statuses:

- `requested`
- `running`
- `completed`
- `failed`
- `cancelled`
- `rejected_by_policy`

Events:

- `tool.invocation_requested`
- `tool.invocation_completed`
- `tool.invocation_failed`

Tool output may be referenced by artifact specs, pricing snapshots, review packets, and usage metrics. It should not be blindly copied into customer-visible render targets.

## Deterministic Tools

V0 deterministic tools:

| Tool | Purpose | Required For Demo |
| --- | --- | --- |
| `proposal_pricing.calculate.v0` | Calculate line item totals, discounts, fees, taxes, and total. | yes |
| `proposal_spec.validate.v0` | Validate proposal spec shape and required sections. | yes |
| `artifact_patch.validate.v0` | Validate patch operations, stale versions, risk, and review requirements. | yes |
| `render_target.validate_visibility.v0` | Ensure customer/staff/admin render targets respect visibility. | yes |
| `token_budget.estimate.v0` | Estimate prompt token budget before model call. | yes |
| `privacy.preflight.v0` | Check/scrub prompt packet before provider call. | yes |

Deterministic tool rules:

- no network calls
- no hidden state mutation
- same input produces same output
- output includes input hash and output hash
- output validates against schema
- failures are structured and retry/recovery-aware

## Proposal Pricing Tool

`proposal_pricing.calculate.v0` is the first required deterministic business tool.

Input:

- currency
- line items
- selected options
- discounts
- fees
- tax policy
- rounding policy

Output:

- pricing snapshot ID or output reference
- input hash
- output hash
- subtotal
- optional total
- discounts
- fees
- taxes
- total
- warnings
- calculation status

Rules:

- Money source of truth uses integer minor units.
- Floating point authoritative amounts fail.
- Tax may be `not_calculated`, `included`, `exempt`, or pack-approved fixed rate in V0.
- Model-authored totals are ignored unless they match deterministic output and validation.
- Price-changing patches trigger review according to policy.

## MCP-Style Adapter Boundary

MCP-style tools are external tool surfaces wrapped in the runtime's registry and policy.

V0 definition:

- `tool_type = mcp_style`
- explicit server/tool name
- input/output schema
- capability requirement
- privacy policy
- timeout/retry policy
- side-effect declaration
- credential reference
- allowed environment

Rules:

- The model never gets arbitrary MCP access.
- The runtime decides which tool definitions are available for a prompt packet.
- Tool results return through `tool_invocations`.
- Side-effecting MCP tools are disabled by default.
- Customer-visible outputs require validation and visibility filtering.
- Credentials stay in runtime config/secret storage.

## eBay Adapter Placeholder

Future eBay integration is an external API adapter behind the Tool Registry.

Placeholder tool:

- `tool_name`: `marketplace.ebay.lookup.v0`
- `tool_type`: `external_api`
- purpose: market/listing lookup for future quote, resale, valuation, or sourcing workflows
- side effects: read-only in V0
- credentials: runtime config/secret reference
- required capability: `tool:invoke` plus future marketplace-specific capability
- allowed environments: disabled by default; dev/test fake only until approved

Input shape:

- `query`
- `category_hint`
- `condition`
- `location_context`
- `max_results`
- `price_range`
- `source_context`

Output shape:

- `result_set_id`
- `items`
- `summary_stats`
- `source_timestamp`
- `adapter_metadata`
- `warnings`

Rules:

- Do not implement real eBay API calls in Phase 1.
- Do not include real credentials in source/docs/tests.
- Fake adapter fixtures can exercise the boundary.
- External results are advisory and must be cited/referenced before customer-visible use.

## Privacy Vault And Scrubbing

Prompt preflight should:

- classify prompt packet privacy
- detect sensitive fields
- replace disallowed sensitive values with local tokens when policy allows
- reject packet when required data cannot be safely sent
- store source references for local rehydration where policy permits
- write audit/rejection events without leaking raw values

Rehydration rules:

- Only local runtime can rehydrate tokens.
- Rehydration requires capability and target scope.
- Rehydrated values are not sent back to providers unless policy explicitly permits.
- Generated docs and render targets never show vault tokens as if they are customer-facing content.

## Tool Availability In Prompts

Prompt packets may include a `tool_allowlist`.

Each tool entry should include only safe metadata:

- tool name
- short purpose
- allowed intent
- input contract summary
- output contract summary
- whether review is required
- safe blocked reasons

Do not include:

- credentials
- internal URLs
- raw implementation details
- tools outside actor/workflow scope
- tools whose outputs would exceed prompt visibility limit

The model may request a tool by returning structured tool intent. The runtime validates the intent and creates `tool.invoke` through the workflow path.

## Refusals, Safety, And Invalid Output

Adapter output can be:

- valid
- refusal
- invalid_schema
- blocked_by_policy
- privacy_violation
- tool_required
- retryable_failure
- non_retryable_failure

Handling rules:

- refusals become safe customer/staff messages or workflow failures depending on context
- invalid schema triggers one repair attempt only when policy allows
- privacy violation rejects the output and starts review/recovery when needed
- blocked intent creates review request or safe blocked response
- repeated invalid output fails the workflow job
- failures are recorded in `model_calls.error_class`

## Cost And Usage

Usage recording must support:

- overall token usage
- per-user token usage
- per-anonymous-session token usage
- per-conversation usage
- per-work-matter usage
- pre-conversion token usage
- provider/model/adapter cost visibility for admin

Rules:

- `model_calls` stores raw token/cost fields.
- `usage_metrics` stores normalized KPI events.
- Admin can see provider/model cost details.
- Customer sees only customer-safe usage/value summaries when exposed.
- Anonymous usage attaches to user on conversion through existing conversion events.
- Fake adapter emits deterministic usage values for tests.

## Eval And Observability Hooks

Every prompt packet can include `eval_hooks`.

V0 hooks:

- schema validation result
- privacy preflight result
- capability parity check
- artifact spec validation
- tool result validation
- golden-flow assertion key
- fake adapter fixture key
- model/provider request hash
- output hash

Observability should answer:

- what prompt slots were used
- what source references were included
- what model/adapter was called
- what tools were requested
- what tools were executed
- what output contract validated
- what commands/events followed
- what tokens/costs were recorded

Do not expose sensitive prompt bodies in generated docs or customer UI.

## Command And Event Relationships

### Prompt And Model Call

```text
llm.create_prompt_packet
-> prompt_packet.created
-> llm adapter sends provider request
-> prompt_packet.sent
-> model_call.started
-> model_call.completed or model_call.failed
-> usage.tokens_recorded
-> usage.cost_recorded
```

### Structured Artifact Draft

```text
workflow job
-> llm.create_prompt_packet
-> model call
-> output contract validation
-> artifact.create_version or artifact.apply_patch through command path
-> artifact_spec.validated
```

### Tool Request

```text
model returns tool_request_intent
-> runtime validates tool allowlist/capability
-> tool.invoke
-> tool.invocation_requested
-> tool invocation executes
-> tool.invocation_completed or tool.invocation_failed
-> workflow continues with output reference
```

### Pricing Calculation

```text
proposal draft/patch
-> tool.invoke proposal_pricing.calculate.v0
-> tool.invocation_completed
-> artifact.validate_spec
-> review request if pricing policy requires
```

## First Demo Flows

### Anonymous Chat Response

1. Anonymous visitor sends message.
2. Runtime creates/uses conversation and prompt packet.
3. Fake or OpenAI adapter streams or returns assistant response.
4. Response is saved as conversation message through command path.
5. Tokens record against anonymous session and conversation.

### Opportunity Briefing Draft

1. Workflow collects chat context.
2. Prompt packet requests `opportunity_briefing_spec.v0`.
3. Adapter returns structured spec draft.
4. Runtime validates spec and privacy.
5. Artifact version/render targets are created through artifact command path.

### Proposal Draft

1. Workflow collects briefing, matter, conversation, and capability context.
2. Prompt packet requests `proposal_spec_draft.v0`.
3. Adapter returns proposal sections and proposed line items.
4. Pricing tool calculates totals.
5. Proposal spec validates with pricing snapshot.
6. Staff review is requested before offer publication.

### Proposal Patch

1. Customer/staff asks for change.
2. Prompt packet requests `artifact_patch.v0`.
3. Adapter returns structured patch.
4. Runtime validates patch against base version.
5. Pricing tool runs if money changed.
6. Patch becomes new artifact version only through artifact command path.

## Validation Rules

Prompt packet validation fails when:

- required slot is missing
- privacy preflight fails
- capability context is broader than runtime policy
- output contract is not registered
- token/cost budget is exceeded without approved override
- provider secrets appear in payload
- source references are invalid or inaccessible
- tool allowlist includes unauthorized tool

Model call validation fails when:

- prompt packet does not exist
- prompt packet status is rejected
- adapter is disabled in current environment
- model/provider config is missing
- structured output fails schema and repair policy is exhausted
- provider request hash is missing when required
- token/cost values are negative

Tool invocation validation fails when:

- tool is not registered
- actor/workflow lacks capability
- input payload fails schema
- tool privacy policy conflicts with target visibility
- external side effect is not allowed
- adapter credentials are missing for a real external tool
- output payload fails schema

## Capability And Privacy Rules

Capabilities:

- `llm:prompt:create`
- `llm:model_call:record`
- `tool:invoke`
- `usage:record`
- plus target-domain capabilities for any resulting command

Rules:

- Workflow/system creates prompt packets through delegated scoped authority.
- Adapters record model calls but cannot mutate domain records.
- Tools run only through `tool.invoke`.
- Customer prompts cannot include staff/admin fields.
- Staff prompts are scoped to assigned or queue-visible work.
- Admin prompts may include diagnostic metadata but still never raw secrets.
- Prompt capability context is advisory; command authorization is authoritative.

## Architecture Checks

Future architecture checks should fail:

- direct OpenAI/provider SDK usage outside LLM Gateway adapter modules
- direct eBay/external API usage outside Tool Registry adapters
- direct provider API keys in source, docs, fixtures, logs, or generated catalogs
- model calls without prompt packet
- tool calls without tool invocation record
- model output applied to artifact without validation/command path
- pricing totals accepted from model prose
- customer render target sourced from staff/admin prompt context

## Testing Expectations

### Unit Tests

- Prompt packet with required slots validates.
- Prompt packet missing policy/privacy/output contract fails.
- Capability context broader than runtime policy fails.
- Fake adapter returns deterministic `chat_response.v0`.
- Fake adapter returns deterministic `proposal_spec_draft.v0`.
- Fake adapter invalid schema fixture fails validation.
- Fake adapter transient failure triggers workflow retry.
- OpenAI adapter request builder omits secrets from persisted prompt packet.
- Structured output parser accepts valid contract and rejects invalid contract.
- Tool registry rejects unknown tool.
- Pricing tool is deterministic for same input.
- Tool allowlist hides unauthorized tool from prompt packet.

### Integration Tests

- No model call can be recorded without prompt packet.
- `llm.create_prompt_packet` writes `prompt_packet.created`.
- Fake adapter model call writes `model_call.completed` and usage events.
- Streaming fake adapter emits UI deltas and validates final output before state changes.
- Model tool intent creates `tool.invoke`, not direct tool execution.
- Proposal draft flow runs model draft, pricing tool, spec validation, and staff review request.
- Pre-conversion anonymous model usage attaches after signup.
- Provider failure records `model_call.failed` and workflow retry/recovery state.
- Privacy preflight rejects prompt packet containing secret-like field.

### E2E Tests

- Golden Consulting journey runs with fake adapter and deterministic tools only.
- Dev configuration can switch to OpenAI adapter without code changes or fixture rewrites.
- Anonymous chat streams customer-visible assistant text while final durable message and usage records persist.
- Proposal generation creates versioned artifact with deterministic totals and staff review.

### Negative Tests

- Direct provider call outside gateway fails architecture check.
- Direct external API call outside tool adapter fails architecture check.
- Model-authored total without pricing tool output is rejected.
- Model attempts to approve/publish/accept offer are rejected or converted to review-required intent.
- Prompt packet with live credential-like key pattern is rejected or quarantined.
- Tool output with staff/internal data cannot render to customer target.
- eBay placeholder cannot call real network adapter until enabled and configured.

## Seed Data Requirements

First demo seed data should include:

- fake adapter fixture for chat response
- fake adapter fixture for Opportunity Briefing
- fake adapter fixture for proposal draft
- fake adapter fixture for proposal patch
- fake adapter fixture for refusal
- fake adapter fixture for invalid schema
- deterministic pricing tool input/output fixture
- prompt packet fixture for anonymous pre-conversion chat
- prompt packet fixture for staff-scoped proposal review
- tool invocation fixture for pricing calculation

Seed data must not contain live API keys, real customer data, raw credentials, raw provider responses with private data, or private transcripts.

## Open Questions

- Should provider adapter definitions live in Elixir config, approved runtime snapshot, database rows, or a combination?
- Should full prompt bodies be stored locally for eval/debug, or should V0 store only manifests plus source references by default?
- Should streaming deltas be persisted, or only transiently projected and summarized on completion?
- Should tool definitions be generated from Elixir behaviours/specs into catalogs, or authored as config first?
- Should the first OpenAI adapter use only Responses API, or keep a narrow Chat Completions compatibility adapter for older code migration?
- How should provider storage/retention settings vary between dev, test, and production?
- Should eBay adapter fake fixtures live in the Consulting pack or in a generic marketplace adapter pack?

## Next Spec

The next Phase 1 packet is [acceptance-test-plan-v0.md](acceptance-test-plan-v0.md).
