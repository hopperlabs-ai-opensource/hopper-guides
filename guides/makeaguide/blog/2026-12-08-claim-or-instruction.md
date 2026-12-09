---
title: "What counts as a claim, and what is only an instruction?"
description: "A sentence that can be true or false is a claim and needs a source and dates. An instruction is neither."
published: 2026-12-08
kind: Deciding
view: now
step: claims
order: 1
---

A claim is a sentence in a chapter that is true or false. Every such sentence is kept in `claims.yaml` with the passage it rests on. An instruction is not a claim: "Write the job in one sentence" is neither true nor false, so it needs no source. [Step 4](/steps/#claims) is where claims are written.

## Why separate them

Because they go out of date differently. An instruction is yours: it changes when you change your mind. A claim belongs to the world: it changes when the source changes, whether or not you notice. Keeping claims apart means that when a source changes you know exactly which sentences to read again.

## What a claim holds

- Its words.
- The step it belongs to.
- The dates it holds: the day it became true, from a date in the source or the source's own date, and the day it stopped, left empty while it still holds.
- Where it comes from: the source, the place in it, and the fingerprint of the exact words quoted.

The day you wrote it is not typed in. It comes from git.

## The test for a sentence

Ask whether someone could show it to be wrong. "The specification recommends keeping a skill's instructions under 5000 tokens" could be wrong, so it is a claim and cites the specification. "Keep the skill short" could not be wrong, so it is an instruction.

A sentence that mixes the two should be split. The claim gets its source; the instruction stands on your say-so.

## When a source changes

Read again every claim that cites it. Fix the claim, or give it the day it stopped holding. Do not delete it: a reader who acted on the old sentence should be able to see when it stopped being true.
