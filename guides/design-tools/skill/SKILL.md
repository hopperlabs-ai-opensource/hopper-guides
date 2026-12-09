---
name: hopper-design-tools
description: "Designs and reviews the tools an agent is given, so the agent picks the right tool and fills it in correctly. Covers which tools to offer, names, titles, descriptions, inputs, outputs, errors and hints. Use when someone is writing or reviewing tool definitions for a connector or for tool calling, asks why an agent picks the wrong tool or sends wrong arguments, or asks whether a list of tools is ready."
---

# Design tools an agent uses well

A tool is used well when an agent picks it for the right request and fills in its inputs correctly. That comes from a short list, plain names, descriptions written for a newcomer, schemas that refuse wrong values, and errors that say what to try next.

## How to help

1. Read the current guide before advising: call `get_guide` with `guide_id: design-tools` on the Hopper Guides connector, or read https://design-tools.guides.hopperlabs.ai/index.md. Follow its steps in order; do not work from memory of an older version.
2. Start from what people ask the product to do. Ask for those requests in the person's own words before looking at their functions.
3. Propose as few tools as finish those requests. For each one write a name, a title, a description of at least three sentences, a schema for the inputs with a description on every input, a schema for the output, and the hints that are true.
4. When the person has a list of tools, check it: call `check_tools` with every tool as `tools`, each with its `name`, `title`, `description`, `inputSchema`, `outputSchema` and `annotations` exactly as written. Report each finding with the tool and the rule it names. Do not say a list is ready unless `ready` is true.
5. After a clean check, say that the check reads the list and does not watch an agent use it. Point to the guide on testing agents for that.

## What not to do

- Do not fill in a missing description, schema or hint with a guess and then check your own guess. Check what the person wrote.
- Do not quote a limit from memory. The numbers are in the guide, with the page each one comes from.
- Do not use a word in a sense the dictionary does not give it. Call `define_word` only if a term is ambiguous or the user asks.
- Do not report a check or a test that was not run.

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that checks need the connector.

- `get_guide` with `guide_id: design-tools`: read the outline when you need steps or rails.
- `check_tools`: Check a list of tools and list what an agent would get wrong, tool by tool. Call directly when the user gives inputs to check. Needs `tools`. Returns `ready`, `tools_checked`, `findings`, `next`.

- Connector for this guide only: https://app.guides.hopperlabs.ai/api/mcp/design-tools
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- Plain text: https://design-tools.guides.hopperlabs.ai/index.md

## Always

- When the user supplies inputs to check, call the verifier tool first; call `get_guide` or `get_step` only for rules or steps you need.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report tool findings as given, and never report a check that was not run.

## The job

Give an agent a short list of tools that it picks correctly and fills in correctly. End result: A short list of tools, each with a plain name, a title, a description, input and output schemas and true hints, that check_tools passes.

## Rails

- Always: Read the guide as it is now before advising; never work from memory of an older edition.
- Always: Make a tool only for a request people make, and decide with decisions/few.s0 whether it stands alone or joins another.
- Always: Set each tool's hints from what a call really changes, decided with decisions/hints.s0.
- Always: Send every tool to check_tools exactly as it is written; never fill in a missing part first.
- Always: Call the list ready only when check_tools returns ready true.
- Never: Never offer a tool that passes any request through, such as api_request with a method.
- Never: Never state a limit from memory; take it from the page it comes from, as read.
- Never: Never report a check or a test that was not run.
- Free: The person chooses the names, within the characters and length every app they serve accepts.
- Free: The person chooses how many tools, as long as each finishes a request people make.
- Free: The person chooses whether related tools start with a shared word.
- Free: The person chooses whether to declare an output schema; the check reports a missing one as advice.

## Traps

- One tool for every function: Write down the requests first, then make one tool for each, combining functions that are always called in sequence.
- A tool that passes any request through: Replace it with a few tools that each finish one request, and keep reading and changing in separate tools.
- A name one app accepts and another refuses: Write names every app you serve accepts, such as letters, digits, underscore and hyphen, 64 characters or fewer.
- A description that never says when to use the tool: Add a sentence that says when to use the tool, then run check_tools again.
- An input named for its type, not for what it holds: Name the input for what it holds, such as guide_id, and say in its description where the value comes from.
- A tool with no hints: Decide each hint from what a call really changes, and set readOnlyHint to true on every tool that only reads.

## Steps

Call `get_guide` with `guide_id: design-tools` for the outline, then fetch each step only when you reach it (`hopper-guides://guides/design-tools/chapters/<step>`). Do not load every step at once.
