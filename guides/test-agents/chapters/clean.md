# Start every run clean

## What does clean mean?

Nothing is left over from an earlier run or from your own setup. No earlier conversation, no extra connectors, no files another run wrote. Anthropic's advice is that each run starts from a clean place, so one run cannot help or hurt the next.

## How do I keep my own connectors out?

Tell the agent to leave your settings alone for this run.

- Claude Code: `--strict-mcp-config` uses only the connectors in the file you pass with `--mcp-config`.
- Codex: `--ignore-user-config` does not load your `config.toml`. You stay signed in.

## Why start in an empty folder?

Because an agent reads the folder it starts in. A `claude -p` run connects the connectors in that folder's `.mcp.json` without asking. When a person is typing, Claude Code asks first. Make a new empty folder for each run and start the agent there.
