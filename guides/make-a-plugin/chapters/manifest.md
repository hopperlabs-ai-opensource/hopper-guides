# Write the plugin manifests

## What must a Claude Code plugin.json hold?

Only `name`. It must be non-empty, with no spaces, `@`, colons, path separators or control characters, and it should be kebab-case. `claude plugin validate` fails a name that starts with `claude-`, `anthropic-`, `anthropics-` or `cc-plugin-`, or passes as one of Anthropic's own.

Hopper's own, as its public repository held it on 2026-12-07:

```json
{
  "name": "hopper-guides",
  "version": "0.1.0",
  "description": "Six guides on making your product usable by AI agents, each with its skill, and one connector with the tools that check your work.",
  "author": {
    "name": "HopperLabs"
  },
  "homepage": "https://makeaguide.guides.hopperlabs.ai/agents"
}
```

Its build now writes `repository` and `license` as well, and a new version whenever what the plugin holds changes.

## What else does Claude Code check?

Paths and shapes. Every component path starts with `./`, stays inside the plugin root and exists; a path containing `..` is an error. `agents` entries must be `.md` files and `skills` entries folders. `author` needs a `name`, and `homepage` must parse as a URL. A field Claude Code does not know is stripped, with a warning.

## What does the portable or Codex manifest need?

More than Claude Code's. The portable `plugin.json` requires `$schema`, and its `name` is at most 64 characters. The Codex format requires `version`, `description`, `author.name` and an `interface` object, and Codex package validation requires both `logo` and `composerIcon`.

## How do I declare a connector?

As a remote server with a `type`.

An entry with a `url` but no `type` is a configuration error: Claude Code reads it as a stdio server and skips it. The portable `mcp.json` declares a transport `type` for each server too, so renaming `.mcp.json` is not enough. A local stdio server does not run on claude.ai; name a remote server by its https address to reach people there.

Hopper's plugin declares one remote server, of type `http`, at `https://app.guides.hopperlabs.ai/api/mcp`.

## Where do secrets go?

Never in the package. OpenAI's manifest declares connection settings, not secret credentials, and the client secret stays out of the package. Grok Build allows only `${VAR}` placeholders. `claude plugin validate` warns on a header value that looks like a literal credential, and a `userConfig` option marked `sensitive` is masked and kept in secure storage.

## How do I check the manifests?

With the client's own check first. `claude plugin validate` is the authoritative check: it reads the manifest and the front matter of every skill, agent and command, and `--strict` fails on warnings too. Give each `SKILL.md` a description so Claude knows when to use it.

To check Claude Code and Codex files together, send their text to `check_plugin` on this guide's connector. It reads only what you send and names each file and rule.
