# Stay under each agent's limits

## How long can a file be?

Short. Each agent has its own limit.

- Claude Code: Anthropic's target is under 200 lines per `CLAUDE.md`; longer files take more context and are followed less. Imports organise a long file but do not reduce its cost, because imported files load with it. A `CLAUDE.md` over 4 MiB is skipped.
- Codex: it skips empty files. Its AGENTS.md page says it stops adding files once their combined size reaches `project_doc_max_bytes`, 32 KiB by default; its advanced configuration page says the setting is how much it reads from each file. Both pages said so on 2026-12-07. Keep the files Codex reads under 32 KiB together, which holds under either page; the check counts them together, as the AGENTS.md page does.
- Grok Build: its terminal loads rules files in full, with no size cap, and follows short, specific instructions more reliably. Keep each rule under 500 lines and split large ones.

## What about files that load later?

Claude receives only the start of a subfolder `CLAUDE.md` or an on-demand rules file over its size limit: 40,000 characters on a 200K context window.

## A line keeps being ignored. Do I add IMPORTANT?

No. Anthropic says that probably won't fix it: either the file is long enough that the line gets lost, or the line is a rule with no exceptions and belongs in a hook.

## What survives /compact?

The project-root `CLAUDE.md` is read again after `/compact`; nested files and path-scoped rules load again on demand.
