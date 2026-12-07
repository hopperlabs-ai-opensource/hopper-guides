# Pin every input

## What does a factory read?

A template, a spec that says what this copy is, and nothing else that can change unseen.

Hopper's product renderer reads one blueprint and one template, `incubator.template:hopper-product-v1`. The Workforce renderer compiles from a catalog of roles, which its rules call the genome. The guide kit reads a guide folder: `guide.yaml`, chapters, questions, sources, tasks and tests.

## What does pinning an input mean?

Naming it by its fingerprint, and refusing to run when the bytes differ.

This site checks every package archive it builds with against the fingerprint written in `inputs.json`. When one does not match, it stops with "Archive differs from its pin".

## Where are the fingerprints written down?

In what the factory makes, so every copy says what it was made from.

The product renderer writes the template's and the blueprint's fingerprints into `.hopper-generation.json`. Each Workforce role pack records the fingerprints of its role, its map and its overlay in `catalog/factory-source.json`.

## What should never be an input?

Anything that can change without a commit: unsaved edits, installed packages, the state of a running program.

Hopper's shell-app factory reads only committed template bytes. Uncommitted edits, installed dependencies and runtime state are not copied.
