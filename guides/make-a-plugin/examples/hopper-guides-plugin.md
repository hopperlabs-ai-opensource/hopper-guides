# Hopper's own plugin

The files of the plugin as the public repository `hopperlabs-ai-opensource/hopper-guides` held them at commit
`a32c4c6768fba704fb32b11d2250b3023390654f` (2026-12-07), copied byte for byte. The guides' own build writes them; they
are not edited in that repository. `check_plugin` finds two errors in them: the Codex marketplace entry has no policy
and no category. The build was changed the same day; the last section shows the Codex file it writes now.

## .claude-plugin/marketplace.json

```json
{
  "name": "hopper-guides",
  "owner": {
    "name": "HopperLabs"
  },
  "metadata": {
    "description": "Six guides on making your product usable by AI agents, each with its skill, and one connector with the tools that check your work."
  },
  "plugins": [
    {
      "name": "hopper-guides",
      "source": "./plugins/hopper-guides",
      "description": "Six guides on making your product usable by AI agents, each with its skill, and one connector with the tools that check your work."
    }
  ]
}
```

## .agents/plugins/marketplace.json

The same bytes as the Claude Code marketplace file.

```json
{
  "name": "hopper-guides",
  "owner": {
    "name": "HopperLabs"
  },
  "metadata": {
    "description": "Six guides on making your product usable by AI agents, each with its skill, and one connector with the tools that check your work."
  },
  "plugins": [
    {
      "name": "hopper-guides",
      "source": "./plugins/hopper-guides",
      "description": "Six guides on making your product usable by AI agents, each with its skill, and one connector with the tools that check your work."
    }
  ]
}
```

## plugins/hopper-guides/.claude-plugin/plugin.json

```json
{
  "name": "hopper-guides",
  "version": "0.1.0",
  "description": "Six guides on making your product usable by AI agents, each with its skill, and one connector with the tools that check your work.",
  "author": {
    "name": "HopperLabs"
  },
  "homepage": "https://makeaguide.guides.hopperlabs.ai/agents"
}
```

## plugins/hopper-guides/.mcp.json

```json
{
  "mcpServers": {
    "hopper-guides": {
      "type": "http",
      "url": "https://app.guides.hopperlabs.ai/api/mcp"
    }
  }
}
```

## .agents/plugins/marketplace.json, as the build writes it now

Written by the guides' build since 2026-12-07, in place of the copy above. These bytes do not depend on which guides
the plugin carries.

```json
{
  "name": "hopper-guides",
  "interface": {
    "displayName": "Hopper Guides"
  },
  "plugins": [
    {
      "name": "hopper-guides",
      "source": {
        "source": "local",
        "path": "./plugins/hopper-guides"
      },
      "policy": {
        "installation": "AVAILABLE",
        "authentication": "ON_INSTALL"
      },
      "category": "Developer Tools"
    }
  ]
}
```
