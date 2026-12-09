---
name: hopper-write-a-skill
description: "Turns a job a person keeps explaining to an agent into a skill folder that Claude, Codex, Gemini and Grok Build load when the job comes up. Use when someone wants to write or fix a skill, asks why a skill does not load, or asks whether a SKILL.md is ready to share."
---

# Write a skill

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

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that checks need the connector.

- `get_guide` with `guide_id: write-a-skill`: read the outline when you need steps or rails.
- `check_skill`: Check a skill folder against the limits agents hold it to, and list what to fix. Call directly when the user gives inputs to check. Needs `folder`, `skill_md`. Returns `ready`, `name`, `description_characters`, `body_lines`, `findings`, `places`, `next`.

- Connector for this guide only: https://app.guides.hopperlabs.ai/api/mcp/write-a-skill
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- Plain text: https://write-a-skill.guides.hopperlabs.ai/index.md

## Always

- When the user supplies inputs to check, call the verifier tool first; call `get_guide` or `get_step` only for rules or steps you need.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report tool findings as given, and never report a check that was not run.

## The job

Turn a job you keep explaining to an agent into one skill folder that agents load when that job comes up. End result: A skill folder whose SKILL.md has a name that matches the folder and a description that says what and when, checked with nothing to fix, placed where each agent looks or shared as a plugin, and tried on real requests with and without it.

## Rails

- Always: Read the guide as it is now before advising; never give a limit, a folder or a command from memory.
- Always: Decide whether the job needs a skill, a tool, both or neither before writing a file.
- Always: The description says what the skill does and when to use it, in the third person, with the main use first.
- Always: The name in the front matter is the folder's name, in lowercase letters, numbers and single hyphens.
- Always: What is needed only some of the time goes in a file the body links to, not in SKILL.md.
- Always: Every linked file is linked from SKILL.md itself and sits at most one folder below it.
- Always: Check the folder, and fix every finding, before it is placed or shared.
- Always: Wrap the skill in a plugin when it goes beyond one repository, goes with other skills, or goes with a connector.
- Always: Every sentence in a chapter that states a fact about an agent, a folder, a limit or a command is a claim with its source.
- Never: Never put a password, key or token in a skill, and never ask the reader for one.
- Never: Never give a folder, a limit or an install command the guide's sources or check_skill do not give.
- Never: Never say a skill is ready unless check_skill said ready.
- Never: Never report a test, a check or a command that was not run, and never say a skill works because the check passed.
- Free: The agent chooses the words of the description and the body, within the rails.
- Free: The agent chooses how the body is laid out, as steps, a list of rules or plain paragraphs.
- Free: The agent chooses which agents to place the skill in, from those the person uses.
- Free: The agent chooses which files to add beside SKILL.md, if any.

## Traps

- A description that speaks for itself: Write what it does in the third person, then "Use when" and the words people use to ask.
- The main use at the end of the description: Put what the skill does and its trigger words in the first sentence.
- A name that differs from its folder: Make the folder's name and the name line the same.
- Two hyphens in a row: Use one hyphen between words, and rename the folder to match.
- claude or anthropic in the name: Name the skill for the job instead, such as weekly-report.
- Everything in SKILL.md: Move each long piece into references/, scripts/ or assets/ and link to it from the body.
- A file only another file links to: Move it to one folder below SKILL.md and link to it from SKILL.md itself.
- A key in the skill folder: Take it out and reach the service through a connector, where each person signs in.
- A ZIP with SKILL.md at its top: Make the ZIP from the folder above, so the skill folder is at its top.
- A copy in one agent's folder only: Put a second copy in .agents/skills/.
- A clean check taken as proof: Run the requests from the first step with and without the skill, and change the body where the answers miss.

## Steps

Call `get_guide` with `guide_id: write-a-skill` for the outline, then fetch each step only when you reach it (`hopper-guides://guides/write-a-skill/chapters/<step>`). Do not load every step at once.
