# Add a tool

## What does a tool need?

A name, a description, the inputs it takes and a function that does the work. You give them to `registerTool`. The description is all an agent knows about the tool, so write it for someone who has never seen your product.

```ts
server.registerTool('find-note', {
    title: 'Find a note',
    description: 'Find notes by the words in them. Use it when someone asks for a note they wrote. Returns each matching note with its number.',
    inputSchema: z.object({ words: z.string().describe('The words to look for.') }),
    annotations: { readOnlyHint: true }
}, async ({ words }) => ({ content: [{ type: 'text', text: await findNotes(words) }] }));
```

## How does a client know a tool only reads?

You say so, with `readOnlyHint: true`. Without it a client takes the tool as one that may change things. Claude Code runs calls marked this way alongside other read-only calls.
