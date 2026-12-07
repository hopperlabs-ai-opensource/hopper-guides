# Version every release

## Should plugin.json set a version?

Only if you will raise it on every release.

If `plugin.json` sets a version and later commits leave it alone, `claude plugin update` says the plugin is already at the latest version and people keep the old copy. Claude Code's documentation gives two ways out: raise `version` on every release, or leave it out in a git-hosted marketplace so the commit SHA is used.

## What does Claude Code check about it?

Nothing about its form. Claude Code does not check `version` against semver; setting it pins the plugin to that version until it changes. When `plugin.json` and the marketplace entry both set one, `plugin.json` wins and `claude plugin validate` warns.

## What happened to Hopper's version?

It stood still at first, and now changes with what the plugin holds.

Hopper's `plugin.json` said `0.1.0` at the public repository's first commit, and across its first three commits it changed its homepage twice and stayed at `0.1.0`. The build now makes the version from the guides repository's `package.json` and a fingerprint of everything the plugin root holds, such as `0.1.0+` and twelve hex digits. A change to a skill, the connector entry, the plugin's README or the manifest gives a new version; nothing else does.

## When do I tag a release?

When other plugins declare a version range on yours: those ranges resolve against git tags. For OpenAI's directory, use an explicit semantic version for submission and updates.

## Can I rename a published plugin?

No. People install, enable and configure a plugin by `name@marketplace`, so a renamed plugin is a different plugin to every existing install. Keep the name; a `renames` entry in the marketplace moves existing installs, and `displayName` changes the label.

## How do I decide?

Run `decisions/version.s0`. Leave the version out only in a git-hosted marketplace, with no OpenAI submission and no promise to raise it; otherwise set it and raise it on every release. Tag releases when other plugins declare a range on yours.
