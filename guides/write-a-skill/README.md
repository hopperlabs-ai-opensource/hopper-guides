# Write a skill

Turn a job you keep explaining to an agent into one skill folder that Claude, Codex, Gemini and Grok Build load when that job comes up.

- Read it: https://write-a-skill.guides.hopperlabs.ai/ (plain text: https://write-a-skill.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-write-a-skill`](../../plugins/hopper-guides/skills/hopper-write-a-skill/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/write-a-skill`
- Edition 2, 2026-12-07: Rewritten to Guide spec v2 with every agent's folders and plugin steps read again from current documentation, Grok Build added, the Codex install and Claude sync facts corrected, and claims, rails, decisions, traps and a whole example skill added.

The job: Turn a job you keep explaining to an agent into one skill folder that agents load when that job comes up.

At the end: A skill folder whose SKILL.md has a name that matches the folder and a description that says what and when, checked with nothing to fix, placed where each agent looks or shared as a plugin, and tried on real requests with and without it.

## The steps

1. [Pick one job](chapters/job.md)
2. [Say when to use it](chapters/describe.md)
3. [Name the folder](chapters/name.md)
4. [Write what it does not know](chapters/body.md)
5. [Move detail into files](chapters/files.md)
6. [Name the tools to call](chapters/tools.md)
7. [Put it where agents look](chapters/place.md)
8. [Check the skill](chapters/check.md)
9. [Share it as a plugin](chapters/share.md)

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

Made from commit `73a2e137b383f3c9c47240b4198cf9deccfe4972` of the guides; do not edit it here, the next edition replaces it.
