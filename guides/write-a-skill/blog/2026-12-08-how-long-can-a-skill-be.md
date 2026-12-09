---
title: "How long can a skill be?"
description: "A description of at most 1024 characters, a body under 500 lines, and everything longer in files the body links to."
published: 2026-12-08
kind: Deciding
view: now
step: body
order: 1
---

Three numbers. The description is at most 1024 characters. Keep the body of `SKILL.md` under 500 lines. The specification recommends a body under 5000 tokens.

## Why the body is the part to keep short

The description is read every time, to decide. The body is read on every run in which the skill loads. Long examples, tables and code written into the body are paid for on each of those runs, whether that run needs them or not. [Write what it does not know](/steps/#body) is the step: the body holds what the agent could not have guessed, and leaves out what it already does well.

## Where the rest goes

Move each long piece into `references/`, `scripts/` or `assets/`, and link to it from the body. The agent opens a linked file when the job calls for it.

Two limits on those files:

- **One level down.** A file two folders below `SKILL.md` may never be opened.
- **Linked from SKILL.md itself.** A file that only another linked file points to may never be opened either.

[Move detail into files](/steps/#files) is the step, and the check reports both as `link_deep`.

## You do not need code

A skill is a folder with one text file. Scripts are optional, for the parts of a job you want run the same way every time.
