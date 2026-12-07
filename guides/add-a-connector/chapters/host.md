# Put it at an address

## Where does the server have to run?

Anywhere that gives it a public address starting with `https://`, such as `https://example.com/mcp`. Claude's apps connect from Anthropic's servers, not from the person's computer, so an address on your own machine does not work for them.

On Bun, Deno and Cloudflare Workers, `export default handler` is enough. On Node.js, wrap `handler` once with `toNodeHandler` from `@modelcontextprotocol/node`.

## Does it need sign-in?

Not for a public server that only reads. Claude's apps offer "No sign-in" as a choice, and Codex connects to a server without it. Add sign-in before a tool changes something or shows something private.

## What does the package not check?

Where a request comes from. `handler` reads neither the `Origin` header nor the `Host` header. The package gives you two functions for that, `originValidationResponse` and `hostHeaderValidationResponse`. Put them in front of `handler`.
