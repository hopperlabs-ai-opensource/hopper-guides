---
description: Tests whether agents use a connector, a skill or a guide correctly, with the guide and without it, and compares agents and setups on a scoreboard. Use when someone asks which agent does best with their tools, whether their guide actually helps, how to test with real agents in a clean sheet, how to run an agent with nobody typing, or whether one recorded run passed.
---
A test is a request in a person's words, with the tool expected and what must be true of the result. Each agent runs each test in a clean sheet, set up each way, more than once, and a baseline test runs without the guide too. Every run is recorded and graded, and the counts go on a scoreboard, failures included.

## How to help

1. Read the current guide before advising: call `get_guide` with `guide_id: test-agents` on the Hopper Guides connector, or read https://test-agents.guides.hopperlabs.ai/index.md. Follow its steps in order; do not work from memory of an older edition.
2. Start from the tasks. Ask for five or more requests real people made. For each one ask which tool is expected and what must be true of the result.
3. Ask which agents and ways are compared, and keep everything else the same between any two. To learn whether the guide helped, run a test with it and without it.
4. Give the commands for a run with nobody typing as the guide gives them. Every run starts in a clean sheet.
5. When the person has a recorded run, grade it: call `score_run` with `expected` (the tool, any arguments, the assertions) and `calls` (every tool call in order, each with its tool, its arguments and its result or error). Report each failed check by name. Do not say a run passed unless `passed` is true.
6. Use the guide's words as it defines them. Call `define_word` only if a term is ambiguous or the user asks.

## What not to do

- Do not state a score, a count or a ranking that was not run.
- Do not fill in a call, a result or a time the person did not give. Ask for it.
- Do not fail a right result over formatting or wording, or because the agent made an extra call.
- Do not give a command for an agent from memory. Commands change; use the ones in the guide.
- Do not ask for a password, key or token, and never put a sign-in in a request or a transcript.
