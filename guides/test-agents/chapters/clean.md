# Start every run clean

## What is a clean sheet?

A run that starts in a new empty folder, with only the connectors its test allows and none of your own settings. Anthropic's article on testing agents says each trial should start from a clean environment, because leftover files and cached data cause failures that are not the agent's.

## How does this site make one?

A fresh container for every run, removed when the run ends. Its image holds Node and the agents' programs at pinned versions, Claude Code 2.1.337 and Codex 0.174.0, and nothing else.

The only thing from the computer inside it is one sign-in file, mounted read-only and copied without its refresh token, so the run can use the sign-in but never renew it.

## How do I keep my own connectors out without a container?

Tell the agent to leave your settings alone for this run.

- Claude Code: `--strict-mcp-config` skips the connectors set up in places such as `.mcp.json` and loads only the ones you pass with `--mcp-config`.
- Codex: `--ignore-user-config` runs without loading `config.toml`.

## Why start in an empty folder?

Because an agent reads the folder it starts in. In a `claude -p` run, Claude Code loads the connectors in that folder's `.mcp.json` without asking. With a person typing, it asks first.

## What can still get in?

What the signed-in account brings with it. Codex signed in to ChatGPT gets the account's apps as a connector unless you switch them off with `--disable apps`. Claude Code copies the account's claude.ai skills in when a session starts, and no switch is known that stops it.
