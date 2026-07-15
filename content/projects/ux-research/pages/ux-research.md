---
layout: internal
title: "UX Research Hub"
description: "Internal UX source of truth for Legacy Defenders personas, think-aloud scripts, and customer-research reports."
project: "ux-research"
permalink: "/ux-research.html"
page_id: "ux-research"
ux_docs: true
eyebrow: "UX research"
stats:
  - number: "4"
    label: "Core personas"
  - number: "10 min"
    label: "First strategy target"
  - number: "Private"
    label: "Noindex docs"
hero_actions:
  - text: "Run A Think-Aloud"
    url: "ux-think-aloud-protocol.html"
    icon: "fa-comments"
    style: "btn-primary"
  - text: "Report Scenarios"
    url: "ux-report-scenarios.html"
    icon: "fa-diagram-project"
    style: "btn-outline"
  - text: "Open Report Library"
    url: "ux-report-library.html"
    icon: "fa-folder-open"
    style: "btn-outline"
seo:
  canonical: "/ux-research.html"
  robots: "noindex, nofollow"
  og_type: "website"
---

## What This Is

This is the internal UX room for Legacy Defenders. Use it to design the first ten minutes, test the Preliminary Estate Strategy, and keep the site, chat, reports, and backend agents anchored to real people instead of generic "users."

The customer is usually not browsing calmly. They may be grieving, ashamed of the house condition, afraid of being exploited, short on cash, and responsible for decisions they have never made before. The UX has to make the next step smaller.

<div class="ux-callout">
  <strong>Product principle</strong>
  <p>The first experience should feel like a calm person saying: "Tell me what happened. I can help you see the money, the house, the belongings, the records, and the safest next move."</p>
</div>

## Local Research Signals

<div class="ux-source-grid">
  <article>
    <span>County scale</span>
    <strong>1.225M people</strong>
    <p>Allegheny County remains a large, dense local market with many older homes and repeat estate-transition cases.</p>
    <a href="https://www.census.gov/quickfacts/fact/table/alleghenycountypennsylvania/PST045224">Census QuickFacts</a>
  </article>
  <article>
    <span>Aging pressure</span>
    <strong>21.9% age 65+</strong>
    <p>More than one in five residents are 65 or older, which supports planning, inherited-home, and care-transition demand.</p>
    <a href="https://www.census.gov/quickfacts/fact/table/alleghenycountypennsylvania/PST045224">Census age data</a>
  </article>
  <article>
    <span>Homeownership</span>
    <strong>65.2% owner-occupied</strong>
    <p>The problem often centers on a house. Median owner-occupied value is listed at $227,600 for 2020-2024.</p>
    <a href="https://www.census.gov/quickfacts/fact/table/alleghenycountypennsylvania/PST045224">Census housing data</a>
  </article>
  <article>
    <span>Data foundation</span>
    <strong>Parcel + assessment data</strong>
    <p>WPRDC publishes Allegheny County parcel characteristics, values, sales, and residential building characteristics. It is dynamic and needs review.</p>
    <a href="https://data.wprdc.org/dataset/property-assessments">WPRDC property assessments</a>
  </article>
</div>

## Persona Set

These are composite personas for design and testing. They are not real clients, and the photos are scenario images rather than customer portraits. Each one gives us a different pressure pattern to test: grief, distance, cash, family conflict, house condition, records, and digital confidence.

<div class="ux-persona-grid">
  <a class="ux-persona-card" href="ux-persona-out-of-town-executor.html">
    <img src="images/hero/out-of-state-remote-coordination_600w.webp" alt="Laptop, notes, and keys for a person managing a house from out of town">
    <span>Persona 01</span>
    <strong>Erin, out-of-town only child</strong>
    <p>High responsibility, low local control, afraid of accepting a bad offer.</p>
  </a>
  <a class="ux-persona-card" href="ux-persona-local-caregiver.html">
    <img src="images/hero/house-belongings-inventory_600w.webp" alt="An overfilled room being documented for belongings decisions">
    <span>Persona 02</span>
    <strong>Marcus, local caregiver executor</strong>
    <p>Physically close, emotionally exhausted, blocked by belongings and siblings.</p>
  </a>
  <a class="ux-persona-card" href="ux-persona-cash-poor-equity-rich.html">
    <img src="images/hero/urgent-bills-property-risk_600w.webp" alt="Bills, keys, and calculator showing property carrying costs">
    <span>Persona 03</span>
    <strong>Denise, cash-poor equity-rich heir</strong>
    <p>Good property value, little cash, needs a bridge to avoid a forced mistake.</p>
  </a>
  <a class="ux-persona-card" href="ux-persona-nearly-insolvent.html">
    <img src="images/hero/pa-probate-local-planning_600w.webp" alt="Probate notes, folders, and house keys for records review">
    <span>Persona 04</span>
    <strong>Tom, estate-at-risk executor</strong>
    <p>Debts, repairs, and authority questions may make spending dangerous.</p>
  </a>
</div>

## How To Use This UX Section

<div class="ux-flow">
  <article><span>01</span><strong>Pick a persona</strong><p>Start with the person whose pressure pattern matches the product question.</p></article>
  <article><span>02</span><strong>Run the think-aloud</strong><p>Read the scenario, watch the homepage and strategy, and capture hesitation in plain language.</p></article>
  <article><span>03</span><strong>Write the report</strong><p>Store findings in the UX report library so product, chat, content, and backend agents stay synced.</p></article>
  <article><span>04</span><strong>Update the artifact</strong><p>Improve the intake, strategy, module pages, and specialist prompts from observed friction.</p></article>
</div>

## UX Report Storage

Use [UX Report Library](ux-report-library.html) as the single internal link for research reports. Source files and future research reports should live in:

<div class="ux-path-card">
  <strong>project-docs/ux-research/reports/</strong>
  <p>Use this folder for think-aloud notes, persona test reports, usability findings, and report-redesign decisions.</p>
</div>

## Immediate Product Questions

- Does the homepage make a grieving executor understand what Legacy does before they type?
- Does the Preliminary Estate Strategy show value in under ten seconds?
- Does the strategy scenario match the estate: hidden equity, cash poor, belongings blocked, estate at risk, preserve/rent/keep, or fast sale safest?
- Does the user understand that the first strategy is free, deeper work may use credits, and people enter when judgment matters?
- Do the Property, Belongings, Cleaning, Money, Records, and Help pages feel like useful drill-downs instead of more reading?
- Can a low-tech customer still find the call path without feeling judged?
