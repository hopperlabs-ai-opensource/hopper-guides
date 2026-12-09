---
title: "How tight should a rule for an agent be?"
description: "As tight as a mistake is costly: exact where there is one safe way, loose where many ways work, and never without a check."
published: 2026-12-08
kind: Deciding
view: now
step: rails
order: 1
---

As tight as a mistake is costly. Where there is only one safe way forward, say exactly what to do. Where many paths lead to a good result, give direction and leave the rest to the agent. Anthropic's advice for skills says the same.

In a guide these rules are called rails, and they live in `rails.yaml`. [Step 5](/steps/#rails) is the step that sets them.

## A rail is three things

1. What the agent always does, or never does, while it follows the guide.
2. Why it matters.
3. The check that holds it.

The third is the one people leave out. A rail with no check is a wish: nothing notices when it is broken. A check can be one the kit runs, a test in `evals.yaml`, a decision in `decisions/`, or the sandbox the guide is proven in. If you cannot name what would catch the mistake, you do not have a rail yet.

## Say what is free, too

Everything the rails do not hold is the agent's to judge. Write the main freedoms down as `free`, so the agent knows where its own judgment is wanted: the words, the examples, the order of the questions. An agent that is told only what it must not do tends to treat everything as forbidden, and the result reads like a form.

## Too many rails is its own mistake

Each rail costs attention on every run. Keep the ones where a miss is expensive and can be caught, and turn the rest into direction. If a rule exists only because you would have done it differently, it is a preference: put it under `free`, or drop it.
