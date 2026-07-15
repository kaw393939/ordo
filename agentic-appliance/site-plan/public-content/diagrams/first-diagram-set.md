# First Diagram Set

These Mermaid diagrams are first-pass public-content diagrams. They are meant for Markdown drafts and future visual refinement.

## Intelligence Harness

Caption: AI supplies intelligence; the appliance turns it into governed business work.

```mermaid
flowchart LR
  A["Models / intelligence supply"] --> B["LLM Gateway"]
  B --> C["Privacy and policy breakers"]
  C --> D["Workflow machines"]
  D --> E["Business outcomes"]
  D --> F["Meters, audit, evals"]
  D --> G["Human operator station"]
  D --> H["Recovery system"]
```

## Compression Timeline

Caption: AI compresses adaptation time, so businesses need infrastructure for change.

```mermaid
timeline
  title Technology Adaptation Windows
  Printing press : centuries
  Electricity : decades
  Internet : decades
  AI capability shifts : months and years
  Agentic Appliance : adaptation infrastructure
```

## Appliance Map

Caption: The managed conversation ties QR context, workflows, models, privacy, graph memory, and recovery together.

```mermaid
flowchart TB
  U["Customer / operator"] --> C["Managed Conversation"]
  QR["QR Context"] --> C
  C --> W["Workflow DAG"]
  C --> L["LLM Gateway"]
  L --> P["Privacy Vault"]
  W --> H["Race Track / Pit Stop"]
  W --> E["Event Ledger"]
  E --> G["Graph Memory"]
  E --> R["Recovery and reports"]
```

## Governance Runtime

Caption: Governance is the path an action travels before and after execution.

```mermaid
flowchart LR
  I["Structured intent"] --> A["Capability check"]
  A --> P["Privacy Vault"]
  P --> L["LLM Gateway"]
  L --> R["Race Track / Pit Stop"]
  R --> E["Event Ledger"]
  E --> X["Recovery path"]
```

## Qualified Handoff

Caption: The appliance qualifies the customer before offering callback, scheduling, or human review.

```mermaid
flowchart LR
  B["Business Operating Profile"] --> Q["Customer Qualification"]
  C["Managed Conversation"] --> Q
  Q -->|Low risk| R["Race Track"]
  Q -->|Human needed| H["Qualified Handoff Packet"]
  H --> M["Message for human"]
  H --> A["Availability / callback"]
  H --> O["Operator inbox"]
  O --> E["Event Ledger"]
```

## Briefing Over Forms

Caption: AI absorbs intake and analysis so the human can judge the briefing.

```mermaid
flowchart LR
  M["Messy conversation / uploads / QR"] --> S["Structured facts"]
  S --> B["Briefing"]
  B --> R["Confidence / risk / missing facts"]
  R --> A["Approve / edit / escalate"]
  A --> W["Workflow or handoff"]
```

## Value Ladder Workflow

Caption: The appliance turns free value into deeper specialist work and human-approved deliverables.

```mermaid
flowchart LR
  S["Sample artifact"] --> F["Free personalized artifact"]
  F --> N["Recommended next service"]
  N --> C["Credit specialist workflow"]
  C --> D["AI draft"]
  D --> Q["Quality review"]
  Q --> H["Human review"]
  H --> A["Approved deliverable"]
  A --> X["Next action"]
```

## Quality DAG

Caption: Valuable AI work earns more review before people rely on it.

```mermaid
flowchart LR
  G["Generate"] --> C["Critique"]
  C --> V["Revise"]
  V --> K["Verify"]
  K --> S["Score"]
  S -->|Safe enough| A["Approve output"]
  S -->|Risky or uncertain| H["Human pit stop"]
```

## Reviewable Artifact Workflow

Caption: AI drafts, humans approve, and the system implements structured intent.

```mermaid
flowchart LR
  I["Input"] --> D["Draft artifact"]
  D --> R["Discuss / revise"]
  R --> A["Approve"]
  A --> S["Structured intent"]
  S --> W["Implementation workflow"]
  W --> N["Notify / monitor"]
```

## Owner Onboarding Artifact

Caption: The business owner gets a free brand/business brief before configuration goes live.

```mermaid
flowchart LR
  C["Conversation / site / docs / logo"] --> B["Agentic Business Brief"]
  B --> R["Owner review"]
  R --> A["Approved profile"]
  A --> S["Site / AI / value ladder setup"]
```

## Notification Workflow

Caption: Async work routes to the right surface instead of flooding chat.

```mermaid
flowchart LR
  E["Workflow event"] --> P["Notification policy"]
  P --> I["Inline status"]
  P --> B["Bell / inbox"]
  P --> C["Chat if relevant"]
  P --> O["Outbox later"]
```

## Prompt Slot Builder

Caption: AI receives governed context from slots, not an improvised prompt.

```mermaid
flowchart TB
  S["Approved state"] --> B["Prompt Slot Builder"]
  C["Capabilities"] --> B
  N["Relevant notifications"] --> B
  A["Artifact/page state"] --> B
  B --> P["Prompt Packet"]
  P --> L["LLM Gateway"]
```

## Value Accounting

Caption: Credits are only healthy when AI work creates more value than it consumes.

```mermaid
flowchart TB
  W["Credit action"] --> C["Credit Ledger"]
  W --> A["AI Cost Ledger"]
  W --> O["Work Ledger"]
  W --> V["Value Ledger"]
  C --> B["Owner value briefing"]
  A --> B
  O --> B
  V --> B
```

## Contextual AI Companion

Caption: The page is the artifact, the AI is the operator, and chat is the control surface.

```mermaid
flowchart LR
  P["Artifact / briefing page"] --> F["AI companion"]
  F --> M["Interactive message card"]
  M --> C["Command"]
  C --> E["Event Ledger"]
  E --> P
```

## Editorial Note

These diagrams are intentionally plain. The next visual pass can turn them into polished graphics, but the relationships should stay this simple.
