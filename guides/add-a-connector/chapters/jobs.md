# Pick the jobs

## What should a connector do?

The few things people already ask your product for. Write each one as a request in their words, such as "find my note about the launch". Each request you keep becomes one tool.

A connector is not a copy of your API. Leave out anything nobody asks for. You can add a tool later.

## Should the first tools change anything?

No. Start with tools that only read. A public server that only reads can run with no sign-in, and Claude and Codex both connect to one. Tools that change things can wait until you have sign-in.

Write the list down before you write code:

- the request, in a person's words;
- what the tool needs to be told;
- what it gives back.
