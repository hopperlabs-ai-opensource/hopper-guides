# Lay out the folder

## Where does each file go for Claude Code?

The manifest goes in `.claude-plugin/plugin.json` under the plugin root, and every other file goes at the plugin root. Only `plugin.json` goes inside `.claude-plugin/`; parts saved there do not load. MCP servers are declared in `.mcp.json` at the plugin root.

```text
my-plugin/
  .claude-plugin/plugin.json
  skills/my-skill/SKILL.md
  .mcp.json
```

## Do I need a manifest at all?

Not for Claude Code alone. Without one, Claude Code loads the parts it finds in the standard layout and takes the name from the marketplace entry or the folder. Write one when you publish; the next step says what it holds.

## What does a portable package look like?

A `plugin.json` at the plugin root that declares the Agent Plugins schema, with a `skills/` folder and an `mcp.json` file beside it. Skills are found in `skills/`, so this manifest needs no skills field. OpenAI-only settings go under `extensions.com.openai`; a `.codex-plugin/plugin.json` still works as a fallback.

## Which client reads which manifest?

Claude Code reads `.claude-plugin/plugin.json`. OpenAI accepts that and older manifests, but says new packages should use the root `plugin.json`. Grok Build loads Agent Plugins and its own `.cursor-plugin/plugin.json`, and reads Claude Code plugins and marketplaces with no setup.

## Which do I write?

One manifest for each kind of client you serve. Run `decisions/layout.s0`: write `.claude-plugin/plugin.json` for Claude Code and the root `plugin.json` for ChatGPT and Codex. Grok Build reads either, so it adds nothing.

## What does Hopper's look like?

One folder, `plugins/hopper-guides`, with its skills, `.claude-plugin/plugin.json`, `.mcp.json` and a `README.md`. It has no root `plugin.json`, so ChatGPT and Codex read it through OpenAI's Claude compatibility. `check_plugin` passes it for both clients and leaves one warning, which says exactly that.
