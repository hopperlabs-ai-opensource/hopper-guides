# Check what each agent reads

## How do I check the files?

Send every instruction file, by its path from the repository's top folder, to `check_agent_instructions` on the guide's connector.

For Claude Code, Codex, both Grok Build surfaces and, when you name it, Gemini CLI, it says which files each reads at the start of a session, which later and which never, lists what to change, and names the claim each answer rests on. For Gemini CLI, send `.gemini/settings.json` too, so it sees which names Gemini CLI reads. Where an agent's pages do not say, such as whether Grok Build's terminal reads a file below the start folder later, it answers unknown. It reads only the text it is sent and keeps nothing.

## What then?

Ask each agent what it loaded:

- Claude Code: `/context all` lists the loaded files under Memory files, and `/memory` lists an `AGENTS.md` it read. `/doctor prompt-audit` reports instructions that are outdated, point at missing files or contradict each other, and changes nothing until asked.
- Codex: run `codex --ask-for-approval never "Summarize the current instructions."` from the repository root. It rebuilds its instructions on every run, so there is no cache to clear.
- Grok Build: `grok inspect` lists each rules file it found, with its path and approximate token count.
- Gemini CLI: `/memory show` displays the full context it sends to the model.

## Does a clean check mean the agents follow it?

No. The check reads the files the way each agent's documentation says it does. Whether a line helps is found by running the same tasks with and without it; the guide Test agents has those steps.

## How do I keep it true?

Add a line when an agent repeats a mistake, take out what no longer holds, and check again whenever the files change.
