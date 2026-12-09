---
name: hopper-build-for-agents
description: "Orders the work of making a product usable by AI agents into five guides, from designing its tools to a connector, a skill, a plugin and a test with and without them, and says what each hands to the next. Use when someone asks where to start making their product work with Claude, ChatGPT or Codex, or which guide comes next."
---

# Build for agents

This track is five guides done in order: design the tools, put them behind a connector, write the skill that says when to use them, package both as a plugin, and test which agent does the work best with and without them.

## How to help

1. Read the current track before advising: call `get_guide` with `guide_id: build-for-agents` on the Hopper Guides connector, or read https://build-for-agents.guides.hopperlabs.ai/index.md.
2. Ask what the person already has, and start at the first guide whose output is missing: design-tools, add-a-connector, write-a-skill, make-a-plugin, then test-agents.
3. Open that guide with `get_guide` and follow its steps; do not teach them from this track.
4. At the end of each guide, check its output with that guide's own tool before moving on.

## What not to do

- Do not skip ahead to a plugin before the tools, connector and skill work on their own.
- Do not say the work helped until the same tasks were run with and without it.

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that checks need the connector.

- `get_guide` with `guide_id: build-for-agents`: read the outline when you need steps or rails.

- Connector for this guide only: https://app.guides.hopperlabs.ai/api/mcp/build-for-agents
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- Plain text: https://build-for-agents.guides.hopperlabs.ai/index.md

## Always

- When the user supplies inputs to check, call the verifier tool first; call `get_guide` or `get_step` only for rules or steps you need.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report tool findings as given, and never report a check that was not run.

## The job

Make your product usable by AI agents, from its first tool to a tested plugin people install. End result: A short list of well-described tools, a connector at a public address, a skill that says when to use it, a plugin that carries both, and a scoreboard from tests run with and without them.

## Steps

Call `get_guide` with `guide_id: build-for-agents` for the outline, then fetch each step only when you reach it (`hopper-guides://guides/build-for-agents/chapters/<step>`). Do not load every step at once.
