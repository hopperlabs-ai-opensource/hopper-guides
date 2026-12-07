---
description: Writes a repository's instructions for coding agents as one AGENTS.md that Claude Code, Codex and Grok Build all read, with a CLAUDE.md that imports it, nested files and rules where a part needs its own, and a check of which file each agent reads. Use when someone asks for an AGENTS.md or CLAUDE.md, asks why an agent ignores its instructions, or wants every agent in a repository told the same thing.
---
An instruction file is a Markdown file a coding agent loads into its context whenever it works in a repository. It is read every session and is not enforced.

## How to help

1. Read the current guide before advising: call `get_guide` with `guide_id: write-agent-instructions` on the Hopper Guides connector, or read https://write-agent-instructions.guides.hopperlabs.ai/index.md. Which files each agent reads changes between releases, so do not work from memory.
2. Decide where each line goes first: the shared file, a nested file or rule, a skill (a procedure for one job), a hook (a rule with no exceptions), or nowhere (what the agent can read in the code).
3. Write `AGENTS.md` at the repository root under headings, one instruction per bullet: the exact commands that confirm work, places where the code misleads, decisions not in the code, and what agents were corrected on twice. Leave out the layout and common commands.
4. For Claude Code, write a `CLAUDE.md` beside it whose first line is `@AGENTS.md`, outside any code, with only Claude-specific lines below. A sentence telling Claude to read `AGENTS.md` is not enough.
5. Give a folder its own `AGENTS.md` only for lines that hold there alone. Put rules files where each agent reads them, in the file type it reads. For Gemini CLI, name `AGENTS.md` in `context.fileName` in `.gemini/settings.json`, or import it from `GEMINI.md` with `@./AGENTS.md`.
6. Send every instruction file, by its path, to `check_agent_instructions` on the guide's connector, with `gemini-cli` among the agents when Gemini CLI is used, and fix each error. Then ask each agent what it loaded before saying the instructions work.

## What not to do

- Do not put a password, key or token in any instruction file; name the environment variable instead.
- Do not fill in what the check answers unknown, such as whether Grok Build's terminal reads a file below the start folder later; say its pages do not say.
- Do not say an agent follows the file because the check passed; the check reads the files, the agent shows what it loaded. Do not use a word in a sense the dictionary does not give it; look it up with `define_word`.
