# Share it as a plugin

## What is a plugin?

A folder that carries skills so that someone installs them with one command. For Claude Code, put your skill under `skills/` at the plugin's top. A manifest at `.claude-plugin/plugin.json` is optional; when you write one, `name` is its only required key.

```text
team-skills/
  .claude-plugin/plugin.json
  skills/weekly-report/SKILL.md
```

## When is a plugin worth it?

When the skill must reach people beyond one repository, when you bundle two or more skills, or when a skill ships with a connector. OpenAI's advice for Codex draws the line there, and keeps plain folders for work in one repository. `decisions/share.s0` makes this choice.

## How do people install it?

From a marketplace: a file at `.claude-plugin/marketplace.json` with a `name`, an `owner` and a `plugins` list. Each plugin in the list has a `name` and a `source`. Then anyone runs two commands.

```shell
claude plugin marketplace add <source>
claude plugin install <plugin>@<marketplace>
```

## What about Codex, Grok Build and Gemini CLI?

Codex adds a marketplace with `codex plugin marketplace add <source>`, and the plugin is then installed from `/plugins` in Codex. A plugin meant for several agents, Codex and Grok Build among them, has a `plugin.json` at its top that names the Agent Plugins schema.

Gemini CLI calls its package an extension: a `gemini-extension.json` file at its top, and skills in `skills/`.
