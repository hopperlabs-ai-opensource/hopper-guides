# Test which agent does best

Run your own tasks with each agent, set up each way, and end with a scoreboard that says which one does them right.

- Read it: https://test-agents.guides.hopperlabs.ai/ (plain text: https://test-agents.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-test-agents`](../../plugins/hopper-guides/skills/hopper-test-agents/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/test-agents`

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
