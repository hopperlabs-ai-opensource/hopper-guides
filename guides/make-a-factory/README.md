# Make a factory

Turn something you keep making by hand into a factory that makes it the same way every time, lists every file it made and refuses when something has drifted.

- Read it: https://make-a-factory.guides.hopperlabs.ai/ (plain text: https://make-a-factory.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-make-a-factory`](../../plugins/hopper-guides/skills/hopper-make-a-factory/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/make-a-factory`
- Edition 1, 2026-12-07: First edition, distilled from Hopper's product renderer, Workforce renderer and guide kit.

The job: Turn something you have made by hand three times into a factory that makes it the same way every time.

At the end: One template, inputs pinned by fingerprint, a renderer that gives the same bytes for the same inputs, a manifest of every file it made, checks that refuse, and a receipt for each run.

## The steps

1. [Decide whether to build one](chapters/decide.md)
2. [Pin every input](chapters/inputs.md)
3. [Keep one template](chapters/template.md)
4. [Make the renderer deterministic](chapters/render.md)
5. [List every file it made](chapters/manifest.md)
6. [Make the checks refuse](chapters/check.md)
7. [Keep a receipt of each run](chapters/receipts.md)
8. [Change the template, then render again](chapters/change.md)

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

Made from commit `4c3d9a8243002c146cad3b1b52b1c7c3af47f17b` of the guides; do not edit it here, the next edition replaces it.
