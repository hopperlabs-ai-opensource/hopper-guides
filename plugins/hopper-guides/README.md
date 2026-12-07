# hopper-guides

Eleven guides on making your product usable by AI agents, each with its skill, and one connector with the tools that check your work.

## What it holds

- `skills/`: one skill for each guide, which knows when its guide applies and calls the connector for the work.
  - `hopper-add-a-connector`: https://add-a-connector.guides.hopperlabs.ai/
  - `hopper-build-an-h3c-business`: https://build-an-h3c-business.guides.hopperlabs.ai/
  - `hopper-build-for-agents`: https://build-for-agents.guides.hopperlabs.ai/
  - `hopper-design-tools`: https://design-tools.guides.hopperlabs.ai/
  - `hopper-graph-a-subject`: https://graph-a-subject.guides.hopperlabs.ai/
  - `hopper-make-a-factory`: https://make-a-factory.guides.hopperlabs.ai/
  - `hopper-make-a-plugin`: https://make-a-plugin.guides.hopperlabs.ai/
  - `hopper-makeaguide`: https://makeaguide.guides.hopperlabs.ai/
  - `hopper-test-agents`: https://test-agents.guides.hopperlabs.ai/
  - `hopper-write-a-skill`: https://write-a-skill.guides.hopperlabs.ai/
  - `hopper-write-agent-instructions`: https://write-agent-instructions.guides.hopperlabs.ai/
- `.mcp.json`: the connector `hopper-guides` at `https://app.guides.hopperlabs.ai/api/mcp`, over HTTP with no sign-in. Every tool it offers only reads.

## Claude Code

```sh
claude plugin marketplace add hopperlabs-ai-opensource/hopper-guides
claude plugin install hopper-guides@hopper-guides
```

## Codex

```sh
codex plugin marketplace add hopperlabs-ai-opensource/hopper-guides
```

Then enter `/plugins` in Codex CLI: install hopper-guides from the plugin browser, then start a new session.

## Only the connector

Add this address to any client that takes a remote MCP server: `https://app.guides.hopperlabs.ai/api/mcp`

## Only one skill

Copy one folder from `plugins/hopper-guides/skills/` to where your agent looks:

- Claude Code, for you: `~/.claude/skills/<skill>/SKILL.md`
- Claude Code, for one project: `.claude/skills/<skill>/SKILL.md`
- Codex, Gemini CLI and Grok Build's Agents Window, for one project: `.agents/skills/<skill>/SKILL.md`
- Codex, Gemini CLI and Grok Build, for you: `~/.agents/skills/<skill>/SKILL.md`
- Claude on the web or desktop: `Upload <skill>.zip, with the <skill> folder at its top`

## Licence

By HopperLabs, under Creative Commons Attribution 4.0 International (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). The legal text is LICENSE at the top of https://github.com/hopperlabs-ai-opensource/hopper-guides.

Written from the guides by their own build; do not edit it here.
