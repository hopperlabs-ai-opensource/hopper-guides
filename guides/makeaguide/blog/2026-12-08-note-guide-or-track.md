---
title: "Note, guide or track: which size is it?"
description: "A note fits on one screen, a guide has steps an agent should follow and check, a track is several guides in order."
published: 2026-12-08
kind: Deciding
view: now
step: size
order: 1
---

Pick by what the reader has to do, not by how much you know.

- **A note** when the answer fits on one screen and has no steps to check.
- **A guide** when the job has steps an agent should follow and check.
- **A track** when the job is several guides done in order.

The answer is written as `size` in `guide.yaml`, and the choice is kept as a small decision file, so a program can check it instead of someone's taste. [Step 2](/steps/#size) shows the file.

## The usual mistake is a guide that is really a track

A guide grows one step at a time until one of its steps is a job of its own. The sign is the step count: past nine steps, look for the step that is its own job. Make that step its own guide, then link to it from `links` in `guide.yaml`, with the kind of link and why.

Splitting helps the agent as much as the person. A guide has a budget in `guide.yaml`: the tokens of its answer to an agent, the tokens of its skill, and the minutes the job should take. The Agent Skills specification recommends keeping a skill's instructions under 5000 tokens. A guide that covers three jobs spends that budget on two jobs the agent did not ask about.

## The other mistake is a guide that is really a note

If there is nothing to check at the end, there are no steps, only an answer. Write the answer. A note is not a lesser thing: it is the right size for a fact, a definition or a single decision.

## A quick test

Say the job in one sentence and say what the person holds at the end. If you need "and then" to finish the sentence, count the "and then"s: none is a note, a few are a guide, and several that each end in something of their own are a track.
