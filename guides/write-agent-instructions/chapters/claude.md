# Bring it to Claude Code

## Does Claude Code read AGENTS.md?

Only when no `CLAUDE.md` or `CLAUDE.local.md` is in the start folder or above it. When one is, Claude Code reads the CLAUDE files only. Some sessions, such as those on versions before 2.1.277, read `CLAUDE.md` only.

## What is the fix?

An import. A `CLAUDE.md` beside `AGENTS.md` whose first line is `@AGENTS.md` keeps `AGENTS.md` the one file every tool shares. Claude-specific lines go below the import, and keeping it never makes Claude read `AGENTS.md` twice.

```markdown
@AGENTS.md

- Claude Code only: use plan mode for changes under src/billing/.
```

## Why not write "read AGENTS.md"?

A `CLAUDE.md` that says so in words shows `AGENTS.md` to Claude only if Claude decides to open it. An import written inside backticks or a code block is not imported either. An import is read relative to the file that holds it, at most four hops deep.

## What about my own CLAUDE.local.md?

It counts as a `CLAUDE.md`, so adding one stops Claude Code reading `AGENTS.md`. Keep a `CLAUDE.md` with the import, or set Project instructions to `claude-md-and-agents-md`, which reads each folder's CLAUDE files and then its `AGENTS.md`.

## Can I use a symlink instead?

With no Claude-only lines, a symlink from `CLAUDE.md` to `AGENTS.md` also works. If anyone clones the repository on Windows, use the import: Git checks a committed symlink out there as a one-line text file unless `core.symlinks` is enabled.

## Does Grok Build read the CLAUDE.md too?

Yes. It reads `CLAUDE.md` the same way as `AGENTS.md` and applies it to every conversation, so keep that file to the import and a few Claude-specific lines.

## How do I decide?

With `decisions/claude.s0`: whether there are Claude-only lines, whether you keep a `CLAUDE.local.md`, whether some sessions cannot read `AGENTS.md`, whether anyone clones on Windows, and whether you prefer a symlink.
