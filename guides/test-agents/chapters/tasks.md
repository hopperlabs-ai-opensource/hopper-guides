# Write real tasks

## What makes a task real?

A person asked it, in their own words. "Which notes mention the lease?" is a task. "Call search with the query lease" is not: it only shows the agent can copy.

Start with five or more, taken from requests that went wrong before. Anthropic's article on testing agents says that 20 to 50 simple tasks drawn from real failures is a great start.

## Should every task need my product?

No. Add a few requests your product should leave alone. Anthropic's article says to test both the cases where a behaviour should happen and the cases where it should not. If the agent calls your tool for one of those, that run failed.

## How do I know a task is good?

It has one right answer that you could look up yourself. "Help me with my notes" has none. "How many notes mention the lease?" has one.
