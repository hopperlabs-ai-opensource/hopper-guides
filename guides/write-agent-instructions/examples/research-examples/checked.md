# What the check said about the six-line AGENTS.md

The file in `AGENTS.md` beside this one, sent alone to `check_agent_instructions` on 2026-12-07 with no `agents` and no `start_folder`. The answer below is copied from the tool's own output; the agents themselves were not run.

| Agent | Reads AGENTS.md | Why |
| --- | --- | --- |
| Claude Code | at-start | No CLAUDE.md, .claude/CLAUDE.md or CLAUDE.local.md is in the start folder or above it, so Claude Code (v2.1.277 or later) reads AGENTS.md as the project instructions. |
| Codex | at-start | Codex reads one file per folder, from the project root down to the start folder: AGENTS.override.md if it has text, else AGENTS.md. |
| Grok Build's terminal | at-start | Grok's terminal reads this name in every folder from the repository root down to the start folder, in every session. |
| Grok Build's Agents Window | at-start | The Agents Window picks up an AGENTS.md in the project root. |

Ready: true. Findings: none.

Next, in the tool's words: Nothing stops these agents reading the files. Start each agent in the repository and ask it what its instructions say: /context all in Claude Code, codex "Summarize the current instructions." and grok inspect.
