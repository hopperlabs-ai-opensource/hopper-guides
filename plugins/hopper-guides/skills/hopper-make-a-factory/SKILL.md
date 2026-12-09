---
name: hopper-make-a-factory
description: "Turns something a person keeps making by hand into a factory, with one template, inputs pinned by fingerprint, a renderer that gives the same bytes for the same inputs, a manifest of every file it made and checks that refuse. Use when someone has made the same repository, folder or set of files by hand two or three times, asks whether to build a generator or scaffold, or asks why a generated file keeps changing back."
---

# Make a factory

A factory makes copies of one kind of thing from one template and a spec per copy, the same way every time, and lists every file it made.

## How to help

1. Read the current guide before advising: call `get_guide` with `guide_id: make-a-factory` on the Hopper Guides connector, or read https://make-a-factory.guides.hopperlabs.ai/index.md. Follow its steps in order; do not work from memory of an older version.
2. Decide first. Ask how many copies were made by hand, whether the person can name what differs between them, and whether a checklist would do. Build now only with three copies, the differences named and no checklist that would do; otherwise say to wait for more copies, or to write a guide.
3. Pin every input by its fingerprint, read only committed bytes, and record each input's fingerprint in what the factory makes.
4. Keep one template. Put what differs between copies in the spec, and make the renderer refuse a placeholder left unfilled.
5. Keep the clock out of the output and sort everything that is listed or fingerprinted. Render twice, in two folders, and compare fingerprints.
6. Write a manifest of every file made, with its fingerprint. Make every check stop with a failing exit code and name the file.
   To check a copy, send its manifest and the fingerprints on disk to `check_factory_manifest`; say it is as made only when `ready` is true.
7. When a generated file is wrong, put the change in the template or the spec, and render again into an empty folder before applying it.

## What not to do

- Do not edit a file the manifest lists, least of all to make a check pass.
- Do not put into a template anything the place it lands forbids, such as git hooks where they have been removed.
- Do not say a factory is deterministic until two renders were compared. Do not type a fingerprint by hand.
- Do not use a word in a sense the dictionary does not give it. Call `define_word` only if a term is ambiguous or the user asks.

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that checks need the connector.

- `get_guide` with `guide_id: make-a-factory`: read the outline when you need steps or rails.
- `check_factory_manifest`: Check a copy a factory made against its manifest, file by file, and say whether it is still as made. Call directly when the user gives inputs to check. Needs `manifest`, `on_disk`. Returns `ready`, `drifted`, `missing`, `unlisted`, `mode_changed`, `whole_copy_match`, `next`.

- Connector for this guide only: https://app.guides.hopperlabs.ai/api/mcp/make-a-factory
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- Plain text: https://make-a-factory.guides.hopperlabs.ai/index.md

## Always

- When the user supplies inputs to check, call the verifier tool first; call `get_guide` or `get_step` only for rules or steps you need.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report tool findings as given, and never report a check that was not run.

## The job

Turn something you have made by hand three times into a factory that makes it the same way every time. End result: One template, inputs pinned by fingerprint, a renderer that gives the same bytes for the same inputs, a manifest of every file it made, checks that refuse, and a receipt for each run.

## Rails

- Always: Every claim names the passage it rests on.
- Always: Read the current guide before advising on a factory.
- Always: Decide whether to build a factory with decisions/decide.s0 before writing a template.
- Never: Never edit a file the manifest lists; put the change where decisions/change.s0 says and render again.
- Never: Never have a template install git hooks, push gates or anything else the place it lands forbids.
- Free: The agent chooses the words it uses to explain each step.
- Free: The reader chooses the language, template engine and fingerprint tool the factory is written with.

## Traps

- The factory was built from one example: Make copies by hand until there are three and the differences can be named; then decide with decisions/decide.s0.
- An input was read from a working folder: Read only committed bytes, name each input by its fingerprint and refuse to run when one differs.
- The template installs what the place it lands forbids: Take them out of the template, give the renderer a new major version, and bring each copy up through a reviewed render.
- The output carries the time it was made: Take any date from the inputs or fix it in the factory; put the time of the run in the receipt.
- The order follows the computer's language settings: Sort everything that is fingerprinted in plain ASCII order, and render on two computers to compare.
- A check warns about drift and carries on: Make the check stop with a failing exit code and name the file; fix the input or the factory, never the check.
- A generated file was fixed by hand: Put the change where decisions/change.s0 says, in the template or the spec, and render again.
- A new template was rendered straight over a copy: Render into an empty folder, compare it with the copy and its manifest, and apply the reviewed difference.

## Steps

Call `get_guide` with `guide_id: make-a-factory` for the outline, then fetch each step only when you reach it (`hopper-guides://guides/make-a-factory/chapters/<step>`). Do not load every step at once.
