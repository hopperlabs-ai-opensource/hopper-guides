# Collect your sources

## What counts as a source?

A page or file you would send someone to check a sentence: a specification, the maker's own documentation, or a file in a repository at a named commit. A post that repeats the specification is not a source; the specification is.

Collect them before you write a step, so every sentence you write has something to rest on.

## How is a source kept?

With its address, the moment it was read, and a fingerprint of the exact bytes that came back. In this repository, one command reads every source that has no fingerprint yet and writes its date and fingerprint into `sources.yaml`:

```sh
bun run guide sources
```

Never type a fingerprint by hand.

## What about a file in your own repository?

Name its repository, the commit and the path, and take the fingerprint of the file at that commit. Commit and push a file before you cite it.
