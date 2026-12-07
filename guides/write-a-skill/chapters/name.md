# Name the folder

## What can the name be?

Lowercase letters, numbers and hyphens, at most 64 characters, with no hyphen at the start or the end and never two in a row. `weekly-report` fits. `Weekly Report` does not.

Anthropic's products add one more rule: the name cannot contain `anthropic` or `claude`.

## Where is the name written?

In two places that must match: the folder's name, and the `name` line in the front matter at the top of `SKILL.md`. The specification and Codex both require a `name` and a `description` there. Claude Code and Grok Build use the folder's name when `name` is missing, so write it anyway.

```markdown
---
name: weekly-report
description: Writes the weekly report from the team notes in the house format. Use when someone asks for the weekly report, a status update or a summary of the week.
---
```

## What is the front matter?

The lines between two rows of three hyphens at the very top of the file. Each line is a field, a colon and its value. The specification calls it YAML, and Markdown follows it. Your instructions start on the line after the second row.
