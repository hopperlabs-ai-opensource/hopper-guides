# Carry rules folders across agents

## What is a rules file?

A Markdown file in a rules folder that holds the instructions for one topic, and may say which files it applies to.

## How does Claude Code read .claude/rules/?

It finds every `.md` file there, in subfolders too. A rule without `paths` front matter loads at launch, like `.claude/CLAUDE.md`; a rule with `paths` loads when Claude reads, writes or edits a matching file. `paths` is the only front-matter field it reads. Rules in a subfolder's `.claude/rules/` load on demand.

```markdown
---
paths:
  - "src/api/**/*.ts"
---
- Every API handler validates its input.
```

## How does Grok Build's terminal read them?

It reads every `.md` file in `.grok/rules/`, and only plain `.md` files directly inside `.claude/rules/` and `.cursor/rules/`, never `.mdc`. It loads each in every session with its front matter stripped, so `paths` does not limit a rule there.

## And its Agents Window?

It reads only `.mdc` files in `.cursor/rules` and ignores a plain `.md` file there. Front matter decides when: `alwaysApply: true` every time, `globs` when a matching file is in context, a `description` when the agent pulls it in, none only when @-mentioned. A `.cursorrules` file is legacy and will be deprecated.

## So where does a rule for every agent go?

If it holds in every session, in `AGENTS.md`. If it is for one folder, in that folder's `AGENTS.md`, which each agent here reads in its own way. A rules file that must reach both Grok Build surfaces needs a `.md` copy for the terminal and an `.mdc` for the Agents Window.

## Can a rule point at another file?

In Grok Build, an @file mention tells the agent where to look; the file's contents are not inlined. Put what must always be in context in the rule itself.
