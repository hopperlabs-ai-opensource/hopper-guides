# Write the server

## What is the least code that works?

One file. The protocol's official TypeScript package, `@modelcontextprotocol/server`, gives you `createMcpHandler`. You hand it a function that makes a server and adds your tools, and it gives back the handler that serves it. This site's own connector uses version 2.4.0 of the package.

```ts
import { createMcpHandler, McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';

const handler = createMcpHandler(() => {
    const server = new McpServer({ name: 'notes', version: '1.0.0' });
    server.registerTool('add-note', { description: 'Append a note', inputSchema: z.object({ text: z.string() }) }, async ({ text }) => ({
        content: [{ type: 'text', text: `Saved: ${text}` }]
    }));
    return server;
});

export default handler;
```

## Does the server remember each client?

No. Since revision 2026-07-28 of the protocol, a client sends no opening handshake and the server keeps no session. Every request carries its own protocol version. Your function runs again for each request, so add your tools inside it, never outside it.

A tool that must remember something between calls hands back a handle, such as a basket number, and takes it back as an ordinary argument on the next call.

## What about clients from before 2026-07-28?

Older clients still open with the handshake. The package answers them from the same function, with no sessions, unless you set `legacy` to `'reject'`. Then the address serves the new revision only.
