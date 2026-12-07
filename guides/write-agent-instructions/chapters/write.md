# Write what agents cannot find out

## What does the file hold?

Only what the agent could not work out from the code itself. Anthropic's list, written for `CLAUDE.md`:

- How to confirm work: the exact test, typecheck and lint commands, and how to run a single test file.
- Places where the code misleads: an old pattern new code must not copy, a folder that looks unused but is not.
- Decisions that are not in the repository: which error helper the team settled on, how deploys work.
- Anything an agent has had to be corrected on twice.

HopperLabs' Patterns entry puts it in one line: the build command, the test command and the repository's rules, where a coding agent can find them.

## Which line matters most?

The command that runs the repository's check, when it has one. Anthropic calls it the single most useful line.

## What do I leave out?

The architecture and the file layout, which the agent reads for itself. Grok Build also advises leaving out whole style guides, every common command, rarely needed edge cases and copies of code already in the repository.

## How do I write each line?

- So it can be checked: "Run `npm test` before committing", not "Test your changes".
- Under headings, one instruction per bullet. Agents follow those more easily than dense paragraphs.
- Without contradictions. When two lines contradict each other, Claude may pick either.
- Plainly. Piling on IMPORTANT or capitals mostly makes current models over-apply the line.

## What never goes in it?

A password, key or token. Name the environment variable that holds it instead.

## What does a small one look like?

A public HopperLabs repository's `AGENTS.md` is six lines: what the repository owns and what it does not, the command to run before committing, and the few things never to do there. It is in this guide's examples, with what the check said about it.
