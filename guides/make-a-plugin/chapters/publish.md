# Publish it where people look

## Is pushing the marketplace enough?

For Claude Code, yes. A marketplace file in a git repository publishes the plugin, with no submission form. Hopper's README gives the two commands people run:

```shell
claude plugin marketplace add hopperlabs-ai-opensource/hopper-guides
claude plugin install hopper-guides@hopper-guides
```

Codex users add the same marketplace with `codex plugin marketplace add` and install from it in the `/plugins` browser.

## What should be in place first?

A strict check, the metadata and a README. Run `claude plugin validate --strict`; a clean run prints `Validation passed`. Set `description`, `author`, `homepage` and `repository` in `plugin.json`, and add a `README.md` at the plugin root. Hopper's build writes one in `plugins/hopper-guides`, the plugin root, as well as the repository's own.

## How do I reach the directories?

Submit to each one. Anthropic's directory reaches people on claude.ai, in Cowork and in Claude Code from one listing, submitted from the developer portal, and submitting needs a paid claude.ai plan. ChatGPT and Codex share one universal plugin directory. Claude listings and approvals do not transfer to OpenAI.

## Can I send OpenAI my Claude Code plugin?

As an archive. It needs `.claude-plugin/plugin.json` with a non-empty description and at least one skill at `skills/<name>/SKILL.md`; OpenAI's portal converts the manifest to `.codex-plugin/plugin.json`. Plugins with lifecycle hooks are not eligible for OpenAI's public directory.
