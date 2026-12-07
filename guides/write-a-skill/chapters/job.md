# Pick one job

## What should one skill cover?

One job you keep explaining to an agent, such as "write our weekly report". A skill is a folder with a `SKILL.md` file. The agent loads it when that job comes up, so give each job its own skill.

Write three things down before you make a file:

- the job, as you would say it to a colleague;
- the words people use when they ask for it;
- the steps you want followed every time.

## Is it a skill or a tool?

A skill when the agent can already do the job, but not your way. A tool on a connector when the job needs something the agent cannot reach, such as your notes. Often both: the skill says how, and names the tool.

OpenAI draws the same line: an app connects ChatGPT to another service, and a skill gives the instructions for a task. `decisions/job.s0` makes this choice.

## What do I write first?

The requests you will test with. Anthropic's advice is to write the tests before the long instructions. A test here is a request in a person's words, and what a good answer must have in it.

Run each request once without the skill. What the agent gets wrong is what the skill has to say. Anthropic's advice starts there too: run the agent on real tasks without a skill, and note what it misses.
