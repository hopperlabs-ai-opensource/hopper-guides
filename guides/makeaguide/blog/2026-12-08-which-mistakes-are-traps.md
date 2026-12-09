---
title: "Which mistakes are worth writing down as traps?"
description: "The ones that were made, would be made again, and can be put right. A mistake nobody has made yet is a guess."
published: 2026-12-08
kind: Deciding
view: now
step: traps
order: 1
---

Write down a mistake when it has happened, when it would happen again to someone careful, and when you can say how to put it right. [Step 8](/steps/#traps) keeps these in `traps.yaml`.

## It has happened

A trap comes from something that went wrong: a run that failed, a finding from the check, a question a reader asked twice. A mistake you only imagine is a guess. Guesses fill the file with warnings nobody meets, and the real ones are harder to find among them.

Write the trap the day you see it, while the cause is still plain.

## It would happen again

A slip of the hand is not a trap. A trap is a place where the reasonable choice is the wrong one: the obvious name the app refuses, the command that works here and nowhere else. If a careful newcomer would walk into it, keep it.

## It can be put right

A trap holds four things:

1. A title.
2. The symptom: what you see.
3. The cause: why it happens.
4. The remedy: how to put it right.

Lead with the symptom, in the words the reader will have in front of them, because that is what they search for. If you cannot write the remedy, you have found a bug. Fix it or report it.

## Where it goes

Give each trap the step it belongs to, so a reader meets it at the moment it matters and an agent gets it with that step.

## When a trap should stop being a trap

If the same trap keeps catching people, the step is wrong. Change the step so the mistake cannot be made, or turn the trap into a rail with a check that catches it. Keep it as a trap only when the mistake cannot be designed out.

## Examples do the opposite job

A trap shows what goes wrong. An example shows one small, real thing that went right, kept in `examples/` and listed with the step it shows. A reader who has both knows where the edges are.
