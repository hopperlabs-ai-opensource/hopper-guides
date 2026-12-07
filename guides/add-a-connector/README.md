# Give your product a connector

Put your product at one public address that Claude, ChatGPT, Codex and Gemini can all add, with tools that do your product's jobs.

- Read it: https://add-a-connector.guides.hopperlabs.ai/ (plain text: https://add-a-connector.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-add-a-connector`](../../plugins/hopper-guides/skills/hopper-add-a-connector/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/add-a-connector`

## The steps

1. [Pick the jobs](chapters/jobs.md)
2. [Write the server](chapters/server.md)
3. [Add a tool](chapters/tool.md)
4. [Return fixable errors](chapters/errors.md)
5. [Put it at an address](chapters/host.md)
6. [Ask it for its tools](chapters/try.md)
7. [Add it to each client](chapters/clients.md)
8. [Help agents find it](chapters/find.md)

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
