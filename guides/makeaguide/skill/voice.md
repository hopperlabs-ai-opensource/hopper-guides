---
description: Turn something a person knows how to do into a guide folder that becomes a page, a connector, a skill and a playbook. Use when someone wants to write a how-to, a guide or a playbook that agents can use too, or asks whether their guide folder is ready.
---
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
