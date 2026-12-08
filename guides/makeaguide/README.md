# Make a guide

Turn something you know how to do into one folder that becomes a page people read and a connector, a skill and a playbook their agents use.

- Read it: https://makeaguide.guides.hopperlabs.ai/ (plain text: https://makeaguide.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-makeaguide`](../../plugins/hopper-guides/skills/hopper-makeaguide/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/makeaguide`
- Edition 2, 2026-12-07: Rewritten to Guide spec v2: who it is for, its size, dated claims, rails and freedoms, the agent's playbook with its decisions, traps, a worked example, and proof with and without the guide in a clean sheet.

The job: Turn something you know how to do into a guide that people and their agents can follow.

At the end: One checked guide folder, published as a page, a plain-text copy, a connector, a skill and a playbook, with dated claims, rails, traps and tests proven by real agents with and without it.

## The steps

1. [Name the job](chapters/job.md)
2. [Choose its size](chapters/size.md)
3. [Collect your sources](chapters/sources.md)
4. [Write each fact as a claim](chapters/claims.md)
5. [Set the rails](chapters/rails.md)
6. [Write the steps](chapters/steps.md)
7. [Say what an agent can do](chapters/tasks.md)
8. [Keep traps and examples](chapters/traps.md)
9. [Prove it in a clean sheet](chapters/prove.md)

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

Made from commit `813ea345bb7ae19c27f6a74b11a715f61d6b03ff` of the guides; do not edit it here, the next edition replaces it.
