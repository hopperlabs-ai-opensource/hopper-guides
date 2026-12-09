# Turn a subject into a graph

Write a subject you know as sources, words and rules that link to each other, with a picture of it and a list of what is missing.

- Read it: https://graph-a-subject.guides.hopperlabs.ai/ (plain text: https://graph-a-subject.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-graph-a-subject`](../../plugins/hopper-guides/skills/hopper-graph-a-subject/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/graph-a-subject`
- Edition 2, 2026-12-07: Rewritten to Guide spec v2: who it is for, a dated claim for every fact, rails, the agent's playbook with two decisions, traps from real mistakes and a worked example; sentences no source supported were corrected.

The job: Write down a subject you know as sources, words and rules that link to each other, so people and agents get the same answers about it.

At the end: Three lists that link (sources, words and rules) with no gaps, checked by build_subject_graph, and a mind map made from them.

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
- `audience.yaml`: who it is for, people and agents
- `chapters/`: the steps, as people read them
- `map.md`: the guide as an outline
- `playbook.json`: the steps as an agent follows and checks them
- `decisions/`: the steps that are decisions, as System 0 criteria
- `rails.yaml`: what an agent always does, never does, and may choose
- `claims.yaml`: each fact, when it holds, and the passages it rests on
- `sources.yaml`: the sources, with when each was read and its fingerprint
- `words.yaml`: the words it uses and what they mean
- `traps.yaml`: known mistakes and the way out of each
- `examples/`: worked examples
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

Made from commit `0b640b77b8c57e9c062f35c4d50401ac5d99d27c` of the guides; do not edit it here, the next edition replaces it.
