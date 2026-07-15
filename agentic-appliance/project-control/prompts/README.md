# Prompts

This folder contains reusable prompts for managing the long-running Elixir runtime and Consulting Starter Pack project.

Use [autonomous-project-manager.md](autonomous-project-manager.md) as the normal queue prompt. Use [phase-prompt-library.md](phase-prompt-library.md) when starting a specific phase.

## Prompt Rule

A prompt should tell the agent:

- what phase and packet to work on
- what to read first
- what to deliver
- what to test
- what tracker and handoff docs to update
- when to tell Keith the work is ready for review

Do not use prompts that ask the agent to build "everything." Each prompt should finish one bounded packet or stop with a clear blocker.
