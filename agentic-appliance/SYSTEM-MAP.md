# System Map

## Plain-English Architecture

The appliance keeps the whole relationship together.

A customer can arrive from a website, QR code, referral, event, affiliate link, imported file, or human handoff. The appliance starts or resumes a managed conversation, attaches the work to a Work Matter, and creates a first artifact that the customer can read, question, revise, share, or submit for review.

From there, the system can run deeper work: photo analysis, item inventory, proposal drafting, records packets, provider coordination, callback requests, quality review, or human approval.

## Core Runtime Contexts

| Context | Job |
| --- | --- |
| Conversation | Keeps messages, files, summaries, callbacks, handoffs, and workflow updates together. |
| Work Matter | Represents the actual business case, estate, opportunity, project, or customer relationship. |
| Artifact | Holds briefings, plans, proposals, packets, reports, and approved deliverables. |
| Workflow | Runs async jobs with steps, dependencies, retries, progress, and recovery. |
| Quality | Applies deterministic checks, model review, reviewer lenses, and human pit stops. |
| Policy / Capability | Decides who can see, request, approve, send, spend, or change something. |
| LLM Gateway | Routes model calls through privacy, prompt packets, structured output, logs, and cost tracking. |
| Ledger | Records credits, cost, work, value, attribution, approvals, and recovery. |
| Graph Memory | Compresses people, cases, items, properties, files, events, providers, and follow-ups. |

## Race Track / Pit Stop

The Race Track is the automatic lane. It is where routine, low-risk work can keep moving.

The Pit Stop is the review lane. It is where the system slows down because the next action affects money, law, safety, trust, professional boundaries, or a public promise.

Pit stops are not vague "human approval" switches. Each one records:

- why review was required
- what the system checked first
- what artifact or packet was shown
- who had authority to decide
- what decision was made
- what happened next

## Golden Artifact Loop

```text
intake
-> first useful artifact
-> missing facts
-> recommended next action
-> credit or sponsorship estimate
-> workflow
-> draft
-> quality review
-> human review if needed
-> approved deliverable
-> ledger and memory update
```

## Why This Shape Matters

Raw AI output is not business infrastructure.

The business infrastructure is the harness: state, policy, artifacts, workflow, review, ledgers, memory, recovery, and a user experience that lets people understand what is happening.

