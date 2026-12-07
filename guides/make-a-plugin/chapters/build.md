# Build it from its sources

## Why build the plugin instead of writing it?

So the plugin cannot disagree with what it was made from. Hopper's plugin is built from the published guides into a folder outside the guides repository, which is then pushed to the public repository, and the same guides give the same bytes.

## What does Hopper's build write?

Every file. It copies each guide's `SKILL.md` into the plugin's `skills` folder, writes `plugin.json`, `.mcp.json`, the plugin's `README.md` and both marketplace files itself, and writes `skills.lock.json` with the SHA-256 of every file it wrote.

## What does it read?

One commit. Hopper's public repository is written from one commit of the guides repository after each release, reading only what that commit holds and never the working tree, and it is never edited there.

## What stops a hand edit?

The build, and a notice. The build replaces everything it owns in the output folder and leaves only the `.git` folder alone. The public repository's README names the commit it was made from, says `manifest.json` lists every file with its SHA-256, and says not to edit it there.

## How do I build my own?

As a small factory: one script, inputs from one commit, the same bytes each time, and a list of every file it wrote. The guide Make a factory has those steps.
