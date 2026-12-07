// A whole connector in one file: two tools that only read, an error the agent can act on, and the Host and Origin
// checks in front. It serves the 2026-07-28 protocol, and older clients too. Put it at https://notes.example.com/mcp.
import { createMcpHandler, hostHeaderValidationResponse, McpServer, originValidationResponse } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';

const notes = new Map([[1, 'Launch on Monday.'], [2, 'Ask Sam about the logo.']]);

const handler = createMcpHandler(() => {
    const server = new McpServer({ name: 'notes', version: '1.0.0' });
    server.registerTool('list-notes', {
        title: 'List the notes',
        description: 'List every note with its number. Use it when someone asks what notes there are, or needs a number for read-note.',
        inputSchema: z.object({}),
        annotations: { readOnlyHint: true }
    }, async () => ({ content: [{ type: 'text', text: [...notes].map(([number, text]) => `${number}. ${text}`).join('\n') }] }));
    server.registerTool('read-note', {
        title: 'Read a note',
        description: 'Read one note by its number. Use it when someone asks for a note and you know its number.',
        inputSchema: z.object({ number: z.number().int().describe('The note\'s number, from list-notes.') }),
        annotations: { readOnlyHint: true }
    }, async ({ number }) => notes.has(number)
        ? { content: [{ type: 'text', text: notes.get(number)! }] }
        : { content: [{ type: 'text', text: `There is no note ${number}. Call list-notes to see the numbers.` }], isError: true });
    return server;
});

export default {
    async fetch(request: Request): Promise<Response> {
        const rejected = hostHeaderValidationResponse(request, ['notes.example.com']) ?? originValidationResponse(request, ['notes.example.com']);
        return rejected ?? handler.fetch(request);
    }
};
