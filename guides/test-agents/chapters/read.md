# Read the transcripts

## Why read them when I have grades?

Because a grade can be wrong. Anthropic's article on testing agents says you will not know whether your graders work unless you read the transcripts and grades from many runs. Read every failure, and some passes too.

## What do I look for in a failure?

The last thing the agent did before it went wrong.

- It chose another tool. Two tools sound alike, or yours is described vaguely.
- It sent the wrong facts. The tool did not say what it needs.
- It got an error. Read the message the agent was given. Did it say what to do next?

Most of these are fixed in your product, not in the agent.

## How do I avoid fixing only the tests?

Keep some tests held out. Do not open them while you fix things; run them at the end. Anthropic's team relied on held-out tests so that their fixes did not fit only the tests they had been reading.
