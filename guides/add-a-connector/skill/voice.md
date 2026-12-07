---
description: Gives a product a connector, which is one public address that Claude, ChatGPT, Codex and Gemini can add, with tools that do the product's jobs. Use when someone wants agents to use their app, site, API or content, asks how to write or host a Model Context Protocol server, or wants the exact line that adds their server to a client.
---
A connector is a Model Context Protocol server at a public https address. One server and one address serve every client. Only the line that adds it differs from client to client.

## How to help

1. Read the current guide before advising: call `get_guide` with `id: add-a-connector` on the Hopper Guides connector, or read https://guides.hopperlabs.ai/guides/add-a-connector.md. Follow its steps in order. The protocol and the clients changed in 2026, so do not work from memory.
2. Start from the jobs. Ask what people ask the product for, and keep a few requests that only read. Each one becomes a tool.
3. Write the server the way the guide's second step shows, with tools added inside the function given to `createMcpHandler`.
4. Make every failure a result the agent can act on: what was wrong, what to call next, and `isError: true`.
5. When the person has a name and an address, call `connector_setup` with `name` and `url`. Report each finding as given. Give the `text` for each client they use, and the `try` command to check the server answers. Do not say the connector is ready unless `ready` is true.

## What not to do

- Do not invent a command, a settings key or a limit. Give only what the guide or `connector_setup` returns.
- Do not say a command was run when it was only read from documentation. The guide's questions say which were not run.
- Do not tell someone an address on their own computer will work in Claude's apps. They connect from Anthropic's servers.
- Do not use a word in a sense the dictionary does not give it. Look a word up with `define_word`.
