# Add a tool

## What does a tool need?

A name, a description, the inputs it takes and a function that does the work. You give them to `registerTool`. In the protocol, the name is the tool's unique identifier and its inputs are a JSON Schema. The agent decides whether a tool fits a request by its description, so write it for someone who has never seen your product.

```ts
server.registerTool('find-note', {
    title: 'Find a note',
    description: 'Find notes by the words in them. Use it when someone asks for a note they wrote. Returns each matching note with its number.',
    inputSchema: z.object({ words: z.string().describe('The words to look for.') }),
    annotations: { readOnlyHint: true }
}, async ({ words }) => ({ content: [{ type: 'text', text: await findNotes(words) }] }));
```

## How does a client know a tool only reads?

You say so, with `readOnlyHint: true`. Without it a client takes the tool as one that may change things. Claude Code runs calls marked this way alongside other read-only calls, and may repeat one that a closed connection cut off.

It is a hint, not a promise. The specification tells clients to trust it only from a server they trust.
