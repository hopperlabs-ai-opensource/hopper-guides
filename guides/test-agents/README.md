# Test which agent does best

Run your own tasks with each agent, set up each way, with your guide and without it, and end with a scoreboard that says which one does them right.

- Read it: https://test-agents.guides.hopperlabs.ai/ (plain text: https://test-agents.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-test-agents`](../../plugins/hopper-guides/skills/hopper-test-agents/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/test-agents`
- Edition 2, 2026-12-07: Rewritten to Guide spec v2 around the clean-sheet proof this site now runs with and without a guide, with its first results and every fact cited from captured vendor documentation or a committed file.

The job: Find out which agent, set up which way, does your tasks right, and whether your guide is what helped.

At the end: Tests in people's words, run clean with and without the guide, a transcript and a grade for every run, and a scoreboard by agent and way, failures included.

## The steps

1. [Write real tasks](chapters/tasks.md)
2. [Say what must be true](chapters/answers.md)
3. [Choose what to compare](chapters/ways.md)
4. [Start every run clean](chapters/clean.md)
5. [Run without a person](chapters/run.md)
6. [Record every call](chapters/record.md)
7. [Grade the result](chapters/grade.md)
8. [Read the transcripts](chapters/read.md)
9. [Publish the scoreboard](chapters/board.md)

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
