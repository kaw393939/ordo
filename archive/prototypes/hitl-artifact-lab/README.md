# HITL Artifact Lab

This is a rapid prototype for testing the business workflow between:

- a customer using AI to shape a first draft,
- a business owner or staff reviewer revising and approving the proposal,
- a customer accepting the approved version.

It is intentionally isolated from the current static Legacy Defenders site. The UI borrows the same product ideas: home chat, artifact pages, a content-page FAB companion, review packets, revision chips, and an estate strategy style document.

## Run

```powershell
cd archive\prototypes\hitl-artifact-lab
node server.js
```

Open `http://localhost:4327`.

## QA

```powershell
npm test
```

The smoke test starts the server on a temporary port, loads every route, walks the customer and staff workflow, checks idempotency, verifies artifact versioning, and resets state.

## OpenAI API

The prototype uses direct OpenAI API calls from the server when `OPENAI_API_KEY` is set. Without a key, it runs in storyboard mode so the workflow can be clicked through immediately.

Environment variables:

- `OPENAI_API_KEY`: server-side key. Never put this in browser code.
- `OPENAI_MODEL`: text model for proposal and chat responses. Defaults to `gpt-5.6`.
- `OPENAI_IMAGE_MODEL`: image model for generated artifact images. Defaults to `gpt-image-2`.
- `PORT`: local server port. Defaults to `4327`.

## Workflow Pages

- `/` customer home chat
- `/customer/prequal` customer pre-qualification
- `/customer/draft` AI first draft
- `/customer/revise` customer revision with FAB chat
- `/customer/submit-review` handoff packet
- `/staff/queue` staff review queue
- `/staff/review` staff review and approval workspace
- `/customer/approval` customer acceptance
- `/workflow/timeline` command, event, and prompt-packet audit view

## Test Rig Features

- Scenario switcher with four seeded cases:
  - Dana: urgent bills and remote executor
  - Mark: smoker/hoarder cleanout risk
  - Elise: cash-poor, equity-rich estate
  - Sam: sibling disagreement and authority uncertainty
- Guided walkthrough mode from the home page. It runs the customer chat, pre-qual, draft, customer revision, staff review, staff approval, and customer acceptance path.
- Feedback capture on every page. Notes are stored in memory and shown on the audit page with scenario, role, page, stage, and artifact version.
- Audit cockpit with current scenario, workflow stage, artifact version chain, prompt packets, command/event timeline, feedback list, and customer-vs-staff visibility matrix.
- Reset controls for current scenario, feedback only, or the whole lab.

## Architecture Fit

The lab models the existing Agentic Business Appliance contracts:

- commands express intent,
- events record facts,
- artifacts are versioned,
- approval applies to a specific version,
- OpenAI calls create prompt packets,
- AI can draft and revise, but staff approval is a separate human action.
