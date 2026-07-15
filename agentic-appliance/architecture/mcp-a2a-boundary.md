# MCP / A2A Boundary

## MCP

MCP is an external interface for tools, resources, and prompts. The appliance may become an MCP server so systems like Codex can inspect docs, query state, run diagnostics, or request safe operations.

The appliance may also be an MCP client for selected tools.

## A2A

Agent-to-agent or appliance-to-appliance communication matters later, especially if many appliances need to coordinate or share capabilities.

## Boundary Rule

Do not make MCP or A2A the internal architecture.

Internal architecture remains commands, events, capabilities, workflows, privacy, and recovery. MCP/A2A are boundary adapters.

## First Use

Expose read-heavy resources first:

- docs
- generated catalogs
- case summaries
- workflow status
- eval results
- recovery reports
- read-only business-pack docs

## Timing

MCP server support is a strong later feature. It should not distract from the first managed conversation, workflow, privacy, and recovery primitives.
