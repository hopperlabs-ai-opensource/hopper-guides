# Record every call

## What do I keep from each run?

Everything the command printed, saved to its own file: the transcript. From it, list every tool call, with the tool chosen, the facts it was given, what came back and any error, and the seconds the run took.

Anthropic's article on tools recommends collecting more than accuracy: the time tool calls and tasks take, the number of tool calls, the tokens used and the tool errors.

## What does this site's proof keep?

One row per run in the guide's receipt: the agent, its version and model, whether it had the guide, tokens in and out as the agent's own program reported them, tool calls, minutes, cost, success, and the fingerprint of its transcript. The transcript is kept beside it.

Claude Code reports a cost at API prices; Codex reports none.

## What does one recorded call look like?

One line per call, in the order they happened. A call that failed has `error` with the message and no `result`.

```json
{"tool": "mcp__notes__search", "arguments": {"query": "lease"}, "result": {"items": [{"id": "n1"}]}}
```

## Why keep the calls when the answer was right?

Because two runs can both pass and still differ. One used a single call. The other needed several and hit errors first. The scoreboard should show that.

## What must never be kept?

A sign-in. This site's proof drops a run whole when what it printed holds a token of its sign-in, and writes the account's names as `<name>` in what it keeps.
