---
title: "How do you know a guide helps an agent?"
description: "Run the same test with the guide and without it, from a clean sheet. A high score alone proves nothing."
published: 2026-12-08
kind: Proving
view: now
step: prove
order: 1
---

Run the same test twice, once with the guide and once without it, and compare. A high score on its own does not show the guide helped, because the agent might have done as well with nothing. In `evals.yaml` such a test is marked `baseline: true`. [Step 9](/steps/#prove) covers it.

## Start from a clean sheet

A clean sheet is a run that starts fresh: a new empty folder, only the connectors the test allows, and none of your own settings. Your own machine is the worst place to judge a guide, because your agent already knows your project, your files and your habits. Every agent run on this site starts in an empty folder with only the connectors its way allows.

## What the tests hold

Requests in a person's words, each with what must be true of the result. The kit's check asks for at least five. Add a browser task as well, where an agent acts as a person on the page.

Write the request the way someone would actually ask it, not the way the guide phrases it. A test that repeats the guide's own headings measures whether the agent can find a heading.

## How the agent gets the guide matters

The same guide can reach an agent as a plain address, a skill, or a connector with tools, and the results differ. This guide's own numbers are on its [first page](/): 35 tests, 630 runs. Claude Code with every tool passed 89 of 105, Codex with one guide's tools 77 of 105, and either agent given only the address 6 of 105 at most. So test each way you offer, and say which way a score belongs to.

## When it is ready

When the check has nothing to say. Anywhere outside this repository, send the folder's files to `check_guide_folder` on this guide's connector.
