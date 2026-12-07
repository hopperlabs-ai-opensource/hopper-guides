# Say when to use it

## What does the description do?

It is what the agent reads to decide whether to load your skill. When an agent starts, it loads only the name and the description of every skill. It reads the rest of a `SKILL.md` when that skill is used.

So the description has two things to say: what the skill does, and when to use it. Put in the words people say when they ask for the job.

## How is it written?

In the third person, in at most 1024 characters: "Writes the weekly report", not "I can write reports". Say what the skill does first, then "Use when" and the requests that should load it.

```yaml
description: Writes the weekly report from the team notes in the house format. Use when someone asks for the weekly report, a status update or a summary of the week.
```
