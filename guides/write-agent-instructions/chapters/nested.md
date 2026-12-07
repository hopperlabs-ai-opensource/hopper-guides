# Scope a part with nested files

## When does a folder get its own file?

When it needs lines that hold nowhere else, such as its own test command. Put an `AGENTS.md` in that folder with only those lines.

## How does each agent read it?

Each in its own way, and not always when it starts. The AGENTS.md site's rule is that the closest `AGENTS.md` to the edited file wins, and a chat prompt overrides them all; each agent's pages say when it reads that file.

- Claude Code loads `CLAUDE.md` and `CLAUDE.local.md` from the folder it starts in and every folder above it, joined from the top down, so the nearest is read last. A subfolder's `CLAUDE.md` loads once Claude reads, writes or edits a file there; a subfolder's `AGENTS.md` loads when Claude opens a file there and the folder has no CLAUDE file of its own.
- Codex stops looking at the folder it starts in. Start it in the folder whose file it should read.
- Grok Build's terminal reads every folder from the repository root down to the working folder, deeper files winning, and a nested `AGENTS.md` applies to its own part of the tree. Its Agents Window applies a nested `AGENTS.md` when the agent works with files in that folder or below, combined with its parents', the more specific winning.
- Gemini CLI reads its context files in the start folder and each folder above it, up to the one that holds `.git`, and sends them with every prompt. Below the start folder, its `GEMINI.md` page says it reads a folder's file once a tool works with a file there; its configuration page says it also scans up to 200 folders below.

## What about AGENTS.override.md?

In a folder that holds both, Codex reads `AGENTS.override.md` and ignores `AGENTS.md`. Claude Code does not read `AGENTS.override.md`, `AGENTS.local.md` or anything under a `.agents/` folder. Keep shared lines in `AGENTS.md`, and an override only for a short-lived change.

## How do I see what an agent reads in a folder?

Send the files to the check with that folder as `start_folder`, the way the last step does.
