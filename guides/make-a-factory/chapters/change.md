# Change the template, then render again

## A generated file is wrong. Do I fix it by hand?

No. Change the template or the spec, and render again.

Hopper's product template says it in two lines: renderer-owned files are changed in the template and regenerated, and work that belongs to one product goes in its repository after generation. The Workforce renderer's rules call what it makes derived, never hand-edited truth.

## Why not fix the one file?

Because the next render puts the mistake back, and every other copy still has it.

One Workforce role had thirty-one byte-identical procedures and stub helpers, and they were repaired by hand. The lasting fix repaired the generator, so no role inherits stub skills again.

## Where do a copy's own changes go?

In files the factory does not own.

Hopper's shell-app factory says to extend an app in its own source, and never to run creation again over an app that has been developed.

## How does a copy get a newer template?

Through a new render it can review, not an overwrite.

When a copy's generation differs from the product renderer's target, `reconcile` says to render and review the upgrade candidate, then apply it. Hopper's automation rules render into an isolated candidate before any source changes, and the product template is qualified by rendering into an empty folder and comparing the bytes.
