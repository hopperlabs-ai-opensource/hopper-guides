---
name: hopper-make-a-plugin
description: "Packages skills and a connector as one plugin that Claude Code, Codex and ChatGPT install from a marketplace, with a manifest for each client, marketplace entries that resolve, a version raised on every release and a with-and-without test. Use when someone wants people to install their skills or MCP server together, asks how to write plugin.json or marketplace.json, or asks why a plugin part does not load or an update does not arrive."
---

# Make a plugin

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

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that checks need the connector.

- `get_guide` with `guide_id: make-a-plugin`: read the outline when you need steps or rails.
- `check_plugin`: Check a plugin's manifest and marketplace files for Claude Code and Codex, and list what is missing or wrong, file by file. Call directly when the user gives inputs to check. Needs `files`. Returns `ready`, `clients`, `plugins`, `findings`, `next`.

- Connector for this guide only: https://app.guides.hopperlabs.ai/api/mcp/make-a-plugin
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- Plain text: https://make-a-plugin.guides.hopperlabs.ai/index.md

## Always

- When the user supplies inputs to check, call the verifier tool first; call `get_guide` or `get_step` only for rules or steps you need.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report tool findings as given, and never report a check that was not run.

## The job

Package the skills and connectors you have made as one plugin that people install with one command in Claude Code, Codex and ChatGPT. End result: A plugin folder with a manifest for each client you serve, a marketplace that lists it, a version raised on every release, a with-and-without test, and a build that writes it from its sources.

## Rails

- Always: Every claim names the passage it rests on.
- Always: Read the current guide before advising on a plugin.
- Always: Decide whether the parts need a plugin with decisions/decide.s0 before writing a manifest.
- Always: Check every manifest and marketplace file, with the client's own check and check_plugin, before a release.
- Always: Say a plugin helps only after the same tasks were run with and without it.
- Never: Never put a password, key or token in a manifest, a marketplace file or a connector entry.
- Never: Never change a published plugin's name; add a renames entry, or change displayName for a new label.
- Never: Never ship hooks or a local server in a plugin without saying what they run.
- Free: The agent chooses the words it uses to explain each step.
- Free: The reader chooses which clients to serve and which directories to submit to.
- Free: The reader chooses the language and tools of the build that writes the plugin.

## Traps

- A plugin made for one part nobody else gets: Keep a single part where its client finds it on its own, and decide with decisions/decide.s0 before writing a manifest.
- A part was saved inside .claude-plugin/: Move skills/, commands/, hooks/ and the rest to the plugin root, beside .claude-plugin/.
- A connector entry has a url and no type: Give every remote entry its type, such as http in .mcp.json, and a transport type in the portable mcp.json.
- A manifest names a path that is not there: Write every component path from the plugin root starting with ./, keep it inside the root, and check that the file is in the folder.
- A key or token is written into the package: Revoke the credential, take it out, and use the client's own sign-in, a sensitive userConfig option or a ${VAR} placeholder instead.
- The Codex marketplace entry has no policy or category: Give each Codex entry policy.installation, policy.authentication and category, and check the file with check_plugin.
- A relative source was written from .claude-plugin/: Write each source from the marketplace root, starting with ./, and install once from a local marketplace to see it resolve.
- The version stayed the same across releases: Raise the version in every release, or leave it out in a git-hosted marketplace so the commit is the version; decide with decisions/version.s0.
- A published plugin was renamed: Put the old name back, add a renames entry in the marketplace to move installs, and change displayName for the label.
- The test ran against the working folder, not an install: Install from a local marketplace, start a new session, and test that.
- The plugin passes its cases and adds nothing: Read the case's tool_used grader; if the skill was not chosen, rewrite its description and run the cases again with and without.
- The built plugin was edited by hand: Make the change in the sources the build reads, and build again.
- The README is not at the plugin root: Add a README.md inside the plugin root as well, saying what the plugin carries and how to use it.
- A plugin with hooks was sent to OpenAI's directory: Move the behaviour into skills, or offer the plugin for manual install and submit a version without hooks.

## Steps

Call `get_guide` with `guide_id: make-a-plugin` for the outline, then fetch each step only when you reach it (`hopper-guides://guides/make-a-plugin/chapters/<step>`). Do not load every step at once.
