---
layout: internal
title: "Think-Aloud Protocol"
description: "Internal script and observation checklist for testing Legacy Defenders with the Allegheny County personas."
project: "ux-research"
permalink: "/ux-think-aloud-protocol.html"
page_id: "ux-think-aloud-protocol"
ux_docs: true
eyebrow: "UX research"
stats:
  - number: "20-30"
    label: "Minutes"
  - number: "5"
    label: "Screens"
  - number: "1"
    label: "Report"
hero_actions:
  - text: "Open Report Library"
    url: "ux-report-library.html"
    icon: "fa-folder-open"
    style: "btn-primary"
  - text: "Back To UX Hub"
    url: "ux-research.html"
    icon: "fa-list"
    style: "btn-outline"
seo:
  canonical: "/ux-think-aloud-protocol.html"
  robots: "noindex, nofollow"
  og_type: "website"
---

## Research Goal

Watch whether a stressed executor understands Legacy Defenders quickly enough to start. Do not defend the design. Listen for confusion, hesitation, mistrust, emotional overload, and moments where the user says, "Oh, that is what I need."

## Setup

<div class="ux-checklist">
  <span>Pick one persona</span>
  <span>Open the homepage</span>
  <span>Ask the participant to narrate every thought</span>
  <span>Do not explain the product unless they are fully stuck</span>
  <span>Capture exact words</span>
  <span>Store notes in project-docs/ux-research/reports/</span>
</div>

## Core Screens To Test

<div class="ux-flow">
  <article><span>01</span><strong>Homepage</strong><p>Can they tell what Legacy does and how to start?</p></article>
  <article><span>02</span><strong>Example strategy</strong><p>Do the first ten seconds show value?</p></article>
  <article><span>03</span><strong>Property / belongings / cleaning</strong><p>Do drill-down pages answer the right next question?</p></article>
  <article><span>04</span><strong>Talk to us</strong><p>Does the person path feel caring, useful, and trustworthy?</p></article>
</div>

## Persona Scripts

### Erin: out-of-town only child

Use [Erin's persona](ux-persona-out-of-town-executor.html). Ask: "What do you think Legacy will do for you before you pay anyone?" Watch whether she sees the offer, liquidity, carry cost, and value-to-test quickly.

### Marcus: local caregiver

Use [Marcus's persona](ux-persona-local-caregiver.html). Ask: "How would you explain this belongings process to your siblings?" Watch whether item routing, QR/status language, and storage feel like protection or complexity.

### Denise: cash-poor, equity-rich

Use [Denise's persona](ux-persona-cash-poor-equity-rich.html). Ask: "Where would you look to understand if you can afford to continue?" Watch whether runway, fast-cash, and spend-control are obvious.

### Tom: estate at risk

Use [Tom's persona](ux-persona-nearly-insolvent.html). Ask: "Does this make it clear when you should stop and get professional review before spending?" Watch for any service language that feels unsafe or salesy.

## Observation Notes

<div class="ux-note-grid">
  <article><span>Comprehension</span><p>What does the user think Legacy does after 30 seconds?</p></article>
  <article><span>Trust</span><p>What makes the user feel helped or sold to?</p></article>
  <article><span>Next action</span><p>What do they think they should click or type next?</p></article>
  <article><span>Missing proof</span><p>What number, photo, source, or example would reduce doubt?</p></article>
  <article><span>Emotional load</span><p>Where does the page ask for too much reading or decision-making?</p></article>
  <article><span>Conversion</span><p>When would they use credits, call, submit for review, or leave?</p></article>
</div>

## Report Template

Save findings as a dated Markdown file in `project-docs/ux-research/reports/`.

```markdown
# UX Think-Aloud Report: [Persona / Participant]

Date:
Observer:
Persona:
Screens tested:

## One-Sentence Finding

## What They Understood Fast

## Where They Hesitated

## Exact Quotes

## Severity-Ranked Issues

## Recommended Fixes

## Follow-Up Test
```
