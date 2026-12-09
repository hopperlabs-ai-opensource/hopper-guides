# Write agent instructions

Write one AGENTS.md that Claude Code, Codex and Grok Build all read when they work in your repository, with a CLAUDE.md that imports it, nested files and rules where a part needs its own, and a check of what each agent reads.

- Read it: https://write-agent-instructions.guides.hopperlabs.ai/ (plain text: https://write-agent-instructions.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-write-agent-instructions`](../../plugins/hopper-guides/skills/hopper-write-agent-instructions/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/write-agent-instructions`
- Edition 2, 2026-12-07: Gemini CLI added from its own pages, so the guide and its check say when Gemini CLI reads GEMINI.md and AGENTS.md; the AGENTS.md format quoted from its own site; Codex's two statements of project_doc_max_bytes given side by side; and the questions Grok Build's pages leave open answered unknown. All from captures of 2026-12-07.

The job: Give every coding agent that works in one repository the same short instructions, in files each of them reads.

At the end: An AGENTS.md at the repository root that holds only what agents cannot find out, brought to Claude Code by a CLAUDE.md import, nested files or rules where a part needs its own, under each agent's limits, and checked file by file for what each agent reads.

## The steps

1. [Decide what belongs in it](chapters/decide.md)
2. [Write what agents cannot find out](chapters/write.md)
3. [Put AGENTS.md at the root](chapters/root.md)
4. [Bring it to Claude Code](chapters/claude.md)
5. [Scope a part with nested files](chapters/nested.md)
6. [Carry rules folders across agents](chapters/rules.md)
7. [Stay under each agent's limits](chapters/limits.md)
8. [Check what each agent reads](chapters/check.md)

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
