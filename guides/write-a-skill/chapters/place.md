# Put it where agents look

## Where does each agent look?

In its own folder. Claude Code reads `.claude/skills/` in a project and `~/.claude/skills/` for you alone. Codex reads `.agents/skills/`. Gemini CLI reads `.gemini/skills/`, and `.agents/skills/` as well. Grok Build's Agents Window reads `.agents/skills/`. So two copies in a project reach all four.

```shell
mkdir -p .claude/skills .agents/skills
cp -R weekly-report .claude/skills/
cp -R weekly-report .agents/skills/
```

Grok Build also loads skills from `.claude/skills/`, for skills written for Claude Code.

## What about the Claude apps?

Upload the skill as a ZIP file with the skill folder at its top level. A skill uploaded to claude.ai is not on the API, and one uploaded through the API is not on claude.ai, so add it in each place you use.

Claude Code is the exception. Signed in with a claude.ai account, it downloads that account's skills into `~/.claude/skills/synced/`.

## Does it matter where I start the agent?

For a project copy, yes. Codex looks for `.agents/skills` in the folder you start it in and in each folder above, up to the top of the repository. Claude Code does the same with `.claude/skills/`. Codex also reads `~/.agents/skills` in your home folder.
