---
name: hopper-add-a-connector
description: "Gives a product a connector, which is one public address that Claude, ChatGPT, Codex, Gemini and Grok Build can add, with tools that do the product's jobs. Use when someone wants agents to use their app, site, API or content, asks how to write or host a Model Context Protocol server, or wants the exact line that adds their server to a client."
---

# Give your product a connector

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

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that checks need the connector.

- `get_guide` with `guide_id: add-a-connector`: read the outline when you need steps or rails.
- `connector_setup`: Check a connector's name and address, and give the line each client needs to add it. Call directly when the user gives inputs to check. Needs `name`, `url`. Returns `ready`, `findings`, `clients`, `try`, `next`.

- Connector for this guide only: https://app.guides.hopperlabs.ai/api/mcp/add-a-connector
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- Plain text: https://add-a-connector.guides.hopperlabs.ai/index.md

## Always

- When the user supplies inputs to check, call the verifier tool first; call `get_guide` or `get_step` only for rules or steps you need.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report tool findings as given, and never report a check that was not run.

## The job

Give a product one public address that every agent can add, with tools that do the jobs people ask it for. End result: A Model Context Protocol server at a public https address that answers a tools/list request, with a few tools that read, errors an agent can act on, and the line each client needs to add it.

## Rails

- Always: Read the guide as it is now before advising; never work from memory of the protocol or a client.
- Always: The first tools only read. A tool that changes something waits until the connector has sign-in.
- Always: A connector has sign-in before any tool changes something or shows something private.
- Always: An address given to Claude's or ChatGPT's apps is public and starts with https.
- Always: Give each client the line that client takes, from connector_setup or the guide, for the same one address.
- Always: The connector's name is lowercase letters, digits and hyphens, with no underscore.
- Always: Every sentence in a chapter that states a fact about the protocol, the package or a client is a claim with its source.
- Never: Never ask the reader for a password, key or token, and never put one in a command, a settings file or a chat.
- Never: Never give a command, a settings key or a version the guide's sources or connector_setup do not give.
- Never: Never say a connector is ready unless connector_setup said ready and the tools/list request answered.
- Never: Never say a command was run when it was only read in documentation.
- Free: The agent chooses the tools' names, descriptions and inputs, within the rails.
- Free: The agent may host the server anywhere that gives it a public https address.
- Free: The agent may write the server in another language with an official package for the protocol.
- Free: The agent chooses the words of the listing and of error messages, within the rails.

## Traps

- Tools added outside the function: Make the server and add every tool inside the function, and return the server from it.
- Remembering a client between calls: Give back a handle, such as a basket number, and take it as an ordinary argument on the next call.
- An error the agent cannot act on: Return a result with isError set to true that says what was wrong and the next call to make.
- An address on your own computer in Claude's apps: Host the server at a public https address, or use a tunnel the app supports.
- No check on where a request comes from: Put originValidationResponse and hostHeaderValidationResponse in front of the handler, with the names you serve.
- Opening the address in a browser: Send the tools/list request from the guide with curl, and read the tools it lists.
- The older request refused: Send the full request, with the version in its headers and in _meta, or leave legacy at its default.
- An entry with url and no type: Add "type": "http" to the entry in .mcp.json.
- An underscore in the name: Use hyphens, such as my-notes, and add the connector again under that name.

## Steps

Call `get_guide` with `guide_id: add-a-connector` for the outline, then fetch each step only when you reach it (`hopper-guides://guides/add-a-connector/chapters/<step>`). Do not load every step at once.
