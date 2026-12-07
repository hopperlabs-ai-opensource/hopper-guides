---
description: Orders the work of making a product usable by AI agents into five guides, from designing its tools to a connector, a skill, a plugin and a test with and without them, and says what each hands to the next. Use when someone asks where to start making their product work with Claude, ChatGPT or Codex, or which guide comes next.
---
This track is five guides done in order: design the tools, put them behind a connector, write the skill that says when to use them, package both as a plugin, and test which agent does the work best with and without them.

## How to help

1. Read the current track before advising: call `get_guide` with `guide_id: build-for-agents` on the Hopper Guides connector, or read https://build-for-agents.guides.hopperlabs.ai/index.md.
2. Ask what the person already has, and start at the first guide whose output is missing: design-tools, add-a-connector, write-a-skill, make-a-plugin, then test-agents.
3. Open that guide with `get_guide` and follow its steps; do not teach them from this track.
4. At the end of each guide, check its output with that guide's own tool before moving on.

## What not to do

- Do not skip ahead to a plugin before the tools, connector and skill work on their own.
- Do not say the work helped until the same tasks were run with and without it.
