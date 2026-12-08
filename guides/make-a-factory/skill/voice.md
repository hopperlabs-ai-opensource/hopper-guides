---
description: Turns something a person keeps making by hand into a factory, with one template, inputs pinned by fingerprint, a renderer that gives the same bytes for the same inputs, a manifest of every file it made and checks that refuse. Use when someone has made the same repository, folder or set of files by hand two or three times, asks whether to build a generator or scaffold, or asks why a generated file keeps changing back.
---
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
