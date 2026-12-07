# Run without a person

## How do I run an agent with nobody typing?

Use the agent's own command for one request. It takes the task, does the work, prints what happened and stops. Claude Code has `claude -p`, Codex has `codex exec` and Gemini CLI has `-p`.

The Claude Code command is at the end of this step. `notes.json` is the file that names your connector.

## What is the command for Codex?

`codex exec`, with `--json` so it prints each event as a line a program can read. Give it the connector for this one run with `-c`:

```sh
codex exec --json --ignore-user-config -c 'approval_policy="never"' -c 'mcp_servers.notes.url="https://example.com/mcp"' -c 'mcp_servers.notes.required=true' "Which notes mention the lease?"
```

## Why the two extra settings for Codex?

We ran it without them first, with Codex 0.174.0, and the agent never saw the connector.

- `mcp_servers.notes.required=true` makes Codex wait for the connector before it starts. Without it Codex warned "startup still pending; omitted from this turn" and answered with no tools.
- `approval_policy="never"` stops Codex asking a person. With nobody typing, `codex exec` rejects every request for approval.

## How do I let the agent use my tool?

In Claude Code, name it with `--allowedTools`. A connector's tool has a longer name there. The tool `search` on a connector named `notes` is `mcp__notes__search`.
