---
name: hopper-test-agents
description: "Tests whether agents use a connector, a skill or a guide correctly, with the guide and without it, and compares agents and setups on a scoreboard. Use when someone asks which agent does best with their tools, whether their guide actually helps, how to test with real agents in a clean sheet, how to run an agent with nobody typing, or whether one recorded run passed."
---

# Test which agent does best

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

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that checks need the connector.

- `get_guide` with `guide_id: test-agents`: read the outline when you need steps or rails.
- `score_run`: Grade one recorded run against what its test says must be true, and name each thing that failed. Call directly when the user gives inputs to check. Needs `expected`, `calls`. Returns `passed`, `checks`, `calls`, `tool_errors`, `seconds`, `next`.

- Connector for this guide only: https://app.guides.hopperlabs.ai/api/mcp/test-agents
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- Plain text: https://test-agents.guides.hopperlabs.ai/index.md

## Always

- When the user supplies inputs to check, call the verifier tool first; call `get_guide` or `get_step` only for rules or steps you need.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report tool findings as given, and never report a check that was not run.

## The job

Find out which agent, set up which way, does your tasks right, and whether your guide is what helped. End result: Tests in people's words, run clean with and without the guide, a transcript and a grade for every run, and a scoreboard by agent and way, failures included.

## Rails

- Always: Read the guide as it is now before advising; never give an agent's command from memory.
- Always: Each test is a person's own request, with the tool expected and the facts its result must hold.
- Always: Every run starts in a clean sheet, with only the connectors its test allows.
- Always: At least one test is run with the guide and without it.
- Always: Run a test without the guide only when a rule in the test can judge its answer.
- Always: Grade a run on what it produced, against what the test says must be true.
- Never: Never ask anyone for a password, key or token, or put a sign-in in a request, transcript or receipt.
- Never: Never fail a right result over its wording, its formatting or an extra call.
- Never: Never report a score, a count or a ranking that was not run.
- Never: Never invent a source, a date, a fingerprint or a quote.
- Free: The person chooses which agents and ways to compare, and how many times each test runs.
- Free: The person chooses the tasks, each a request a real person made.
- Free: The agent chooses the words of its advice and of the scoreboard's notes.
- Free: The agent may use any shell, container tool or connector it has.

## Traps

- A test that grades the wording: Compare one field with one value, such as /items not empty or /ready equals true.
- One run trusted as the answer: Run each test more than once, three times to start, and show passed out of run.
- Your own setup leaks into the run: Start each run in an empty folder with --strict-mcp-config or --ignore-user-config, switch off the account's apps where the agent allows it, and say in the receipt what could not be kept out.
- The connector was not ready: Make the connector required for the run.
- A run that waits for a person: Name the tools that may run in --allowedTools (Claude Code) or set approval_policy="never" (Codex), and keep full access for a container.
- A sign-in in a transcript: Mount the sign-in read-only and never put it in a request.
- The right answer by another tool: Decide what the test is for.

## Steps

Call `get_guide` with `guide_id: test-agents` for the outline, then fetch each step only when you reach it (`hopper-guides://guides/test-agents/chapters/<step>`). Do not load every step at once.
