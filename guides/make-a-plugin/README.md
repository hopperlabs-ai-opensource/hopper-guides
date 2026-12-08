# Make a plugin

Package skills and a connector as one plugin that Claude Code, Codex and ChatGPT install from a marketplace, with manifests that pass each client's checks, a version that moves with every release, and a test that shows it helps.

- Read it: https://make-a-plugin.guides.hopperlabs.ai/ (plain text: https://make-a-plugin.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-make-a-plugin`](../../plugins/hopper-guides/skills/hopper-make-a-plugin/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/make-a-plugin`
- Edition 1, 2026-12-07: First edition, from the Claude Code, OpenAI, Codex and Grok Build plugin documentation captured on 2026-12-07, and Hopper's own plugin.

The job: Package the skills and connectors you have made as one plugin that people install with one command in Claude Code, Codex and ChatGPT.

At the end: A plugin folder with a manifest for each client you serve, a marketplace that lists it, a version raised on every release, a with-and-without test, and a build that writes it from its sources.

## The steps

1. [Decide what it carries](chapters/decide.md)
2. [Lay out the folder](chapters/layout.md)
3. [Write the plugin manifests](chapters/manifest.md)
4. [List it in a marketplace](chapters/marketplace.md)
5. [Version every release](chapters/version.md)
6. [Test it installed](chapters/test.md)
7. [Build it from its sources](chapters/build.md)
8. [Publish it where people look](chapters/publish.md)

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
