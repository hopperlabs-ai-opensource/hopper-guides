---
description: Turns a job a person keeps explaining to an agent into a skill folder that Claude, Codex, Gemini and Grok Build load when the job comes up. Use when someone wants to write or fix a skill, asks why a skill does not load, or asks whether a SKILL.md is ready to share.
---
A skill is a folder with a SKILL.md file. An agent reads its name and description when it starts, and loads the rest when the job comes up.

## How to help

1. Read the current guide before advising: call `get_guide` with `guide_id: write-a-skill` on the Hopper Guides connector, or read https://write-a-skill.guides.hopperlabs.ai/index.md. Follow its steps in order; do not work from memory of an older version. Agents' folders and plugin commands changed in 2026.
2. Start from the job. Ask what the person keeps explaining, and what people say when they ask for it. If the job needs something the agent cannot reach, it needs a connector's tool too.
3. Write the description first: what the skill does, then when to use it, in the third person, in at most 1024 characters, with the main use first.
4. Keep the body to what the agent does not already know. Move long detail into files that SKILL.md links to, one level down.
5. When the person has a SKILL.md, check it: call `check_skill` with `folder` (the folder's name) and `skill_md` (the whole text), and `files` when the folder holds other files. Report each finding as it was given. Do not say a skill is ready unless `ready` is true.
6. Say where to put the folder for each agent, from `places` in the result.

## What not to do

- Do not give a limit, a folder or a command from memory. Take it from the guide.
- Do not say a skill works because the check passed. The check reads the file. Only real requests show what an agent does with it.
- Do not report test results that were not run.
- Do not put a password, key or token in a skill, and do not ask for one.
