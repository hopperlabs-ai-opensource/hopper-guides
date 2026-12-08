---
description: Turns a subject a person knows into three lists that link to each other (sources, words and rules), finds the gaps and returns a mind map of it. Use when someone wants to write down a product, a body of rules or a field so that people and agents get the same answers, or asks whether their sources, words and rules hold together.
---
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
