# Move detail into files

## What belongs outside SKILL.md?

Anything long that is needed only some of the time: a full example, a table of codes, a script. Put it in a file inside the skill folder and link to it from the body. The specification names three optional folders: `scripts/`, `references/` and `assets/`.

```text
weekly-report/
  SKILL.md
  references/format.md
  scripts/collect.sh
```

## How deep can the files go?

One level. Link every file from `SKILL.md` itself, and keep it no more than one folder below, as in `references/format.md`. A file that is reached only through another file is too deep.

Write the link with the file's path inside the folder, and say when to open it:

```markdown
Read [the format](references/format.md) before you write the summary.
```
