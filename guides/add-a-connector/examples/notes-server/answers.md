# What the notes server answered

`server.ts` is a whole connector: two tools that only read, an error the agent can act on, and the `Host` and `Origin`
checks in front of the handler. `ask.ts` sends it six requests by calling its `fetch` directly and prints each answer.

Run on 2026-12-07 with Bun 1.4.2 and `@modelcontextprotocol/server` 2.4.0. What came back, as it came back:

- The 2026-07-28 request for the tools lists both, each marked `readOnlyHint: true`.
- Asking for a note that does not exist gives an ordinary result with `isError: true` and the next call to make.
- The older request, with no version in it, is answered too, as one server-sent event.
- A browser's `GET` gets 405, and a request for another host name gets 403.

```text
## tools/list (2026-07-28) -> HTTP 200
{"result":{"tools":[{"name":"list-notes","title":"List the notes","description":"List every note with its number. Use it when someone asks what notes there are, or needs a number for read-note.","inputSchema":{"type":"object","$schema":"https://json-schema.org/draft/2020-12/schema","properties":{}},"annotations":{"readOnlyHint":true}},{"name":"read-note","title":"Read a note","description":"Read one note by its number. Use it when someone asks for a note and you know its number.","inputSchema":{"type":"object","$schema":"https://json-schema.org/draft/2020-12/schema","properties":{"number":{"type":"integer","minimum":-9007199254740991,"maximum":9007199254740991,"description":"The note's number, from list-notes."}},"required":["number"]},"annotations":{"readOnlyHint":true}}],"resultType":"complete","ttlMs":0,"cacheScope":"private","_meta":{"io.modelcontextprotocol/serverInfo":{"name":"notes","version":"1.0.0"}}},"jsonrpc":"2.0","id":1}

## tools/call read-note 12 -> HTTP 200
{"result":{"content":[{"type":"text","text":"There is no note 12. Call list-notes to see the numbers."}],"isError":true,"resultType":"complete","_meta":{"io.modelcontextprotocol/serverInfo":{"name":"notes","version":"1.0.0"}}},"jsonrpc":"2.0","id":1}

## tools/call read-note 1 -> HTTP 200
{"result":{"content":[{"type":"text","text":"Launch on Monday."}],"resultType":"complete","_meta":{"io.modelcontextprotocol/serverInfo":{"name":"notes","version":"1.0.0"}}},"jsonrpc":"2.0","id":1}

## tools/list, older form -> HTTP 200
event: message
data: {"result":{"tools":[{"name":"list-notes","title":"List the notes","description":"List every note with its number. Use it when someone asks what notes there are, or needs a number for read-note.","inputSchema":{"type":"object","$schema":"https://json-schema.org/draft/2020-12/schema","properties":{}},"annotations":{"readOnlyHint":true}},{"name":"read-note","title":"Read a note","description":"Read one note by its number. Use it when someone asks for a note and you know its number.","inputSchema":{"type":"object","$schema":"https://json-schema.org/draft/2020-12/schema","properties":{"number":{"type":"integer","minimum":-9007199254740991,"maximum":9007199254740991,"description":"The note's number, from list-notes."}},"required":["number"]},"annotations":{"readOnlyHint":true}}]},"jsonrpc":"2.0","id":1}

## GET from a browser -> HTTP 405
{"jsonrpc":"2.0","error":{"code":-32000,"message":"Method not allowed."},"id":null}

## wrong Host -> HTTP 403
{"jsonrpc":"2.0","error":{"code":-32000,"message":"Invalid Host: evil.example"},"id":null}
```
