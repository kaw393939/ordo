# Principles

## Local First

The core appliance runs with one app process, SQLite, files, and optional local tools. External services are adapters, not the foundation.

## Harness Intelligence

Models provide intelligence. The appliance turns it into governed work through policy, workflows, memory, and recovery.

## Agents Write Intent

Agents should produce structured intent. The system validates, authorizes, executes, measures, and records it.

## Oracles Beat Opinions

Where possible, define reference examples and deterministic checks so agents can know when they are wrong.

## Governance Is Runtime

Governance is not a committee. It is code paths, permissions, logs, approvals, privacy controls, evals, and recovery.

## Context Is A Resource

Design for future agents with limited context. Use small files, bounded contexts, generated catalogs, and clear extension points.

## Recovery Is Core

Backups are not enough. The system must recover from bad actions, bad imports, wrong approvals, and failed workflows.

## Prove Reuse Before Extraction

Do not abstract too early. Shared runtime concepts should be proven by at least the consulting MVP and Legacy Defenders MVP.

## Minimal Dependencies

Use libraries where they create real leverage. Avoid infrastructure dependencies that make the appliance hard to install, inspect, or own.

## Configuration With Teeth

Prefer Markdown/YAML/JSON business packs for repeatable setup, but validate them with schemas, tests, and generated docs.
