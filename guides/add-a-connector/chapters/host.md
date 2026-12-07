# Put it at an address

## Where does the server have to run?

Anywhere that gives it a public address starting with `https://`, such as `https://example.com/mcp`. Claude's apps connect from Anthropic's servers, not from the person's computer, so an address on your own machine does not work for them. ChatGPT also needs a public HTTPS address, or a tunnel.

On Bun, Deno and Cloudflare Workers, `export default handler` is enough. On Node.js, wrap `handler` once with `toNodeHandler` from `@modelcontextprotocol/node`.

## What if a tool needs the person's own computer?

Then that tool cannot live at a public address. When nobody will add the connector in the apps, it can run on that computer as a program the client starts. When people will, Anthropic points the part that needs local files to a desktop extension instead. `decisions/host.s0` makes this choice.

## Does it need sign-in?

Not for a public server that only reads. Claude's apps offer "No sign-in" as a choice, and Codex connects to a server without it when no credential is set. Add sign-in before a tool changes something or shows something private.

## What does the package not check?

Where a request comes from. `handler` reads neither the `Origin` header nor the `Host` header, though the specification says a server must check `Origin`. The package gives you two functions for that, `originValidationResponse` and `hostHeaderValidationResponse`. Put them in front of `handler`.
