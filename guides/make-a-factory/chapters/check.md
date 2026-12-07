# Make the checks refuse

## What should a check do when something is wrong?

Stop, and name the file. A warning scrolls past; a refusal cannot.

Hopper's product renderer will not provision over a file whose bytes differ from its manifest, and says which one: "Renderer-owned bytes have drifted". It also refuses a repository holding files its manifest does not list. The guide kit's check ends with a failing exit code when a guide is invalid.

## What else should a factory refuse?

To write over something it did not make.

The guide kit's `new` refuses a folder that already exists: author edits are never overwritten. The Factory App will not assemble over an existing folder either.

## Can a check look without changing anything?

Yes, and that is the first one to run.

The product renderer's `reconcile` inspects the files it manages and reports drift, or an upgrade, without changing anything.

## How do I check a copy against its manifest?

Send the manifest and the fingerprints of the files on disk to `check_factory_manifest`, and say the copy is as made only when it answers ready.

This guide's connector has that tool. It names each file that drifted, is missing, is not listed or changed mode; it reads only what it is sent and changes nothing. Hopper's product renderer fingerprints a whole copy, its renderedTreeDigest, from each file's path, fingerprint and mode, in order. The tool works the fingerprint out the same way, so a generation record's can be compared too.

## What if a check refuses something that looks fine?

Fix the input or the factory, never the check.

The guide kit's rule: a missing receipt, fingerprint or reason is a finding, never a pass, and a check is not loosened to let a guide through.
