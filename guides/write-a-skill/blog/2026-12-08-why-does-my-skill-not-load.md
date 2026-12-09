---
title: "Why does my skill not load?"
description: "Look at the description first: it is all an agent reads before it decides. Then the folder, then the name."
published: 2026-12-08
kind: Fixing
view: now
step: describe
order: 1
---

Look at the description first. It is all the agent reads before it decides whether to load the skill. Then check the folder, then the name.

## The description

Say what the skill does and when to use it, in the words people use to ask. Two mistakes account for most skills that stay unloaded:

- **It speaks for itself.** "I can help with reports" or "You can use this for reports" leaves out when. Write what it does in the third person, then "Use when" and the trigger words.
- **The main use is at the end.** Agents shorten or cut long descriptions, so a skill can load in one agent and not in another that has many skills installed. Put what the skill does and its trigger words in the first sentence.

[Say when to use it](/steps/#describe) is the step.

## The folder

The `SKILL.md` is the same everywhere. The place differs. Codex, Gemini CLI and Grok Build's Agents Window read `.agents/skills/<name>/SKILL.md`. Claude Code reads `.claude/skills/<name>/SKILL.md`. A skill put only in `.claude/skills/` loads in Claude Code and nowhere else: put a second copy in `.agents/skills/`.

The Claude apps take the folder as a ZIP file, with the skill folder at the top of the ZIP. A ZIP made from inside the folder has `SKILL.md` at its top, and the apps find no skill in it. See [Put it where agents look](/steps/#place).

## The name

The name line in the file and the folder's name must be the same. One hyphen between words, never two in a row. Neither `claude` nor `anthropic` in the name: Anthropic's products refuse it. See [Name the folder](/steps/#name).

## It loads, and the agent still does the job its own way

Then loading was never the problem. The check reads the file; it does not run the job. Run your real requests with the skill and without it, and change the body where the answers miss. See [Check the skill](/steps/#check).
