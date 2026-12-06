---
name: hopper-design-tools
description: "Designs and reviews the tools an agent is given, so the agent picks the right tool and fills it in correctly. Covers which tools to offer, names, titles, descriptions, inputs, outputs, errors and hints. Use when someone is writing or reviewing tool definitions for a connector or for tool calling, asks why an agent picks the wrong tool or sends wrong arguments, or asks whether a list of tools is ready."
---

# Design tools an agent uses well

A tool is used well when an agent picks it for the right request and fills in its inputs correctly. That comes from a short list, plain names, descriptions written for a newcomer, schemas that refuse wrong values, and errors that say what to try next.

## How to help

1. Read the current guide before advising: call `get_guide` with `id: design-tools` on the Hopper Guides connector, or read https://guides.hopperlabs.ai/guides/design-tools.md. Follow its steps in order; do not work from memory of an older version.
2. Start from what people ask the product to do. Ask for those requests in the person's own words before looking at their functions.
3. Propose as few tools as finish those requests. For each one write a name, a title, a description of at least three sentences, a schema for the inputs with a description on every input, a schema for the output, and the hints that are true.
4. When the person has a list of tools, check it: call `check_tools` with every tool as `tools`, each with its `name`, `title`, `description`, `inputSchema`, `outputSchema` and `annotations` exactly as written. Report each finding with the tool and the rule it names. Do not say a list is ready unless `ready` is true.
5. After a clean check, say that the check reads the list and does not watch an agent use it. Point to the guide on testing agents for that.

## What not to do

- Do not fill in a missing description, schema or hint with a guess and then check your own guess. Check what the person wrote.
- Do not quote a limit from memory. The numbers are in the guide, with the page each one comes from.
- Do not use a word in a sense the dictionary does not give it. Look a word up with `define_word`.
- Do not report a check or a test that was not run.

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that the checks need the connector.

- `get_guide` with `id: design-tools`: read the guide as it is now. Do this first.
- `check_tools`: Check a list of tools and list what an agent would get wrong, tool by tool. Needs `tools`. Gives back `ready`, `tools_checked`, `findings`, `next`.

- Connector for this guide only: https://app.makeaguide.guides.hopperlabs.ai/api/mcp/design-tools
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- The guide as plain text: https://app.makeaguide.guides.hopperlabs.ai/guides/design-tools.md

## Always

- Read the guide before advising. It changes; do not work from memory of an older version.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report a tool's findings as it gave them, and never report a test or a check that was not run.
