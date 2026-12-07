# Share it as a plugin

## What is a plugin?

A folder that carries skills so that someone installs them with one command. For Claude Code, put your skill under `skills/` and add a file at `.claude-plugin/plugin.json`. `name` is its only required key.

```text
team-skills/
  .claude-plugin/plugin.json
  skills/weekly-report/SKILL.md
```

## How do people install it?

From a marketplace: a file at `.claude-plugin/marketplace.json` with a `name`, an `owner` and a `plugins` list. Each plugin in the list has a `name` and a `source`. Then anyone runs two commands.

```shell
claude plugin marketplace add <source>
claude plugin install <plugin>@<marketplace>
```

## What about Codex and Gemini CLI?

Codex has the same two steps: `codex plugin marketplace add <source>`, then `codex plugin add <plugin>@<marketplace>`. Gemini CLI calls its package an extension. It has a `gemini-extension.json` file at its top and can carry skills.
