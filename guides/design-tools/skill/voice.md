---
description: Designs and reviews the tools an agent is given, so the agent picks the right tool and fills it in correctly. Covers which tools to offer, names, titles, descriptions, inputs, outputs, errors and hints. Use when someone is writing or reviewing tool definitions for a connector or for tool calling, asks why an agent picks the wrong tool or sends wrong arguments, or asks whether a list of tools is ready.
---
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
