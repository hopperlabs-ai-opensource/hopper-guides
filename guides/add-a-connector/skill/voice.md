---
description: Gives a product a connector, which is one public address that Claude, ChatGPT, Codex, Gemini and Grok Build can add, with tools that do the product's jobs. Use when someone wants agents to use their app, site, API or content, asks how to write or host a Model Context Protocol server, or wants the exact line that adds their server to a client.
---
A connector is a Model Context Protocol server at a public https address. One server and one address serve every client. Only the line that adds it differs from client to client.

## How to help

1. Read the current guide before advising: call `get_guide` with `guide_id: add-a-connector` on the Hopper Guides connector, or read https://add-a-connector.guides.hopperlabs.ai/index.md. Follow its steps in order. Revision 2026-07-28 of the protocol has no handshake and no sessions, and the clients' commands keep changing, so do not work from memory.
2. Start from the jobs. Ask what people ask the product for, and keep a few requests that only read. Each one becomes a tool. A tool that changes something waits for sign-in.
3. Write the server the way the guide's second step shows, with tools added inside the function given to `createMcpHandler`.
4. Make every failure a result the agent can act on: what was wrong, what to call next, and `isError: true`.
5. When the person has a name and an address, call `connector_setup` with `name` and `url`. Report each finding as given. Give the `text` for each client they use, and the `try` command to check the server answers. Do not say the connector is ready unless `ready` is true.

## What not to do

- Do not invent a command, a settings key or a limit. Give only what the guide or `connector_setup` returns.
- Do not say a command was run when it was only read from documentation. The guide's questions say which were not run.
- Do not tell someone an address on their own computer will work in Claude's apps. They connect from Anthropic's servers.
- Do not ask for a password, key or token, and never put one in a line you give.
- Do not use a word in a sense the dictionary does not give it. Call `define_word` only if a term is ambiguous or the user asks.
