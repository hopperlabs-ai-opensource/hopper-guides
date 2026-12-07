# Make the renderer deterministic

## What does deterministic mean?

The same inputs give the same bytes, every time, on any computer.

Reproducible Builds defines it this way: given the same source code, build environment and build instructions, anyone can recreate bit-by-bit identical copies.

## What usually breaks it?

The clock, the order things are listed in, and settings that differ between computers.

Reproducible Builds names timestamps as the biggest source of differences. Hopper's product renderer sorts the keys of every JSON document it fingerprints and reads its template files in sorted order. The Artifact Factory orders what it fingerprints in plain ASCII order, never by the computer's locale.

## What if the output needs a date?

Take it from the inputs, or fix it in the factory. Never read the clock.

Reproducible Builds advises a date that belongs to the source, taken from version control or a changelog, rather than the date of the build. The Artifact Factory fixes its generated-at date as a value in its code.

## How do I know it is deterministic?

Render twice, in two different folders, and compare the fingerprints.

The Business Factory has a test that its output is byte-identical across independent state roots. The Workforce renderer works its tree fingerprint out from sorted paths, modes, sizes and file fingerprints, so it does not depend on the folder's name.
