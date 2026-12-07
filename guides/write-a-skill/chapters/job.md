# Pick one job

## What should one skill cover?

One job you keep explaining to an agent, such as "write our weekly report". A skill is a folder with a `SKILL.md` file. The agent loads it when that job comes up, so give each job its own skill.

Write three things down before you make a file:

- the job, as you would say it to a colleague;
- the words people use when they ask for it;
- the steps you want followed every time.

## What do I write first?

The requests you will test with. Anthropic's advice is to write the tests before the long instructions. A test here is a request in a person's words, and what a good answer must have in it.

Run each request once without the skill. What the agent gets wrong is what the skill has to say.
