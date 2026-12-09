# Prove it in a clean sheet

## Does the guide help?

Run the same test with the guide and without it, and compare. Mark such a test `baseline: true` in `evals.yaml`. A high score alone does not show the guide helped, because the agent might do as well without it.

## What is a clean sheet?

A run that starts fresh: a new empty folder, only the connectors the test allows, and none of your own settings. Every agent run on this site starts in an empty folder with only the connectors its way allows. Claude Code's own plugin tests also start each run fresh and isolated.

## What should the tests hold?

Requests in a person's words, each with what must be true of the result. The kit's check asks for at least five. Add a browser task as well, where an agent acts as a person on the page.

## When is it ready to publish?

When the check has nothing to say. In this repository, run the command below; anywhere else, send the folder's files to `check_guide_folder` on this guide's connector.

```sh
bun run guide check makeaguide
```

Before every build, the site writes each guide's plain-text copy, the list for agents, the connector's data and the skill from the folder, so none of them is written by hand. The plain-text copy sits at the page's address with `.md` added, as the llms.txt proposal suggests; the front page's copy is `/index.md`.

## What is an edition?

One published version of the guide: its number, its date and one sentence on what changed, in `guide.yaml`. The free book edition made from the folder refuses a later edition with no such sentence.
