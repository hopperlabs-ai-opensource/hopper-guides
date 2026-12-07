# Put it where agents look

## Where does each agent look?

In its own folder. Claude Code reads `.claude/skills/` in a project and `~/.claude/skills/` for you alone. Codex reads `.agents/skills/`. Gemini CLI reads `.gemini/skills/`, and `.agents/skills/` as well. So two copies in a project reach all three.

```shell
mkdir -p .claude/skills .agents/skills
cp -R weekly-report .claude/skills/
cp -R weekly-report .agents/skills/
```

## What about the Claude apps?

Upload the skill as a ZIP file with the skill folder at its top level. A skill added in one Claude product does not appear in the others, so add it in each one you use.

## Does it matter where I start the agent?

For a project copy, yes. Codex looks for `.agents/skills` in the folder you start it in and in each folder above, up to the top of the project. It also reads `~/.agents/skills` in your home folder.
