# Build for agents

Five guides in order that take a product from a list of tools to a plugin agents install, with a test that says which agent does the work best and whether the guides helped.

- Read it: https://build-for-agents.guides.hopperlabs.ai/ (plain text: https://build-for-agents.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-build-for-agents`](../../plugins/hopper-guides/skills/hopper-build-for-agents/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/build-for-agents`
- Edition 1, 2026-12-07: First edition: five guides in the order their outputs build on each other.

The job: Make your product usable by AI agents, from its first tool to a tested plugin people install.

At the end: A short list of well-described tools, a connector at a public address, a skill that says when to use it, a plugin that carries both, and a scoreboard from tests run with and without them.

## The steps

1. [First, design the tools](chapters/design-tools.md)
2. [Put them behind one address](chapters/add-a-connector.md)
3. [Teach agents when to use them](chapters/write-a-skill.md)
4. [Package them to install as one](chapters/make-a-plugin.md)
5. [Last, measure what helped](chapters/test-agents.md)

## What this folder holds

- `guide.yaml`: what the guide is: its title, steps, status and review
- `audience.yaml`: who it is for, people and agents
- `chapters/`: the steps, as people read them
- `map.md`: the guide as an outline
- `claims.yaml`: each fact, when it holds, and the passages it rests on
- `sources.yaml`: the sources, with when each was read and its fingerprint
- `tasks.yaml`: what the connector does for this guide
- `tests/golden/`: worked examples run through the connector, with what each must give back
- `evidence.yaml`: the receipts of those runs, which the guide is published on
- `skill/`: the guide as a skill an agent loads (SKILL.md), written from voice.md and tasks.yaml
- `listing.yaml`: where the guide sits among the others
- `page.yaml`: how its page shows it

## Licence

By HopperLabs, under Creative Commons Attribution 4.0 International (CC BY 4.0): see [LICENSE](../../LICENSE) and, for how to give credit, [NOTICE](../../NOTICE).

Made from commit `0b640b77b8c57e9c062f35c4d50401ac5d99d27c` of the guides; do not edit it here, the next edition replaces it.
