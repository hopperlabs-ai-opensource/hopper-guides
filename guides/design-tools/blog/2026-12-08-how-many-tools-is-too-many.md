---
title: "How many tools is too many?"
description: "There is no hard limit. Offer as few as finish the requests people make, and count from requests, not from your functions."
published: 2026-12-08
kind: Deciding
view: now
step: few
order: 1
---

There is no hard limit. OpenAI suggests fewer than 20 tools available at the start of a turn, and calls that a soft suggestion. Anthropic's article on writing tools for agents says more tools do not always lead to better outcomes. Offer as few as finish the requests people make.

[Keep the list short](/steps/#few) is the step.

## Count from requests, not from functions

The usual way to get too many is to make one tool for each function the product has. Anthropic's article calls tools that only wrap existing functions a common error. The sign is an agent that calls several tools in a row to finish one request.

Write down the requests first. Then make one tool for each, combining functions that are always called in sequence. [Start from what people ask](/steps/#jobs) is the step.

## One tool that takes anything is not fewer tools

A tool such as `api_request`, with a method or a path as its input, makes the list short and leaves every choice to the agent. Claude's connector directory rejects such a tool, and its checklist of the most common reasons for rejection starts with it. Replace it with a few tools that each finish one request, and keep reading and changing in separate tools.

## What we saw on our own guides

We ran the same 35 tests against two setups: one connector holding every guide's tools, and one holding a single guide's. Each cell is out of 105 runs, on 2026-12-06.

- **Claude Code:** 89 passed with every guide's tools, 81 with one guide's.
- **Codex:** 55 passed with every guide's tools, 77 with one guide's.

Codex picked the right tool more often with fewer in front of it. Claude Code went the other way. Two agents, one day, one set of tests: run your own before you decide how many tools to put behind one address.
