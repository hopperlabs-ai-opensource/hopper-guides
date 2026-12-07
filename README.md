# Hopper Guides

The open edition of the HopperLabs guides: every published guide as its own files, under CC BY 4.0, and one plugin that gives an agent each guide's skill and the guides' connector.

The guides are read at https://guides.hopperlabs.ai/. This repository is a copy made from each release of them.

## The guides

### [Give your product a connector](guides/add-a-connector/)

Put your product at one public address that Claude, ChatGPT, Codex and Gemini can all add, with tools that do your product's jobs.

https://add-a-connector.guides.hopperlabs.ai/ · skill `hopper-add-a-connector`

### [Build an H3C business](guides/build-an-h3c-business/)

Set up and operate an H3C business using HopperWorks, MarketGraph PMF, KPIs, and Integration Platform across Clerk, Convex, Cloudflare, Vercel, and Stripe.

https://build-an-h3c-business.guides.hopperlabs.ai/ · skill `hopper-build-an-h3c-business`

### [Design tools an agent uses well](guides/design-tools/)

End up with a short list of tools, each with a name, a description, inputs and outputs, that an agent picks correctly and fills in correctly.

https://design-tools.guides.hopperlabs.ai/ · skill `hopper-design-tools`

### [Turn a subject into a graph](guides/graph-a-subject/)

Write a subject you know as sources, words and rules that link to each other, with a picture of it and a list of what is missing.

https://graph-a-subject.guides.hopperlabs.ai/ · skill `hopper-graph-a-subject`

### [Make a guide](guides/makeaguide/)

Turn something you know how to do into one folder that becomes a page people read and a connector, a skill and a playbook their agents use.

https://makeaguide.guides.hopperlabs.ai/ · skill `hopper-makeaguide`

### [Test which agent does best](guides/test-agents/)

Run your own tasks with each agent, set up each way, and end with a scoreboard that says which one does them right.

https://test-agents.guides.hopperlabs.ai/ · skill `hopper-test-agents`

### [Write a skill](guides/write-a-skill/)

Turn a job you keep explaining to an agent into one skill folder that Claude, Codex and Gemini load when that job comes up.

https://write-a-skill.guides.hopperlabs.ai/ · skill `hopper-write-a-skill`

An agent gets every guide's skill and the guides' connector as one plugin, installed as below.

## Claude Code

```sh
claude plugin marketplace add hopperlabs-ai-opensource/hopper-guides
claude plugin install hopper-guides@hopper-guides
```

## Codex

```sh
codex plugin marketplace add hopperlabs-ai-opensource/hopper-guides
codex plugin add hopper-guides@hopper-guides
```

## Only the connector

Add this address to any client that takes a remote MCP server: `https://app.guides.hopperlabs.ai/api/mcp`

## Only one skill

Copy a folder from `plugins/hopper-guides/skills/` to `.claude/skills/` (Claude Code) or `.agents/skills/` (Codex, Gemini CLI).

## Licence

The guides and their skills are by HopperLabs, under Creative Commons Attribution 4.0 International (CC BY 4.0): anyone may share and adapt them, even commercially, and must give credit. The legal text is [LICENSE](LICENSE); [NOTICE](NOTICE) says how to give credit and what the licence does not cover.

## How this repository is made

Everything here is written by the guides' own build from commit `9f9faae0bffa539e9089590fe2c5ae20c53cd52b`. [manifest.json](manifest.json) lists every file with its sha256. Do not edit it here; the next edition replaces it.
