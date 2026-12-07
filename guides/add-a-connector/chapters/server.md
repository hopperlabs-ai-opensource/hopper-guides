# Write the server

## What is the least code that works?

One file. The protocol's official TypeScript package, `@modelcontextprotocol/server`, gives you `createMcpHandler`. You hand it a function that makes a server and adds your tools. It runs on Node.js, Bun and Deno. This guide used version 2.4.0.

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

No. Since revision 2026-07-28 of the protocol, a client sends no opening handshake and the server keeps no session. Every request stands alone, and your function runs again for each one. Add your tools inside that function, never outside it.

Older clients still send the handshake. The package answers them too, unless you turn that off.
