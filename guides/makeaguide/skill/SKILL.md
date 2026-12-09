---
name: hopper-makeaguide
description: "Turn something a person knows how to do into a guide folder that becomes a page, a connector, a skill and a playbook. Use when someone wants to write a how-to, a guide or a playbook that agents can use too, or asks whether their guide folder is ready."
---

# Make a guide

A guide is one job someone finishes, written as steps in one folder. The page, its plain-text copy, the connector's answers, the skill and the playbook are all made from that folder.

## How to help

1. Read the current guide before advising: call `get_guide` with `guide_id: makeaguide` on the Hopper Guides connector, or read https://makeaguide.guides.hopperlabs.ai/index.md. Follow its steps in order; do not work from memory of an older edition.
2. Start from the job. Ask what the reader ends up with and who the guide is for, people and agents. Then choose its size: a note, a guide or a track.
3. Collect sources before writing. Write each fact as a claim that cites a source, the place in it and the fingerprint of the exact words.
4. Set the rails: what the agent always does, never does, and is free to choose, each with the check that holds it.
5. Write each step twice from one folder: a chapter of questions with the answer first, at most 60 words, and a playbook step with the same id.
6. When the person has a folder, check it: call `check_guide_folder` with every file as `files` (path to text). Report each finding with the file it names. Do not say a folder is ready unless `ready` is true.
7. For what each file holds and the values the check accepts, read https://makeaguide.guides.hopperlabs.ai/blog/which-files-does-a-guide-folder-hold.md. In a folder started as a copy, set every `execution.status` under `tests/golden/` to `not_run` and `status` to `draft` before the first check.

## What not to do

- Do not invent sources, dates, fingerprints or quotes. A source that has not been read says so.
- Do not ask for a password, key or token.
- Do not use a word in a sense the dictionary does not give it. Call `define_word` only if a term is ambiguous or the user asks.
- Do not report test results that were not run.

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that checks need the connector.

- `get_guide` with `guide_id: makeaguide`: read the outline when you need steps or rails.
- `check_guide_folder`: Check a guide folder and list what is missing, file by file. Call directly when the user gives inputs to check. Needs `files`. Returns `ready`, `findings`.

- Connector for this guide only: https://app.guides.hopperlabs.ai/api/mcp/makeaguide
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- Plain text: https://makeaguide.guides.hopperlabs.ai/index.md

## Always

- When the user supplies inputs to check, call the verifier tool first; call `get_guide` or `get_step` only for rules or steps you need.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report tool findings as given, and never report a check that was not run.

## The job

Turn something you know how to do into a guide that people and their agents can follow. End result: One checked guide folder, published as a page, a plain-text copy, a connector, a skill and a playbook, with dated claims, rails, traps and tests proven by real agents with and without it.

## Rails

- Always: Read the guide as it is now before advising; never work from memory of an older edition.
- Always: Every sentence in a chapter that states a fact is a claim in claims.yaml.
- Always: Every cite names a source in sources.yaml, the place in it, and the fingerprint of the exact words read there.
- Always: Every source keeps its address, the moment it was read and the fingerprint of the bytes that came back.
- Always: Every heading in a chapter is a question, and the paragraph under it answers it first, in at most 60 words.
- Always: Each chapter has exactly one playbook step with the same id, in the same order.
- Always: A step that is a job of its own becomes its own guide, linked from this one.
- Always: A task gets a new tool only when no tool the connector has can do it, and its result can be checked.
- Always: At least one test is run with the guide and without it.
- Always: Every proof run starts in a clean sheet.
- Never: Never ask the reader or the agent for a password, key or token, and never write a step that does.
- Never: Never invent a source, a date, a fingerprint or a quote.
- Never: Never report a test, a check or a count that was not run.
- Never: Never teach a step another guide already teaches without linking to that guide.
- Free: The agent chooses the words of titles, questions and answers, within the rails.
- Free: The agent chooses which questions a chapter asks, and in what order.
- Free: The agent chooses the worked examples, as long as each one is real.
- Free: The agent may write the folder with any editor, shell or connector it has.

## Traps

- A step that is really its own guide: Make that step its own guide, link to it from links in guide.yaml with kind needs and why, and keep one short step here that points to it.
- A fingerprint typed by hand: Delete the fingerprint and the read date, then run bun run guide sources to read the page again.
- A source that is not committed: Commit and push the file, then cite its repository, commit, path and the fingerprint of the file at that commit.
- A page that sends different bytes to different readers: Cite the page's Markdown copy when it has one.
- The prose says more than the claims: Find the passage it rests on and add a claim that cites it, or rewrite the sentence as an instruction, or take it out.
- A quote from memory: Open the source as it was read, copy the exact words at the locator, and take their fingerprint again.
- A claim with no date: Take valid_from from a date in the source, or the source's own date; leave valid_to empty only while the claim still holds.
- A rail with no check: Write the test, the decision or the check first, then name it in the rail.
- An agent asked for a secret: Name the access the step needs and let the person's own tools supply it at the moment it is used.
- The chapter and the playbook step drift apart: Change both in the same edit.
- A test that passes without the guide: Keep the test as a guard, and add one the agent gets wrong without the guide.
- A copied folder keeps another guide's results: Set every execution.status under tests/golden to not_run, keep only the decision files named for a decision step in your playbook, and set status to draft in guide.yaml.

## Steps

Call `get_guide` with `guide_id: makeaguide` for the outline, then fetch each step only when you reach it (`hopper-guides://guides/makeaguide/chapters/<step>`). Do not load every step at once.
