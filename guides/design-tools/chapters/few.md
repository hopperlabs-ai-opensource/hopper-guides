# Keep the list short

## How many tools should I offer?

As few as finish the requests you wrote down. Anthropic's article says more tools do not always lead to better outcomes. OpenAI suggests fewer than 20 available at the start of a turn, and calls that a soft suggestion.

Every tool is one more thing the agent has to choose between. On this site, each guide's connector offers seven shared tools and that guide's own.

## What should I leave out?

A tool that can do anything. Claude's connector directory says not to ship a catch-all `api_request` tool with a `method` input.

Leave out a tool that only wraps one of your functions when no request needs it.

## Can two tools become one?

Yes, when they do parts of the same job. Claude's documentation says to consolidate related operations into fewer tools.
