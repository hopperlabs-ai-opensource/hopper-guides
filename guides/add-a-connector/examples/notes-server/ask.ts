// Sends the server six requests by calling its fetch directly, and prints each answer. Run: bun ask.ts
import server from './server.ts';
const meta = { 'io.modelcontextprotocol/protocolVersion': '2026-07-28', 'io.modelcontextprotocol/clientCapabilities': {} };
const modern = (method: string, params: Record<string, unknown> = {}, name?: string) => new Request('https://notes.example.com/mcp', {
  method: 'POST',
  headers: { Host: 'notes.example.com', 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', 'MCP-Protocol-Version': '2026-07-28', 'Mcp-Method': method, ...(name ? { 'Mcp-Name': name } : {}) },
  body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params: { ...params, _meta: meta } }),
});
const show = async (label: string, request: Request) => { const r = await server.fetch(request); console.log('## ' + label + ' -> HTTP ' + r.status + '\n' + (await r.text()).trim() + '\n'); };
await show('tools/list (2026-07-28)', modern('tools/list'));
await show('tools/call read-note 12', modern('tools/call', { name: 'read-note', arguments: { number: 12 } }, 'read-note'));
await show('tools/call read-note 1', modern('tools/call', { name: 'read-note', arguments: { number: 1 } }, 'read-note'));
await show('tools/list, older form', new Request('https://notes.example.com/mcp', { method: 'POST', headers: { Host: 'notes.example.com', 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }) }));
await show('GET from a browser', new Request('https://notes.example.com/mcp', { method: 'GET', headers: { Host: 'notes.example.com', Accept: 'text/html' } }));
await show('wrong Host', new Request('https://evil.example/mcp', { method: 'POST', headers: { Host: 'evil.example', 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }, body: '{}' }));
