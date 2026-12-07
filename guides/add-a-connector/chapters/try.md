# Ask it for its tools

## How do you know the server answers?

Send it one request that asks for its list of tools. If the reply names your tools, the server works.

```sh
curl -s -X POST https://example.com/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -H 'MCP-Protocol-Version: 2026-07-28' \
  -H 'Mcp-Method: tools/list' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{"_meta":{"io.modelcontextprotocol/protocolVersion":"2026-07-28","io.modelcontextprotocol/clientCapabilities":{}}}}'
```

## Why does the request name its version twice?

Since revision 2026-07-28, every request carries its protocol version inside the message. Over HTTP the version and the method also go in headers, so a gateway can read them without opening the message. A server must refuse a request whose headers and message disagree.

## What should come back?

Each tool, with its `name`, its `description` and its `inputSchema`. Read them as an agent would: with no other knowledge of your product. If a description is unclear here, it is unclear to every agent.

`connector_setup` gives back this same request, on one line, as `try`. Older clients send a shorter form with no version in it, and the package answers that too unless you turn it off.

## Why not open the address in a browser?

A browser asks with GET, and the address takes POST. The package answers a GET with 405, Method Not Allowed, so a browser tells you nothing about your tools.
