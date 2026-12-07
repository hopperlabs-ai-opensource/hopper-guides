# Add it to each client

## What does each client need?

The same address, given in that client's own way. Choose a short name in lowercase letters, digits and hyphens. Gemini CLI says not to use underscores, and Claude Code takes only letters, digits, hyphens and underscores.

```sh
claude mcp add --transport http notes https://example.com/mcp
codex mcp add notes --url https://example.com/mcp
gemini mcp add --transport http notes https://example.com/mcp
grok mcp add --transport http notes https://example.com/mcp
```

The last line is for Grok Build in a terminal.

## How is it added in the apps?

In Claude, open the Connectors directory, select Add, then Add custom connector, and paste the address. Claude Code, signed in to claude.ai, does the same with `claude mcp add --web notes https://example.com/mcp`. That needs version 2.1.330 or later, or 2.1.332 on Team and Enterprise plans. In ChatGPT, open Plugins, select the plus button, then Add custom MCP server.

## What goes in a settings file?

For clients that read `.mcp.json`, such as Claude Code and VS Code, an entry with `"type": "http"` and `url`. The `type` line is required. Claude Code reads an entry without it as a program to start, and skips it.

```json
{
  "mcpServers": {
    "notes": { "type": "http", "url": "https://example.com/mcp" }
  }
}
```

Codex keeps its servers in `config.toml`, in a `[mcp_servers.notes]` table with `url`. Grok Build's Agents Window reads `.cursor/mcp.json`, where a remote entry has `url`. Gemini CLI's own settings file differs again: there `httpUrl` means Streamable HTTP, and `url` means an older way of connecting, called SSE.
