# Add it to each client

## What does each client need?

The same address, given in that client's own way. Choose a short name in lowercase letters, digits and hyphens. Gemini CLI says not to use underscores.

```sh
claude mcp add --transport http notes https://example.com/mcp
codex mcp add notes --url https://example.com/mcp
gemini mcp add --transport http notes https://example.com/mcp
```

## How is it added in the apps?

In Claude, select Add, then Add custom connector, and paste the address, or run `claude mcp add --web notes https://example.com/mcp`. In ChatGPT, select the plus button, then Add custom MCP server.

## What goes in a settings file?

For clients that read `.mcp.json`, such as Claude Code and VS Code, an entry with `"type": "http"` and `url`. The `type` line is required. Claude Code reads an entry without it as a program to start.

```json
{
  "mcpServers": {
    "notes": { "type": "http", "url": "https://example.com/mcp" }
  }
}
```

Gemini CLI's own settings file differs. There `httpUrl` means Streamable HTTP, and `url` means an older way of connecting, called SSE.
