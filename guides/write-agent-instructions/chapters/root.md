# Put AGENTS.md at the root

## What is AGENTS.md?

A Markdown file of project instructions written for any AI coding agent, as Anthropic defines it. The format's own site, agents.md, calls it a README for agents: a dedicated, predictable place for the context and instructions that help coding agents work on a project.

It has no required fields, only standard Markdown under any headings. The Agentic AI Foundation, under the Linux Foundation, stewards it, and OpenAI's Codex page sends readers to its site.

## Who reads it at the root?

Codex, Grok Build and Claude Code, each in its own way.

- Codex reads `AGENTS.md` files before doing any work. It walks from the project root, usually the Git root, down to the folder it starts in, takes at most one instruction file from each folder, and joins them from the root down, so a nearer file overrides.
- Grok Build's terminal loads an `AGENTS.md` at the repository root into every session, and its Agents Window picks one up in the project root without being told.
- Claude Code, from version 2.1.277, reads it as the project instructions when no `CLAUDE.md` or `CLAUDE.local.md` is in the start folder or above it. Its own project files are `./CLAUDE.md` or `./.claude/CLAUDE.md`. The next step brings `AGENTS.md` to it in every case.

## What about other names?

Codex ignores names that are not on its list: `AGENTS.override.md`, `AGENTS.md` and any names set in `project_doc_fallback_filenames`. So `AGENTS.md` is the one name Codex, Grok Build and Claude Code all read at the root.

## And Gemini CLI?

Gemini CLI reads `GEMINI.md`, its default name, not `AGENTS.md`. It reads other names when `context.fileName` names them, in the project's settings at `.gemini/settings.json`, as the AGENTS.md site also says:

```json
{ "context": { "fileName": ["AGENTS.md", "GEMINI.md"] } }
```

Or keep a `GEMINI.md` with `@./AGENTS.md` on a line of its own, outside any code: Gemini CLI imports the file, following imports up to five levels deep.

## Why commit it?

A project instruction file holds instructions for anyone working on the project, and version control is how it reaches them.

```bash
git add AGENTS.md
```
