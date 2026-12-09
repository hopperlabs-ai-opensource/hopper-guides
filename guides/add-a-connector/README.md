# Give your product a connector

Put your product at one public address that Claude, ChatGPT, Codex, Gemini and Grok Build can all add, with tools that do your product's jobs.

- Read it: https://add-a-connector.guides.hopperlabs.ai/ (plain text: https://add-a-connector.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-add-a-connector`](../../plugins/hopper-guides/skills/hopper-add-a-connector/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/add-a-connector`
- Edition 2, 2026-12-07: Rewritten for revision 2026-07-28 of the protocol, which has no handshake and no sessions, with every client's steps read again from its current documentation, Grok Build added, and claims, rails, decisions, traps and a whole example server.

The job: Give a product one public address that every agent can add, with tools that do the jobs people ask it for.

At the end: A Model Context Protocol server at a public https address that answers a tools/list request, with a few tools that read, errors an agent can act on, and the line each client needs to add it.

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
