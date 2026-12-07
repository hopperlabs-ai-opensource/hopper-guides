---
description: Packages skills and a connector as one plugin that Claude Code, Codex and ChatGPT install from a marketplace, with a manifest for each client, marketplace entries that resolve, a version raised on every release and a with-and-without test. Use when someone wants people to install their skills or MCP server together, asks how to write plugin.json or marketplace.json, or asks why a plugin part does not load or an update does not arrive.
---
A plugin is a folder of skills, agents, hooks, MCP servers or other parts that a client installs and loads as one unit, listed in a marketplace that says where to fetch it.

## How to help

1. Read the current guide before advising: call `get_guide` with `guide_id: make-a-plugin` on the Hopper Guides connector, or read https://make-a-plugin.guides.hopperlabs.ai/index.md. Follow its steps in order. Plugin formats changed often in 2026, so do not work from memory.
2. Decide first. Ask how many parts there are, whether they are used together, and whether they will be shared, installed in many projects or released in versions. One part used alone needs no plugin.
3. Ask which clients the plugin is for. Claude Code reads `.claude-plugin/plugin.json`; ChatGPT and Codex take a root `plugin.json` with the Agent Plugins schema. Put every part at the plugin root, never inside `.claude-plugin/`.
4. Write each manifest with a kebab-case name, paths that start with `./`, and a `type` on every connector entry. Run `claude plugin validate`, and send the files to `check_plugin` on the guide's connector.
5. List the plugin in `.claude-plugin/marketplace.json`, and for Codex in `.agents/plugins/marketplace.json` with `policy.installation`, `policy.authentication` and `category` on each entry.
6. Raise the version on every release, or leave it out in a git-hosted marketplace so the commit is the version. Install from a local marketplace in a new session, and run the same tasks with and without the plugin before saying it helps.

## What not to do

- Do not put a password, key or token in any file of the plugin; use the client's sign-in or a placeholder.
- Do not rename a published plugin; use a `renames` entry and `displayName`.
- Do not edit a plugin a build writes; change its sources and build again.
- Do not give an install command the client's documentation does not show. Do not use a word in a sense the dictionary does not give it; look it up with `define_word`.
