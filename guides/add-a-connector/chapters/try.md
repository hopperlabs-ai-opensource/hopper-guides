# Ask it for its tools

## How do you know the server answers?

Send it one request that asks for its list of tools. If the reply names your tools, the server works.

```sh
curl -s -X POST https://example.com/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## What should come back?

Each tool, with its `name`, its `description` and its `inputSchema`. Read them as an agent would: with no other knowledge of your product. If a description is unclear here, it is unclear to every agent.

This request is in the older form. It works because the package answers older clients unless you turn that off.

## Why not open the address in a browser?

A browser asks in a different way, so it is not a test. This site's connector answers a browser with a short refusal that says to send a request like the one above.
