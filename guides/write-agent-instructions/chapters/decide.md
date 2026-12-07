# Decide what belongs in it

## What is an instruction file?

A Markdown file an agent loads into its context whenever it works in your repository, such as `AGENTS.md` or `CLAUDE.md`. It is context, not enforced configuration: Claude Code treats `CLAUDE.md` that way, and a PreToolUse hook is what blocks an action whatever Claude decides.

## What goes in it?

Facts the agent needs in every session, across the whole repository. Anthropic advises keeping `CLAUDE.md` to those, and moving a multi-step procedure, or a rule for one part of the code, to a skill or a path-scoped rule.

## What goes somewhere else?

Anything that is not a fact for every session across the whole repository.

- A rule that can have no exceptions goes in a hook, a deny rule or a managed setting, because the agent may decide a guideline does not apply.
- A procedure for one job goes in a skill, which loads only when it is invoked or judged relevant. The guide Write a skill has those steps.
- A rule for one folder goes in a nested file or a rules file (steps 5 and 6).
- What the agent can read in the code needs no line at all.

## When do I add a line?

When an agent makes the same mistake a second time. Anthropic and Grok Build both say so.

## How do I decide?

With `decisions/decide.s0`. For each line, answer five questions: can the agent find it out, may it have no exceptions, is it needed in every session, is it a procedure, and does it hold for the whole repository. The answer is the shared file, a nested file or rule, a skill, a hook, or leave it out.
