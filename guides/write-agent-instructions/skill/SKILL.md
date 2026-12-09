---
name: hopper-write-agent-instructions
description: "Writes a repository's instructions for coding agents as one AGENTS.md that Claude Code, Codex and Grok Build all read, with a CLAUDE.md that imports it, nested files and rules where a part needs its own, and a check of which file each agent reads. Use when someone asks for an AGENTS.md or CLAUDE.md, asks why an agent ignores its instructions, or wants every agent in a repository told the same thing."
---

# Write agent instructions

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

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that checks need the connector.

- `get_guide` with `guide_id: write-agent-instructions`: read the outline when you need steps or rails.
- `check_agent_instructions`: Say which of a repository's instruction files Claude Code, Codex, Grok Build and, when asked, Gemini CLI each read, and list what to change, file by file. Call directly when the user gives inputs to check. Needs `files`. Returns `guide_id`, `ready`, `start_folder`, `files_checked`, `agents`, `findings`, `good_file`, `claims`, `next`.

- Connector for this guide only: https://app.guides.hopperlabs.ai/api/mcp/write-agent-instructions
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- Plain text: https://write-agent-instructions.guides.hopperlabs.ai/index.md

## Always

- When the user supplies inputs to check, call the verifier tool first; call `get_guide` or `get_step` only for rules or steps you need.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report tool findings as given, and never report a check that was not run.

## The job

Give every coding agent that works in one repository the same short instructions, in files each of them reads. End result: An AGENTS.md at the repository root that holds only what agents cannot find out, brought to Claude Code by a CLAUDE.md import, nested files or rules where a part needs its own, under each agent's limits, and checked file by file for what each agent reads.

## Rails

- Always: Read the guide as it is now before advising; never say from memory which file an agent reads or what its limit is.
- Always: Decide where each piece of guidance goes, the shared file, a nested file or rule, a skill, a hook or nowhere, before writing it down.
- Always: Keep the shared instructions in one AGENTS.md, and bring them to Claude Code with an @AGENTS.md import, never a copy.
- Always: Write each line so it can be checked, with the exact command, folder or name.
- Always: Send every instruction file to check_agent_instructions, and fix each error, before saying the instructions are done.
- Always: Every sentence in a chapter that says which file an agent reads, or gives a limit, is a claim with its source.
- Never: Never put a password, key or token in an instruction file, and never ask the person for one.
- Never: Never name a file, folder, setting or limit for an agent that the guide's sources or check_agent_instructions do not give.
- Never: Never fill in what an agent's pages do not say; where the check answers unknown, say so and start the agent where it must read the file.
- Never: Never say an agent follows the instructions because the check passed; say what the agent itself showed it loaded.
- Free: The agent chooses the words of each line, within the rails.
- Free: The agent chooses the headings and the order of the sections.
- Free: The agent chooses which agents to bring the file to, from those the people working in the repository use.
- Free: The agent chooses whether a part of the repository gets a nested file or a rules file, if any.

## Traps

- A rule with no exceptions written as a line: Make the rule a hook, a deny rule or a managed setting, and keep only guidance in the file.
- A file that describes what the code already shows: Keep only the commands, the misleading places, the decisions and what was corrected twice.
- An AGENTS.md Gemini CLI never reads: Name AGENTS.md in context.fileName in .gemini/settings.json, or put @./AGENTS.md on a line of its own in GEMINI.md.
- A CLAUDE.md beside AGENTS.md: Put @AGENTS.md on the first line of CLAUDE.md, with only Claude-specific lines below it.
- "Read AGENTS.md" written as a sentence: Replace the sentence with an @AGENTS.md line, outside backticks and code blocks.
- A personal CLAUDE.local.md: Keep a CLAUDE.md that imports AGENTS.md, or set Project instructions to claude-md-and-agents-md.
- A CLAUDE.md symlink on Windows: Replace the symlink with a CLAUDE.md that holds @AGENTS.md.
- An AGENTS.override.md left in place: Move what the override says into AGENTS.md, and delete the override when its change is over.
- A nested file Codex never reads: Start Codex in that folder, or put the line in the root AGENTS.md.
- .mdc rules in Grok Build's terminal: Copy the rules into .grok/rules/ as .md files, or move what they say into AGENTS.md.
- A path-scoped rule loaded everywhere: Keep it short enough to hold in every session, or move it into a nested AGENTS.md.
- Instructions cut off for Codex: Shorten them, move detail into nested files, or raise project_doc_max_bytes.
- A clean check taken as proof: Ask each agent what its instructions say, then run the same task with and without the file.

## Steps

Call `get_guide` with `guide_id: write-agent-instructions` for the outline, then fetch each step only when you reach it (`hopper-guides://guides/write-agent-instructions/chapters/<step>`). Do not load every step at once.
