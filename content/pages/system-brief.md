---
layout: "page"
title: "System Brief"
description: "A concise site-friendly brief explaining the Agentic Business Appliance workspace, active projects, and where to go next."
page_id: "system-brief"
active_nav: "hub"
eyebrow: "Workspace brief"
hero:
  image: "images/generated/estate-strategy-report-desk_1200w.jpg"
  alt: "A strategy brief on a desk representing conversations becoming reviewed business work"
  caption: "The workspace exists to turn conversations into reviewable artifacts, workflows, and approved business action."
hero_actions:
  - text: "Back to Hub"
    url: "index.html"
    icon: "fa-table-cells-large"
    style: "btn-primary"
  - text: "Agent Notes"
    url: "system-orientation.html"
    icon: "fa-book"
    style: "btn-outline"
seo:
  canonical: "/system-brief.html"
  robots: "noindex, nofollow"
  og_type: "website"
---

## What This Is

This site is the working hub for the **Agentic Business Appliance**: a framework for turning a conversation into useful business work.

It is not one normal website. It is a shared workspace for the framework, proof businesses, runtime plans, UX research, and internal operating documents.

The root page is the switchboard. Each project has its own surface so Legacy Defenders, the framework, consulting, Elixir, research, and internal docs can develop without overwriting one another.

## How The System Works

<div class="ld-flow-strip" aria-label="Agentic Business Appliance workflow">
  <article><span>01</span><strong>Talk</strong><p>A person explains a real situation in plain language.</p></article>
  <article><span>02</span><strong>Organize</strong><p>The system creates a durable work matter with facts, files, status, and context.</p></article>
  <article><span>03</span><strong>Draft</strong><p>AI helps create a brief, plan, packet, proposal, or report.</p></article>
  <article><span>04</span><strong>Review</strong><p>People handle judgment, authority, pricing, risk, and final approval.</p></article>
</div>

The core pattern is simple: **conversation -> work matter -> artifact -> workflow -> review -> deliverable**.

The product should feel conversational to the user, but structured underneath. The system keeps records, routes work, tracks progress, and makes clear when a human or professional should step in.

## Active Projects

### Framework

The framework defines the reusable appliance model: managed conversations, artifact specs, workflow DAGs, credits, review boundaries, service registries, provider handoff, and recovery.

Start here if you are working on the system itself.

[Open Framework](projects/framework/)

### Legacy Defenders

Legacy Defenders is the first vertical proof. It helps someone dealing with an inherited home understand money, property, belongings, records, deadlines, and what human help is worth paying for.

Start here if you are working on the customer-facing estate strategy experience.

[Open Legacy Defenders](projects/legacy-defenders/)

### Consulting Appliance

The Consulting Appliance is the default service-business proof. It uses the same appliance pattern for referral tracking, opportunity briefs, proposal workflows, and follow-up.

Start here if you are testing the framework outside the estate domain.

[Open Consulting Appliance](projects/consulting/)

### Elixir Runtime

The Elixir Runtime is the future backend direction: Phoenix/LiveView, event ledgers, durable workflow jobs, realtime artifact updates, and reviewable state changes.

Start here if you are thinking about how the static mock becomes a live system.

[Open Elixir Runtime](projects/elixir-runtime/)

### UX Research

UX Research contains personas, think-aloud reports, customer scenarios, and cognitive-load findings. It keeps the product grounded in how people actually experience stressful decisions.

Start here before redesigning flows, reports, onboarding, or customer-facing language.

[Open UX Research](projects/ux-research/)

### Internal Docs

Internal Docs contain founder, market, pricing, operating, and planning material. These inform the business but should not automatically become public customer copy.

Start here for strategy and operating context.

[Open Internal Docs](internal/)

## Where To Go Next

- If you are a visitor, start at the [Project Hub](index.html).
- If you are evaluating the framework, open the [Framework](projects/framework/).
- If you are reviewing the estate proof, open [Legacy Defenders](projects/legacy-defenders/).
- If you are a coding agent, read [System Orientation](system-orientation.html) and `AGENTS.md` before editing.
- If you are changing UX, read the [UX Research](projects/ux-research/) first.

## Safety Rule

The root `/` page stays the project hub. Stable project entries are `/projects/framework/`, `/projects/legacy-defenders/`, `/projects/consulting/`, `/projects/elixir-runtime/`, `/projects/ux-research/`, and `/internal/`. These namespace pages currently bridge to the flat generated pages until the source-folder migration happens.
