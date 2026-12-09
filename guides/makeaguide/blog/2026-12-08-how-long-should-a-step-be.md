---
title: "How long should a step be?"
description: "Long enough to finish one thing and check it. When a step needs its own sources and tests, it is a guide."
published: 2026-12-08
kind: Deciding
view: now
step: steps
order: 1
---

A step is as long as it takes to finish one thing and be able to tell it worked. That is a size in work done. A step can be three lines or thirty. [Step 6](/steps/#steps) is where the steps are written.

## One step, one result

At the end of a step the reader has something they did not have before: a file, a decision, a command that returned what it should. If you cannot name that thing, the step is a paragraph of advice. Fold it into the step it advises.

If you can name two things, there are two steps.

## Inside the step

Each heading is a question the reader has at that moment, and the paragraph under it answers the question before it says anything else. The kit's check holds that first answer to 60 words. Detail comes after it, for the reader who needs it.

Three or four questions is usual. A step with one may belong to its neighbour. A step with eight is carrying something else.

## When a step is really a guide

Three signs, any one of them:

- It has grown past the others.
- It needs sources and tests of its own.
- Its title wants an "and".

Make it a guide of its own. Link to it from `links` in `guide.yaml` with kind `needs` and the reason, and keep one short step here that points to it.

## The agent's copy is shorter

The same step in `playbook.json` has an id, a title, a kind and an instruction, plus the command to run and how to tell it worked, wherever there is one. An agent needs what to do and how to know it is done. The explanation stays in the chapter, where a person can read it and the agent can fetch it when it wants the reason.

## How many steps

Count them when you are done. Past nine, look for the step that is really its own guide. With two or three and nothing to check, it is probably a note.
