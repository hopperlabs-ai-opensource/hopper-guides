# Pick the jobs

## What should a connector do?

The few things people already ask your product for. Write each one as a request in their words, such as "find my note about the launch". Each request you keep becomes one tool.

A connector is not a copy of your API. OpenAI's advice to people building apps for ChatGPT says the same: every tool should help with something a person wants done, and should not mirror an internal API. Leave out anything nobody asks for. You can add a tool later.

## Should the first tools change anything?

No. Start with tools that only read, and keep reading apart from changing. OpenAI's advice is to separate them, so the agent and the person can tell finding something from changing it. A tool that changes things waits until people sign in.

Write the list down before you write code:

- the request, in a person's words;
- what the tool needs to be told;
- what it gives back.

## Which requests become tools?

Keep a request when people ask for it and an agent cannot do it without your product. Hold one that changes something until the connector has sign-in. Leave out the rest. The decision is written in `decisions/jobs.s0`, so it gives the same answer every time.
