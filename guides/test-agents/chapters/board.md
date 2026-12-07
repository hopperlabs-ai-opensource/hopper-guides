# Publish the scoreboard

## What goes on the scoreboard?

One row for each agent and one column for each way. Each cell says how many runs passed out of how many were run. Failures stay on it. A cell with no runs says "not run".

## What did this site's first clean-sheet proof find?

On 2026-12-07, Claude Code 2.1.337 running claude-opus-5-5 and Codex 0.174.0 running gpt-6.2-sol each did two tasks from Make a guide, once with the guide and once without. With the guide, all four runs succeeded. Without it, none of the four did.

| Agent | Task | With the guide | Without it |
|---|---|---|---|
| Claude Code | Find the guide | passed, 0.12 min, 67,183 tokens in | failed, 0.16 min, 36,236 tokens in |
| Claude Code | List its steps | passed, 0.29 min, 68,395 tokens in | failed, 0.32 min, 140,248 tokens in |
| Codex | Find the guide | passed, 0.13 min, 44,262 tokens in | failed, 0.26 min, 93,850 tokens in |
| Codex | List its steps | passed, 0.25 min, 62,678 tokens in | failed, 0.24 min, 74,144 tokens in |

Each was run once, so the counts are small. Tokens are what each agent's own program reported.

## What must sit beside the numbers?

The date of the runs, each agent's name, version and model, and one sentence that says what each way was. Without these nobody can repeat the runs.

## When do I run it again?

After every change to a tool, a description, a skill or the guide. This site's proof does not repeat a run while its receipt still describes it: the same test, agent, version, model, container and live guide. Publish the new scoreboard, whichever way it moved.
