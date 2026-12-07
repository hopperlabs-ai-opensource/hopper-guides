# Turn a subject into a graph

Write a subject you know as sources, words and rules that link to each other, with a picture of it and a list of what is missing.

- Read it: https://graph-a-subject.guides.hopperlabs.ai/ (plain text: https://graph-a-subject.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-graph-a-subject`](../../plugins/hopper-guides/skills/hopper-graph-a-subject/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/graph-a-subject`

## The steps

1. [Collect your sources](chapters/sources.md)
2. [List the words](chapters/words.md)
3. [Write the rules](chapters/rules.md)
4. [Link each to its source](chapters/link.md)
5. [Find the gaps](chapters/gaps.md)
6. [Draw the picture](chapters/picture.md)
7. [Use it everywhere](chapters/use.md)

## What this folder holds

- `guide.yaml`: what the guide is: its title, steps, status and review
- `chapters/`: the steps, as people read them
- `sources.yaml`: the sources, with when each was read and its fingerprint
- `words.yaml`: the words it uses and what they mean
- `faqs.yaml`: questions people ask, answered
- `tasks.yaml`: what the connector does for this guide
- `evals.yaml`: the tasks an agent using the guide is tested on
- `tests/golden/`: worked examples run through the connector, with what each must give back
- `evidence.yaml`: the receipts of those runs, which the guide is published on
- `skill/`: the guide as a skill an agent loads (SKILL.md), written from voice.md and tasks.yaml
- `listing.yaml`: where the guide sits among the others
- `page.yaml`: how its page shows it

## Licence

By HopperLabs, under Creative Commons Attribution 4.0 International (CC BY 4.0): see [LICENSE](../../LICENSE) and, for how to give credit, [NOTICE](../../NOTICE).

Made from commit `9f9faae0bffa539e9089590fe2c5ae20c53cd52b` of the guides; do not edit it here, the next edition replaces it.
