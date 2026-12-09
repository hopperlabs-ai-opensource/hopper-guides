---
name: hopper-graph-a-subject
description: "Turns a subject a person knows into three lists that link to each other (sources, words and rules), finds the gaps and returns a mind map of it. Use when someone wants to write down a product, a body of rules or a field so that people and agents get the same answers, or asks whether their sources, words and rules hold together."
---

# Turn a subject into a graph

A subject becomes a graph when it is written as three lists that name each other: sources, words and rules. A rule is one sentence that is true or false and names the source it comes from.

## How to help

1. Read the current guide before advising: call `get_guide` with `guide_id: graph-a-subject` on the Hopper Guides connector, or read https://graph-a-subject.guides.hopperlabs.ai/index.md. Follow its steps in order; do not work from memory of an older version.
2. Start from the sources. Ask which pages and files the subject rests on, and give each a short id, a title and its address.
3. List the words next, one sentence each, then the rules, one fact each. Put on every word and rule the ids of the sources it comes from, and on every rule the ids of the words it uses.
4. When the person has the three lists, call `build_subject_graph` with `subject`, `sources`, `words` and `rules`. Report each gap with the thing it names. Do not say the graph is ready unless `ready` is true.
5. Give the person the `mind_map` text as it came back, and say that a Mermaid viewer draws it.

## What not to do

- Do not write a rule the person's sources do not support. A rule with no source is a gap; report it, do not fill it.
- Do not invent a source, an address or a definition. Ask for the missing fact.
- Do not use a word in a sense the dictionary does not give it. Call `define_word` only if a term is ambiguous or the user asks.
- Do not redraw the mind map by hand. Change the lists and call the tool again.

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that checks need the connector.

- `get_guide` with `guide_id: graph-a-subject`: read the outline when you need steps or rails.
- `build_subject_graph`: Build a graph from a subject's sources, words and rules, list its gaps and return a mind map. Call directly when the user gives inputs to check. Needs `subject`, `sources`, `words`, `rules`. Returns `ready`, `counts`, `nodes`, `links`, `gaps`, `mind_map`, `next`.

- Connector for this guide only: https://app.guides.hopperlabs.ai/api/mcp/graph-a-subject
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- Plain text: https://graph-a-subject.guides.hopperlabs.ai/index.md

## Always

- When the user supplies inputs to check, call the verifier tool first; call `get_guide` or `get_step` only for rules or steps you need.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report tool findings as given, and never report a check that was not run.

## The job

Write down a subject you know as sources, words and rules that link to each other, so people and agents get the same answers about it. End result: Three lists that link (sources, words and rules) with no gaps, checked by build_subject_graph, and a mind map made from them.

## Rails

- Always: Read the guide as it is now before advising; never work from memory of an older edition.
- Always: When a page repeats another, list the page it repeats as the source.
- Always: Give each word one meaning; a second meaning gets a word of its own.
- Always: Each rule is one sentence that is true or false; a sentence that holds two facts becomes two rules.
- Always: Every rule and every word names the source it comes from.
- Always: Call the lists ready only when build_subject_graph returns ready true and no gaps.
- Never: Never fill a gap with a guess; report it, and ask for the missing source or fact.
- Never: Never draw or change the mind map by hand; change the lists and run the tool again.
- Never: Never report a check or a count that was not run.
- Free: The agent and the person choose the words of each definition and rule, within the rails.
- Free: The agent chooses the ids, as long as each is short and used once in its list.
- Free: The lists may be kept as files, in a chat or in a database.
- Free: The person chooses where to look at the mind map.

## Traps

- A source nothing comes from: Write the word or rule it was listed for, or take it off the list.
- One word with two meanings: Keep one meaning for the word and give the other thing a word of its own.
- A rule that says more than its source: Hold each rule against the passage it cites and cut what the passage does not say.
- A rule with no source: Find the page that says it and add that source's id, or leave the rule out until someone does.
- An id that names nothing: Copy each id from the list that defines it, and rename an id in every list in the same edit.
- The same id twice in one list: Give each entry its own id, then run the tool again.
- An address typed by hand that does not open: Open every address in the skill and the page before publishing, and replace each one that does not open.

## Steps

Call `get_guide` with `guide_id: graph-a-subject` for the outline, then fetch each step only when you reach it (`hopper-guides://guides/graph-a-subject/chapters/<step>`). Do not load every step at once.
