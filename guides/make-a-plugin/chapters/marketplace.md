# List it in a marketplace

## What is a marketplace?

A file that lists plugins and where to fetch each: a catalogue, not a hosted store. Claude Code reads it from `.claude-plugin/marketplace.json`. Codex and ChatGPT read a repository's from `.agents/plugins/marketplace.json`, and a personal one from `~/.agents/plugins/marketplace.json`. The ChatGPT desktop app also reads `.claude-plugin/marketplace.json`.

## What must the Claude Code file hold?

`name`, `owner` with its own `name`, and `plugins`. Each plugin entry needs a `name` and a `source`. `claude plugin validate` warns when the marketplace has no description; `metadata.description` is another place for it.

## How is a source written?

Relative to the marketplace root, the folder that holds `.claude-plugin/`. A relative source starts with `./`, and a path containing `..` fails. In a Codex marketplace, `source.path` works the same way: from the marketplace root, starting with `./`, staying inside it.

## What does a Codex entry need as well?

`policy.installation`, `policy.authentication` and `category`, which OpenAI's documentation says to always include on each entry. `policy.installation` takes values such as `AVAILABLE`, `INSTALLED_BY_DEFAULT` or `NOT_AVAILABLE`. If Codex cannot resolve an entry's source, it skips that plugin and loads the rest.

```json
{
  "name": "my-plugin",
  "source": { "source": "local", "path": "./plugins/my-plugin" },
  "policy": { "installation": "AVAILABLE", "authentication": "ON_INSTALL" },
  "category": "Productivity"
}
```

## Can one file serve both?

Only when it carries what both read, so Hopper's build now writes one for each.

At the public repository's third commit, Hopper's Codex file was a copy of the Claude Code one: its entry named a source and a description, with no policy or category, and `check_plugin` reports both missing. The Codex file the build writes now:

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

## Which names are taken?

Anthropic's. Official marketplace names such as `claude-plugins-official` are reserved, and names starting with `claudeai-` are kept for marketplaces hosted on claude.ai.
