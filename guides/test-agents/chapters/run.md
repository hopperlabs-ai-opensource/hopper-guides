# Run without a person

## How do I run an agent with nobody typing?

Use the agent's own command for one request. It takes the task, does the work, prints what happened and stops. Claude Code has `claude -p`, Codex has `codex exec`, and Gemini CLI has `-p`.

The Claude Code command is at the end of this step. `notes.json` is the file that names your connector.

## What is the command for Codex?

`codex exec --json`, which prints every event as one line of JSON a program can read. Give it the connector for this one run with `-c`; settings given that way come before any settings file.

```sh
codex exec --json --ignore-user-config -c 'approval_policy="never"' -c 'mcp_servers.notes.url="https://example.com/mcp"' -c 'mcp_servers.notes.required=true' "Which notes mention the lease?"
```

## Why the two extra settings for Codex?

- `mcp_servers.notes.required=true`: when a required connector fails to start, `codex exec` stops with an error instead of answering without it.
- `approval_policy="never"`: Codex's documentation says to use `never` for runs nobody is typing in.

## What does this site's proof run?

The same commands, inside its container. Claude Code runs with `-p`, `--mcp-config`, `--strict-mcp-config`, `--permission-mode bypassPermissions` and `--output-format stream-json`. Codex runs `exec --json` with `--ignore-user-config` and `--dangerously-bypass-approvals-and-sandbox`, and the connector as required.

Codex's documentation keeps full access for a controlled place, such as an isolated container.

## How do I let the agent use my tool?

In Claude Code, name it with `--allowedTools`, the tools that run without asking. A connector's tool has a longer name there: `search` on a connector named `notes` is `mcp__notes__search`.
