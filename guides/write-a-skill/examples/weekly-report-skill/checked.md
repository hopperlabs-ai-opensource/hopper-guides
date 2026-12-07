# What the check said

The `weekly-report` folder here is a whole skill: a `SKILL.md` that names the connector tool it calls and what to do
without it, and one file it links to, one level down. On 2026-12-07 the function behind this site's `check_skill`
tool (`checkSkill` in the connector's `src/tools/check-skill.ts`, as committed at 8864d68 of
hopperlabs-ai-public-site/hopperlabs-experience-guides) was run on it with Bun 1.4.2, with `folder: weekly-report`,
the text of `SKILL.md` and `files: [references/format.md]`. It answered, as it came back:

```json
{
 "ready": true,
 "name": "weekly-report",
 "description_characters": 162,
 "body_lines": 7,
 "findings": [],
 "places": [
  {
   "client": "Claude Code, for you",
   "path": "~/.claude/skills/weekly-report/SKILL.md"
  },
  {
   "client": "Claude Code, for one project",
   "path": ".claude/skills/weekly-report/SKILL.md"
  },
  {
   "client": "Codex and Gemini CLI, for one project",
   "path": ".agents/skills/weekly-report/SKILL.md"
  },
  {
   "client": "Codex and Gemini CLI, for you",
   "path": "~/.agents/skills/weekly-report/SKILL.md"
  },
  {
   "client": "Claude on the web or desktop",
   "path": "Upload weekly-report.zip, with the weekly-report folder at its top"
  }
 ],
 "next": "Nothing is wrong. Put the folder where your agent looks, then test that the agent loads it and does the job."
}
```

The check reads the text. It does not show that an agent writes a good report with the skill; only real requests,
run with and without it, show that.
