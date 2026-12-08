# Design tools an agent uses well

End up with a short list of tools, each with a name, a description, inputs and outputs, that an agent picks correctly and fills in correctly.

- Read it: https://design-tools.guides.hopperlabs.ai/ (plain text: https://design-tools.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-design-tools`](../../plugins/hopper-guides/skills/hopper-design-tools/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/design-tools`
- Edition 2, 2026-12-07: Rewritten to Guide spec v2: who it is for, a dated claim for every fact with vendor pages cited from their Official Documentation captures where they were captured, rails, the agent's playbook with two decisions, traps from real mistakes and a worked example; the advice on dots in names was corrected.

The job: Give an agent a short list of tools that it picks correctly and fills in correctly.

At the end: A short list of tools, each with a plain name, a title, a description, input and output schemas and true hints, that check_tools passes.

## The steps

1. [Start from what people ask](chapters/jobs.md)
2. [Keep the list short](chapters/few.md)
3. [Name each tool plainly](chapters/names.md)
4. [Describe it for a newcomer](chapters/describe.md)
5. [Make wrong input hard](chapters/inputs.md)
6. [Return what comes next](chapters/outputs.md)
7. [Make errors say what to do](chapters/errors.md)
8. [Say what each tool changes](chapters/hints.md)
9. [Check the list](chapters/check.md)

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
