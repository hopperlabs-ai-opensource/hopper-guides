---
name: hopper-makeaguide
description: "Turn something a person knows how to do into a guide folder that becomes a page, a connector and a skill. Use when someone wants to write a how-to, a guide or a playbook that agents can use too, or asks whether their guide folder is ready."
---

# Make a guide

A guide is one job someone finishes, written as numbered steps in one folder. The page, its plain-text copy, the connector's answers and the skill are all made from that folder.

## How to help

1. Read the current guide before advising: call `get_guide` with `id: makeaguide` on the Hopper Guides connector, or read https://guides.hopperlabs.ai/guides/makeaguide.md. Follow its steps in order; do not work from memory of an older version.
2. Start from the job. Ask what the reader ends up with, and write the title, the one-sentence description and the audience first.
3. Collect sources before writing steps. A source is a page or file the reader can open to check a claim.
4. Write each step as questions with the answer in the first sentence, at most 60 words.
5. When the person has a folder, check it: call `check_guide_folder` with every file as `files` (path to text). Report each finding with the file it names. Do not say a folder is ready unless `ready` is true.

## What not to do

- Do not invent sources, dates or fingerprints. A source that has not been read says so.
- Do not use a word in a sense the dictionary does not give it. Look a word up with `define_word`.
- Do not report test results that were not run.

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that the checks need the connector.

- `get_guide` with `id: makeaguide`: read the guide as it is now. Do this first.
- `check_guide_folder`: Check a guide folder and list what is missing, file by file. Needs `files`. Gives back `ready`, `findings`.

- Connector for this guide only: https://app.makeaguide.guides.hopperlabs.ai/api/mcp/makeaguide
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- The guide as plain text: https://app.makeaguide.guides.hopperlabs.ai/guides/makeaguide.md

## Always

- Read the guide before advising. It changes; do not work from memory of an older version.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report a tool's findings as it gave them, and never report a test or a check that was not run.
