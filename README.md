# Hopper Guides

Six guides on making your product usable by AI agents, each with its skill, and one connector with the tools that check your work.

The guides are at https://app.makeaguide.guides.hopperlabs.ai. This repository is how an agent gets them: 6 skills and one connector, as one plugin.

## Claude Code

```sh
claude plugin marketplace add hopperlabs-ai-opensource/hopper-guides
claude plugin install hopper-guides@hopper-guides
```

## Codex

```sh
codex plugin marketplace add hopperlabs-ai-opensource/hopper-guides
codex plugin add hopper-guides@hopper-guides
```

## Only the connector

Add this address to any client that takes a remote MCP server: `https://app.guides.hopperlabs.ai/api/mcp`

## Only one skill

Copy a folder from `plugins/hopper-guides/skills/` to `.claude/skills/` (Claude Code) or `.agents/skills/` (Codex, Gemini CLI).

## What is in it

- `hopper-add-a-connector`: https://app.makeaguide.guides.hopperlabs.ai/guides/add-a-connector
- `hopper-design-tools`: https://app.makeaguide.guides.hopperlabs.ai/guides/design-tools
- `hopper-graph-a-subject`: https://app.makeaguide.guides.hopperlabs.ai/guides/graph-a-subject
- `hopper-makeaguide`: https://app.makeaguide.guides.hopperlabs.ai/guides/makeaguide
- `hopper-test-agents`: https://app.makeaguide.guides.hopperlabs.ai/guides/test-agents
- `hopper-write-a-skill`: https://app.makeaguide.guides.hopperlabs.ai/guides/write-a-skill

This folder is written from the guides by their own build. Do not edit it here; changes are overwritten.
