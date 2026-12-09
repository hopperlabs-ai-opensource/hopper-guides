---
title: "When does a guide need a tool of its own?"
description: "Only when no tool the connector already has can do the task, and the result can be checked."
published: 2026-12-08
kind: Deciding
view: now
step: tasks
order: 1
---

Only when both of these are true: no tool the connector already has can do the task with the facts the task holds, and the tool's result can be checked. Otherwise reading the guide is enough. [Step 7](/steps/#tasks) keeps that choice as a decision file, `decisions/tasks.s0`.

## A task is not a tool

A task is something an agent can do with the guide beyond reading it: check a file, or work out an answer. Each task in `tasks.yaml` names the tool that does it, the facts it needs and the fields it gives back. Several tasks can share one tool, and the first task of every guide is simply reading it.

## Good reasons for a tool

- **A check with a right answer.** This guide has `check_guide_folder`: it takes a folder's files and says what is wrong with them. An agent reading the rules could guess; the tool does not guess.
- **A calculation.** Anything where the agent would otherwise do arithmetic or lookups in its head.
- **A lookup that must be current.** A fact that changes, fetched when asked instead of remembered.

## Poor reasons

- The tool would only return text the guide already holds.
- Nobody can say what a correct result looks like, so nothing can test it.
- It makes the guide look more capable.

## Describe it for someone new

Spell out the inputs and the outputs so the agent can fill them in. Anthropic's advice is to describe a tool the way you would to a new hire. In the Model Context Protocol every tool has a unique name and a JSON Schema for the parameters it expects. Then add one worked example per task in `tests/golden/`: these inputs, this result. The example is what proves the tool does what its description says.
